extends Node
var passed: int = 0
var failed: int = 0
var scope: String = ""
func check(value: bool,message: String) -> void:
	if value: passed += 1
	else:
		failed += 1
		push_error(message)
func _ready() -> void:
	process_mode=Node.PROCESS_MODE_ALWAYS
	get_tree().current_scene=null
	_run.call_deferred()
func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args():
		get_tree().quit(2)
		return
	scope="shutdown_guard_%d_"%OS.get_process_id()
	App.storage_scope=scope+"missing_parent/"
	App.run=ArrangementRun.new()
	App.run.new_run(2,false,"rain-night-walk")
	var scene: Control=Control.new()
	get_tree().root.add_child(scene)
	get_tree().current_scene=scene
	var mode: int=scene.process_mode
	App.quit_game(7)
	check(not App.quitting and not App._quit_requested and not App._shutdown_started,"Save failure froze or entered shutdown")
	check(scene.process_mode==mode and not App.save_error.is_empty(),"Save failure changed scene processing or erased its reason")
	check(is_instance_valid(App._quit_error_dialog) and App._quit_error_dialog.name=="QuitSaveError","Save failure did not show the existing modal UI")
	App._dismiss_quit_error()
	App.storage_scope=scope
	check(App.save_run(),"A failed quit did not allow saving to be retried")
	var run_before: ArrangementRun=App.run
	App.quitting=true
	App.start_run(false,"canon-in-d")
	App.show_menu()
	App.show_library()
	check(App.run==run_before and not GGT.is_changing_scene(),"Shutdown accepted a new navigation/game request")
	check(not App.load_run().is_empty(),"Shutdown accepted a new load request")
	# Simulate the router completing work that was already dispatched before
	# quitting. No audio is started; the new scene must reject even autoplay.
	GGT.change_scene("res://scenes/studio.tscn")
	var deadline: int=Time.get_ticks_msec()+10000
	while (GGT.is_changing_scene() or get_tree().current_scene==null or get_tree().current_scene.scene_file_path!="res://scenes/studio.tscn") and Time.get_ticks_msec()<deadline:
		await get_tree().process_frame
	var studio: Node=get_tree().current_scene
	check(studio.scene_file_path=="res://scenes/studio.tscn","In-flight scene fixture failed")
	studio.audio.start()
	check(studio.audio._shutting_down and not studio.audio.is_playing and not studio.audio.is_start_pending,"New scene started audio after quit began")
	check(await App.prepare_shutdown_audio(),"No-audio shutdown failed to drain")
	check(App.shutdown_remaining==0 and not App.shutdown_timed_out,"Shutdown retained inactive cached audio")
	check(await App.prepare_shutdown_audio(),"Repeated shutdown was not idempotent")
	check(not UiFeedback.play_cue("press"),"Shutdown accepted a new UI sound")
	App.run=null
	for suffix: String in ["run.json","run.json.bak","run.json.tmp"]:
		var path: String=App.storage_path(suffix)
		if path.begins_with("user://"+scope) and FileAccess.file_exists(path): DirAccess.remove_absolute(path)
	print("SHUTDOWN_GUARD_TESTS %d passed %d failed; expected save failure was injected"%[passed,failed])
	get_tree().quit(1 if failed else 0)
