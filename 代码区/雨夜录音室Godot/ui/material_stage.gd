extends Control
## 场景舞台：固有层（远 / 中 / 近）+ 数据图驱动的动态层（材质 / 光照 / 雨 / 玻璃）。
## 固有层用贴图节点；动态层在 SubViewport 里按预乘 alpha 叠加后贴回舞台，
## 因此 QA 读回的正是屏幕上显示的那一层，而不是另算一遍。

const Reader := preload("res://services/material_pack.gd")
const BlitShader := preload("res://shaders/scene_blit.gdshader")
const MaterialShader := preload("res://shaders/scene_material.gdshader")
const LightShader := preload("res://shaders/scene_light.gdshader")
const RainShader := preload("res://shaders/scene_rain.gdshader")
const GlassShader := preload("res://shaders/scene_glass.gdshader")

const LAYERS: Array[String] = ["material", "light", "rain", "glass"]
const TIER_QUALITY: Dictionary = {"high": 0.0, "mid": 1.0, "low": 2.0}

var reader: Reader = null
var scene_id: String = "rain-night-walk"
var scene: Dictionary = {}
var canvas: Vector2 = Vector2(1672.0, 941.0)
var images: Dictionary = {}
var textures: Dictionary = {}
var materials: Dictionary = {}
var passes: Dictionary = {}
var layers: Dictionary = {"material": true, "light": true, "rain": true, "glass": true}
var params: Dictionary = {}
var material_data: Array[Vector4] = []
var tier: String = "high"
var seed_value: float = 0.0
var frozen_time: Variant = null
var time: float = 0.0
var parallax_enabled: bool = false
var parallax: Vector2 = Vector2.ZERO
var view: Vector2 = Vector2.ZERO
var lamp_pos: Vector2 = Vector2.ZERO
var lamp_color: Vector3 = Vector3.ONE
var far_plate: TextureRect = null
var mid_plate: TextureRect = null
var near_plate: TextureRect = null
var overlay: TextureRect = null
var viewport: SubViewport = null
var ready_ok: bool = false
var error: String = ""

func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}

func build(pack_reader: Reader, id: String) -> bool:
	reader = pack_reader
	scene_id = id
	var resources: Dictionary = reader.scene_resources(id)
	if resources.is_empty():
		error = "材料包没有场景：" + id
		return false
	scene = _dict(resources["scene"])
	var declared: Variant = scene.get("canvas")
	if declared is Array and declared.size() >= 2:
		canvas = Vector2(float(declared[0]), float(declared[1]))
	var maps: Dictionary = _dict(resources["maps"])
	for key: String in ["control", "depth", "glass", "flow", "lampmap"]:
		if not maps.has(key):
			error = "材料包缺少数据图：" + key
			return false
		var image: Image = reader.load_image(str(maps[key]))
		if image == null:
			error = "数据图读取失败：" + str(maps[key])
			return false
		images[key] = image
		textures[key] = ImageTexture.create_from_image(image)
	var noise_image: Image = reader.load_image(str(resources["noise"]))
	if noise_image == null:
		error = "共享噪声图读取失败：" + str(resources["noise"])
		return false
	noise_image.generate_mipmaps()
	images["noise"] = noise_image
	textures["noise"] = ImageTexture.create_from_image(noise_image)
	_setup_params()
	_build_nodes()
	ready_ok = true
	sync()
	return true

func _setup_params() -> void:
	var lamp: Dictionary = {}
	var lamps: Variant = scene.get("lamps")
	if lamps is Array:
		for item: Variant in lamps:
			var candidate: Dictionary = _dict(item)
			if str(candidate.get("role", "")) == "lamp":
				lamp = candidate
				break
	var pos: Variant = lamp.get("pos")
	if pos is Array and pos.size() >= 2:
		lamp_pos = Vector2(float(pos[0]), float(pos[1]))
	lamp_color = Reader.hex_to_vec3(str(lamp.get("color", "#ffffff")))
	var fx: Dictionary = _dict(reader.pack.get("fx"))
	var wick: Dictionary = _dict(_dict(fx.get("lamp-wick")).get("noise"))
	var light: Dictionary = _dict(scene.get("light"))
	var rain: Dictionary = _dict(scene.get("rain"))
	params = {
		"lampIntensity": float(lamp.get("intensity", 1.0)),
		"lampCone": float(lamp.get("cone", 35.0)),
		"lampFlicker": float(lamp.get("flicker", 0.0)),
		"wickAmp": float(wick.get("amp", 0.08)),
		"wickSpike": float(wick.get("spikeThreshold", 0.92)),
		"lampmapGain": float(light.get("lampmapGain", 1.0)),
		"coneGain": float(light.get("coneGain", 0.85)),
		"haloGain": float(light.get("haloGain", 0.30)),
		"haloFalloff": float(light.get("haloFalloff", 130.0)),
		"rainDensity": float(rain.get("density", 0.6)),
		"rainSpeed": float(rain.get("fallSpeed", 1.0)),
		"rainMaxOpacity": float(rain.get("maxOpacity", 0.55)),
		"parallaxRange": 16.0,
	}
	material_data.clear()
	var pack_materials: Dictionary = _dict(reader.pack.get("material"))
	var zone_material: Dictionary = _dict(scene.get("zoneMaterial"))
	for zone: int in range(5):
		var entry: Dictionary = _dict(pack_materials.get(str(zone_material.get(str(zone), ""))))
		if entry.is_empty():
			entry = _dict(pack_materials.get("paper"))
		material_data.append(Vector4(
			float(entry.get("roughness", 0.85)),
			float(entry.get("specular", 0.12)),
			float(entry.get("normalStrength", 0.4)),
			float(entry.get("fresnel", 0.05))))

func _shader_for(name: String) -> Shader:
	if name == "material":
		return MaterialShader
	if name == "light":
		return LightShader
	if name == "rain":
		return RainShader
	return GlassShader

func _plate(id: String) -> TextureRect:
	var node: TextureRect = TextureRect.new()
	node.name = "Plate_" + id
	node.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	node.stretch_mode = TextureRect.STRETCH_SCALE
	node.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	node.position = Vector2.ZERO
	node.size = canvas
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var image: Image = reader.load_image(reader.plate_path(scene, id))
	if image != null:
		node.texture = ImageTexture.create_from_image(image)
		images["plate_" + id] = image
	else:
		node.visible = false
	add_child(node)
	return node

func _build_nodes() -> void:
	position = Vector2.ZERO
	size = canvas
	clip_contents = true
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	far_plate = _plate("far")
	mid_plate = _plate("mid")
	viewport = SubViewport.new()
	viewport.name = "DynamicViewport"
	viewport.size = Vector2i(int(canvas.x), int(canvas.y))
	viewport.transparent_bg = true
	viewport.disable_3d = true
	viewport.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	add_child(viewport)
	for name: String in LAYERS:
		var rect: ColorRect = ColorRect.new()
		rect.name = "Pass_" + name
		rect.position = Vector2.ZERO
		rect.size = canvas
		rect.color = Color(0.0, 0.0, 0.0, 0.0)
		rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var material: ShaderMaterial = ShaderMaterial.new()
		material.shader = _shader_for(name)
		rect.material = material
		viewport.add_child(rect)
		materials[name] = material
		passes[name] = rect
	overlay = TextureRect.new()
	overlay.name = "DynamicLayers"
	overlay.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	overlay.stretch_mode = TextureRect.STRETCH_SCALE
	overlay.texture = viewport.get_texture()
	overlay.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	overlay.position = Vector2.ZERO
	overlay.size = canvas
	overlay.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var blit: ShaderMaterial = ShaderMaterial.new()
	blit.shader = BlitShader
	overlay.material = blit
	add_child(overlay)
	near_plate = _plate("near")

func sync() -> void:
	if not ready_ok:
		return
	var lamp_pos3: Vector3 = Vector3(lamp_pos.x, lamp_pos.y, float(params["lampIntensity"]))
	var lamp_on: float = 1.0 if float(params["lampIntensity"]) > 0.0 else 0.0
	for name: String in LAYERS:
		var material: ShaderMaterial = materials[name]
		material.set_shader_parameter("u_canvas", canvas)
		material.set_shader_parameter("u_time", time)
		material.set_shader_parameter("u_seed", seed_value)
		material.set_shader_parameter("u_quality", float(TIER_QUALITY[tier]))
		material.set_shader_parameter("u_lampOn", lamp_on)
		material.set_shader_parameter("u_lampPos", lamp_pos3)
		material.set_shader_parameter("u_lampColor", lamp_color)
		material.set_shader_parameter("u_view", view)
		if name == "material":
			material.set_shader_parameter("u_control", textures["control"])
			material.set_shader_parameter("u_noise", textures["noise"])
			for zone: int in range(5):
				material.set_shader_parameter("u_mat" + str(zone), material_data[zone])
		elif name == "light":
			material.set_shader_parameter("u_lampmap", textures["lampmap"])
			material.set_shader_parameter("u_noise", textures["noise"])
			material.set_shader_parameter("u_lampCone", float(params["lampCone"]))
			material.set_shader_parameter("u_lampFlicker", float(params["lampFlicker"]))
			material.set_shader_parameter("u_wickAmp", float(params["wickAmp"]))
			material.set_shader_parameter("u_wickSpike", float(params["wickSpike"]))
			material.set_shader_parameter("u_lampmapGain", float(params["lampmapGain"]))
			material.set_shader_parameter("u_coneGain", float(params["coneGain"]))
			material.set_shader_parameter("u_haloGain", float(params["haloGain"]))
			material.set_shader_parameter("u_haloFalloff", float(params["haloFalloff"]))
		elif name == "rain":
			material.set_shader_parameter("u_control", textures["control"])
			material.set_shader_parameter("u_depth", textures["depth"])
			material.set_shader_parameter("u_flow", textures["flow"])
			material.set_shader_parameter("u_noise", textures["noise"])
			var direction: Variant = _dict(scene.get("rain")).get("direction")
			if direction is Array and direction.size() >= 2:
				material.set_shader_parameter("u_rainDir", Vector2(float(direction[0]), float(direction[1])))
			material.set_shader_parameter("u_rainDensity", float(params["rainDensity"]))
			material.set_shader_parameter("u_rainSpeed", float(params["rainSpeed"]))
			material.set_shader_parameter("u_rainMaxOpacity", float(params["rainMaxOpacity"]))
		elif name == "glass":
			material.set_shader_parameter("u_glass", textures["glass"])
			material.set_shader_parameter("u_noise", textures["noise"])

func set_layer(name: String, enabled: bool) -> void:
	layers[name] = enabled
	if passes.has(name):
		passes[name].visible = enabled

func set_param(name: String, value: float) -> void:
	params[name] = value
	sync()

func set_tier(value: String) -> void:
	if TIER_QUALITY.has(value):
		tier = value
		sync()

func set_seed(value: float) -> void:
	seed_value = value
	sync()

func set_frozen_time(value: Variant) -> void:
	frozen_time = value
	if value != null:
		time = float(value)
	sync()

func set_parallax(x: float, y: float) -> void:
	parallax = Vector2(clampf(x, -1.0, 1.0), clampf(y, -1.0, 1.0))
	apply_parallax()

func set_parallax_enabled(enabled: bool) -> void:
	parallax_enabled = enabled
	if not parallax_enabled:
		parallax = Vector2.ZERO
	apply_parallax()

func _plate_parallax(id: String, fallback: float) -> float:
	var plate: Dictionary = _dict(_dict(scene.get("plates")).get(id))
	var value: Variant = plate.get("parallax")
	if value == null:
		return fallback
	return float(value)

func apply_parallax() -> void:
	if not ready_ok:
		return
	var range_px: float = float(params["parallaxRange"])
	var far_offset: Vector2 = -parallax * range_px * _plate_parallax("far", 0.15)
	var mid_offset: Vector2 = -parallax * range_px * _plate_parallax("mid", 0.45)
	var near_offset: Vector2 = -parallax * range_px * _plate_parallax("near", 1.0)
	far_plate.position = far_offset
	mid_plate.position = mid_offset
	overlay.position = far_offset
	near_plate.position = near_offset
	near_plate.pivot_offset = canvas * 0.5
	near_plate.scale = Vector2(1.02, 1.02) if parallax_enabled else Vector2.ONE
	view = far_offset
	sync()

func capture() -> Image:
	return viewport.get_texture().get_image()

func debug_state() -> Dictionary:
	return {
		"scene": scene_id,
		"canvas": [canvas.x, canvas.y],
		"tier": tier,
		"seed": seed_value,
		"time": time,
		"frozen": frozen_time != null,
		"layers": layers,
		"params": params,
		"lamp_pos": [lamp_pos.x, lamp_pos.y],
		"lamp_color": [lamp_color.x, lamp_color.y, lamp_color.z],
		"viewport": [viewport.size.x, viewport.size.y],
		"plates": {
			"far": far_plate != null and far_plate.visible,
			"mid": mid_plate != null and mid_plate.visible,
			"near": near_plate != null and near_plate.visible,
		},
	}

func _process(delta: float) -> void:
	if ready_ok and frozen_time == null:
		time += delta
		sync()
