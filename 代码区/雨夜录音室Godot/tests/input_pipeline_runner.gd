extends "res://tests/integration_runner.gd"
## Real viewport hit testing; this test never emits Button.pressed directly.
## godot --headless --path <project> --scene res://tests/input_pipeline_runner.tscn -- --qa

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name() != "headless":
		printerr("Input pipeline tests require --headless and user argument --qa.")
		get_tree().quit(2)
		return
	app = get_node("/root/App")
	router = get_node("/root/GGT")
	for file_name: String in ["run.json", "run.json.bak", "library.json", "library.json.bak", "settings.cfg"]:
		var path: String = "user://" + file_name
		protected_files[path] = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope = "input_pipeline_%d_%d_" % [OS.get_process_id(), Time.get_ticks_usec()]
	app.storage_scope = scope
	app.run = null
	app.replay_work = {}
	app.library = []
	GameSettings.set_value("accessibility", "reduced_motion", true)
	GameSettings.set_value("audio", "master_volume", 0.0)
	app.show_menu()
	if not await _scene(MENU):
		_finish()
		return
	# Preserve the original manual-placement input contract on its legacy fixture.
	get_tree().current_scene.selected_song = "before_rain"
	var start: Button = _button(get_tree().current_scene, "自由录音")
	check(start != null and not start.disabled, "mouse target: new-game button exists")
	if start == null:
		_finish()
		return
	var start_hits: Array = [0]
	start.gui_input.connect(func(event: InputEvent):
		if event is InputEventMouseButton and event.pressed:
			start_hits[0] += 1)
	await _mouse_click(start.get_global_rect().get_center())
	check(start_hits[0] == 1, "viewport mouse press reaches the main-menu button")
	if not await _scene(STUDIO):
		_finish()
		return
	var studio = get_tree().current_scene
	check(app.run != null and app.run.q == 2 and app.run.used() == 0, "mouse release launches an empty Q2 run")
	var first_id: String = app.run.hand[0].id
	var card: Button = _button_rect(studio.content, Rect2(425,858,178,170))
	check(card != null, "mouse target: first card's transparent hit area exists")
	if card == null:
		_finish()
		return
	var card_hits: Array = [0]
	card.gui_input.connect(func(event: InputEvent):
		if event is InputEventMouseButton and event.pressed:
			card_hits[0] += 1)
	await _mouse_click(card.get_global_rect().get_center())
	check(card_hits[0] == 1 and studio.selected_card == first_id, "viewport press/release selects the first card through its visual layers")
	var track: Button = _button_rect(studio.content, Rect2(520,344,880,64))
	check(track != null, "mouse target: first accompaniment lane exists")
	if track == null:
		_finish()
		return
	var track_hits: Array = [0]
	track.gui_input.connect(func(event: InputEvent):
		if event is InputEventMouseButton and event.pressed:
			track_hits[0] += 1)
	await _mouse_click(track.get_global_rect().get_center())
	check(track_hits[0] == 1, "viewport mouse press reaches the lane above the shader")
	check(studio.selected_card.is_empty() and app.run.assigned_row(first_id) == 1 and app.run.used() == 1, "mouse release places the selected card into the actual track model")
	var disk = JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("run.json")))
	check(disk is Dictionary and disk.run.tracks[1].card_id == first_id, "mouse-driven placement reaches the persistence service")
	var used_card: Button = _button(studio, "♫\n已编配\n" + str(app.run.hand[0].name))
	check(used_card != null, "placed card becomes a withdrawal button")
	if used_card != null:
		await _mouse_click(used_card.get_global_rect().get_center())
		check(app.run.assigned_row(first_id) == -1 and app.run.used() == 0, "mouse click on the used card withdraws it")
	_finish()

func _button_rect(parent: Node, box: Rect2) -> Button:
	for child: Node in parent.get_children():
		if child is Button and child.get_global_rect().is_equal_approx(box):
			return child
	return null

func _mouse_click(point: Vector2) -> void:
	var viewport: Viewport = get_viewport()
	var motion: InputEventMouseMotion = InputEventMouseMotion.new()
	motion.position = point
	motion.global_position = point
	viewport.push_input(motion, true)
	await get_tree().process_frame
	var down: InputEventMouseButton = InputEventMouseButton.new()
	down.position = point
	down.global_position = point
	down.button_index = MOUSE_BUTTON_LEFT
	down.button_mask = MOUSE_BUTTON_MASK_LEFT
	down.pressed = true
	viewport.push_input(down, true)
	await get_tree().process_frame
	var up: InputEventMouseButton = InputEventMouseButton.new()
	up.position = point
	up.global_position = point
	up.button_index = MOUSE_BUTTON_LEFT
	up.button_mask = 0
	up.pressed = false
	viewport.push_input(up, true)
	await get_tree().process_frame
