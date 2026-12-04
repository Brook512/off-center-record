extends SceneTree
## Editor-only staging helper; release templates disable external --script.
## Final EXE screenshots use actual window input and Windows.Graphics.Capture.
## This helper uses separate filenames so it cannot replace final EXE evidence.
var captures: Dictionary={}

func _initialize() -> void:
	_capture.call_deferred()

func _capture() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name()=="headless":
		quit(2)
		return
	var app: Node=root.get_node("App")
	app.storage_scope="capture_interaction_%d_"%OS.get_process_id()
	var settings: Node=root.get_node("GameSettings")
	settings.set_value("game","studio_tutorial_complete",false)
	settings.set_value("audio","master_volume",0.0)
	settings.set_value("accessibility","reduced_motion",false)
	settings.set_value("gfx","fps_limit",60)
	DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN)
	app.show_menu()
	while current_scene==null or not current_scene.scene_file_path.ends_with("main_menu.tscn"):
		await process_frame
	await create_timer(.5).timeout
	await _picture("native-v3-script-menu-1920x1080.png")
	app.start_run(false,"rain-night-walk")
	app.run.new_run(2,false,"rain-night-walk")
	app.save_run()
	while current_scene==null or not current_scene.scene_file_path.ends_with("studio.tscn"):
		await process_frame
	var studio: Node=current_scene
	while studio.audio.has_pending_edit: await process_frame
	await create_timer(.5).timeout
	await _picture("native-v3-script-guide-1920x1080.png")
	var first: Dictionary=studio.run.hand[0]
	studio._play_card(str(first.id))
	while studio.audio.has_pending_edit or not studio.audio.is_playing: await process_frame
	await create_timer(.4).timeout
	for card: Dictionary in studio.run.hand:
		if card.role!=first.role:
			studio._play_card(str(card.id))
			break
	while studio.audio.is_edit_preparing: await process_frame
	await process_frame
	await _picture("native-v3-script-pending-1920x1080.png")
	while studio.audio.has_pending_edit: await process_frame
	await create_timer(.15).timeout
	await _picture("native-v3-script-ready-1920x1080.png")
	var report: Dictionary=studio.audio.get_preview_diagnostics()
	report["display_server"]=DisplayServer.get_name()
	report["viewport"]=str(root.get_visible_rect().size)
	report["fps_limit"]=Engine.max_fps
	report["tutorial_stage"]=studio.tutorial_stage
	report["source_or_pack"]="source" if OS.has_feature("editor") else "exported"
	report["executable_path"]=OS.get_executable_path()
	var shutdown_ok: bool=await app.prepare_shutdown_audio()
	report["audio_shutdown_ok"]=shutdown_ok
	report["audio_shutdown_wait_ms"]=app.shutdown_wait_ms
	report["executable_sha256"]=FileAccess.get_sha256(OS.get_executable_path())
	report["engine"]=Engine.get_version_info().string
	report["gpu"]=RenderingServer.get_video_adapter_name()
	# PNG encoding is intentionally outside playback; it can block a frame.
	for capture_name: String in captures:
		var output: String="D:/casual/off-center-record/代码区/雨夜录音室Godot/verification/"+capture_name
		var error: Error=captures[capture_name].save_png(output)
		print("INTERACTION_CAPTURE ",capture_name," ",captures[capture_name].get_size()," error=",error)
	var file: FileAccess=FileAccess.open("D:/casual/off-center-record/代码区/雨夜录音室Godot/verification/native-v3-script-graphics-diagnostics.json",FileAccess.WRITE)
	file.store_string(JSON.stringify(report,"\t"))
	file.close()
	for suffix: String in ["run.json","run.json.bak"]:
		var path: String=app.storage_path(suffix)
		if FileAccess.file_exists(path): DirAccess.remove_absolute(path)
	quit(0 if shutdown_ok else 1)

func _picture(name: String) -> void:
	await RenderingServer.frame_post_draw
	var picture: Image=root.get_texture().get_image()
	if picture.get_width()<1920 or picture.get_height()<1080:
		push_error("Capture must be native 1920x1080 or larger")
		quit(2)
		return
	captures[name]=picture
