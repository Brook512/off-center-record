extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
func _initialize() -> void:
	_run.call_deferred()
func _run() -> void:
	for iteration in 20:
		var audio: StudioAudio = Audio.new()
		root.add_child(audio)
		var song: String = "rain-night-walk" if iteration%2==0 else "canon-in-d"
		var tracks: Array = []
		for role: String in ["melody","drums","bass"]:
			tracks.append({"active":true,"song_id":song,"role":role,"instrument":"keys" if role=="melody" else role,"pattern":iteration%4,"effects":[]})
		audio.set_tracks(tracks)
		while audio.has_pending_edit:
			await process_frame
		assert(not audio.is_playing and audio._preview_samples.size()>0)
		for resume_index in 3:
			audio.start()
			assert(audio.is_playing and audio._preview_start_stage=="playing")
			await create_timer(.04).timeout
			audio.stop()
			assert(not audio.is_playing)
			audio.set_tracks(tracks)
		audio.queue_free()
		await process_frame
		await process_frame
	await create_timer(.2).timeout
	print("PREVIEW_RESTORE_STRESS_PASS 20 cold nodes, 60 start/stop resumes")
	quit(0)
