extends SceneTree
## 跨端基线：把 Godot 端动态层截图按 32px 分块求均值，与网页端同参数的分块均值逐块比较。
## 用法：Godot --headless --path <工程> -s res://tools/compare_web.gd

func _init() -> void:
	var out_dir: String = "user://material-bench"
	for arg: String in OS.get_cmdline_user_args():
		if arg.begins_with("--out="):
			out_dir = arg.trim_prefix("--out=")
	if out_dir.begins_with("res://") or out_dir.begins_with("user://"):
		out_dir = ProjectSettings.globalize_path(out_dir)
	var godot_path: String = out_dir.path_join("03-full.png")
	var web_path: String = out_dir.path_join("web-blocks.json")
	var image: Image = Image.new()
	if image.load(godot_path) != OK:
		print("COMPARE_FAIL 无法读取 ", godot_path)
		quit(1)
		return
	image.convert(Image.FORMAT_RGBA8)
	var data: PackedByteArray = image.get_data()
	var w: int = image.get_width()
	var h: int = image.get_height()
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(web_path))
	if not (parsed is Dictionary):
		print("COMPARE_FAIL 无法解析 ", web_path)
		quit(1)
		return
	var web: Dictionary = parsed
	if w != int(web["width"]) or h != int(web["height"]):
		print("COMPARE_FAIL 尺寸不一致 godot=", w, "x", h, " web=", web["width"], "x", web["height"])
		quit(1)
		return
	var block: int = int(web["block"])
	var cols: int = int(web["cols"])
	var rows: int = int(web["rows"])
	var values: Array = web["values"]
	var total: float = 0.0
	var max_diff: float = 0.0
	var max_index: int = -1
	var over1: int = 0
	var over2: int = 0
	var over4: int = 0
	var count: int = 0
	var lit: int = 0
	for by: int in range(rows):
		for bx: int in range(cols):
			var y0: int = by * block
			var y1: int = mini(y0 + block, h)
			var x0: int = bx * block
			var x1: int = mini(x0 + block, w)
			var sum_r: int = 0
			var sum_g: int = 0
			var sum_b: int = 0
			var n: int = 0
			for y: int in range(y0, y1):
				var row: int = y * w * 4
				for x: int in range(x0, x1):
					var i: int = row + x * 4
					sum_r += data[i]
					sum_g += data[i + 1]
					sum_b += data[i + 2]
					if data[i] + data[i + 1] + data[i + 2] > 0:
						lit += 1
					n += 1
			var base_index: int = (by * cols + bx) * 3
			var mine: Array[float] = [float(sum_r) / float(n), float(sum_g) / float(n), float(sum_b) / float(n)]
			for c: int in range(3):
				var diff: float = absf(mine[c] - float(values[base_index + c]))
				total += diff
				count += 1
				if diff > max_diff:
					max_diff = diff
					max_index = base_index + c
				if diff > 1.0:
					over1 += 1
				if diff > 2.0:
					over2 += 1
				if diff > 4.0:
					over4 += 1
	print("COMPARE 画布 ", w, "x", h, " 分块 ", cols, "x", rows, " 通道样本 ", count)
	print("COMPARE Godot 亮像素 ", lit, " 网页端亮像素 ", web["lit"])
	print("COMPARE 平均绝对差 ", snappedf(total / float(count), 0.0001), " / 255")
	print("COMPARE 最大分块差 ", snappedf(max_diff, 0.01), " 位于样本 ", max_index)
	print("COMPARE 差 >1 的样本 ", over1, "  >2 ", over2, "  >4 ", over4)
	quit(0)
