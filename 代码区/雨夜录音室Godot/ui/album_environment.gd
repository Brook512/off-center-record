class_name AlbumEnvironment
extends Control
## Per-album generated room plates with one approved, local ambient system.
## Everything is behind gameplay; no score, melody or predicted reward drives it.

static var _registry: Dictionary = {}
var song_id: String = ""
var definition: Dictionary = {}
var ambient_time: float = 0.0
var suspended: bool = false
var reduced_motion: bool = false
var _focused: bool = true
var _strength: float = 1.0
var _materials: Array[ShaderMaterial] = []
var _rotors: Array[Dictionary] = []
var _legacy_fallback: bool = false

static func registry() -> Dictionary:
	if _registry.is_empty():
		var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://content/album_environments.json"))
		if parsed is Dictionary: _registry = parsed
	return _registry

static func create(parent: Control, album_id: String) -> AlbumEnvironment:
	var environment: AlbumEnvironment = AlbumEnvironment.new()
	environment.name = "AlbumEnvironment"
	environment.song_id = album_id
	var themes: Dictionary = registry().get("themes",{})
	environment._legacy_fallback = not themes.has(album_id)
	environment.definition = themes.get(album_id,themes.get("rain-night-walk",{})).duplicate(true)
	parent.add_child(environment)
	return environment

func _ready() -> void:
	position = Vector2.ZERO
	size = Vector2(1920,1080)
	clip_contents = true
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	reduced_motion = bool(GameSettings.get_value("accessibility","reduced_motion",false))
	_strength = 0.0 if reduced_motion or _legacy_fallback else 1.0
	_build()
	GameSettings.setting_changed.connect(_on_setting_changed)
	_sync_visuals()

func _texture(path: String) -> Texture2D:
	if not ResourceLoader.exists(path):
		push_error("Album environment texture missing: " + path)
		return null
	return load(path) as Texture2D

func _image(path: String, at: Vector2, dimensions: Vector2) -> TextureRect:
	var node: TextureRect = TextureRect.new()
	node.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	node.texture = _texture(path)
	node.position = at
	node.size = dimensions
	node.stretch_mode = TextureRect.STRETCH_SCALE
	node.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(node)
	# Texture assignment can raise Control's minimum size before expansion mode
	# changes. Reapply the explicit size after entering the tree as well.
	node.size = dimensions
	return node

func _build() -> void:
	if definition.is_empty(): return
	# Native 2172 x 724 plates are cropped by the viewport, never stretched to 1080p.
	var far: TextureRect = _image(str(definition.far),Vector2(-126,0),Vector2(2172,724))
	far.name = "AlbumFarPlate"
	var effect: Dictionary = definition.get("surface",{})
	if not effect.is_empty() and not _legacy_fallback:
		var material: ShaderMaterial = ShaderMaterial.new()
		material.shader = load("res://shaders/album_surface.gdshader")
		material.set_shader_parameter("effect_kind",int(effect.get("kind",0)))
		material.set_shader_parameter("amplitude_px",float(effect.get("amplitude_px",0.6)))
		material.set_shader_parameter("period",float(effect.get("period",15.0)))
		material.set_shader_parameter("reflection_gain",float(effect.get("reflection_gain",0.0)))
		material.set_shader_parameter("rain_density",float(effect.get("rain_density",0.15)))
		var zones: Array = effect.get("zones",[])
		for index: int in range(mini(zones.size(),4)):
			var r: Array = zones[index]
			material.set_shader_parameter("zone"+str(index),Vector4(float(r[0]),float(r[1]),float(r[2]),float(r[3])))
		far.material = material
		_materials.append(material)
	# The shared desk is a separate full-resolution foreground with per-room material tint.
	var desk: TextureRect = _image("res://assets/ui-kit/scenes/desk-foreground.png",Vector2(-126,580),Vector2(2172,724))
	desk.name = "AlbumDesk"
	desk.modulate = Color(str(definition.get("desk_tint","ffffff")))
	for motion: Dictionary in definition.get("motion",[]):
		_add_motion(motion)

func _add_motion(info: Dictionary) -> void:
	var source: Array = info.size
	var bbox: Array = info.bbox
	var display: Array = info.visible_box
	var ratio: float = float(display[2]) / (float(bbox[2])-float(bbox[0]))
	var dimensions: Vector2 = Vector2(float(source[0]),float(source[1]))*ratio
	var flipped: bool = bool(info.get("flip_h",false))
	var visible_left: float = float(source[0])-float(bbox[2]) if flipped else float(bbox[0])
	var at: Vector2 = Vector2(float(display[0]),float(display[1]))-Vector2(visible_left,float(bbox[1]))*ratio
	var node: TextureRect = _image(str(info.texture),at,dimensions)
	node.name = "Ambient_"+str(info.get("id","object"))
	node.flip_h = flipped
	var style: String = str(info.get("kind","fabric"))
	if style == "rotate":
		var pivot: Array = info.get("pivot_uv",[0.0,0.0])
		node.pivot_offset = Vector2(float(pivot[0])*dimensions.x,float(pivot[1])*dimensions.y)
		_rotors.append({"node":node,"angle":float(info.get("angle_degrees",0.6)),"period":float(info.get("period",10.0)),"phase":float(info.get("phase",0.0))})
	else:
		var material: ShaderMaterial = ShaderMaterial.new()
		material.shader = load("res://shaders/album_fabric.gdshader")
		material.set_shader_parameter("amplitude_uv",float(info.get("amplitude_px",2.0))/dimensions.x)
		material.set_shader_parameter("fixed_until",float(info.get("fixed_until",0.1)))
		material.set_shader_parameter("lower_edge",float(info.get("lower_edge",0.9)))
		material.set_shader_parameter("period",float(info.get("period",12.0)))
		material.set_shader_parameter("phase_offset",float(info.get("phase",0.0)))
		node.material = material
		_materials.append(material)

func set_suspended(value: bool) -> void:
	suspended = value

func set_reduced_motion(value: bool) -> void:
	reduced_motion = value

func _on_setting_changed(section: String, key: String, value: Variant) -> void:
	if section == "accessibility" and key == "reduced_motion": set_reduced_motion(bool(value))

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_FOCUS_OUT: _focused = false
	elif what == NOTIFICATION_APPLICATION_FOCUS_IN: _focused = true

func _process(delta: float) -> void:
	var target: float = 0.0 if reduced_motion or _legacy_fallback else 1.0
	_strength = move_toward(_strength,target,maxf(delta,0.0)*6.0)
	if not suspended and _focused and not reduced_motion and not _legacy_fallback:
		ambient_time += minf(maxf(delta,0.0),0.1)
	_sync_visuals()

func _sync_visuals() -> void:
	for material: ShaderMaterial in _materials:
		material.set_shader_parameter("ambient_time",ambient_time)
		material.set_shader_parameter("strength",_strength)
	for rotor: Dictionary in _rotors:
		var node: TextureRect = rotor.node
		if is_instance_valid(node):
			var phase: float = ambient_time*TAU/float(rotor.period)+float(rotor.phase)
			node.rotation = deg_to_rad(float(rotor.angle))*sin(phase)*_strength

func debug_state() -> Dictionary:
	return {"song_id":song_id,"ambient_time":ambient_time,"suspended":suspended,"reduced_motion":reduced_motion,"focused":_focused,"strength":_strength,"materials":_materials.size(),"rotors":_rotors.size(),"legacy_static":_legacy_fallback}

func set_qa_time(value: float) -> void:
	# Deterministic visual capture without waiting for a full ambient cycle.
	if not "--qa" in OS.get_cmdline_user_args(): return
	ambient_time = maxf(value,0.0)
	_sync_visuals()
