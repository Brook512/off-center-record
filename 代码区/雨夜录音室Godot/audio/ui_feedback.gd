extends Node
## Small, deterministic UI Foley. Register as UiFeedback after GameSettings.
## Playback acknowledgement is separate from domain-success cues such as apply.
const SAMPLE_RATE: int = 22050
const MAX_VOICES: int = 4
const HOVER_INTERVAL_MS: int = 70
const CUES: Dictionary = {
	"hover": {"seconds":0.024,"db":-25.0,"noise":0.94,"pitch":470.0,"decay":4.0,"seed":101},
	"press": {"seconds":0.036,"db":-20.0,"noise":0.55,"pitch":130.0,"decay":5.0,"seed":211},
	"release": {"seconds":0.044,"db":-22.0,"noise":0.82,"pitch":260.0,"decay":4.5,"seed":307},
	"apply": {"seconds":0.065,"db":-23.0,"noise":0.78,"pitch":320.0,"decay":5.0,"seed":401},
	"record": {"seconds":0.110,"db":-20.0,"noise":0.66,"pitch":95.0,"decay":5.5,"seed":503},
	"growth": {"seconds":0.140,"db":-22.0,"noise":0.91,"pitch":340.0,"decay":2.8,"seed":601},
	"error": {"seconds":0.065,"db":-22.0,"noise":0.42,"pitch":85.0,"decay":4.8,"seed":701},
}

# Diagnostics count accepted playback requests, never rejected input or redraws.
var playback_count: int = 0
var cue_counts: Dictionary = {}
var last_cue: String = ""
var attached_button_count: int = 0
var cache_build_count: int = 0
var max_observed_voices: int = 0
var _cache: Dictionary = {}
var _voices: Array[AudioStreamPlayer] = []
var _voice_orders: Array[int] = []
var _settings: Node
var _last_hover_ms: int = -100000
var _motion_serial: int = 0
var _navigation_serial: int = 0
var _last_hover_motion: int = -1
var _last_hover_navigation: int = -1
var _last_input_kind: String = ""
var _shutting_down: bool = false
var _shutdown_refs: Array[WeakRef] = []

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_settings = get_node_or_null("/root/GameSettings")
	if _settings != null and _settings.has_signal("setting_changed"):
		_settings.setting_changed.connect(_setting_changed)
	if AudioServer.get_bus_index("SFX") < 0:
		AudioServer.add_bus()
		AudioServer.set_bus_name(AudioServer.bus_count - 1,"SFX")
		AudioServer.set_bus_send(AudioServer.bus_count - 1,"Master")
	for name: String in CUES:
		_cache[name] = _synthesise(CUES[name])
		cache_build_count += 1
	for index: int in range(MAX_VOICES):
		var voice: AudioStreamPlayer = AudioStreamPlayer.new()
		voice.name = "UiVoice%d" % index
		voice.bus = "SFX"
		voice.max_polyphony = 1
		add_child(voice)
		_voices.append(voice)
		_voice_orders.append(0)

func _input(event: InputEvent) -> void:
	if event is InputEventMouseMotion:
		if not event.relative.is_zero_approx():
			_motion_serial += 1
			_last_input_kind = "pointer"
		return
	if event is InputEventMouseButton or event is InputEventScreenTouch:
		_last_input_kind = "pointer"
		return
	for action: String in ["ui_focus_next","ui_focus_prev","ui_left","ui_right","ui_up","ui_down"]:
		if event.is_action_pressed(action):
			_navigation_serial += 1
			_last_input_kind = "navigation"
			return

func attach_button(button: BaseButton) -> void:
	if not is_instance_valid(button) or button.get_meta("ui_feedback_owner",0) == get_instance_id():
		return
	button.set_meta("ui_feedback_owner",get_instance_id())
	button.set_meta("ui_feedback_hovered",false)
	button.set_meta("ui_feedback_mouse",false)
	button.set_meta("ui_feedback_focus",false)
	attached_button_count += 1
	# Recreated controls inherit the current input serial: appearing beneath a
	# stationary pointer, or receiving restored focus, does not make a sound.
	button.mouse_entered.connect(_mouse_entered.bind(button,_motion_serial))
	button.mouse_exited.connect(_hover_exited.bind(button,"mouse"))
	button.focus_entered.connect(_focus_entered.bind(button,_navigation_serial))
	button.focus_exited.connect(_hover_exited.bind(button,"focus"))
	button.button_down.connect(_button_cue.bind(button,"press"))
	# button_up also fires after dragging outside. Only pressed is activation.
	button.pressed.connect(_button_cue.bind(button,"release"))

func _button_enabled(button: BaseButton) -> bool:
	return is_instance_valid(button) and button.is_inside_tree() and button.is_visible_in_tree() and not button.disabled

func _button_cue(button: BaseButton, name: String) -> void:
	if _button_enabled(button):
		play_cue(name)

func _mouse_entered(button: BaseButton, attached_motion: int) -> void:
	button.set_meta("ui_feedback_mouse",true)
	# Godot updates mouse-over before Node._input sees the same MouseMotion.
	# Decide after dispatch so real entry is not mistaken for a static redraw.
	_try_mouse_hover.call_deferred(button,attached_motion)

func _try_mouse_hover(button: BaseButton, attached_motion: int) -> void:
	if not is_instance_valid(button) or not bool(button.get_meta("ui_feedback_mouse",false)):
		return
	if _motion_serial <= attached_motion or _motion_serial == _last_hover_motion:
		return
	if _hover(button):
		_last_hover_motion = _motion_serial

func _focus_entered(button: BaseButton, attached_navigation: int) -> void:
	button.set_meta("ui_feedback_focus",true)
	if _last_input_kind != "navigation" or _navigation_serial <= attached_navigation or _navigation_serial == _last_hover_navigation:
		return
	if _hover(button):
		_last_hover_navigation = _navigation_serial

func _hover(button: BaseButton) -> bool:
	if not _button_enabled(button) or bool(button.get_meta("ui_feedback_hovered",false)):
		return false
	if not play_cue("hover"):
		return false
	button.set_meta("ui_feedback_hovered",true)
	return true

func _hover_exited(button: BaseButton, source: String) -> void:
	button.set_meta("ui_feedback_" + source,false)
	if not bool(button.get_meta("ui_feedback_mouse",false)) and not bool(button.get_meta("ui_feedback_focus",false)):
		button.set_meta("ui_feedback_hovered",false)

func _allowed() -> bool:
	if _shutting_down or _voices.is_empty() or not is_inside_tree():
		return false
	if is_instance_valid(_settings):
		if not bool(_settings.get_value("audio","ui_sounds_enabled",true)):
			return false
		if float(_settings.get_value("audio","master_volume",0.5)) <= 0.0:
			return false
	var master: int = AudioServer.get_bus_index("Master")
	var sfx: int = AudioServer.get_bus_index("SFX")
	return master >= 0 and sfx >= 0 and not AudioServer.is_bus_mute(master) and not AudioServer.is_bus_mute(sfx)

func play_cue(name: String) -> bool:
	if not _cache.has(name) or not _allowed():
		return false
	var now: int = Time.get_ticks_msec()
	if name == "hover" and now - _last_hover_ms < HOVER_INTERVAL_MS:
		return false
	var slot: int = 0
	for index: int in range(_voices.size()):
		if not _voices[index].playing:
			slot = index
			break
		if _voice_orders[index] < _voice_orders[slot]:
			slot = index
	var voice: AudioStreamPlayer = _voices[slot]
	voice.stop()
	voice.stream = _cache[name]
	voice.volume_db = float(CUES[name].db)
	voice.play()
	playback_count += 1
	_voice_orders[slot] = playback_count
	cue_counts[name] = int(cue_counts.get(name,0)) + 1
	last_cue = name
	if name == "hover":
		_last_hover_ms = now
	max_observed_voices = maxi(max_observed_voices,active_voice_count())
	return true

func active_voice_count() -> int:
	var result: int = 0
	for voice: AudioStreamPlayer in _voices:
		if voice.playing:
			result += 1
	return result

func _setting_changed(section: String, key: String, _value: Variant) -> void:
	if section == "audio" and key in ["ui_sounds_enabled","master_volume"] and not _allowed():
		_stop_all()

func _stop_all() -> void:
	for voice: AudioStreamPlayer in _voices:
		voice.stop()

func begin_shutdown() -> Array[WeakRef]:
	if _shutting_down:
		return _shutdown_refs
	_shutting_down = true
	for voice: AudioStreamPlayer in _voices:
		if voice.has_stream_playback():
			_shutdown_refs.append(weakref(voice.get_stream_playback()))
		if voice.stream != null:
			_shutdown_refs.append(weakref(voice.stream))
		voice.stop()
		voice.stream = null
	# Cached WAVs are deliberately retained during play, but must not make
	# terminal drainage look incomplete after their last voice has retired.
	_cache.clear()
	return _shutdown_refs

func _synthesise(spec: Dictionary) -> AudioStreamWAV:
	var seconds: float = float(spec.seconds)
	var frames: int = roundi(seconds * SAMPLE_RATE)
	var bytes: PackedByteArray = PackedByteArray()
	bytes.resize(frames * 2)
	var noise_state: int = int(spec.seed)
	var previous: float = 0.0
	var soft: float = 0.0
	for index: int in range(frames):
		# A local integer sequence avoids consuming gameplay or global RNG state.
		noise_state = (noise_state * 48271) % 2147483647
		var noise: float = float(noise_state) / 1073741823.5 - 1.0
		soft = soft * 0.70 + noise * 0.30
		var paper: float = soft * 0.80 + (noise - previous) * 0.14
		previous = noise
		var time: float = float(index) / SAMPLE_RATE
		var ratio: float = time / seconds
		var envelope: float = minf(time / 0.002,1.0) * clampf((seconds-time)/0.008,0.0,1.0) * exp(-float(spec.decay)*ratio)
		var body: float = sin(TAU * float(spec.pitch) * time * (1.0 - ratio * 0.28)) * exp(-ratio * 8.0)
		var sample: float = (paper * float(spec.noise) + body * (1.0-float(spec.noise))) * envelope * 0.60
		if index == 0 or index == frames - 1:
			sample = 0.0
		bytes.encode_s16(index*2,roundi(clampf(sample,-0.45,0.45)*32767.0))
	var stream: AudioStreamWAV = AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = SAMPLE_RATE
	stream.stereo = false
	stream.loop_mode = AudioStreamWAV.LOOP_DISABLED
	stream.data = bytes
	return stream

func _exit_tree() -> void:
	_stop_all()
