extends Control
## 样板 QA 运行器：按材料包搭舞台，逐项量测后写报告并退出。
## 判据与网页端评估台一致：静态底为零、雨只落在 0 区、水痕只在玻璃遮罩内、
## 固定 t 与 seed 可复现、视差时动态层与远层同位移。

const Reader := preload("res://services/material_pack.gd")
const Validator := preload("res://tools/material_validate.gd")
const Stage := preload("res://ui/material_stage.gd")

var report: Dictionary = {}
var out_dir: String = ""
var stage: Stage = null

func _ready() -> void:
	var options: Dictionary = _parse_args()
	out_dir = str(options.get("out", "user://material-bench"))
	DirAccess.make_dir_recursive_absolute(_resolve_out())
	get_tree().create_timer(240.0).timeout.connect(_on_timeout)
	_run.call_deferred(options)

func _on_timeout() -> void:
	print("QA 超时退出")
	get_tree().quit(3)

func _parse_args() -> Dictionary:
	var options: Dictionary = {}
	for arg: String in OS.get_cmdline_user_args():
		var text: String = arg.trim_prefix("--")
		var split: int = text.find("=")
		if split >= 0:
			options[text.substr(0, split)] = text.substr(split + 1)
		else:
			options[text] = "1"
	return options

func _read_config() -> Dictionary:
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://material-src.json"))
	var config: Dictionary = parsed if parsed is Dictionary else {}
	var override: String = OS.get_environment("MATERIAL_REPO_ROOT")
	if not override.is_empty():
		config["repoRoot"] = override
	return config

func _resolve_out() -> String:
	if out_dir.begins_with("res://") or out_dir.begins_with("user://"):
		return ProjectSettings.globalize_path(out_dir)
	return out_dir

func _settle(frames: int = 3) -> void:
	for i: int in range(frames):
		await get_tree().process_frame
	await RenderingServer.frame_post_draw

func _capture(file_name: String) -> Image:
	await _settle()
	var image: Image = stage.capture()
	image.convert(Image.FORMAT_RGBA8)
	if not file_name.is_empty():
		image.save_png(_resolve_out().path_join(file_name))
	return image

## 统计发光像素数，以及其中落在允许区域之外的像素数。
func _measure(image: Image, mask: Image, mode: String) -> Dictionary:
	var data: PackedByteArray = image.get_data()
	var mask_data: PackedByteArray = PackedByteArray()
	if mask != null:
		mask.convert(Image.FORMAT_RGBA8)
		mask_data = mask.get_data()
	var count: int = image.get_width() * image.get_height()
	var lit: int = 0
	var outside: int = 0
	for index: int in range(count):
		var offset: int = index * 4
		if data[offset] + data[offset + 1] + data[offset + 2] > 0:
			lit += 1
			if mode == "zone" and mask_data[offset] != 0:
				outside += 1
			elif mode == "glass" and mask_data[offset] < 128:
				outside += 1
	return {"lit": lit, "outside": outside, "pixels": count}

func _run(options: Dictionary) -> void:
	var config: Dictionary = _read_config()
	var repo_root: String = str(config.get("repoRoot", ""))
	var pack_root: String = repo_root.path_join(str(config.get("packRoot", "")))
	var app_root: String = repo_root.path_join(str(config.get("appRoot", "")))
	report["roots"] = {"repo": repo_root, "pack": pack_root, "app": app_root}

	var reader: Reader = Reader.new()
	if not reader.open(pack_root, app_root):
		_finish(2, {"error": reader.error})
		return
	print("QA 材料包已读取：", str(reader.pack.get("name", "")))

	var validator: Validator = Validator.new()
	validator.run(pack_root.path_join("package.json"), repo_root, app_root.path_join("skins/default.json"))
	report["validate"] = validator.summary()
	report["validate"]["lines"] = validator.lines
	print("QA 校验 OK ", validator.ok_count, " / WARN ", validator.warn_count, " / FAIL ", validator.fail_count)
	if options.has("validate-only"):
		_finish(0 if validator.fail_count == 0 else 1)
		return

	stage = Stage.new()
	stage.name = "MaterialStage"
	add_child(stage)
	if not stage.build(reader, str(options.get("scene", "rain-night-walk"))):
		_finish(2, {"error": stage.error})
		return
	DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
	get_window().content_scale_mode = Window.CONTENT_SCALE_MODE_DISABLED
	get_window().size = Vector2i(int(stage.canvas.x), int(stage.canvas.y))
	var seed_option: float = float(options.get("seed", 0.0))
	var tier_option: String = str(options.get("tier", "high"))
	var frozen: float = float(options.get("t", 3.0))
	stage.set_seed(seed_option)
	stage.set_tier(tier_option)
	stage.set_frozen_time(frozen)
	report["stage"] = stage.debug_state()
	await _settle()

	for name: String in Stage.LAYERS:
		stage.set_layer(name, false)
	var base_image: Image = await _capture("00-static-base.png")
	report["static_base"] = _measure(base_image, null, "")
	print("QA 静态底发光像素 = ", report["static_base"]["lit"])

	stage.set_layer("rain", true)
	var rain_image: Image = await _capture("01-rain.png")
	report["rain"] = _measure(rain_image, stage.images["control"], "zone")
	print("QA 雨：亮像素 ", report["rain"]["lit"], " 越界 ", report["rain"]["outside"])

	stage.set_layer("rain", false)
	stage.set_layer("glass", true)
	var glass_image: Image = await _capture("02-glass.png")
	report["glass"] = _measure(glass_image, stage.images["glass"], "glass")
	print("QA 水痕：亮像素 ", report["glass"]["lit"], " 越界 ", report["glass"]["outside"])

	for name: String in Stage.LAYERS:
		stage.set_layer(name, true)
	var full_a: Image = await _capture("03-full.png")
	var full_a_data: PackedByteArray = full_a.get_data()
	report["full"] = _measure(full_a, null, "")

	stage.set_frozen_time(frozen + 2.0)
	var other: Image = await _capture("")
	var other_data: PackedByteArray = other.get_data()
	stage.set_frozen_time(frozen)
	var full_b: Image = await _capture("04-full-again.png")
	var full_b_data: PackedByteArray = full_b.get_data()
	report["determinism"] = {
		"same_time_identical": full_a_data == full_b_data,
		"other_time_differs": full_a_data != other_data,
		"hash_a": hash(full_a_data),
		"hash_b": hash(full_b_data),
	}
	print("QA 确定性：同 t 逐字节一致 = ", report["determinism"]["same_time_identical"], "，换 t 不同 = ", report["determinism"]["other_time_differs"])

	stage.set_seed(7.0)
	var seeded: Image = await _capture("")
	report["seed"] = {"differs_from_seed0": seeded.get_data() != full_a_data}
	stage.set_seed(seed_option)

	for name: String in Stage.LAYERS:
		stage.set_layer(name, false)
	stage.set_layer("rain", true)
	var tiers: Dictionary = {}
	for tier_name: String in ["high", "mid", "low"]:
		stage.set_tier(tier_name)
		var tier_image: Image = await _capture("")
		tiers[tier_name] = _measure(tier_image, stage.images["control"], "zone")
	report["tiers"] = tiers
	stage.set_tier(tier_option)
	for name: String in Stage.LAYERS:
		stage.set_layer(name, true)
	print("QA 档位雨量：high ", tiers["high"]["lit"], " / mid ", tiers["mid"]["lit"], " / low ", tiers["low"]["lit"])

	stage.set_parallax_enabled(true)
	stage.set_parallax(0.5, 0.3)
	await _settle()
	report["parallax"] = {
		"far": [stage.far_plate.position.x, stage.far_plate.position.y],
		"dynamic": [stage.overlay.position.x, stage.overlay.position.y],
		"near": [stage.near_plate.position.x, stage.near_plate.position.y],
		"near_scale": stage.near_plate.scale.x,
		"view": [stage.view.x, stage.view.y],
		"far_equals_dynamic": stage.far_plate.position == stage.overlay.position,
	}
	stage.set_parallax_enabled(false)
	await _settle()
	report["parallax"]["reset"] = (
		stage.far_plate.position == Vector2.ZERO
		and stage.near_plate.position == Vector2.ZERO
		and stage.near_plate.scale == Vector2.ONE)
	print("QA 视差：远层与动态层同位移 = ", report["parallax"]["far_equals_dynamic"], "，复位 = ", report["parallax"]["reset"])

	await _settle()
	var window_image: Image = get_viewport().get_texture().get_image()
	window_image.save_png(_resolve_out().path_join("10-window.png"))
	report["window"] = [window_image.get_width(), window_image.get_height()]

	_finish(0)

func _finish(code: int, extra: Dictionary = {}) -> void:
	for key: String in extra.keys():
		report[key] = extra[key]
	var dir_path: String = _resolve_out()
	DirAccess.make_dir_recursive_absolute(dir_path)
	var file: FileAccess = FileAccess.open(dir_path.path_join("report.json"), FileAccess.WRITE)
	if file != null:
		file.store_string(JSON.stringify(report, "  "))
		file.close()
	print("QA 报告已写入 ", dir_path.path_join("report.json"), " 退出码 ", code)
	get_tree().quit(code)
