extends Node

var run: ArrangementRun
var library: Array = []
var replay_work: Dictionary = {}
var save_error: String = ""
var qa_mode: bool = false
var storage_scope: String = ""
var quitting: bool = false
var shutdown_remaining: int = 0
var shutdown_wait_ms: int = 0
var shutdown_timed_out: bool = false
var _quit_requested: bool = false
var _shutdown_started: bool = false
var _shutdown_finished: bool = false
var _quit_error_dialog: Control
signal shutdown_completed(pending: int, wait_ms: int)
const SAVE_VERSION: int = 1

func _ready() -> void:
	qa_mode = "--qa" in OS.get_cmdline_user_args()
	get_tree().auto_accept_quit = false
	_load_library()
	apply_settings()
	if "--studio" in OS.get_cmdline_user_args():
		var launch_song: String = "rain-night-walk"
		for argument: String in OS.get_cmdline_user_args():
			if argument.begins_with("--song="):
				launch_song = argument.trim_prefix("--song=")
		start_run.call_deferred(true, launch_song)

func storage_path(name: String) -> String:
	return "user://" + storage_scope + ("qa_" if qa_mode else "") + name

func apply_settings() -> void:
	# Custom user flag survives engine argument parsing and overrides windowed preferences for this launch only.
	var launch_fullscreen: bool="--fullscreen" in OS.get_cmdline_user_args()
	DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN if launch_fullscreen or GameSettings.get_value("gfx", "fullscreen", false) else DisplayServer.WINDOW_MODE_WINDOWED)

func start_run(demo: bool = false, song_id: String = "rain-night-walk") -> void:
	if quitting:
		return
	if song_id != "before_rain" and not SongCatalog.is_playable(song_id):
		save_error = "这张唱片还不能游玩：" + song_id
		return
	run = ArrangementRun.new()
	run.new_run(int(Time.get_unix_time_from_system()), demo, song_id)
	replay_work = {}
	save_run()
	GGT.change_scene("res://scenes/studio.tscn")

func has_save() -> bool:
	return FileAccess.file_exists(storage_path("run.json")) or FileAccess.file_exists(storage_path("run.json.bak"))

func start_session(song_id: String, commission_id: String, rules_version: int = 2) -> String:
	if quitting: return "游戏正在退出。"
	var candidate: ArrangementRun=ArrangementRun.new()
	var error: String=candidate.new_session(int(Time.get_unix_time_from_system()),song_id,commission_id,rules_version)
	if not error.is_empty(): return error
	var previous: ArrangementRun=run
	var previous_replay: Dictionary=replay_work
	run=candidate
	replay_work={}
	if not save_run():
		run=previous
		replay_work=previous_replay
		return save_error
	GGT.change_scene("res://scenes/studio.tscn")
	return ""

func save_run() -> bool:
	if run == null:
		return false
	return write_json(storage_path("run.json"), {"version": SAVE_VERSION, "run": run.to_dict()})

func write_json(path: String, value: Variant) -> bool:
	var file: FileAccess = FileAccess.open(path + ".tmp", FileAccess.WRITE)
	if file == null:
		save_error = "无法写入存档：" + error_string(FileAccess.get_open_error())
		return false
	file.store_string(JSON.stringify(value, "\t"))
	file.flush()
	file.close()
	if FileAccess.file_exists(path):
		DirAccess.copy_absolute(path, path + ".bak")
	var code: Error = DirAccess.rename_absolute(path + ".tmp", path)
	if code != OK:
		save_error = "无法完成存档：" + error_string(code)
		return false
	save_error = ""
	return true

func load_run() -> String:
	if quitting:
		return "游戏正在退出。"
	for suffix: String in ["", ".bak"]:
		var path: String = storage_path("run.json") + suffix
		if not FileAccess.file_exists(path):
			continue
		var parser: JSON = JSON.new()
		if parser.parse(FileAccess.get_file_as_string(path)) != OK:
			continue
		var parsed: Variant = parser.data
		if not parsed is Dictionary or int(parsed.get("version", -1)) != SAVE_VERSION or not parsed.get("run") is Dictionary:
			continue
		var candidate: ArrangementRun = ArrangementRun.new()
		var error: String = candidate.from_dict(parsed.run)
		if error.is_empty():
			run = candidate
			replay_work = {}
			GGT.change_scene("res://scenes/studio.tscn")
			return ""
	return "存档无法读取，备份也不可用。可以开始新的一局。"

func archive_run() -> bool:
	if run == null or not run.ended:
		save_error = "录完这张唱片后才能收藏。"
		return false
	var data: Dictionary = run.to_dict()
	var signature: String = JSON.stringify(run._normalise(data.history)).sha256_text()
	for work: Dictionary in library:
		if work.get("signature") == signature:
			save_error = ""
			return true
	var candidate: Array = library.duplicate(true)
	candidate.push_front({"signature":signature,"date":Time.get_datetime_string_from_system(),"score":run.score,"target":run.target,"history":data.history,"name":str(run.song_metadata().get("name",run.song_id)),"song_id":run.song_id,"run":data})
	if candidate.size() > 24:
		candidate.resize(24)
	# A failed write must not claim an in-memory success or suppress a retry
	# through signature deduplication. Keep the previous collection intact.
	if not write_json(storage_path("library.json"), {"version":1,"works":candidate}):
		return false
	library = candidate
	return true

func _load_library() -> void:
	for suffix: String in ["", ".bak"]:
		var path: String = storage_path("library.json") + suffix
		if not FileAccess.file_exists(path):
			continue
		var parser: JSON = JSON.new()
		if parser.parse(FileAccess.get_file_as_string(path)) != OK:
			continue
		var parsed: Variant = parser.data
		if parsed is Dictionary and parsed.get("version") == SAVE_VERSION and parsed.get("works") is Array and parsed.works.size() <= 24 and parsed.works.all(_valid_work):
			library = parsed.works
			return
	library = []

func _valid_work(value: Variant) -> bool:
	if not value is Dictionary:
		return false
	for key: String in ["signature", "date", "name"]:
		if not value.get(key) is String:
			return false
	if not (value.get("score") is int or value.get("score") is float) or not (value.get("target") is int or value.get("target") is float):
		return false
	# New works carry the complete validated run, keeping song identity, rules,
	# progression and locked arrangements together. Never infer a song from art.
	if value.has("run"):
		if not value.run is Dictionary or not value.get("song_id") is String:
			return false
		var completed: ArrangementRun = ArrangementRun.new()
		if not completed.from_dict(value.run).is_empty() or not completed.ended:
			return false
		return value.song_id == completed.song_id and value.score == completed.score and value.target == completed.target and completed._normalise(value.get("history")) == completed.history and str(value.signature) == JSON.stringify(completed._normalise(completed.history)).sha256_text()
	# Read-only compatibility for original four-section collections.
	if not ArrangementRun.new()._is_integer(value.score) or not ArrangementRun.new()._is_integer(value.target) or int(value.score) < 0 or int(value.target) != 1600 or not value.get("history") is Array or value.history.size() != 4:
		return false
	var validator: ArrangementRun = ArrangementRun.new()
	validator.new_run(1, false, "before_rain")
	var total: int = 0
	for index: int in range(4):
		var part: Variant = value.history[index]
		if not part is Dictionary or part.get("segment") != index + 1 or not part.get("tracks") is Array or part.tracks.size() != 7:
			return false
		if not validator._is_integer(part.get("score")) or int(part.score) < 0:
			return false
		if not validator._validate_tracks(part.tracks, {}, false).is_empty():
			return false
		total += int(part.score)
	return total == int(value.score)

func show_library() -> void:
	if quitting:
		return
	GGT.change_scene("res://scenes/library.tscn")

func show_menu() -> void:
	if quitting:
		return
	if run != null and replay_work.is_empty():
		save_run()
	GGT.change_scene("res://scenes/main_menu.tscn")

func play_work(work: Dictionary) -> void:
	if quitting:
		return
	if not _valid_work(work):
		save_error = "这张唱片的数据不完整，无法回放。"
		return
	replay_work = work.duplicate(true)
	GGT.change_scene("res://scenes/studio.tscn")

func _live_audio_types(references: Array[WeakRef]) -> Array[String]:
	# Keep transient strong references inside this synchronous helper; never
	# retain them across the caller's await, which would prevent retirement.
	var types: Array[String] = []
	for reference: WeakRef in references:
		var resource: Object = reference.get_ref()
		if resource != null:
			types.append(resource.get_class())
	return types

func prepare_shutdown_audio() -> bool:
	# Shared by production quit and QA/capture teardown. No persistence or quit.
	if _shutdown_finished:
		return not shutdown_timed_out
	if _shutdown_started:
		await shutdown_completed
		return not shutdown_timed_out
	_shutdown_started = true
	quitting = true
	process_mode = Node.PROCESS_MODE_ALWAYS
	var current: Node = get_tree().current_scene
	if is_instance_valid(current):
		current.process_mode = Node.PROCESS_MODE_DISABLED
	var references: Array[WeakRef] = []
	for node: Node in get_tree().root.find_children("*", "", true, false):
		if node is StudioAudio:
			references.append_array(node.begin_shutdown())
	references.append_array(UiFeedback.begin_shutdown())
	var started: int = Time.get_ticks_msec()
	var remaining_types: Array[String] = _live_audio_types(references)
	while not remaining_types.is_empty() and Time.get_ticks_msec()-started < 1000:
		await get_tree().process_frame
		remaining_types = _live_audio_types(references)
	shutdown_wait_ms = Time.get_ticks_msec()-started
	shutdown_remaining = remaining_types.size()
	shutdown_timed_out = shutdown_remaining > 0
	_shutdown_finished = true
	if shutdown_timed_out:
		push_warning("Audio shutdown timed out after %d ms; remaining weak references: %s" % [shutdown_wait_ms, ", ".join(remaining_types)])
	if qa_mode:
		print("AUDIO_SHUTDOWN pending=%d wait_ms=%d timed_out=%s" % [shutdown_remaining,shutdown_wait_ms,shutdown_timed_out])
	shutdown_completed.emit(shutdown_remaining,shutdown_wait_ms)
	return not shutdown_timed_out

func _dismiss_quit_error() -> void:
	if is_instance_valid(_quit_error_dialog):
		_quit_error_dialog.queue_free()
	_quit_error_dialog = null

func _show_quit_save_error(exit_code: int) -> void:
	push_warning(save_error)
	_dismiss_quit_error()
	var parent: Node = get_tree().current_scene
	if not is_instance_valid(parent):
		parent = get_tree().root
	var dialog: Dictionary = StudioUI.modal(parent,"保存未完成",380)
	_quit_error_dialog = dialog.overlay
	_quit_error_dialog.name = "QuitSaveError"
	var message: Label = StudioUI.label(dialog.panel,save_error + "\n录音仍保留在当前游戏中。",Rect2(45,105,830,90),23)
	message.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	StudioUI.button(dialog.panel,"返回游戏",Rect2(80,255,350,70),_dismiss_quit_error)
	StudioUI.button(dialog.panel,"重试保存并退出",Rect2(485,255,350,70),func():
		_dismiss_quit_error()
		quit_game(exit_code))

func quit_game(exit_code: int = 0) -> void:
	if quitting or _quit_requested:
		return
	_quit_requested = true
	if run != null and replay_work.is_empty():
		if not save_run():
			_quit_requested = false
			_show_quit_save_error(exit_code)
			return
	var settings_error: Error = GameSettings.save()
	if settings_error != OK:
		save_error = "无法保存设置：" + error_string(settings_error)
		_quit_requested = false
		_show_quit_save_error(exit_code)
		return
	await prepare_shutdown_audio()
	get_tree().quit(exit_code)

func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_CLOSE_REQUEST:
		quit_game()
