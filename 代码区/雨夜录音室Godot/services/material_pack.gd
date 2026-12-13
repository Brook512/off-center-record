extends RefCounted
## 材料包读取器：只解析结构与解析路径，不含任何渲染逻辑。
## 与网页端 dist/material-pack.js 一一对应；两端同源的是文件与参数，不是渲染代码。

const SCHEMA: String = "rainy-workbench-skin/v1"
const PACK_ID: String = "off-center-record/material-pack/v1"

var root: String = ""
var app_root: String = ""
var pack: Dictionary = {}
var error: String = ""

func open(pack_root: String, application_root: String) -> bool:
	root = _normalize(pack_root)
	app_root = _normalize(application_root)
	var path: String = root.path_join("package.json")
	if not FileAccess.file_exists(path):
		error = "材料包读取失败：找不到 " + path
		return false
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if not (parsed is Dictionary):
		error = "材料包不是合法 JSON 对象"
		return false
	pack = parsed
	if str(pack.get("schema", "")) != SCHEMA:
		error = "材料包 schema 不兼容：" + str(pack.get("schema", ""))
		return false
	if str(pack.get("package", "")) != PACK_ID:
		error = "这不是材料包文件：" + str(pack.get("package", ""))
		return false
	return true

func _normalize(value: String) -> String:
	var out: String = value
	while out.length() > 1 and out.ends_with("/"):
		out = out.substr(0, out.length() - 1)
	return out

## 场景用到的全部资源路径；maps.base 是包内相对路径，maps.root 是仓库内路径（给工具用）。
func scene_resources(scene_id: String) -> Dictionary:
	var scenes: Dictionary = _dict(pack.get("scene"))
	if not scenes.has(scene_id):
		return {}
	var scene: Dictionary = _dict(scenes[scene_id])
	var maps: Dictionary = _dict(scene.get("maps"))
	var dir: String = str(maps.get("base", "maps/" + scene_id))
	var targets: Dictionary = {}
	for key: String in ["control", "depth", "glass", "flow", "lampmap"]:
		if maps.has(key):
			targets[key] = root.path_join(dir.path_join(str(maps[key])))
	var noise: Dictionary = _dict(_dict(pack.get("fx")).get("sharedNoise"))
	var noise_path: String = ""
	if noise.has("src"):
		noise_path = root.path_join(str(noise["src"]).trim_prefix("./"))
	return {"scene": scene, "maps": targets, "noise": noise_path}

## 固有层贴图在网页端站点里的路径；材料包按路径引用网页端现有素材，不复制。
func plate_path(scene: Dictionary, plate_id: String) -> String:
	var plates: Dictionary = _dict(scene.get("plates"))
	if not plates.has(plate_id):
		return ""
	var plate: Dictionary = _dict(plates[plate_id])
	var src: String = str(plate.get("src", ""))
	if src.is_empty():
		return ""
	return app_root.path_join(src.trim_prefix("./"))

func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}

func load_image(path: String) -> Image:
	if path.is_empty() or not FileAccess.file_exists(path):
		return null
	var image: Image = Image.new()
	if image.load(path) != OK:
		return null
	return image

static func hex_to_vec3(hex: String) -> Vector3:
	var value: String = hex.trim_prefix("#")
	if value.length() < 6:
		return Vector3.ONE
	return Vector3(
		float(value.substr(0, 2).hex_to_int()) / 255.0,
		float(value.substr(2, 2).hex_to_int()) / 255.0,
		float(value.substr(4, 2).hex_to_int()) / 255.0)
