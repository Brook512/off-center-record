extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
func _initialize() -> void:
	_run.call_deferred()
func _run() -> void:
	var audio: StudioAudio=Audio.new()
	root.add_child(audio)
	audio.set_tracks([{"active":true,"song_id":"rain-night-walk","role":"melody","instrument":"keys","pattern":0,"effects":[]}])
	while audio.has_pending_edit:
		await process_frame
	audio.start()
	var playback: AudioStreamGeneratorPlayback=audio._preview_playback
	var generator: WeakRef=weakref(audio._player.stream)
	assert(playback.get_meta("_generator_keepalive",null)==audio._player.stream,"Playback does not own its generator")
	audio.queue_free()
	await process_frame
	await process_frame
	assert(generator.get_ref()!=null,"Scene exit freed a generator still owned by playback")
	playback=null
	var deadline: int=Time.get_ticks_msec()+2000
	while generator.get_ref()!=null and Time.get_ticks_msec()<deadline:
		await process_frame
	assert(generator.get_ref()==null,"Generator keepalive created a reference cycle or unbounded retention")
	await create_timer(.15).timeout
	print("GENERATOR_LIFETIME_PASS playback owns generator through scene exit, then releases without cycle")
	quit(0)
