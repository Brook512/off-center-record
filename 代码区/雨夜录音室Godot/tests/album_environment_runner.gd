extends Node
var failed: int = 0
var checks: int = 0

func _ready() -> void:
	_run.call_deferred()

func check(value: bool, message: String) -> void:
	checks += 1
	if not value:
		failed += 1
		printerr("FAIL: " + message)

func _run() -> void:
	if DisplayServer.get_name() != "headless" or not "--qa" in OS.get_cmdline_user_args():
		get_tree().quit(2)
		return
	var saved_reduced: bool = bool(GameSettings.get_value("accessibility","reduced_motion",false))
	GameSettings.set_value("accessibility","reduced_motion",false)
	var host: Control = Control.new()
	add_child(host)
	var themes: Dictionary = AlbumEnvironment.registry().get("themes",{})
	check(themes.size()==11,"11 distinct album environments")
	var paths: Array[String] = []
	for id: String in themes:
		var env: AlbumEnvironment = AlbumEnvironment.create(host,id)
		env.set_process(false)
		var far: TextureRect = env.get_node("AlbumFarPlate")
		check(far.texture!=null and far.texture.get_width()==2172 and far.texture.get_height()==724,id+" native panorama")
		check(far.size==Vector2(2172,724) and far.position==Vector2(-126,0),id+" no background upscale")
		check(not paths.has(str(themes[id].far)),id+" unique image path")
		paths.append(str(themes[id].far))
		check(env.debug_state().materials+env.debug_state().rotors>0,id+" has its approved local dynamic")
		for info: Dictionary in themes[id].get("motion",[]):
			var moving: TextureRect=env.get_node("Ambient_"+str(info.get("id","object")))
			var bounds: Array=info.bbox
			var ratio: float=float(info.visible_box[2])/(float(bounds[2])-float(bounds[0]))
			var expected: Vector2=Vector2(float(info.size[0]),float(info.size[1]))*ratio
			check(moving.size.is_equal_approx(expected),id+" moving art obeys its actual calibrated display size")
			check(moving.size.x<=float(info.size[0]) and moving.size.y<=float(info.size[1]),id+" moving art is never upscaled")
		env._process(0.05)
		check(env.ambient_time>0.0,id+" environment clock runs")
		var before: float = env.ambient_time
		env.set_suspended(true)
		env._process(0.05)
		check(is_equal_approx(env.ambient_time,before),id+" pause preserves phase")
		env.set_suspended(false)
		GameSettings.set_value("accessibility","reduced_motion",true)
		for i: int in range(5): env._process(0.05)
		check(env.reduced_motion and is_equal_approx(env.ambient_time,before) and is_zero_approx(float(env.debug_state().strength)),id+" live reduced motion freezes and eases neutral")
		GameSettings.set_value("accessibility","reduced_motion",false)
		env._process(0.05)
		check(is_equal_approx(env.ambient_time,before+0.05),id+" resumes without catch-up")
		env._notification(NOTIFICATION_APPLICATION_FOCUS_OUT)
		before=env.ambient_time
		env._process(0.05)
		check(is_equal_approx(env.ambient_time,before),id+" focus loss freezes")
		env.free()
	var legacy: AlbumEnvironment=AlbumEnvironment.create(host,"before_rain")
	legacy.set_process(false)
	legacy._process(0.05)
	check(legacy.debug_state().legacy_static and is_zero_approx(legacy.ambient_time) and is_zero_approx(float(legacy.debug_state().strength)),"legacy fallback remains static")
	legacy.free()
	GameSettings.set_value("accessibility","reduced_motion",saved_reduced)
	print("ALBUM ENVIRONMENT CHECKS: %d passed / %d total" % [checks-failed,checks])
	get_tree().quit(0 if failed==0 else 1)
