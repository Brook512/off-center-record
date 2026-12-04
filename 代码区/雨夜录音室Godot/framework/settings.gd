extends "res://third_party/ggt/core/autoload/game_settings_config.gd"
## Game-facing adapter over Crystal Bit GGT's ConfigFile settings service.

signal setting_changed(section: String, key: String, value: Variant)

func _ready() -> void:
	# Upstream settings expects these bus indexes: Master=0, SFX=1, BGM=2.
	for bus_name in ["SFX", "BGM"]:
		if AudioServer.get_bus_index(bus_name) < 0:
			AudioServer.add_bus()
			AudioServer.set_bus_name(AudioServer.bus_count - 1, bus_name)
			AudioServer.set_bus_send(AudioServer.bus_count - 1, "Master")
	if not FileAccess.file_exists(settings_path()) or config.load(settings_path()) != OK:
		reset()
	else:
		_apply_settings()

func settings_path() -> String:
	return "user://qa_settings.cfg" if "--qa" in OS.get_cmdline_user_args() else String(CONFIG_FILE_PATH)

func reset() -> void:
	config.clear()
	initialize_default_file()
	save()
	_apply_settings()

func persist() -> void:
	save()

func initialize_default_file() -> void:
	super.initialize_default_file()
	config.set_value("game", "locale", "zh_CN")
	config.set_value("gfx", "fullscreen", false)
	config.set_value("audio", "master_volume", 0.5)
	config.set_value("audio", "master", linear_to_db(0.5))
	config.set_value("accessibility", "reduced_motion", false)

func _apply_settings() -> void:
	if DisplayServer.get_name() == "headless":
		AudioServer.set_bus_volume_db(0, float(config.get_value("audio", "master", -6.0)))
		set_fps_limit(int(config.get_value("gfx", "fps_limit", 60)))
		TranslationServer.set_locale(str(config.get_value("game", "locale", "zh_CN")))
	else:
		super._apply_settings()
	AudioServer.set_bus_mute(0, is_zero_approx(float(config.get_value("audio", "master_volume", 0.5))))

func get_value(section: String, key: String, default_value: Variant = null) -> Variant:
	return config.get_value(section, key, default_value)

func set_value(section: String, key: String, value: Variant) -> void:
	config.set_value(section, key, value)
	if section == "audio" and key == "master_volume":
		var level := clampf(float(value), 0.0, 1.0)
		config.set_value(section, key, level)
		set_master_volume(linear_to_db(maxf(level, 0.0001)))
		AudioServer.set_bus_mute(0, is_zero_approx(level))
	elif section == "gfx" and key == "fullscreen" and DisplayServer.get_name() != "headless":
		set_fullscreen(bool(value))
	elif section == "gfx" and key == "vsync" and DisplayServer.get_name() != "headless":
		set_vsync(bool(value))
	elif section == "gfx" and key == "fps_limit":
		set_fps_limit(int(value))
	setting_changed.emit(section, key, value)

func set_fullscreen(value: bool) -> void:
	config.set_value("gfx","fullscreen",value)
	get_window().mode=Window.MODE_EXCLUSIVE_FULLSCREEN if value else Window.MODE_WINDOWED

func save() -> Error:
	return config.save(settings_path())
