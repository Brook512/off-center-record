extends SceneTree
## Real filesystem failure/recovery using an isolated user-data directory.
const Run = preload("res://core/arrangement_run.gd")
var passed: int = 0
var failures: Array[String] = []

func _init() -> void:
	call_deferred("execute")

func check(condition: bool, label: String) -> void:
	if condition: passed += 1
	else:
		failures.append(label)
		push_error(label)

func complete(commission: String) -> RefCounted:
	var run: RefCounted = Run.new()
	check(run.new_session(1024,"canon-in-d",commission).is_empty(),commission+" starts")
	for part: int in range(1,6):
		check(run.play_card(str(run.hand[0].id)).get("ok",false),commission+" plays part %d"%part)
		check(run.submit().get("ok",false),commission+" records part %d"%part)
		if part<5: check(run.choose_growth("continue").is_empty(),commission+" continues part %d"%part)
	return run

func execute() -> void:
	# Resolve after autoload registration; command-line SceneTree scripts are
	# compiled before App's GameSettings singleton identifier is registered.
	var app_script: Script = root.get_node("App").get_script()
	var service: Node = app_script.new()
	service.storage_scope = "archive_retry_v5_%d_%d/"%[OS.get_process_id(),Time.get_ticks_usec()]
	var directory: String = ProjectSettings.globalize_path("user://"+service.storage_scope).trim_suffix("/").trim_suffix("\\")
	check(DirAccess.make_dir_recursive_absolute(directory)==OK,"create isolated fixture directory")
	service.run = complete("space")
	check(service.archive_run(),"first work persists")
	check(service.library.size()==1,"first work enters memory after write")
	var old_library: String = JSON.stringify(service.library)
	var library_path: String = service.storage_path("library.json")
	var old_disk: String = FileAccess.get_file_as_string(library_path)
	service.run = complete("groove")
	# A directory at the exact temporary filename forces FileAccess.WRITE to
	# fail without permissions changes or touching any real player's files.
	var blocker: String = ProjectSettings.globalize_path(library_path+".tmp")
	check(blocker.begins_with(directory+"/") or blocker.begins_with(directory+"\\"),"failure target stays in isolated fixture directory")
	check(DirAccess.make_dir_absolute(blocker)==OK,"install real temporary-file obstruction")
	for attempt: int in range(2):
		check(not service.archive_run(),"failed archive returns false attempt %d"%attempt)
		check(not service.save_error.is_empty(),"failed archive provides recoverable error attempt %d"%attempt)
		check(JSON.stringify(service.library)==old_library,"failed archive preserves memory attempt %d"%attempt)
		check(FileAccess.get_file_as_string(library_path)==old_disk,"failed archive preserves existing disk collection attempt %d"%attempt)
	check(DirAccess.remove_absolute(blocker)==OK,"remove only empty fixture obstruction")
	check(service.archive_run(),"same completed work retries successfully after recovery")
	check(service.save_error.is_empty(),"successful retry clears failure")
	check(service.library.size()==2,"retry retains prior work and adds new work once")
	var successful_disk: String = FileAccess.get_file_as_string(library_path)
	check(service.archive_run() and service.library.size()==2,"successful signature deduplicates")
	check(FileAccess.get_file_as_string(library_path)==successful_disk,"duplicate does not rewrite disk")
	var restored: Node = app_script.new()
	restored.storage_scope = service.storage_scope
	restored._load_library()
	check(restored.library.size()==2,"fresh service loads both persisted works")
	for work: Dictionary in restored.library:
		check(restored._valid_work(work),"restored work validates exact history/signature")
	var report: Dictionary = {"passed":passed,"failed":failures.size(),"failures":failures,"isolated_directory":directory,"scope":"Real FileAccess failure at library.json.tmp; prior disk/memory preserved, repeated failure then successful retry, dedup and strict reload."}
	var output: FileAccess = FileAccess.open("res://verification/session-v5-archive-retry.json",FileAccess.WRITE)
	output.store_string(JSON.stringify(report,"\t"))
	output.close()
	service.free()
	restored.free()
	print("ARCHIVE_RETRY_V5 %d passed / %d failed"%[passed,failures.size()])
	quit(0 if failures.is_empty() else 1)
