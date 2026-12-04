extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
const Score = preload("res://core/music_score.gd")

func _initialize() -> void:
	call_deferred("_run")

func _run() -> void:
	var synth = Audio.new()
	root.add_child(synth)
	var tracks: Array = [
		{"active":true,"role":"melody","instrument":"keys","pattern":0,"effects":[]},
		{"active":true,"role":"drums","instrument":"drums","pattern":0,"effects":[]},
		{"active":true,"role":"bass","instrument":"bass","pattern":0,"effects":[]},
		{"active":true,"role":"chords","instrument":"guitar","pattern":0,"effects":["reverb"]},
		{"active":true,"role":"keys","instrument":"keys","pattern":1,"effects":["delay"]}
	]
	synth.set_tracks(tracks)
	assert(not synth.is_playing and not synth._player.playing)
	assert(synth.current_time == 0.0)
	var begin: int = Time.get_ticks_msec()
	synth.start()
	var elapsed: int = Time.get_ticks_msec() - begin
	assert(synth.has_pending_edit and synth.is_start_pending)
	while synth.has_pending_edit:
		await process_frame
	await process_frame
	assert(synth.is_playing)
	assert(synth._player.stream is AudioStreamGenerator)
	assert(synth.get_applied_pcm().size() == 352800)
	var data: PackedByteArray = synth.get_applied_pcm()
	var peak: int = 0
	var sum_square: float = 0.0
	for i in range(0,data.size(),2):
		var value: int = data.decode_s16(i)
		peak = maxi(peak,absi(value))
		sum_square += float(value)*float(value)
	assert(peak > 1000 and peak < 32767)
	var plain: Dictionary = {"active":true,"role":"keys","instrument":"keys","pattern":1,"effects":[]}
	var dry: PackedFloat32Array = synth._render_stem(plain)
	for fx in ["delay","reverb","chorus","compressor","filter","sparkle"]:
		var processed: PackedFloat32Array = dry.duplicate()
		synth._apply_effect(processed,fx)
		assert(processed != dry,"Effect is silent/no-op: " + fx)
	await create_timer(0.15).timeout
	var before_edit: float = synth.current_time
	tracks[1]["pattern"] = 1
	synth.set_tracks(tracks)
	await process_frame
	assert(synth.current_time >= before_edit - 0.035, "Editing must not rewind transport")
	synth.stop()
	assert(not synth.is_playing)
	var paused_at: float = synth.current_time
	await create_timer(0.08).timeout
	assert(synth.current_time == paused_at, "Paused transport must stay fixed")
	synth._offset = 7.85
	synth.start()
	await create_timer(0.4).timeout
	assert(synth.current_time < 1.0, "PCM loop must wrap at 8 seconds")
	print("AUDIO_SMOKE_PASS build_ms=%d peak=%d rms=%.5f frames=%d six_effects=verified transport=verified" % [elapsed,peak,sqrt(sum_square / 176400.0)/32767.0,176400])
	synth.stop()
	synth.queue_free()
	await process_frame
	# AudioServer releases retired stream playbacks on its next mix tick.
	await create_timer(0.1).timeout
	quit(0)
