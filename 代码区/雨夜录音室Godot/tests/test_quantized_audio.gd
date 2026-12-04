extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
const Catalog = preload("res://core/song_catalog.gd")
const Renderer = preload("res://audio/pcm_renderer.gd")
var passed: int = 0
var failed: int = 0
var report: Array = []

func check(value: bool,message: String) -> void:
	if value: passed += 1
	else:
		failed += 1
		push_error(message)

func _initialize() -> void:
	_run.call_deferred()

func tracks(song: String,pattern: int = 0,effect: String = "") -> Array:
	return [{"active":true,"role":"melody","instrument":"keys","pattern":0,"effects":[],"song_id":song},
		{"active":true,"role":"bass","instrument":"bass","pattern":pattern,"effects":[] if effect.is_empty() else [effect],"song_id":song}]

func settled(audio: StudioAudio, seconds: float = 8.0) -> bool:
	var deadline: int = Time.get_ticks_msec()+int(seconds*1000)
	while audio.has_pending_edit and Time.get_ticks_msec()<deadline:
		await process_frame
	return not audio.has_pending_edit

func _run() -> void:
	for song: String in ["rain-night-walk","canon-in-d","fur-elise","turkish-march","nocturne-op9-2"]:
		var audio: StudioAudio = Audio.new()
		root.add_child(audio)
		audio._capture_preview = true
		var events: Array = []
		audio.edit_applied.connect(func(revision: int,snapshot: Array): events.append({"revision":revision,"snapshot":snapshot,"playing":audio.is_playing,"frame":audio.get_preview_diagnostics().applied_frame}))
		var begin: int = Time.get_ticks_msec()
		audio.set_tracks(tracks(song))
		var queue_ms: int = Time.get_ticks_msec()-begin
		check(audio.has_pending_edit and audio.is_edit_preparing,"Initial cold arrangement was falsely marked applied")
		check(audio.applied_tracks.is_empty(),"Unprepared tracks claimed audible")
		audio.start()
		check(audio.is_start_pending and not audio.is_playing,"Cold start must wait asynchronously")
		check(await settled(audio),"Initial worker never committed")
		await process_frame
		check(audio.is_playing and audio._player.stream is AudioStreamGenerator,"Preview does not use sample generator")
		var stream_id: int = audio._player.stream.get_instance_id()
		var initial_pcm: PackedByteArray = audio.get_applied_pcm()
		var initial: PackedVector2Array = Renderer.stereo_from_pcm(initial_pcm)
		await create_timer(.2).timeout
		var before: float = audio.current_time
		var old_revision: int = audio.applied_revision
		audio.set_tracks(tracks(song,1))
		audio.set_tracks(tracks(song,2,"filter"))
		audio.set_tracks(tracks(song,3))
		var final_revision: int = audio.desired_revision
		var target: int = audio.get_preview_diagnostics().target_frame
		check(audio.applied_revision==old_revision and audio.get_applied_pcm()==initial_pcm,"Edit changed audible PCM before boundary")
		check(audio._bar_boundary_frames().has(target % audio.get_frame_count()),"Target is not a sample-aligned bar")
		check(audio.has_pending_edit and audio.pending_remaining_seconds>0,"Pending countdown missing")
		await create_timer(.12).timeout
		check(audio.current_time>=before and audio.applied_revision==old_revision,"Rapid edits rewound or committed midbar")
		check(await settled(audio),"Quantized edit did not settle")
		check(audio.applied_revision==final_revision and audio.applied_tracks==tracks(song,3),"Rapid edits did not apply only newest revision")
		check(events.size()==2,"Superseded revisions emitted audible commits")
		check(audio._player.stream.get_instance_id()==stream_id,"Edit restarted the audio stream")
		var diagnostic: Dictionary = audio.get_preview_diagnostics()
		var boundary: int = diagnostic.applied_frame
		var changed: PackedVector2Array = Renderer.stereo_from_pcm(audio.get_applied_pcm())
		check(audio._bar_boundary_frames().has(boundary % audio.get_frame_count()),"PCM changed outside a true bar boundary")
		check(audio._pushed_capture.slice(0,boundary)==initial.slice(0,boundary),"Submitted frames before boundary were altered")
		var after_size: int = mini(512,audio._pushed_capture.size()-boundary)
		check(after_size>0 and audio._pushed_capture.slice(boundary,boundary+after_size)==changed.slice(boundary,boundary+after_size),"Boundary did not submit the new PCM samples")
		check(diagnostic.skips==0,"Generator underrun during ordinary editing")
		check(queue_ms<25 and diagnostic.max_prepare_main_ms<25,"Cold synthesis blocked main thread")
		# Live FX and card withdrawal must traverse the same real PCM boundary.
		var dry_pcm: PackedByteArray = audio.get_applied_pcm()
		audio.set_tracks(tracks(song,3,"filter"))
		check(audio.get_applied_pcm()==dry_pcm and audio.has_pending_edit,"FX changed audio immediately")
		check(await settled(audio),"Live FX never reached its bar")
		check(audio.get_applied_pcm()!=dry_pcm and audio._bar_boundary_frames().has(audio.get_preview_diagnostics().applied_frame%audio.get_frame_count()),"Live FX did not change PCM at a bar")
		var wet_pcm: PackedByteArray = audio.get_applied_pcm()
		var withdrawn: Array = tracks(song,3,"filter").slice(0,1)
		audio.set_tracks(withdrawn)
		check(audio.get_applied_pcm()==wet_pcm and audio.has_pending_edit,"Card withdrawal cut audio immediately")
		check(await settled(audio),"Card withdrawal never reached its bar")
		check(audio.applied_tracks==withdrawn and audio.get_applied_pcm()!=wet_pcm and audio._bar_boundary_frames().has(audio.get_preview_diagnostics().applied_frame%audio.get_frame_count()),"Card withdrawal did not remove the voice at a bar")
		check(audio._player.stream.get_instance_id()==stream_id and audio.get_preview_diagnostics().skips==0,"FX or withdrawal restarted/starved audio")
		# Stop with a cold new FX revision: do not claim commit until it exists.
		audio.set_tracks(tracks(song,1,"reverb"))
		await process_frame
		audio.stop()
		var stopped_time: float = audio.current_time
		check(not audio.is_playing and audio.has_pending_edit,"Cold pending revision disappeared on pause")
		check(await settled(audio),"Paused cold revision never committed")
		check(not audio.is_playing and audio.current_time==stopped_time,"Paused preparation resumed or advanced audio")
		check(audio.applied_tracks==tracks(song,1,"reverb"),"Pause did not commit latest desired arrangement")
		audio.start()
		await create_timer(.12).timeout
		check(audio.is_playing and audio.current_time>stopped_time,"Resume lost offset")
		report.append({"song":song,"queue_ms":queue_ms,"diagnostic":diagnostic,"events":events})
		audio.queue_free()
		await process_frame
		await process_frame
	var file: FileAccess = FileAccess.open("res://verification/music/quantized-audio-verification.json",FileAccess.WRITE)
	file.store_string(JSON.stringify({"passed":passed,"failed":failed,"songs":report},"\t"))
	file.close()
	print("QUANTIZED_AUDIO_TESTS %d passed %d failed" % [passed,failed])
	quit(1 if failed else 0)
