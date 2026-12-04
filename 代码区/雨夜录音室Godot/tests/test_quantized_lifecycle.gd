extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
var passed: int = 0
var failed: int = 0
func check(value: bool,message: String) -> void:
	if value: passed += 1
	else:
		failed += 1
		push_error(message)
func _initialize() -> void:
	_run.call_deferred()
func tracks(song: String, pattern: int) -> Array:
	return [{"active":true,"song_id":song,"role":"melody","instrument":"keys","pattern":0,"effects":[]},
		{"active":true,"song_id":song,"role":"bass","instrument":"bass","pattern":pattern,"effects":[]}]
func heavy(song: String) -> Array:
	var result: Array = tracks(song,3)
	for role: String in ["keys","drums"]:
		result.append({"active":true,"song_id":song,"role":role,"instrument":role,"pattern":3,"effects":["reverb","delay","chorus"]})
	return result
func settled(audio: StudioAudio) -> bool:
	var deadline: int = Time.get_ticks_msec()+8000
	while audio.has_pending_edit and Time.get_ticks_msec()<deadline:
		await process_frame
	return not audio.has_pending_edit
func _run() -> void:
	var audio: StudioAudio = Audio.new()
	root.add_child(audio)
	var applied: Array = []
	audio.edit_applied.connect(func(revision: int,_snapshot: Array): applied.append(revision))
	for pattern in [0,1,2]:
		audio.set_tracks(tracks("rain-night-walk",pattern))
		check(await settled(audio),"Prewarm failed")
	audio.set_tracks(tracks("rain-night-walk",0))
	audio.start()
	audio.set_tracks(tracks("rain-night-walk",1))
	var first: int = audio.desired_revision
	var first_frame: int = audio.get_preview_diagnostics().target_frame
	var deadline: int = Time.get_ticks_msec()+6000
	while audio._render_revision!=first and Time.get_ticks_msec()<deadline:
		await process_frame
	check(audio._render_revision==first and audio.applied_revision!=first,"Could not observe committed-but-not-yet-audible buffer window")
	var deadline_snapshot: Dictionary = audio.get_preview_diagnostics()
	audio.set_tracks(tracks("rain-night-walk",2))
	var last: int = audio.desired_revision
	var last_frame: int = audio.get_preview_diagnostics().target_frame
	check(last_frame>=first_frame+audio._bar_frames(),"Late edit pretended to cancel already submitted audio")
	while audio.applied_revision!=first and Time.get_ticks_msec()<deadline:
		await process_frame
	check(audio.applied_revision==first and audio.has_pending_edit,"Already committed PCM was falsely hidden by newer desired state")
	check(audio.applied_tracks==tracks("rain-night-walk",1),"Applied snapshot does not reflect committed audio")
	check(await settled(audio),"Late revision never reached next available boundary")
	check(audio.applied_revision==last and audio.get_preview_diagnostics().applied_frame==last_frame,"Late edit applied at the wrong frame")
	check(applied.has(first) and applied.has(last),"Audible revision events missing at buffer deadline")
	var commits: Array = audio.get_preview_diagnostics().write_commits
	check(commits.size()==2 and commits[0].frame==first_frame and commits[1].frame==last_frame,"Buffer deadline did not produce two real sample-boundary writes")
	# Ready edits are committed silently when paused, including withdrawing a card.
	audio.set_tracks(tracks("rain-night-walk",1))
	audio.set_tracks(tracks("rain-night-walk",2))
	audio.stop()
	check(not audio.has_pending_edit and not audio.is_playing and audio.applied_revision==audio.desired_revision,"Ready pending revert did not commit silently on pause")
	audio.start()
	audio.set_tracks(heavy("rain-night-walk"))
	await process_frame
	await process_frame
	var withdrawn: int = audio.desired_revision
	check(audio._edit_worker!=null,"Withdrawal did not exercise an active worker")
	audio.set_tracks(tracks("rain-night-walk",2))
	audio.stop()
	check(not audio.has_pending_edit and audio.applied_tracks==tracks("rain-night-walk",2),"Withdrawn edit was not replaced by latest cached arrangement")
	while audio._edit_worker!=null:
		await process_frame
	check(not applied.has(withdrawn),"Cancelled card's worker later applied a withdrawn revision")
	# A stale worker from a different section cannot overwrite the new section.
	audio.set_tracks(heavy("rain-night-walk"))
	await process_frame
	await process_frame
	var abandoned_section: int = audio.desired_revision
	check(audio._edit_worker!=null,"Section cancellation did not exercise a worker")
	audio.set_segment(2)
	audio.set_tracks(tracks("rain-night-walk",1))
	check(await settled(audio),"New section did not prepare after cancellation")
	check(not applied.has(abandoned_section) and audio.segment==2 and audio.applied_tracks==tracks("rain-night-walk",1),"Old section worker polluted new section")
	check(audio.current_time==0.0,"Section switch kept stale transport offset")
	audio.set_tracks(heavy("rain-night-walk"))
	await process_frame
	await process_frame
	var abandoned_song: int = audio.desired_revision
	audio.set_song("canon-in-d")
	audio.set_segment(1)
	audio.set_tracks(tracks("canon-in-d",0))
	check(await settled(audio),"New song did not prepare after cancellation")
	check(not applied.has(abandoned_song) and audio.song_id=="canon-in-d" and audio.applied_tracks==tracks("canon-in-d",0),"Old song worker polluted new song")
	check(audio.get_applied_pcm().size()==504000 and audio._bar_frames()==63000,"New song retained old tempo PCM")
	audio.set_tracks(heavy("canon-in-d"))
	await process_frame
	await process_frame
	check(audio._edit_worker!=null,"Scene exit did not exercise a worker")
	var worker: Thread = audio._edit_worker
	var begin: int = Time.get_ticks_msec()
	audio.queue_free()
	await process_frame
	await process_frame
	var close_ms: int = Time.get_ticks_msec()-begin
	check(not worker.is_started() and not worker.is_alive(),"Scene exit leaked a preview worker")
	var file: FileAccess = FileAccess.open("res://verification/music/quantized-lifecycle-verification.json",FileAccess.WRITE)
	file.store_string(JSON.stringify({"passed":passed,"failed":failed,"deadline_snapshot":deadline_snapshot,"first_frame":first_frame,"late_edit_frame":last_frame,"commits":commits,"scene_exit_ms":close_ms,"sources":["https://docs.godotengine.org/en/stable/classes/class_audiostreamgenerator.html","https://docs.godotengine.org/en/stable/classes/class_audiostreamgeneratorplayback.html","https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html"]},"\t"))
	file.close()
	print("QUANTIZED_LIFECYCLE_TESTS %d passed %d failed; exit_join_ms=%d" % [passed,failed,close_ms])
	quit(1 if failed else 0)
