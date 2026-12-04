extends SceneTree
const Catalog = preload("res://core/song_catalog.gd")
const Score = preload("res://core/music_score.gd")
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
	call_deferred("_run")

func track(role: String, pattern: int, song: String) -> Dictionary:
	return {"active":true,"role":role,"instrument":"keys" if role == "melody" else role,
		"pattern":pattern,"effects":[],"song_id":song}

func metrics(data: PackedByteArray) -> Dictionary:
	var peak: int = 0
	var square: float = 0.0
	for index: int in range(0, data.size(), 2):
		var value: int = data.decode_s16(index)
		peak = maxi(peak, absi(value))
		square += float(value) * value
	return {"frames":data.size() / 2,"peak":peak,"rms":sqrt(square / (data.size() / 2.0)) / 32767.0}

func save_wave(path: String, data: PackedByteArray) -> int:
	var wave: AudioStreamWAV = AudioStreamWAV.new()
	wave.format = AudioStreamWAV.FORMAT_16_BITS
	wave.mix_rate = Audio.SAMPLE_RATE
	wave.stereo = false
	wave.loop_mode = AudioStreamWAV.LOOP_DISABLED
	wave.data = data
	return wave.save_to_wav(path)

func _run() -> void:
	verify(Catalog.section_count("before_rain") == 4, "Legacy section count changed")
	verify(Catalog.section_count("rain-night-walk") == 5, "Original five-section song missing")
	verify(Catalog.section_count("canon-in-d") == 5, "Canon five-section song missing")
	verify(Catalog.get_song("nonexistent").is_empty(), "Unknown song must not silently become another song")
	verify(Score.notes(track("melody", 0, "nonexistent"), 1).is_empty(), "Unknown song has invented notes")
	verify(is_equal_approx(Catalog.loop_seconds("canon-in-d"), 80.0 / 7.0), "84 BPM duration mismatch")
	var first: Array = Score.notes(track("melody", 0, "canon-in-d"), 1)
	verify(first.slice(0, 8).map(func(n: Dictionary): return int(n.pitch)) == [78,76,74,73,71,69,71,73], "First violin opening differs from source")
	verify(first[0].source_tick == 3072 and first[0].source_duration_ticks == 384, "Original MIDI time provenance missing")
	verify(first[0].source_bar == 3 and is_equal_approx(first[0].duration, 3.6), "Source excerpt/gate mismatch")
	var last: Array = Score.notes(track("melody", 0, "canon-in-d"), 5)
	verify(last.any(func(n: Dictionary): return not is_equal_approx(float(n.step), floor(float(n.step)))), "32nd-note positions were truncated")
	verify(Score.notes({"active":true,"role":"melody"},1)[0].pitch == 72, "Legacy melody changed")
	for song: String in ["rain-night-walk", "canon-in-d"]:
		var melody_hashes: Array = []
		for part in range(1, 6):
			var melody: Array = Score.notes(track("melody", 0, song), part)
			var signature: String = JSON.stringify(melody).sha256_text()
			verify(not melody_hashes.has(signature), "Five sections must not reuse one melody")
			melody_hashes.append(signature)
			for role: String in ["drums", "bass", "keys"]:
				var seen: Array = []
				for pattern in range(4):
					var notes: Array = Score.notes(track(role, pattern, song), part)
					verify(not notes.is_empty(), "Card has no music: %s/%d/%s/%d" % [song,part,role,pattern])
					var note_hash: String = JSON.stringify(notes).sha256_text()
					verify(not seen.has(note_hash), "Card only renamed an identical pattern")
					seen.append(note_hash)
					verify(notes.all(func(n: Dictionary): return float(n.step) >= 0 and float(n.duration) > 0 and float(n.step) + float(n.duration) <= 64.00001 and float(n.pitch) >= 0 and float(n.pitch) <= 127), "Note outside section")
	var audio: StudioAudio = Audio.new()
	root.add_child(audio)
	audio.set_song("canon-in-d")
	verify(audio.get_frame_count() == 252000, "Canon PCM still uses 8-second frame count")
	verify(is_equal_approx(audio.get_step_seconds(), 60.0/84.0/4.0), "Wrong note clock")
	var melody_bytes: PackedByteArray = PackedByteArray()
	var arrangement_bytes: PackedByteArray = PackedByteArray()
	var parts_metrics: Array = []
	for part in range(1, 6):
		audio.set_segment(part)
		audio.set_tracks([track("melody", 0, "canon-in-d")])
		audio._build_mix()
		melody_bytes.append_array(audio._player.stream.data)
		var arrangement: Array = [track("melody",0,"canon-in-d"),track("drums",(part-1)%4,"canon-in-d"),track("bass",(part-1)%4,"canon-in-d"),track("keys",(part-1)%4,"canon-in-d")]
		audio.set_tracks(arrangement)
		audio._build_mix()
		var data: PackedByteArray = audio._player.stream.data
		var stats: Dictionary = metrics(data)
		verify(data.size() == 504000 and stats.peak > 1000 and stats.peak < 32767, "Bad or clipped Canon PCM")
		parts_metrics.append(stats)
		arrangement_bytes.append_array(data)
	# Check the real sample-clock wrap and an edit while playback is active.
	audio._offset = audio.get_loop_seconds() - .15
	audio.start()
	# The preceding offline renders can leave a large first scene delta. Wait
	# for actual AudioServer progress rather than a timer consuming that delta.
	var clock_deadline: int = Time.get_ticks_msec()+3000
	while audio._player.get_playback_position() < .3 and Time.get_ticks_msec()<clock_deadline:
		await process_frame
	verify(audio._player.get_playback_position() >= .3 and audio.current_time < 1.0, "Canon loop must wrap at 84 BPM, not 8 seconds")
	var before: float = audio.current_time
	audio.set_tracks([track("melody",0,"canon-in-d"), track("bass",0,"canon-in-d")])
	await process_frame
	verify(audio.current_time >= before - .035, "Ordinary edit rewound the transport")
	audio.stop()
	var frozen: float = audio.current_time
	await create_timer(.08).timeout
	verify(is_equal_approx(frozen, audio.current_time), "Paused Canon transport moved")
	audio.set_song("rain-night-walk")
	verify(audio.get_frame_count() == 176400 and audio.current_time == 0.0, "Song switch failed to reset timing")
	audio.set_segment(5)
	audio.set_tracks([track("melody",0,"rain-night-walk")])
	audio._build_mix()
	verify(metrics(audio._player.stream.data).peak > 1000, "Original final section silent")
	var history: Array = []
	for part in range(1, 6):
		history.append({"segment":part,"score":100,"tracks":[track("melody",0,"canon-in-d"),track("drums",(part-1)%4,"canon-in-d"),track("bass",(part-1)%4,"canon-in-d"),track("keys",(part-1)%4,"canon-in-d")]})
	var history_before: String = JSON.stringify(history)
	verify(await audio.play_sequence(history,"canon-in-d"), "Could not prepare continuous replay")
	verify(audio.is_sequence_active and audio.is_playing and not audio.is_sequence_finished, "Wrong sequence startup state")
	verify(audio._player.stream.loop_mode == AudioStreamWAV.LOOP_DISABLED, "Full replay must not loop the first section")
	verify(audio._player.stream.data == arrangement_bytes, "Sequence PCM differs from the exact concatenation of locked sections")
	verify(audio._sequence_ends.size() == 5 and is_equal_approx(audio._sequence_ends[-1],400.0/7.0), "Sequence boundaries do not use sample counts")
	var sequence_build: int = audio.sequence_build_ms
	var longest_chunk: int = audio.sequence_longest_chunk_ms
	for boundary in range(4):
		audio.stop()
		audio._offset = audio._sequence_ends[boundary] - .025
		audio.start()
		await create_timer(.12).timeout
		await process_frame
		verify(audio.sequence_index == boundary + 1 and audio.current_time < .25, "Sample boundary did not advance the displayed section")
	audio.stop()
	var sequence_pause: float = audio.sequence_position
	var paused_index: int = audio.sequence_index
	await create_timer(.08).timeout
	verify(audio.sequence_position == sequence_pause and audio.sequence_index == paused_index, "Paused sequence lost offset or section")
	audio.set_tracks([track("melody",0,"rain-night-walk")])
	audio.set_song("rain-night-walk")
	audio.set_segment(1)
	verify(audio.song_id == "canon-in-d" and audio.sequence_index == paused_index and audio._player.stream.data == arrangement_bytes, "UI repaint interrupted immutable replay")
	audio.start()
	await create_timer(.12).timeout
	verify(audio.sequence_position > sequence_pause, "Sequence resume restarted or remained paused")
	audio.stop()
	var finishes: Array = []
	audio.sequence_finished.connect(func(): finishes.append(true))
	audio._offset = audio._sequence_ends[-1] - .05
	audio.start()
	await create_timer(.22).timeout
	verify(audio.is_sequence_finished and not audio.is_playing and finishes.size() == 1 and audio.sequence_index == 4, "Natural sequence completion must signal once")
	verify(JSON.stringify(history) == history_before, "Replay mutated locked scores or tracks")
	verify(audio.sequence_source_hash == history_before.sha256_text(), "Replay source snapshot changed")
	audio.clear_sequence()
	verify(not audio.is_sequence_active and audio.current_time == 0.0, "Explicit sequence clear failed")
	var folder: String = "res://verification/music"
	DirAccess.make_dir_recursive_absolute(folder)
	verify(save_wave(folder + "/canon-in-d-melody.wav", melody_bytes) == OK, "Melody listening export failed")
	verify(save_wave(folder + "/canon-in-d-arrangement.wav", arrangement_bytes) == OK, "Arrangement listening export failed")
	var evidence: Dictionary = {"song":"canon-in-d","source":"Mutopia-2015/09/02-2047","source_part":"violin I","source_bars":[3,22],"bpm":84,"sections":5,"seconds":float(arrangement_bytes.size()/2)/Audio.SAMPLE_RATE,"samples_per_section":252000,"parts":parts_metrics,"checks_passed":passed,"checks_failed":failed,"listening_review":"pending; numeric tests do not certify audible quality","quantized_edits":true,"quantization_report":"verification/music/quantized-audio-verification.json","sequence":{"single_nonlooping_pcm":true,"exact_snapshot_concatenation":true,"boundary_checks":4,"pause_resume_verified":true,"natural_finish_verified":true,"build_ms":sequence_build,"longest_main_thread_chunk_ms":longest_chunk}}
	var file: FileAccess = FileAccess.open(folder + "/native-music-verification.json",FileAccess.WRITE)
	file.store_string(JSON.stringify(evidence,"\t"))
	file.close()
	audio.queue_free()
	await process_frame
	await create_timer(.1).timeout
	print("SONG_MUSIC_TESTS %d passed %d failed; CANON 5 x 252000 samples = 57.142857 seconds" % [passed,failed])
	quit(1 if failed else 0)
