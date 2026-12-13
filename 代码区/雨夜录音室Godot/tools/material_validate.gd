extends RefCounted
## 材料包校验器：规则与 资源区/美术/材料包-v1/tools/validate-package.ps1 逐条对应，
## 目的是两端跑出同一份 OK / WARN / FAIL 计数。

const FITS: Array[String] = ["cover", "contain", "repeat", "stretch"]

var lines: Array[String] = []
var ok_count: int = 0
var warn_count: int = 0
var fail_count: int = 0

func add(level: String, code: String, message: String) -> void:
	lines.append("[" + level + "] " + code + " - " + message)
	if level == "OK":
		ok_count += 1
	elif level == "WARN":
		warn_count += 1
	else:
		fail_count += 1

func _num(value: Variant) -> float:
	if value is float:
		return value
	if value is int:
		return float(value)
	return NAN

func _in_range(value: Variant, lo: float, hi: float) -> bool:
	var d: float = _num(value)
	return not is_nan(d) and d >= lo and d <= hi

func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}

func _join(items: Array) -> String:
	var parts: PackedStringArray = PackedStringArray()
	for item: Variant in items:
		parts.append(str(item))
	return ",".join(parts)

func _join_path(base_dir: String, relative: String) -> String:
	return base_dir.path_join(relative.trim_prefix("./"))

func _image_size(path: String) -> Vector2i:
	var image: Image = Image.new()
	if image.load(path) != OK:
		return Vector2i(-1, -1)
	return Vector2i(image.get_width(), image.get_height())

func _file_size(path: String) -> int:
	var file: FileAccess = FileAccess.open(path, FileAccess.READ)
	if file == null:
		return -1
	return int(file.get_length())

func summary() -> Dictionary:
	return {"ok": ok_count, "warn": warn_count, "fail": fail_count}

func run(pack_path: String, repo_root: String, web_skin_path: String) -> bool:
	lines.clear()
	ok_count = 0
	warn_count = 0
	fail_count = 0
	if not FileAccess.file_exists(pack_path):
		add("FAIL", "package", "文件不存在: " + pack_path)
		return false
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(pack_path))
	if not (parsed is Dictionary):
		add("FAIL", "package", "JSON 解析失败")
		return false
	var pkg: Dictionary = parsed

	if str(pkg.get("schema", "")) == "rainy-workbench-skin/v1":
		add("OK", "schema", "schema = rainy-workbench-skin/v1")
	else:
		add("FAIL", "schema", "schema 不是 rainy-workbench-skin/v1: " + str(pkg.get("schema", "")))

	if str(pkg.get("package", "")) != "":
		add("OK", "package", str(pkg["package"]))
	else:
		add("FAIL", "package", "缺少 package 字段")

	var resolution: Dictionary = _dict(pkg.get("resolution"))
	var design: Variant = resolution.get("design")
	var width: int = 0
	var height: int = 0
	if design is Array and design.size() >= 2:
		width = int(design[0])
		height = int(design[1])
		if width > 0 and height > 0:
			add("OK", "resolution.design", str(width) + "x" + str(height))
		else:
			add("FAIL", "resolution.design", "分辨率必须为正整数")
	else:
		add("FAIL", "resolution.design", "缺少 resolution.design")

	var source_root_text: String = str(pkg.get("sourceRoot", ""))
	var src_root: String = repo_root.path_join(source_root_text)
	if DirAccess.dir_exists_absolute(src_root):
		add("OK", "sourceRoot", source_root_text)
	else:
		add("FAIL", "sourceRoot", "目录不存在: " + source_root_text)

	var layers: Dictionary = _dict(pkg.get("layers"))
	var layer_names: Array = layers.keys()
	add("OK", "layers.count", "图层数 " + str(layer_names.size()))

	if FileAccess.file_exists(web_skin_path):
		var web_parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(web_skin_path))
		var web_names: Array = _dict(_dict(web_parsed).get("layers")).keys()
		var missing: Array = []
		for name: Variant in web_names:
			if not layer_names.has(name):
				missing.append(name)
		var extra: Array = []
		for name: Variant in layer_names:
			if not web_names.has(name):
				extra.append(name)
		if missing.is_empty() and extra.is_empty():
			add("OK", "layers.ids", "图层 id 集合与网页端皮肤一致")
		else:
			add("FAIL", "layers.ids", "与网页端不一致；缺少: " + _join(missing) + "；多出: " + _join(extra))
	else:
		add("WARN", "layers.ids", "未找到网页端皮肤，跳过 id 集合比对")

	var total_bytes: int = 0
	for id: Variant in layer_names:
		var layer: Dictionary = _dict(layers[id])
		var code: String = "layer." + str(id)
		var src: String = str(layer.get("src", ""))
		if src.is_empty():
			add("FAIL", code, "缺少 src")
			continue
		var ok: bool = true
		if not FITS.has(str(layer.get("fit", ""))):
			add("FAIL", code, "fit 非法: " + str(layer.get("fit", "")))
			ok = false
		if not _in_range(layer.get("opacity"), 0.0, 1.0):
			add("FAIL", code, "opacity 超出 0-1: " + str(layer.get("opacity")))
			ok = false
		if not _in_range(layer.get("tileSize"), 64.0, 2048.0):
			add("FAIL", code, "tileSize 超出 64-2048: " + str(layer.get("tileSize")))
			ok = false
		var full: String = _join_path(src_root, src)
		if not FileAccess.file_exists(full):
			add("FAIL", code, "src 不存在: " + src)
			continue
		var length: int = _file_size(full)
		total_bytes += length
		if length > 8388608:
			add("FAIL", code, "单图超过 8 MiB: " + str(length))
			ok = false
		var size: Vector2i = _image_size(full)
		if size.x < 0:
			add("FAIL", code, "src 不是可读图片")
			continue
		if ok:
			add("OK", code, src + " " + str(size.x) + "x" + str(size.y) + " " + str(length) + "B")

	var total_mib: float = round(float(total_bytes) / 1048576.0 * 100.0) / 100.0
	var embedding: String = str(pkg.get("embedding", ""))
	if embedding == "inline":
		if total_bytes > 33554432:
			add("FAIL", "layers.total", "内嵌整套超过 32 MiB: " + str(total_mib) + " MiB")
		else:
			add("OK", "layers.total", "内嵌整套 " + str(total_mib) + " MiB")
	elif embedding == "path":
		add("OK", "layers.total", "按路径引用，合计 " + str(total_mib) + " MiB；32 MiB 上限只约束内嵌皮肤，此处不适用")
	else:
		add("FAIL", "layers.total", "缺少 embedding 字段（path 或 inline）: " + embedding)

	var scenes: Dictionary = _dict(pkg.get("scene"))
	var materials: Dictionary = _dict(pkg.get("material"))
	var material_names: Array = materials.keys()
	var color_pattern: RegEx = RegEx.new()
	color_pattern.compile("^#[0-9A-Fa-f]{6}$")

	for sid: Variant in scenes.keys():
		var scene: Dictionary = _dict(scenes[sid])
		var prefix: String = "scene." + str(sid)
		var canvas_value: Variant = scene.get("canvas")
		if canvas_value is Array and canvas_value.size() >= 2 and int(canvas_value[0]) == width and int(canvas_value[1]) == height:
			add("OK", prefix + ".canvas", str(width) + "x" + str(height))
		else:
			add("FAIL", prefix + ".canvas", "canvas 与 resolution.design 不一致")

		var plates: Dictionary = _dict(scene.get("plates"))
		for plate_id: Variant in plates.keys():
			var plate: Dictionary = _dict(plates[plate_id])
			var code: String = prefix + ".plate." + str(plate_id)
			var src_value: Variant = plate.get("src")
			if src_value == null:
				if plate.has("note"):
					add("WARN", code, "该层当前为空（已写 note）")
				else:
					add("FAIL", code, "src 为空且没有 note")
				continue
			var src: String = str(src_value)
			var full: String = _join_path(src_root, src)
			if not FileAccess.file_exists(full):
				add("FAIL", code, "src 不存在: " + src)
				continue
			var size: Vector2i = _image_size(full)
			if size.x < 0:
				add("FAIL", code, "src 不是可读图片")
			elif size.x != width or size.y != height:
				add("FAIL", code, "尺寸 " + str(size.x) + "x" + str(size.y) + " 与 canvas 不一致；必须同构图、不 trim")
			else:
				add("OK", code, src + " " + str(size.x) + "x" + str(size.y))

		var maps: Dictionary = _dict(scene.get("maps"))
		var map_root: String = repo_root.path_join(str(maps.get("root", "")))
		for key: String in ["control", "depth", "glass", "flow", "lampmap"]:
			var code: String = prefix + ".map." + key
			var file_name: String = str(maps.get(key, ""))
			var full: String = map_root.path_join(file_name)
			if not FileAccess.file_exists(full):
				add("FAIL", code, "文件不存在")
				continue
			var size: Vector2i = _image_size(full)
			if size.x < 0:
				add("FAIL", code, "不是可读图片")
			elif size.x != width or size.y != height:
				add("FAIL", code, "尺寸 " + str(size.x) + "x" + str(size.y) + " 与固有层不一致")
			else:
				add("OK", code, file_name + " " + str(size.x) + "x" + str(size.y))

		var report_file: String = map_root.path_join(str(maps.get("report", "")))
		if FileAccess.file_exists(report_file):
			if JSON.parse_string(FileAccess.get_file_as_string(report_file)) == null:
				add("FAIL", prefix + ".map.report", "推导报告解析失败")
			else:
				add("OK", prefix + ".map.report", "推导报告可解析")
		else:
			add("FAIL", prefix + ".map.report", "推导报告不存在")

		var zone_keys: Array = _dict(scene.get("zones")).keys()
		var bad_zones: Array = []
		for z: String in ["0", "1", "2", "3", "4"]:
			if not zone_keys.has(z):
				bad_zones.append(z)
		if bad_zones.is_empty():
			add("OK", prefix + ".zones", "分区 0-4 齐全")
		else:
			add("FAIL", prefix + ".zones", "缺少分区: " + _join(bad_zones))

		var zone_material: Dictionary = _dict(scene.get("zoneMaterial"))
		var bad_zone_material: Array = []
		for z: String in ["0", "1", "2", "3", "4"]:
			if not zone_material.has(z):
				bad_zone_material.append(z + "=缺失")
			elif not material_names.has(zone_material[z]):
				bad_zone_material.append(z + "=" + str(zone_material[z]))
		if bad_zone_material.is_empty():
			add("OK", prefix + ".zoneMaterial", "五个分区都映射到已存在的材质")
		else:
			add("FAIL", prefix + ".zoneMaterial", "分区材质映射无效: " + _join(bad_zone_material))

		var geometry: Dictionary = _dict(scene.get("geometry"))
		var sill: float = _num(geometry.get("sillTopY"))
		var desk: float = _num(geometry.get("deskTopY"))
		if not is_nan(sill) and not is_nan(desk) and sill < desk and desk <= float(height):
			add("OK", prefix + ".geometry", "sillTopY=" + str(geometry.get("sillTopY")) + " deskTopY=" + str(geometry.get("deskTopY")))
		else:
			add("FAIL", prefix + ".geometry", "几何关系不成立")

		var lamps: Variant = scene.get("lamps")
		var lamp_count: int = 0
		var lamp_role: int = 0
		var bad_lamp: int = 0
		if lamps is Array:
			for item: Variant in lamps:
				var lamp: Dictionary = _dict(item)
				lamp_count += 1
				if str(lamp.get("role", "")) == "lamp":
					lamp_role += 1
				var pos: Variant = lamp.get("pos")
				var px: float = NAN
				var py: float = NAN
				if pos is Array and pos.size() >= 2:
					px = _num(pos[0])
					py = _num(pos[1])
				if is_nan(px) or is_nan(py) or px < 0.0 or py < 0.0 or px > float(width) or py > float(height):
					bad_lamp += 1
					continue
				if color_pattern.search(str(lamp.get("color", ""))) == null:
					bad_lamp += 1
		if bad_lamp == 0:
			add("OK", prefix + ".lamps", "灯位 " + str(lamp_count) + " 个，其中主灯 " + str(lamp_role) + " 个")
		else:
			add("FAIL", prefix + ".lamps", "有 " + str(bad_lamp) + " 个灯位越界或颜色格式错误")

		var rain: Dictionary = _dict(scene.get("rain"))
		var direction: Variant = rain.get("direction")
		var dx: float = NAN
		var dy: float = NAN
		if direction is Array and direction.size() >= 2:
			dx = _num(direction[0])
			dy = _num(direction[1])
		if is_nan(dx) or is_nan(dy):
			add("FAIL", prefix + ".rain.direction", "方向不是数字")
		else:
			var length2: float = sqrt(dx * dx + dy * dy)
			if absf(length2 - 1.0) < 0.01:
				add("OK", prefix + ".rain.direction", "方向已归一化，长度 " + str(snappedf(length2, 0.0001)))
			else:
				add("FAIL", prefix + ".rain.direction", "方向未归一化，长度 " + str(length2))

		var light: Dictionary = _dict(scene.get("light"))
		var bad_light: Array = []
		for key: String in ["lampmapGain", "coneGain", "haloGain", "haloFalloff"]:
			var d: float = _num(light.get(key))
			if is_nan(d) or d < 0.0:
				bad_light.append(key)
		if bad_light.is_empty():
			add("OK", prefix + ".light", "lampmapGain=" + str(light.get("lampmapGain")) + " coneGain=" + str(light.get("coneGain")) + " haloGain=" + str(light.get("haloGain")) + " haloFalloff=" + str(light.get("haloFalloff")))
		else:
			add("FAIL", prefix + ".light", "光照增益无效: " + _join(bad_light))

		if _in_range(rain.get("maxOpacity"), 0.0001, 1.0):
			add("OK", prefix + ".rain.maxOpacity", "maxOpacity = " + str(rain.get("maxOpacity")))
		else:
			add("FAIL", prefix + ".rain.maxOpacity", "maxOpacity 必须在 (0,1]")

	for mid: Variant in material_names:
		var material: Dictionary = _dict(materials[mid])
		var code: String = "material." + str(mid)
		var layer_value: Variant = material.get("layer")
		if layer_value == null:
			if material.has("note"):
				add("WARN", code, "无贴图层（已写 note）")
			else:
				add("FAIL", code, "layer 为空且没有 note")
		elif not layer_names.has(layer_value):
			add("FAIL", code, "layer 不存在于 layers: " + str(layer_value))
		var bad: Array = []
		for field: String in ["roughness", "specular", "normalStrength", "fresnel"]:
			if not _in_range(material.get(field), 0.0, 1.0):
				bad.append(field)
		if bad.is_empty():
			add("OK", code, "roughness=" + str(material.get("roughness")) + " specular=" + str(material.get("specular")) + " normalStrength=" + str(material.get("normalStrength")) + " fresnel=" + str(material.get("fresnel")))
		else:
			add("FAIL", code, "参数超出 0-1: " + _join(bad))

	var fx: Dictionary = _dict(pkg.get("fx"))
	var shared_noise: Dictionary = _dict(fx.get("sharedNoise"))
	if _num(shared_noise.get("size")) == 512.0:
		add("OK", "fx.sharedNoise.size", "512")
	else:
		add("FAIL", "fx.sharedNoise.size", "应为 512: " + str(shared_noise.get("size")))

	if shared_noise.get("src") == null:
		add("WARN", "fx.sharedNoise.src", "共享噪声图尚未生成")
	else:
		var noise_base: String = src_root
		if str(shared_noise.get("root", "")) == "package":
			noise_base = pack_path.get_base_dir()
		var noise_path: String = _join_path(noise_base, str(shared_noise.get("src")))
		if not FileAccess.file_exists(noise_path):
			add("FAIL", "fx.sharedNoise.src", "文件不存在: " + noise_path)
		else:
			var ns: Vector2i = _image_size(noise_path)
			var declared: float = _num(shared_noise.get("size"))
			if ns.x < 0:
				add("FAIL", "fx.sharedNoise.src", "不是可读图片")
			elif float(ns.x) != declared or float(ns.y) != declared:
				add("FAIL", "fx.sharedNoise.src", "尺寸 " + str(ns.x) + "x" + str(ns.y) + " 与声明的 " + str(shared_noise.get("size")) + " 不一致")
			else:
				add("OK", "fx.sharedNoise.src", str(shared_noise.get("src")) + " " + str(ns.x) + "x" + str(ns.y) + " root=" + str(shared_noise.get("root")))

	if fx.get("determinism") == null:
		add("FAIL", "fx.determinism", "缺少确定性约定")
	else:
		var determinism: Dictionary = _dict(fx.get("determinism"))
		var miss_det: Array = []
		for key: String in ["loopSec", "random", "particles", "noiseScroll", "periodic", "testHook"]:
			if determinism.get(key) == null:
				miss_det.append(key)
		if miss_det.is_empty():
			add("OK", "fx.determinism", "确定性约定齐全")
		else:
			add("FAIL", "fx.determinism", "缺少: " + _join(miss_det))

	var constraints: Dictionary = _dict(fx.get("constraints"))
	if _dict(constraints.get("hitstop")).get("freezeAudioClock") == false:
		add("OK", "fx.constraints.hitstop", "顿帧不停音频时钟")
	else:
		add("FAIL", "fx.constraints.hitstop", "顿帧不得冻结音频时钟")
	if _dict(constraints.get("shake")).get("wholeScreen") == false:
		add("OK", "fx.constraints.shake", "震屏不整屏")
	else:
		add("FAIL", "fx.constraints.shake", "震屏不得整屏")
	var flash_frames: float = _num(_dict(constraints.get("flash")).get("frames"))
	if flash_frames == 1.0:
		add("OK", "fx.constraints.flash", "闪白 1 帧")
	else:
		add("FAIL", "fx.constraints.flash", "闪白必须 1 帧: " + str(_dict(constraints.get("flash")).get("frames")))

	var tiers: Dictionary = _dict(fx.get("tiers"))
	for key: String in ["high", "mid", "low"]:
		if tiers.get(key) == null:
			add("FAIL", "fx.tiers." + key, "缺少档位")
	if tiers.get("high") != null and tiers.get("mid") != null and tiers.get("low") != null:
		var high_particles: float = _num(_dict(tiers.get("high")).get("particles"))
		var mid_particles: float = _num(_dict(tiers.get("mid")).get("particles"))
		var low_particles: float = _num(_dict(tiers.get("low")).get("particles"))
		if high_particles >= mid_particles and mid_particles >= low_particles:
			add("OK", "fx.tiers", "三档单调不增")
		else:
			add("FAIL", "fx.tiers", "三档必须单调不增")

	for name: Variant in fx.keys():
		var key: String = str(name)
		if key == "sharedNoise" or key == "constraints" or key == "tiers" or key == "determinism":
			continue
		var entry: Dictionary = _dict(fx[key])
		var miss: Array = []
		for field: String in ["physics", "noise", "look", "budget"]:
			if entry.get(field) == null:
				miss.append(field)
		if miss.is_empty():
			add("OK", "fx." + key, "physics / noise / look / budget 齐全")
		else:
			add("FAIL", "fx." + key, "缺少: " + _join(miss))

	return fail_count == 0
