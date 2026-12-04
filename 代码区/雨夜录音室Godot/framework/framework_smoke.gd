extends SceneTree
## Run after an editor import with --headless --path <project> --script res://framework/framework_smoke.gd.

const FIXTURE := "res://framework/smoke_fixture.tscn"
var failures: Array[String] = []

func _initialize() -> void:
	call_deferred("_run")

func _check(condition: bool, message: String) -> void:
	if not condition:
		failures.append(message)
		push_error(message)

func _run() -> void:
	var settings = root.get_node("GameSettings")
	var router = root.get_node("GGT")
	var original: String = settings.config.encode_to_text()
	settings.set_value("accessibility", "reduced_motion", true)
	settings.set_value("audio", "master_volume", 0.25)
	_check(is_equal_approx(float(settings.get_value("audio", "master_volume", 0.0)), 0.25), "Settings readback failed")
	_check(is_equal_approx(AudioServer.get_bus_volume_db(0), linear_to_db(0.25)), "Volume was not applied to audio bus")
	_check(settings.save() == OK, "Settings save failed")
	var persisted := ConfigFile.new()
	_check(persisted.load(settings.settings_path()) == OK, "Settings could not be reloaded")
	_check(is_equal_approx(float(persisted.get_value("audio", "master_volume", 0.0)), 0.25), "Persisted volume differs")
	_check(AudioServer.get_bus_index("SFX") >= 0 and AudioServer.get_bus_index("BGM") >= 0, "Required audio buses are missing")
	router.change_scene(FIXTURE, {"route_test": 1})
	await router.scene_transition_finished
	_check(current_scene != null and current_scene.name == "FrameworkSmokeFixture", "Threaded scene load failed")
	_check(router.get_current_scene_data().params.get("route_test") == 1, "GGT scene history lost route parameters")
	var retained_scene = load(FIXTURE)
	_check(retained_scene is PackedScene and ResourceLoader.has_cached(FIXTURE), "Fixture was not retained in resource cache")
	router.restart_scene_with_params({"route_test": 2})
	await router.scene_transition_finished
	_check(router.get_current_scene_data().params.get("route_test") == 2, "Cached scene restart did not finish")
	_check(not router.is_changing_scene() and not paused, "Scene router did not restore normal processing")
	settings.config.parse(original)
	settings._apply_settings()
	_check(settings.save() == OK, "Could not restore settings after verification")
	if failures.is_empty():
		print("FRAMEWORK_SMOKE_OK: settings persistence, audio, GGT threaded/cached loading, scene history")
	quit(0 if failures.is_empty() else 1)
