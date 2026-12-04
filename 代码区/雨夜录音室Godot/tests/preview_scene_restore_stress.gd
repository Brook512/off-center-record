extends Node
var passed: int=0
var failed: int=0
var transitions: int=0
var paused_transitions: int=0
var runs: Array=[]
var scope: String=""
var done: bool=false
func check(value: bool,message: String) -> void:
	if value: passed+=1
	else:
		failed+=1
		push_error(message)
func _ready() -> void:
	process_mode=Node.PROCESS_MODE_ALWAYS
	get_tree().current_scene=null
	get_tree().create_timer(150.0,true,false,true).timeout.connect(func():
		if not done:
			check(false,"Real scene restoration watchdog timed out")
			_finish())
	_run.call_deferred()
func _scene(path: String) -> bool:
	var deadline: int=Time.get_ticks_msec()+10000
	while Time.get_ticks_msec()<deadline:
		var current: Node=get_tree().current_scene
		if is_instance_valid(current) and current.scene_file_path==path and not GGT.is_changing_scene():
			return true
		await get_tree().process_frame
	check(false,"Scene transition failed: "+path)
	return false
func _settled(studio: Node) -> bool:
	var deadline: int=Time.get_ticks_msec()+8000
	while studio.audio.has_pending_edit and Time.get_ticks_msec()<deadline:
		await get_tree().process_frame
	return not studio.audio.has_pending_edit
func _click_play(studio: Node) -> void:
	var button: Button=studio.content.get_node("PlayButton")
	var point: Vector2=button.get_global_rect().get_center()
	var motion: InputEventMouseMotion=InputEventMouseMotion.new()
	motion.position=point
	motion.global_position=point
	get_viewport().push_input(motion,true)
	await get_tree().process_frame
	for pressed: bool in [true,false]:
		var event: InputEventMouseButton=InputEventMouseButton.new()
		event.position=point
		event.global_position=point
		event.button_index=MOUSE_BUTTON_LEFT
		event.button_mask=MOUSE_BUTTON_MASK_LEFT if pressed else 0
		event.pressed=pressed
		get_viewport().push_input(event,true)
		await get_tree().process_frame
func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args():
		get_tree().quit(2)
		return
	scope="preview_scene_stress_%d_%d_"%[OS.get_process_id(),Time.get_ticks_usec()]
	App.storage_scope=scope
	App.run=null
	App.replay_work={}
	# Runtime settings only: never save or rewrite the shared QA settings file.
	GameSettings.set_value("accessibility","reduced_motion",true)
	GameSettings.set_value("audio","master_volume",0.0)
	GGT.scene_transition_started.connect(func(_path: String,_params: Dictionary):
		transitions+=1
		if get_tree().paused: paused_transitions+=1)
	App.show_menu()
	if not await _scene("res://scenes/main_menu.tscn"):
		_finish()
		return
	for iteration in 20:
		var song: String="rain-night-walk" if iteration%2==0 else "canon-in-d"
		App.run=ArrangementRun.new()
		App.run.new_run(2,false,song)
		for role: String in ["drums","bass"]:
			for card: Dictionary in App.run.hand:
				if card.role==role:
					check(bool(App.run.play_card(card.id).get("ok",false)),"Legal restoration fixture failed")
					break
		check(App.save_run(),"Scoped fixture save failed")
		App.run=null
		print("SCENE_RESTORE_STRESS begin "+str(iteration))
		check(App.load_run().is_empty(),"Actual App.load_run rejected fixture")
		if not await _scene("res://scenes/studio.tscn"):
			_finish()
			return
		var studio: Node=get_tree().current_scene
		check(await _settled(studio),"Restored scene audio never prepared")
		check(not studio.audio.is_playing and not get_tree().paused,"Restored scene did not leave transition paused state")
		await _click_play(studio)
		check(studio.audio.is_playing,"Real restored play button failed")
		await get_tree().create_timer(.12,true,false,true).timeout
		# Explicit pause/resume in addition to the GGT transition's tree pause.
		get_tree().paused=true
		await get_tree().create_timer(.04,true,false,true).timeout
		get_tree().paused=false
		await _click_play(studio)
		check(not studio.audio.is_playing,"Real pause button failed")
		await _click_play(studio)
		check(studio.audio.is_playing,"Real resume button failed")
		runs.append({"iteration":iteration,"song":song,"audio":studio.audio.get_preview_diagnostics()})
		# Leave while playing: production GGT pauses the tree and frees StudioAudio.
		App.show_menu()
		if not await _scene("res://scenes/main_menu.tscn"):
			_finish()
			return
		check(not is_instance_valid(studio),"Old production studio survived scene exit")
		print("SCENE_RESTORE_STRESS completed "+str(iteration))
	check(transitions>=41 and paused_transitions==transitions,"Stress did not exercise real GGT tree pause transitions")
	_finish()
func _finish() -> void:
	if done: return
	done=true
	App.run=null
	for suffix: String in ["run.json","run.json.bak","run.json.tmp"]:
		var path: String=App.storage_path(suffix)
		if not scope.is_empty() and path.begins_with("user://"+scope) and FileAccess.file_exists(path):
			DirAccess.remove_absolute(path)
	var file: FileAccess=FileAccess.open("res://verification/music/preview-scene-restore-verification.json",FileAccess.WRITE)
	file.store_string(JSON.stringify({"passed":passed,"failed":failed,"restores":runs.size(),"transitions":transitions,"paused_transitions":paused_transitions,"runs":runs,"settings_saved":false},"\t"))
	file.close()
	print("PREVIEW_SCENE_RESTORE_TESTS %d passed %d failed; %d actual scene restores; %d GGT paused transitions"%[passed,failed,runs.size(),paused_transitions])
	get_tree().quit(1 if failed else 0)
