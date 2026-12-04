extends SceneTree
## Export helper: take exact notices from the installed engine binary.

func _initialize() -> void:
	var destination := "res://third_party/godot/"
	DirAccess.make_dir_recursive_absolute(destination)
	var license_file := FileAccess.open(destination + "LICENSE.txt", FileAccess.WRITE)
	if license_file == null:
		quit(1)
		return
	license_file.store_string(Engine.get_license_text())
	license_file.close()
	var notices: Array[String] = ["Godot Engine " + str(Engine.get_version_info().string), "Third-party copyright information from this engine binary", ""]
	for component: Dictionary in Engine.get_copyright_info():
		notices.append(JSON.stringify(component, "  "))
		notices.append("")
	var licenses := Engine.get_license_info()
	for name: String in licenses:
		notices.append("===== " + name + " =====")
		notices.append(str(licenses[name]))
		notices.append("")
	var copyright_file := FileAccess.open(destination + "COPYRIGHT.txt", FileAccess.WRITE)
	if copyright_file == null:
		quit(1)
		return
	copyright_file.store_string("\n".join(notices))
	copyright_file.close()
	print("LICENSE_NOTICES_OK")
	quit(0)
