extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
var passed: int = 0
var failed: int = 0

func verify(condition: bool, message: String) -> void:
	if condition:
		passed += 1
	else:
		failed += 1
		push_error(message)

func _initialize() -> void:
	_run.call_deferred()

func _history() -> Array:
	var result: Array = []
	for section in range(1,6):
		var tracks: Array = []
		for role: String in ["melody","drums","bass","keys"]:
			tracks.append({"active":true,"role":role,"instrument":"keys" if role=="melody" else role,"pattern":(section-1)%4,"effects":[],"song_id":"canon-in-d"})
		result.append({"segment":section,"tracks":tracks})
	return result

func _prepare(audio: StudioAudio, result: Array) -> void:
	result.append(await audio.play_sequence(_history(),"canon-in-d"))

func _run() -> void:
	var audio: StudioAudio = Audio.new()
	root.add_child(audio)
	var cancelled: Array = []
	_prepare.call_deferred(audio,cancelled)
	await process_frame
	await process_frame
	verify(audio._sequence_building and audio._sequence_worker != null,"Cancellation test never started a real worker")
	var worker: Thread = audio._sequence_worker
	var started: int = Time.get_ticks_msec()
	audio.clear_sequence()
	var cancel_ms: int = Time.get_ticks_msec()-started
	await process_frame
	verify(not worker.is_started() and not worker.is_alive(),"Cancelled worker was not joined")
	verify(cancelled == [false] and not audio.is_sequence_active and not audio.is_playing,"Cancelled sequence resumed or returned success")
	var paused: Array = []
	_prepare.call_deferred(audio,paused)
	await process_frame
	await process_frame
	audio.stop()
	while paused.is_empty():
		await process_frame
	verify(paused == [true] and audio.is_sequence_active and not audio.is_playing,"Pause during preparation auto-started the sequence")
	audio.start()
	await create_timer(.1).timeout
	verify(audio.is_playing and audio.sequence_position > 0,"Paused preparation could not resume")
	var replaced: Array = []
	var replacement: Array = []
	_prepare.call_deferred(audio,replaced)
	await process_frame
	await process_frame
	verify(audio._sequence_building,"Rapid replay test did not enter preparation")
	_prepare.call_deferred(audio,replacement)
	while replacement.is_empty():
		await process_frame
	verify(replaced == [false] and replacement == [true],"Repeated replay did not cancel the older preparation")
	verify(audio.is_playing and audio.sequence_index == 0 and audio.sequence_position < .2,"Repeated replay kept stale offset or worker state")
	audio.queue_free()
	await process_frame
	await process_frame
	var closing: StudioAudio = Audio.new()
	root.add_child(closing)
	var closed: Array = []
	_prepare.call_deferred(closing,closed)
	await process_frame
	await process_frame
	verify(closing._sequence_building and closing._sequence_worker != null,"Scene-exit test never started a real worker")
	var closing_worker: Thread = closing._sequence_worker
	started = Time.get_ticks_msec()
	closing.queue_free()
	await process_frame
	await process_frame
	var close_ms: int = Time.get_ticks_msec()-started
	verify(not is_instance_valid(closing),"Scene did not free during synthesis")
	verify(not closing_worker.is_started() and not closing_worker.is_alive(),"Scene exit left a running worker")
	await create_timer(.1).timeout
	var evidence: Dictionary = {"checks_passed":passed,"checks_failed":failed,"cancel_join_ms":cancel_ms,"scene_exit_ms":close_ms,"cancel_during_prepare":true,"pause_during_prepare":true,"replace_pending_replay":true,"scene_exit_joins_worker":true}
	var file: FileAccess = FileAccess.open("res://verification/music/sequence-lifecycle-verification.json",FileAccess.WRITE)
	file.store_string(JSON.stringify(evidence,"\t"))
	file.close()
	print("SEQUENCE_LIFECYCLE_TESTS %d passed %d failed; cancel_join_ms=%d scene_exit_ms=%d" % [passed,failed,cancel_ms,close_ms])
	quit(1 if failed else 0)
