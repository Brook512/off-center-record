extends SceneTree

func _initialize() -> void:
	_capture.call_deferred()

func _capture() -> void:
	change_scene_to_file("res://scenes/main_menu.tscn")
	await process_frame
	DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN)
	await create_timer(2.0).timeout
	await RenderingServer.frame_post_draw
	var picture: Image = root.get_texture().get_image()
	var result: Error = picture.save_png("res://verification/menu-1920x1080.png")
	if picture.get_width()<1920 or picture.get_height()<1080:
		result=ERR_INVALID_DATA
	print("MENU_CAPTURE ", result, " ", picture.get_size(), " nodes=", current_scene.get_child_count())
	quit(int(result))
