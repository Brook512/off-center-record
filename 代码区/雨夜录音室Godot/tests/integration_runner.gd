extends Node
## Run the real autoloads and scenes, with disposable App storage and QA settings:
## godot --headless --path <project> --scene res://tests/integration_runner.tscn -- --qa
## Do not use --script: a scene launch registers the project's real autoloads.

const MENU: String = "res://scenes/main_menu.tscn"
const STUDIO: String = "res://scenes/studio.tscn"
const LIBRARY: String = "res://scenes/library.tscn"
var checks: int = 0
var failures: int = 0
var app
var router
var protected_files: Dictionary = {}
var scope: String = ""
var finished: bool = false

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	# Keep this test driver under /root when the real router replaces current_scene.
	get_tree().current_scene = null
	get_tree().create_timer(90.0, true, false, true).timeout.connect(func():
		if not finished:
			check(false, "integration watchdog timed out (possible script error)")
			_finish())
	_run.call_deferred()

func check(condition: bool, message: String) -> void:
	checks += 1
	if condition:
		print("PASS: " + message)
	else:
		failures += 1
		printerr("FAIL: " + message)

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name() != "headless":
		printerr("Integration tests require --headless and user argument --qa; no tests were run.")
		get_tree().quit(2)
		return
	app = get_node("/root/App")
	router = get_node("/root/GGT")
	check(bool(app.qa_mode), "App starts in QA mode")
	check(str(GameSettings.settings_path()) == "user://qa_settings.cfg", "settings use the QA path")
	for file_name: String in ["run.json", "run.json.bak", "library.json", "library.json.bak", "settings.cfg"]:
		var path: String = "user://" + file_name
		protected_files[path] = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope = "integration_%d_%d_" % [OS.get_process_id(), Time.get_ticks_usec()]
	app.storage_scope = scope
	app.run = null
	app.replay_work = {}
	app.library = []
	GameSettings.set_value("accessibility", "reduced_motion", true)
	GameSettings.set_value("audio", "master_volume", 0.0)
	GameSettings.set_value("gfx", "fps_limit", 240)
	check(str(app.storage_path("run.json")).begins_with("user://" + scope + "qa_"), "run storage uses a unique disposable QA scope")
	app.show_menu()
	if not await _scene(MENU):
		_finish()
		return
	var resume: Button = _button(get_tree().current_scene, "继续上次的录音")
	check(resume != null and resume.disabled, "fresh main menu disables continue")
	# The four-section showcase is now a compatibility fixture, not a menu option.
	app.start_run(true, "before_rain")
	if not await _scene(STUDIO):
		_finish()
		return
	var studio = get_tree().current_scene
	check(studio.run == app.run and app.run.q == 6, "main menu launches the real demo studio with shared run")
	check(studio.audio != null and studio.view != null and studio.view.get_child(0).material is ShaderMaterial, "studio creates audio and shader track view")
	app.run.new_run(20261201, true, "before_rain")
	studio.call("_render")
	check(app.save_run() and app.has_save(), "App writes the seeded run atomically")
	var saved_a: Dictionary = app.run.to_dict().duplicate(true)
	studio.call("_edit", func(): return app.run.toggle_hold(str(app.run.hand[4].id)))
	var saved_b: Dictionary = app.run.to_dict().duplicate(true)
	check(saved_a != saved_b and FileAccess.file_exists(app.storage_path("run.json.bak")), "studio edits save a changed run and retain a backup")
	check(str(app.load_run()).is_empty(), "App loads the primary save")
	if not await _scene(STUDIO):
		_finish()
		return
	check(app.run.to_dict() == saved_b, "primary save restores all deterministic run state")
	_write_raw(app.storage_path("run.json"), "{ deliberately damaged primary")
	check(str(app.load_run()).is_empty(), "App falls back to backup after a corrupt primary")
	if not await _scene(STUDIO):
		_finish()
		return
	check(app.run.to_dict() == saved_a, "backup recovery restores the previous complete state")
	_write_raw(app.storage_path("run.json.bak"), "{ damaged backup too")
	var recovery_before: Dictionary = app.run.to_dict().duplicate(true)
	check(not str(app.load_run()).is_empty(), "two corrupt saves produce a recoverable error")
	check(app.run.to_dict() == recovery_before and not router.is_changing_scene(), "failed loading preserves the running scene and model")
	app.save_run()
	app.save_run()

	for part: int in range(1, 5):
		studio = get_tree().current_scene
		if part > 1:
			# Select cards through the same controller handlers used by the real UI.
			var cards: Array = app.run.hand.duplicate(true)
			var row: int = 1
			for card: Dictionary in cards:
				if row > 6 or app.run.used() >= app.run.q:
					break
				studio.selected_card = str(card.id)
				studio.call("_select_row", row)
				row += 1
		check(app.run.segment == part and app.run.used() > 0, "section %d accepts UI card placements" % part)
		if not await _wait_edit_ready(studio):
			_finish()
			return
		var score_before: int = app.run.score
		var predicted: int = app.run.preview().score
		if not await _press("●  录制本段"):
			_finish()
			return
		studio.call("_record")
		check(app.run.history.size() == part and app.run.score == score_before + predicted, "section %d records exactly once despite a repeated action" % part)
		if not await _record_finished(studio):
			_finish()
			return
		var disk = JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("run.json")))
		check(disk is Dictionary and disk.run.history.size() == part, "section %d is saved before the result modal" % part)
		if part < 4:
			check(app.run.awaiting_growth and is_instance_valid(studio.modal), "section %d exposes the growth modal" % part)
			var growth: Dictionary = app.run.available_growth[0]
			if not await _press(str(growth.name) + "\n\n" + str(growth.desc)):
				_finish()
				return
			check(app.run.segment == part + 1 and not app.run.awaiting_growth and not is_instance_valid(studio.modal), "growth button advances to section %d and closes modal" % (part + 1))
			var grown_disk = JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("run.json")))
			check(grown_disk is Dictionary and int(grown_disk.run.segment) == part + 1, "growth choice is persisted")

	check(app.run.ended and app.run.history.size() == 4 and not app.run.awaiting_growth, "four sections finish one complete run")
	check(app.library.size() == 1 and FileAccess.file_exists(app.storage_path("library.json")), "final result archives one playable work")
	studio.call("_show_result")
	studio.call("_show_result")
	app.archive_run()
	app.archive_run()
	check(app.library.size() == 1, "reopening results and repeated archive calls do not duplicate the work")
	var completed: Dictionary = app.run.to_dict().duplicate(true)
	var work: Dictionary = app.library[0].duplicate(true)
	check(app._valid_work(work), "archived work passes the library schema validator")
	var invalid_work: Dictionary = work.duplicate(true)
	invalid_work.history[0].tracks[0].role = "invalid-role"
	check(not app._valid_work(invalid_work), "library validator rejects tampered track data")
	app.write_json(app.storage_path("library.json"), {"version": 1, "works": app.library})
	_write_raw(app.storage_path("library.json"), "{ corrupt library")
	app.library = []
	app.call("_load_library")
	check(app.library.size() == 1 and app.library[0].signature == work.signature, "library loading recovers a valid backup")
	check(str(app.load_run()).is_empty(), "completed run can be loaded")
	if not await _scene(STUDIO):
		_finish()
		return
	check(app.run.to_dict() == completed and app.library.size() == 1, "loading an ended run reopens results without duplicate archive")
	if not await _press("前往唱片架回放") or not await _scene(LIBRARY):
		_finish()
		return
	check(_button(get_tree().current_scene, "播放完整作品") != null, "library scene exposes the archived playback button")
	var disk_before_replay: PackedByteArray = FileAccess.get_file_as_bytes(app.storage_path("run.json"))
	if not await _press("播放完整作品") or not await _scene(STUDIO):
		_finish()
		return
	studio = get_tree().current_scene
	if not await _audio_playing(studio):
		_finish()
		return
	check(studio.replaying and studio.run != app.run and studio.audio.is_playing, "replay uses a separate model and starts audio")
	var replay_before: Dictionary = studio.run.to_dict().duplicate(true)
	studio.call("_record")
	studio.call("_grow", "capacity")
	# Completed v2 work envelopes preserve the actual empty final hand.
	studio.selected_card = str(app.replay_work.history[0].tracks[1].card_id)
	studio.call("_select_row", 1)
	var edit_called: Array = [false]
	studio.call("_edit", func():
		edit_called[0] = true
		return studio.run.toggle_effect("reverb", 1))
	check(studio.run.to_dict() == replay_before and not studio.recording, "replay rejects recording, growth, and placement controller actions")
	check(not edit_called[0], "replay rejects an edit callback before it can mutate the model")
	for index: int in range(1, 4):
		# Seek the real continuous player; section signals still drive the actual UI.
		studio.audio._player.seek(index * 8.0 + 0.1)
		await _replay_index(studio, index)
		check(studio.replay_index == index and studio.run.segment == index + 1 and studio.run.tracks == app.replay_work.history[index].tracks, "replay advances into archived section %d" % (index + 1))
	studio.audio._player.seek(studio.audio._player.stream.get_length() - 0.05)
	await _replay_finished(studio)
	check(not studio.audio.is_playing and studio.replay_finished, "full archived playback stops after four sections")
	studio.call("_toggle_audio")
	await _audio_playing(studio)
	check(studio.audio.is_playing and studio.replay_index == 0 and studio.run.segment == 1 and not studio.replay_finished, "completed replay can restart from its first archived section")
	check(app.run.to_dict() == completed and app.library.size() == 1, "playback never changes the original run or creates another work")
	check(FileAccess.get_file_as_bytes(app.storage_path("run.json")) == disk_before_replay, "playback leaves the run save byte-for-byte unchanged")
	if not await _press("返回唱片架") or not await _scene(LIBRARY):
		_finish()
		return
	if not await _press("返回主菜单") or not await _scene(MENU):
		_finish()
		return
	check(FileAccess.get_file_as_bytes(app.storage_path("run.json")) == disk_before_replay, "leaving replay through library and menu preserves the run save")
	resume = _button(get_tree().current_scene, "继续上次的录音")
	check(resume != null and not resume.disabled, "returning main menu enables continue")
	if not await _press("自由录音") or not await _press("开始新录音") or not await _scene(STUDIO):
		_finish()
		return
	check(app.run.q == 2 and app.run.segment == 1 and app.replay_work.is_empty(), "new game from menu starts Q2 and exits replay mode")
	studio = get_tree().current_scene
	studio.call("_pause")
	check(is_instance_valid(studio.modal), "studio pause creates its real modal")
	if not await _press("保存并返回主菜单") or not await _scene(MENU):
		_finish()
		return
	check(not get_tree().paused and not router.is_changing_scene(), "scene router returns to an interactive unpaused menu")
	_finish()

func _button(node: Node, text_value: String) -> Button:
	if node is Button and node.text == text_value and not node.is_queued_for_deletion():
		return node
	for child: Node in node.get_children():
		var found: Button = _button(child, text_value)
		if found != null:
			return found
	return null

func _press(text_value: String) -> bool:
	var button: Button = _button(get_tree().current_scene, text_value)
	check(button != null and not button.disabled, "UI action available: " + text_value.replace("\n", " "))
	if button == null or button.disabled:
		return false
	button.pressed.emit()
	await get_tree().process_frame
	await get_tree().process_frame
	return true

func _scene(path: String) -> bool:
	var deadline: int = Time.get_ticks_msec() + 15000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if get_tree().current_scene != null and get_tree().current_scene.scene_file_path == path and not router.is_changing_scene():
			await get_tree().process_frame
			check(true, "scene ready: " + path.get_file())
			return true
	check(false, "scene transition timed out: " + path)
	return false

func _record_finished(studio: Node) -> bool:
	var deadline: int = Time.get_ticks_msec() + 15000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if not is_instance_valid(studio):
			break
		if not bool(studio.get("recording")) and is_instance_valid(studio.get("modal")):
			return true
	check(false, "recording result modal timed out")
	return false

func _audio_playing(studio: Node) -> bool:
	var deadline: int = Time.get_ticks_msec() + 15000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if studio.audio.is_playing: return true
	check(false, "real sequence audio did not finish preparation")
	return false

func _wait_edit_ready(studio: Node) -> bool:
	var deadline: int = Time.get_ticks_msec() + 15000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if not studio.audio.has_pending_edit and not studio.audio.is_edit_preparing and not studio.audio.is_start_pending:
			await get_tree().process_frame
			return true
	check(false, "latest audition edit did not settle before the legacy assertion")
	return false

func _replay_index(studio: Node, index: int) -> bool:
	var deadline: int = Time.get_ticks_msec() + 3000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if studio.replay_index == index: return true
	check(false, "real sequence did not reach section " + str(index + 1))
	return false

func _replay_finished(studio: Node) -> bool:
	var deadline: int = Time.get_ticks_msec() + 3000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if studio.replay_finished: return true
	check(false, "real sequence completion signal did not reach the studio")
	return false

func _write_raw(path: String, text_value: String) -> void:
	assert(path.begins_with("user://" + scope + "qa_"), "Test corruption must stay in its disposable scope")
	var file: FileAccess = FileAccess.open(path, FileAccess.WRITE)
	assert(file != null, "Cannot write isolated fixture")
	file.store_string(text_value)
	file.close()

func _finish() -> void:
	if finished:
		return
	finished = true
	if app != null:
		check(await app.prepare_shutdown_audio(), "audio playbacks and workers drain before test exit")
	for path: String in protected_files:
		var actual = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
		check(actual == protected_files[path], "real user file untouched: " + path.get_file())
	if app != null:
		app.run = null
		app.replay_work = {}
		app.library = []
		for file_name: String in ["run.json", "library.json"]:
			for suffix: String in ["", ".bak", ".tmp"]:
				var path: String = app.storage_path(file_name) + suffix
				if not scope.is_empty() and path.begins_with("user://" + scope + "qa_") and FileAccess.file_exists(path):
					DirAccess.remove_absolute(path)
	print("INTEGRATION RESULT: %d checks, %d failures" % [checks, failures])
	get_tree().quit(0 if failures == 0 else 1)
