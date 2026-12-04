extends SceneTree
const Feedback = preload("res://audio/ui_feedback.gd")
var passed: int = 0
var failed: int = 0

func verify(condition: bool, message: String) -> void:
	if condition:
		passed += 1
	else:
		failed += 1
		push_error(message)

func _initialize() -> void:
	_run.call_deferred()

func _motion(feedback: Node) -> void:
	var event: InputEventMouseMotion = InputEventMouseMotion.new()
	event.relative = Vector2(3,1)
	feedback._input(event)

func _navigation(feedback: Node) -> void:
	var event: InputEventAction = InputEventAction.new()
	event.action = "ui_right"
	event.pressed = true
	feedback._input(event)

func _button(parent: Node, feedback: Node) -> Button:
	var button: Button = Button.new()
	button.size = Vector2(100,40)
	parent.add_child(button)
	feedback.attach_button(button)
	return button

func _wait_hover_window() -> void:
	# The first headless frame can carry startup delta. Rate limits use wall
	# time, so do not let that frame make a SceneTreeTimer finish prematurely.
	var until: int = Time.get_ticks_msec() + 85
	while Time.get_ticks_msec() < until:
		await create_timer(.015).timeout

func _pointer_move(position: Vector2, relative: Vector2) -> void:
	var event: InputEventMouseMotion = InputEventMouseMotion.new()
	event.position = position
	event.global_position = position
	event.relative = relative
	root.push_input(event,true)

func _pointer_button(position: Vector2, pressed: bool) -> void:
	var event: InputEventMouseButton = InputEventMouseButton.new()
	event.position = position
	event.global_position = position
	event.button_index = MOUSE_BUTTON_LEFT
	event.pressed = pressed
	event.button_mask = MOUSE_BUTTON_MASK_LEFT if pressed else 0
	root.push_input(event,true)

func _run() -> void:
	var settings: Node = root.get_node("GameSettings")
	var old_enabled: Variant = settings.get_value("audio","ui_sounds_enabled",true)
	var old_volume: Variant = settings.get_value("audio","master_volume",0.5)
	var old_master_mute: bool = AudioServer.is_bus_mute(0)
	var old_sfx_mute: bool = AudioServer.is_bus_mute(AudioServer.get_bus_index("SFX"))
	settings.set_value("audio","ui_sounds_enabled",true)
	settings.set_value("audio","master_volume",0.5)
	AudioServer.set_bus_mute(0,false)
	AudioServer.set_bus_mute(AudioServer.get_bus_index("SFX"),false)
	var feedback: Node = Feedback.new()
	root.add_child(feedback)
	verify(feedback._cache.size() == 7 and feedback.cache_build_count == 7,"Every named cue is cached once")
	verify(feedback._voices.size() == 4,"Feedback allocates exactly four voices")
	verify(feedback._voices.all(func(voice: AudioStreamPlayer): return voice.bus == "SFX" and voice.max_polyphony == 1),"Every voice routes to SFX with one playback slot")
	var metrics: Dictionary = {}
	var hashes: Array = []
	for name: String in Feedback.CUES:
		var stream: AudioStreamWAV = feedback._cache[name]
		var samples: int = stream.data.size()/2
		var energy: float = 0.0
		var mean: float = 0.0
		var peak: float = 0.0
		for index: int in range(samples):
			var sample: float = float(stream.data.decode_s16(index*2))/32768.0
			energy += sample*sample
			mean += sample
			peak = maxf(peak,absf(sample))
		var rms: float = sqrt(energy/samples)
		mean /= samples
		var digest: String = stream.data.hex_encode().sha256_text()
		verify(stream.format == AudioStreamWAV.FORMAT_16_BITS and stream.mix_rate == 22050 and not stream.stereo and stream.loop_mode == AudioStreamWAV.LOOP_DISABLED,"Cue format is short nonlooping mono PCM: "+name)
		verify(samples >= 400 and samples <= 3308,"Cue duration stays within 18–150 ms: "+name)
		verify(peak > 0.01 and peak < 0.46 and rms > 0.001 and rms < 0.20 and absf(mean) < 0.02,"Cue is audible, unclipped and has low DC: "+name)
		verify(stream.data.decode_s16(0) == 0 and stream.data.decode_s16(stream.data.size()-2) == 0,"Cue envelope starts and ends at zero: "+name)
		verify(not hashes.has(digest),"Cue has a distinct waveform: "+name)
		hashes.append(digest)
		metrics[name] = {"samples":samples,"duration_ms":float(samples)*1000/22050,"peak":peak,"rms":rms,"mean":mean,"gain_db":Feedback.CUES[name].db,"sha256":digest}
	seed(55431)
	var expected_rng: Array = [randi(),randi()]
	seed(55431)
	var actual_first: int = randi()
	var second: Node = Feedback.new()
	root.add_child(second)
	verify(actual_first == expected_rng[0] and randi() == expected_rng[1],"Synthesis never consumes global gameplay RNG")
	verify(Feedback.CUES.keys().all(func(name: String): return second._cache[name].data == feedback._cache[name].data),"Recreating the service produces identical PCM")
	second.queue_free()
	var before: int = feedback.playback_count
	verify(not feedback.play_cue("missing") and feedback.playback_count == before,"Unknown cue is a silent no-op")
	verify(feedback.play_cue("hover"),"First hover is accepted")
	verify(not feedback.play_cue("hover"),"Hover is globally limited within 70 ms")
	await _wait_hover_window()
	verify(feedback.play_cue("hover"),"Hover reopens after the global cooldown")
	var container: Control = Control.new()
	root.add_child(container)
	var button: Button = _button(container,feedback)
	var attached: int = feedback.attached_button_count
	feedback.attach_button(button)
	verify(feedback.attached_button_count == attached and button.pressed.get_connections().size() == 1 and button.button_down.get_connections().size() == 1,"Attaching the same button twice is idempotent")
	before = feedback.playback_count
	button.button_down.emit()
	verify(feedback.playback_count == before+1 and feedback.last_cue == "press","Button-down produces press acknowledgement")
	button.button_up.emit()
	verify(feedback.playback_count == before+1,"Drag-out cancellation / button-up does not announce activation")
	button.pressed.emit()
	verify(feedback.playback_count == before+2 and feedback.last_cue == "release","Only pressed announces successful activation")
	button.disabled = true
	before = feedback.playback_count
	_motion(feedback)
	_navigation(feedback)
	button.mouse_entered.emit()
	button.focus_entered.emit()
	button.button_down.emit()
	button.button_up.emit()
	button.pressed.emit()
	await process_frame
	verify(feedback.playback_count == before,"Disabled controls remain entirely silent")
	var rebuilt: Array[Button] = []
	before = feedback.playback_count
	for index: int in range(20):
		var item: Button = _button(container,feedback)
		rebuilt.append(item)
		item.mouse_entered.emit()
		item.focus_entered.emit()
	await process_frame
	verify(feedback.playback_count == before,"Stationary-pointer redraw and restored focus produce no sounds")
	await _wait_hover_window()
	var interactive: Button = _button(container,feedback)
	_motion(feedback)
	interactive.mouse_entered.emit()
	await process_frame
	verify(feedback.playback_count == before+1 and feedback.last_cue == "hover","Real movement permits hover on an existing control")
	await _wait_hover_window()
	_navigation(feedback)
	interactive.focus_entered.emit()
	verify(feedback.playback_count == before+1,"Mouse hover and keyboard focus on the same control are deduplicated")
	interactive.mouse_exited.emit()
	interactive.focus_exited.emit()
	_navigation(feedback)
	interactive.focus_entered.emit()
	verify(feedback.playback_count == before+2,"A new keyboard focus interaction can sound after exit")
	await _wait_hover_window()
	before = feedback.playback_count
	_motion(feedback)
	for item: Button in rebuilt:
		item.mouse_entered.emit()
	await process_frame
	verify(feedback.playback_count == before+1,"One pointer event cannot sound a rebuilt group of controls")
	await _wait_hover_window()
	var mouse_focus: Button = _button(container,feedback)
	_navigation(feedback)
	feedback._input(InputEventMouseButton.new())
	before = feedback.playback_count
	mouse_focus.focus_entered.emit()
	verify(feedback.playback_count == before,"Mouse-acquired focus cannot reuse a stale keyboard-navigation token")
	var native_button: Button = _button(container,feedback)
	native_button.position = Vector2(300,180)
	await process_frame
	before = feedback.playback_count
	_pointer_move(Vector2(320,200),Vector2(320,200))
	await process_frame
	verify(feedback.playback_count == before+1 and feedback.last_cue == "hover","Viewport input dispatch produces real hover acknowledgement")
	before = feedback.playback_count
	_pointer_button(Vector2(320,200),true)
	verify(native_button.button_pressed and feedback.playback_count == before+1 and feedback.last_cue == "press","Native mouse press reaches the attached button")
	_pointer_move(Vector2(450,200),Vector2(130,0))
	_pointer_button(Vector2(450,200),false)
	verify(feedback.playback_count == before+1,"Native drag-out release never plays activation feedback")
	_pointer_move(Vector2(320,200),Vector2(-130,0))
	await process_frame
	before = feedback.playback_count
	_pointer_button(Vector2(320,200),true)
	_pointer_button(Vector2(320,200),false)
	verify(feedback.playback_count == before+2 and feedback.last_cue == "release","Native press and release inside produces exactly one activation cue")
	for index: int in range(12):
		feedback.play_cue("record")
	verify(feedback.active_voice_count() == 4 and feedback.max_observed_voices == 4,"Rapid activation reuses or steals within the four-voice cap")
	verify(feedback.cache_build_count == 7,"Playback never regenerates cached PCM")
	before = feedback.playback_count
	settings.set_value("audio","ui_sounds_enabled",false)
	verify(feedback.active_voice_count() == 0 and not feedback.play_cue("apply") and feedback.playback_count == before,"Disabling UI sounds stops active voices and blocks new cues")
	settings.set_value("audio","ui_sounds_enabled",true)
	AudioServer.set_bus_mute(0,true)
	verify(not feedback.play_cue("growth") and feedback.playback_count == before,"Master mute gates feedback")
	AudioServer.set_bus_mute(0,false)
	settings.set_value("audio","master_volume",0.0)
	verify(not feedback.play_cue("error") and feedback.playback_count == before,"Zero master volume gates feedback")
	settings.set_value("audio","master_volume",0.5)
	AudioServer.set_bus_mute(AudioServer.get_bus_index("SFX"),true)
	verify(not feedback.play_cue("apply") and feedback.playback_count == before,"SFX mute gates feedback")
	AudioServer.set_bus_mute(AudioServer.get_bus_index("SFX"),false)
	verify(feedback.play_cue("apply") and feedback.last_cue == "apply","Re-enabling audio permits feedback without rebuilding")
	var voices: Array = feedback._voices.duplicate()
	feedback.queue_free()
	container.queue_free()
	await process_frame
	await process_frame
	verify(not is_instance_valid(feedback) and voices.all(func(voice): return not is_instance_valid(voice)),"Freeing the service releases every voice")
	settings.set_value("audio","ui_sounds_enabled",old_enabled)
	settings.set_value("audio","master_volume",old_volume)
	AudioServer.set_bus_mute(0,old_master_mute)
	AudioServer.set_bus_mute(AudioServer.get_bus_index("SFX"),old_sfx_mute)
	var evidence: Dictionary = {"checks_passed":passed,"checks_failed":failed,"sample_rate":22050,"max_voices":4,"hover_interval_ms":70,"routing":"SFX -> Master","cues":metrics,"listening_review":"not asserted; numerical PCM and interaction gates only"}
	var path: String = "user://qa_ui_feedback_verification.json"
	var file: FileAccess = FileAccess.open(path,FileAccess.WRITE)
	if file != null:
		file.store_string(JSON.stringify(evidence,"\t"))
		file.close()
	print("UI_FEEDBACK_TESTS %d passed %d failed" % [passed,failed])
	print("UI_FEEDBACK_EVIDENCE "+ProjectSettings.globalize_path(path))
	quit(1 if failed else 0)
