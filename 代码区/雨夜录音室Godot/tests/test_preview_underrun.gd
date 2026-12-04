extends SceneTree
const Audio = preload("res://audio/studio_audio.gd")
const Renderer = preload("res://audio/pcm_renderer.gd")
var passed: int = 0
var failed: int = 0
var cases: Array = []
func check(value: bool,message: String) -> void:
	if value: passed+=1
	else:
		failed+=1
		push_error(message)
func _initialize() -> void:
	_run.call_deferred()
func tracks(song: String,pattern: int) -> Array:
	return [{"active":true,"role":"melody","instrument":"keys","pattern":0,"effects":[],"song_id":song},
		{"active":true,"role":"bass","instrument":"bass","pattern":pattern,"effects":[],"song_id":song}]
func settled(audio: StudioAudio) -> bool:
	var deadline: int=Time.get_ticks_msec()+8000
	while audio.has_pending_edit and Time.get_ticks_msec()<deadline:
		await process_frame
	return not audio.has_pending_edit
func _run() -> void:
	for config: Array in [["rain-night-walk",650],["canon-in-d",1000]]:
		var song: String=config[0]
		var stall_ms: int=config[1]
		var audio: StudioAudio=Audio.new()
		root.add_child(audio)
		audio._capture_preview=true
		audio.set_tracks(tracks(song,0))
		check(await settled(audio),"Cold setup failed")
		var original: PackedVector2Array=Renderer.stereo_from_pcm(audio.get_applied_pcm())
		audio.start()
		var stream_id: int=audio._player.stream.get_instance_id()
		var deadline: int=Time.get_ticks_msec()+3000
		while audio.current_time<.25 and Time.get_ticks_msec()<deadline:
			await process_frame
		var before_time: float=audio.current_time
		var initial_revision: int=audio.applied_revision
		audio.set_tracks(tracks(song,3))
		await process_frame
		# Intentionally block the actual main thread while AudioServer continues.
		# This is not a fake counter or a manipulated playback offset.
		OS.delay_msec(stall_ms)
		var after_stall: Dictionary=audio.get_preview_diagnostics()
		check(after_stall.skips>0 and after_stall.missing_frames>0,"Stall did not exercise real AudioServer underflow")
		check(after_stall.raw_audible_frame>after_stall.written_frame,"Fixture did not reproduce the uncorrected clock lead")
		check(after_stall.audible_frame<=after_stall.written_frame,"Corrected clock announced unsubmitted PCM")
		check(audio.current_time>=before_time,"Recovery rewound content already heard")
		check(audio.applied_revision==initial_revision and audio.has_pending_edit,"Stall falsely applied an unsubmitted edit")
		check(await settled(audio),"Pending edit never recovered after underrun")
		var diagnostic: Dictionary=audio.get_preview_diagnostics()
		var boundary: int=diagnostic.applied_frame
		check(boundary%audio._bar_frames()==0,"Recovered edit no longer lands on a sample bar")
		check(audio._player.stream.get_instance_id()==stream_id,"Underrun recovery restarted or replaced the stream")
		check(audio._pushed_capture.slice(0,boundary)==original.slice(0,boundary),"Recovery dropped/reordered pre-boundary PCM")
		var changed: PackedVector2Array=Renderer.stereo_from_pcm(audio.get_applied_pcm())
		var length: int=mini(256,audio._pushed_capture.size()-boundary)
		check(length>0 and audio._pushed_capture.slice(boundary,boundary+length)==changed.slice(boundary,boundary+length),"Recovered boundary did not submit new PCM")
		var accounted: int=diagnostic.missing_frames
		await create_timer(.25).timeout
		var stable: Dictionary=audio.get_preview_diagnostics()
		check(stable.audible_frame<=stable.written_frame,"Clock retained a permanent lead after buffer recovery")
		check(absi(stable.missing_frames-accounted)<=1,"Recovered playback continues inventing missing samples")
		check(absi((stable.raw_audible_frame-stable.audible_frame)-stable.missing_frames)<=2,"Reported correction does not equal actual missing-frame debt")
		cases.append({"song":song,"intentional_main_thread_stall_ms":stall_ms,"after_stall":after_stall,"after_recovery":stable})
		audio.queue_free()
		await process_frame
		await process_frame
	var file: FileAccess=FileAccess.open("res://verification/music/preview-underrun-verification.json",FileAccess.WRITE)
	file.store_string(JSON.stringify({"passed":passed,"failed":failed,"cases":cases,"audible_gap_expected":true,"no_claim_of_gapless_playback_during_stall":true,"official_source":"https://github.com/godotengine/godot/blob/master/scene/resources/audio/audio_stream_generator.cpp"},"\t"))
	file.close()
	await create_timer(.2).timeout
	print("PREVIEW_UNDERRUN_TESTS %d passed %d failed; real 650ms/1000ms stalls"%[passed,failed])
	quit(1 if failed else 0)
