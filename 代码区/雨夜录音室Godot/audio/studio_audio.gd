class_name StudioAudio
extends Node
## Song-sized PCM loops keep every voice on the same sample clock.
## Synthesis is local and deterministic; no remote audio or per-frame note timer.
const Score = preload("res://core/music_score.gd")
const Catalog = preload("res://core/song_catalog.gd")
const Renderer = preload("res://audio/pcm_renderer.gd")
const SAMPLE_RATE: int = 22050
const LOOP_SECONDS: float = Score.LOOP_SECONDS
const FRAME_COUNT: int = int(SAMPLE_RATE * LOOP_SECONDS)
const PREVIEW_BUFFER_SECONDS: float = 0.18
signal edit_queued(revision: int)
signal edit_applied(revision: int, snapshot: Array)
var desired_revision: int = 0
var applied_revision: int = 0
var applied_tracks: Array = []
var is_start_pending: bool = false
var has_pending_edit: bool:
	get: return not is_sequence_active and desired_revision != applied_revision
var is_edit_preparing: bool:
	get: return has_pending_edit and (_edit_requested or _edit_worker != null) and int(_prepared_edit.get("revision", -1)) != desired_revision
var pending_remaining_seconds: float:
	get:
		if not has_pending_edit or not is_playing: return 0.0
		return maxf(0.0, float(_pending_frame - _audible_preview_frame()) / SAMPLE_RATE)
var _preview_playback: AudioStreamGeneratorPlayback
var _preview_samples: PackedVector2Array = PackedVector2Array()
var _applied_pcm: PackedByteArray = PackedByteArray()
var _preview_base_frame: int = 0
var _written_frame: int = 0
var _pending_frame: int = -1
var _render_revision: int = 0
var _applied_frame: int = 0
var _prepared_edit: Dictionary = {}
var _audible_commits: Array = []
var _write_commits: Array = []
var _preview_context: int = 0
var _edit_requested: bool = false
var _edit_worker: Thread
var _edit_cancel: RefCounted
var _edit_job: Dictionary = {}
var _preview_mix_cache: Dictionary = {}
var _last_build_ms: int = 0
var _max_prepare_main_ms: int = 0
var _deferred_boundaries: int = 0
var _capture_preview: bool = false
var _pushed_capture: PackedVector2Array = PackedVector2Array()
var _preview_start_stage: String = "idle"
var _preview_buffer_capacity: int = 0
var _missing_preview_frames: int = 0
var _underrun_observations: int = 0
var _last_observed_skips: int = 0
var _total_missing_frames: int = 0
var _total_skip_events: int = 0
var _last_raw_preview_frame: int = 0
var _shutting_down: bool = false
var _shutdown_refs: Array[WeakRef] = []
signal sequence_section_changed(index: int)
signal sequence_finished
signal sequence_preparing(completed: int, total: int)
var song_id: String = "before_rain"
var is_sequence_active: bool = false
var is_sequence_finished: bool = false
var sequence_index: int = 0
var sequence_build_ms: int = 0
var sequence_longest_chunk_ms: int = 0
var sequence_source_hash: String = ""
var _sequence_ends: Array[float] = []
var _sequence_parts: Array = []
var _sequence_building: bool = false
var _sequence_should_play: bool = false
var _sequence_generation: int = 0
var _sequence_worker: Thread
var _sequence_cancel: RefCounted
var sequence_position: float:
	get:
		if not is_sequence_active:
			return current_time
		if is_playing and is_instance_valid(_player):
			return minf(_sequence_duration(), _sample_clock())
		return _offset
var tracks: Array = []
var segment: int = 1
var is_playing: bool = false
var current_time: float:
	get:
		if is_sequence_active:
			var position: float = sequence_position
			var index: int = _sequence_index_at(position)
			return maxf(0.0, position - (0.0 if index == 0 else _sequence_ends[index - 1]))
		if is_playing and is_instance_valid(_player):
			if _preview_playback != null:
				return float(posmod(_audible_preview_frame(), get_frame_count())) / SAMPLE_RATE
			return fposmod(_sample_clock(), get_loop_seconds())
		return _offset
var _player: AudioStreamPlayer
var _offset: float = 0.0
var _volume: float = 0.5
var _dirty: bool = true
var _queued: bool = false
var _signature: String = ""
var _cache: Dictionary = {}

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_player = AudioStreamPlayer.new()
	_player.name = "SampleClockPlayer"
	add_child(_player)
	_player.volume_db = linear_to_db(maxf(_volume, 0.0001))
	_player.finished.connect(_on_stream_finished)
	# A transition already in flight may instantiate this scene after App has
	# collected the old scene's audio. It must never start a new shutdown voice.
	var app: Node = get_node_or_null("/root/App")
	if app != null and bool(app.get("quitting")):
		begin_shutdown()

func _sample_clock() -> float:
	return maxf(0.0, _player.get_playback_position() + AudioServer.get_time_since_last_mix() - AudioServer.get_output_latency())

func _sequence_duration() -> float:
	return 0.0 if _sequence_ends.is_empty() else _sequence_ends[-1]

func _sequence_index_at(position: float) -> int:
	for index: int in range(_sequence_ends.size()):
		if position < _sequence_ends[index]:
			return index
	return maxi(0, _sequence_ends.size() - 1)

func _process(_delta: float) -> void:
	if _shutting_down:
		return
	_poll_edit_worker()
	if not is_sequence_active:
		if _edit_requested and _edit_worker == null:
			_begin_edit_worker()
		if is_start_pending and not has_pending_edit:
			_start_preview_generator()
		_update_audible_commits()
		_pump_preview()
		return
	if not is_sequence_active or _sequence_building:
		return
	var index: int = _sequence_index_at(sequence_position)
	if index != sequence_index:
		sequence_index = index
		segment = int(_sequence_parts[index].segment)
		tracks = _sequence_parts[index].tracks.duplicate(true)
		sequence_section_changed.emit(index)

func _on_stream_finished() -> void:
	if not is_sequence_active or is_sequence_finished or _sequence_building:
		return
	is_playing = false
	_offset = _sequence_duration()
	sequence_index = maxi(0, _sequence_parts.size() - 1)
	segment = int(_sequence_parts[sequence_index].segment)
	is_sequence_finished = true
	sequence_finished.emit()

func clear_sequence() -> void:
	stop()
	_cancel_preview_context()
	_sequence_generation += 1
	_join_sequence_worker()
	is_sequence_active = false
	is_sequence_finished = false
	_sequence_building = false
	_sequence_should_play = false
	_sequence_ends.clear()
	_sequence_parts.clear()
	sequence_index = 0
	_offset = 0.0
	_signature = ""
	_dirty = true

func _join_sequence_worker() -> void:
	if _sequence_worker != null and _sequence_worker.is_started():
		if _sequence_cancel != null:
			_sequence_cancel.cancel()
		_sequence_worker.wait_to_finish()
	_sequence_worker = null
	_sequence_cancel = null

func play_sequence(history: Array, value: String) -> bool:
	if _shutting_down:
		return false
	# Validate before touching a current transport, then own immutable snapshots.
	var definition: Dictionary = Catalog.get_song(value)
	if definition.is_empty() or history.is_empty() or history.size() != Catalog.section_count(value):
		return false
	for index: int in range(history.size()):
		if not history[index] is Dictionary or history[index].get("segment") != index + 1 or not history[index].get("tracks") is Array or history[index].tracks.is_empty():
			return false
		for item: Variant in history[index].tracks:
			if not item is Dictionary or str(item.get("song_id", value)) != value:
				return false
	clear_sequence()
	set_song(value)
	_sequence_parts = history.duplicate(true)
	sequence_source_hash = JSON.stringify(_sequence_parts).sha256_text()
	is_sequence_active = true
	_cancel_preview_context()
	_sequence_building = true
	_sequence_should_play = true
	var generation: int = _sequence_generation
	var started: int = Time.get_ticks_msec()
	sequence_longest_chunk_ms = 0
	var prepared_parts: Array = []
	for index: int in range(_sequence_parts.size()):
		var chunk_start: int = Time.get_ticks_msec()
		var part_segment: int = int(_sequence_parts[index].segment)
		var part_inputs: Array = []
		# All metadata and source-note lookups are completed on the main thread.
		for original: Dictionary in _sequence_parts[index].tracks:
			if not bool(original.get("active", false)):
				continue
			var item: Dictionary = original.duplicate(true)
			item["song_id"] = value
			var key: String = Score.stem_cache_key(item,part_segment,value)
			if _cache.has(key):
				part_inputs.append({"key":key,"cached":_cache[key]})
			else:
				part_inputs.append({"key":key,"track":item,"notes":Score.notes(item,part_segment)})
		prepared_parts.append({"frames":roundi(Catalog.loop_seconds(value,part_segment)*SAMPLE_RATE),"step_seconds":Catalog.step_seconds(value),"legacy":value=="before_rain","inputs":part_inputs})
		sequence_longest_chunk_ms = maxi(sequence_longest_chunk_ms, Time.get_ticks_msec() - chunk_start)
		sequence_preparing.emit(0, _sequence_parts.size())
	var worker: Thread = Thread.new()
	var token: RefCounted = Renderer.CancelToken.new()
	_sequence_worker = worker
	_sequence_cancel = token
	var error: Error = worker.start(Renderer.render_sequence.bind(prepared_parts,token))
	if error != OK:
		_sequence_worker = null
		_sequence_cancel = null
		clear_sequence()
		return false
	while worker.is_alive():
		await get_tree().process_frame
		if generation != _sequence_generation or not is_inside_tree():
			return false
	if generation != _sequence_generation:
		return false
	var rendered: Dictionary = worker.wait_to_finish()
	_sequence_worker = null
	_sequence_cancel = null
	if rendered.is_empty():
		clear_sequence()
		return false
	var finish_start: int = Time.get_ticks_msec()
	var pcm: PackedByteArray = rendered.pcm
	_sequence_ends.assign(rendered.ends)
	if _cache.size() > 48:
		_cache.clear()
	_cache.merge(rendered.cache, true)
	var stream: AudioStreamWAV = AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = SAMPLE_RATE
	stream.stereo = false
	stream.loop_mode = AudioStreamWAV.LOOP_DISABLED
	stream.data = pcm
	_player.stream = stream
	segment = int(_sequence_parts[0].segment)
	tracks = _sequence_parts[0].tracks.duplicate(true)
	sequence_index = 0
	_offset = 0.0
	_dirty = false
	_sequence_building = false
	sequence_longest_chunk_ms = maxi(sequence_longest_chunk_ms, Time.get_ticks_msec() - finish_start)
	sequence_build_ms = Time.get_ticks_msec() - started
	sequence_preparing.emit(_sequence_parts.size(),_sequence_parts.size())
	if _sequence_should_play:
		start()
	return true

func _bar_frames() -> int:
	return maxi(1, roundi(Catalog.bar_steps(song_id) * get_step_seconds() * SAMPLE_RATE))

func _audible_preview_frame() -> int:
	if _preview_playback == null or not is_playing:
		return roundi(_offset * SAMPLE_RATE)
	_update_missing_preview_frames()
	# Generator mixed time includes fallback zeros during an underrun. Content
	# time excludes those frames; never announce samples not yet submitted.
	_last_raw_preview_frame = _preview_base_frame + roundi(_sample_clock() * SAMPLE_RATE)
	return clampi(_last_raw_preview_frame-_missing_preview_frames,_preview_base_frame,_written_frame)

func _update_missing_preview_frames() -> void:
	var skips: int = _preview_playback.get_skips()
	if skips == 0:
		return
	if skips > _last_observed_skips:
		_underrun_observations += 1
		_total_skip_events += skips-_last_observed_skips
		_last_observed_skips = skips
	# Read a stable bounded snapshot across the mix thread. Ring reads precede
	# mixed-time updates in Godot; an interrupted snapshot can only undercount
	# the gap, so keep the cumulative maximum and retry on the next frame.
	for attempt: int in 3:
		var before: int = roundi(_preview_playback.get_playback_position()*SAMPLE_RATE)
		var queued: int = _preview_buffer_capacity-_preview_playback.get_frames_available()
		var after: int = roundi(_preview_playback.get_playback_position()*SAMPLE_RATE)
		if before == after:
			var consumed: int = _written_frame-_preview_base_frame-queued
			var missing: int = maxi(_missing_preview_frames,maxi(0,after-consumed))
			_total_missing_frames += missing-_missing_preview_frames
			_missing_preview_frames = missing
			break

func _safe_boundary() -> int:
	# Pickups and meter changes have unequal bars. Choose from the actual score
	# map, strictly after audible content and never before already queued PCM.
	return _next_bar_frame(maxi(_audible_preview_frame()+1,_written_frame),true)

func _bar_boundary_frames() -> Array[int]:
	var result: Array[int] = []
	for step: float in Catalog.bar_boundaries(song_id,segment):
		var frame: int = clampi(roundi(step*get_step_seconds()*SAMPLE_RATE),0,get_frame_count())
		if not result.has(frame): result.append(frame)
	if not result.has(0): result.push_front(0)
	if not result.has(get_frame_count()): result.append(get_frame_count())
	result.sort()
	return result

func _next_bar_frame(frame: int, inclusive: bool = false) -> int:
	var loop_frames: int = maxi(1,get_frame_count())
	var cycle_start: int = floori(float(maxi(0,frame))/float(loop_frames))*loop_frames
	for offset: int in _bar_boundary_frames():
		var candidate: int = cycle_start+offset
		if candidate>frame or (inclusive and candidate==frame): return candidate
	return cycle_start+loop_frames

func get_applied_pcm() -> PackedByteArray:
	return _applied_pcm

func get_preview_diagnostics() -> Dictionary:
	var heard_frame: int = _audible_preview_frame()
	return {"desired_revision":desired_revision,"applied_revision":applied_revision,"render_revision":_render_revision,
		"applied_frame":_applied_frame,"target_frame":_pending_frame,"written_frame":_written_frame,
		"audible_frame":heard_frame,"bar_frames":_bar_frames(),"bar_boundary_frames":_bar_boundary_frames(),"sample_rate":SAMPLE_RATE,
		"buffer_seconds":PREVIEW_BUFFER_SECONDS,"skips":0 if _preview_playback == null else _preview_playback.get_skips(),
		"start_stage":_preview_start_stage,"prepared_frames":_preview_samples.size(),
		"missing_frames":_missing_preview_frames,"missing_seconds":float(_missing_preview_frames)/SAMPLE_RATE,
		"total_missing_frames":_total_missing_frames,"total_skip_events":_total_skip_events,
		"recovery_policy":"exclude zero-fill from content clock; preserve queued PCM order",
		"underrun_observations":_underrun_observations,"buffer_capacity":_preview_buffer_capacity,
		"raw_audible_frame":_last_raw_preview_frame if is_playing else heard_frame,
		"build_ms":_last_build_ms,"max_prepare_main_ms":_max_prepare_main_ms,"deferred_boundaries":_deferred_boundaries,
		"write_commits":_write_commits.duplicate(true),"worker_active":_edit_worker != null}

func _preview_key() -> String:
	return song_id + ":" + str(segment) + ":" + JSON.stringify(tracks)

func _queue_preview_edit() -> void:
	desired_revision += 1
	_dirty = true
	_edit_requested = true
	if _edit_cancel != null:
		_edit_cancel.cancel()
	_pending_frame = _safe_boundary() if is_playing else -1
	_prepared_edit = {}
	edit_queued.emit(desired_revision)
	var key: String = _preview_key()
	if _preview_mix_cache.has(key):
		var cached: Dictionary = _preview_mix_cache[key].duplicate()
		cached["revision"] = desired_revision
		cached["tracks"] = tracks.duplicate(true)
		_prepared_edit = cached
		_edit_requested = false
		if not is_playing:
			_commit_paused_edit()

func _begin_edit_worker() -> void:
	if is_sequence_active or not _edit_requested:
		return
	var begin: int = Time.get_ticks_msec()
	var inputs: Array = []
	for original: Dictionary in tracks:
		if not bool(original.get("active",false)):
			continue
		var item: Dictionary = original.duplicate(true)
		item["song_id"] = song_id
		var key: String = Score.stem_cache_key(item,segment,song_id)
		inputs.append({"key":key,"cached":_cache[key]} if _cache.has(key) else {"key":key,"track":item,"notes":Score.notes(item,segment)})
	var part: Dictionary = {"inputs":inputs,"frames":get_frame_count(),"step_seconds":get_step_seconds(),"legacy":song_id=="before_rain"}
	_edit_job = {"context":_preview_context,"revision":desired_revision,"tracks":tracks.duplicate(true),"key":_preview_key(),"started":begin}
	_edit_requested = false
	_edit_cancel = Renderer.CancelToken.new()
	_edit_worker = Thread.new()
	var error: Error = _edit_worker.start(Renderer.render_preview.bind(part,_edit_cancel))
	if error != OK:
		_edit_worker = null
		_edit_cancel = null
		push_error("Unable to prepare preview audio: " + str(error))
	_max_prepare_main_ms = maxi(_max_prepare_main_ms,Time.get_ticks_msec()-begin)

func _poll_edit_worker() -> void:
	if _edit_worker == null or _edit_worker.is_alive():
		return
	var result: Dictionary = _edit_worker.wait_to_finish()
	_edit_worker = null
	_edit_cancel = null
	if is_sequence_active or int(_edit_job.context) != _preview_context or int(_edit_job.revision) != desired_revision or result.is_empty():
		return
	_last_build_ms = Time.get_ticks_msec() - int(_edit_job.started)
	if _cache.size() > 48:
		_cache.clear()
	_cache.merge(result.cache,true)
	result["revision"] = desired_revision
	result["tracks"] = _edit_job.tracks
	_prepared_edit = result
	if _preview_mix_cache.size() > 8:
		_preview_mix_cache.clear()
	_preview_mix_cache[_edit_job.key] = result
	if not is_playing:
		_commit_paused_edit()
		if is_start_pending:
			_start_preview_generator()

func _commit_paused_edit() -> void:
	if int(_prepared_edit.get("revision",-1)) != desired_revision:
		return
	_preview_samples = _prepared_edit.stereo
	_render_revision = desired_revision
	_audible_commits.clear()
	_pending_frame = -1
	_dirty = false
	_apply_audible_edit(_prepared_edit,roundi(_offset*SAMPLE_RATE))

func _apply_audible_edit(edit: Dictionary, frame: int) -> void:
	applied_revision = int(edit.revision)
	applied_tracks = edit.tracks.duplicate(true)
	_applied_pcm = edit.pcm
	_applied_frame = frame
	edit_applied.emit(applied_revision,applied_tracks.duplicate(true))

func _update_audible_commits() -> void:
	if not is_playing or _preview_playback == null:
		return
	var heard: int = _audible_preview_frame()
	while not _audible_commits.is_empty() and int(_audible_commits[0].frame) <= heard:
		var commit: Dictionary = _audible_commits.pop_front()
		_apply_audible_edit(commit.edit,int(commit.frame))
		if applied_revision == desired_revision:
			_pending_frame = -1

func _pump_preview() -> void:
	if not is_playing or _preview_playback == null or _preview_samples.is_empty():
		return
	var available: int = _preview_playback.get_frames_available()
	# A normal refill needs at most a loop split plus one edit split. Bound the
	# work even if a malformed buffer/section is ever supplied by loaded data.
	var slices: int = 0
	while available > 0 and slices < 8:
		slices += 1
		if has_pending_edit and _render_revision != desired_revision and _pending_frame >= 0 and _written_frame >= _pending_frame:
			if int(_prepared_edit.get("revision",-1)) == desired_revision:
				_preview_samples = _prepared_edit.stereo
				_render_revision = desired_revision
				_audible_commits.append({"frame":_written_frame,"edit":_prepared_edit})
				_write_commits.append({"frame":_written_frame,"revision":desired_revision,"song_id":song_id,"segment":segment,"pcm_sha256":_prepared_edit.pcm_sha256})
				if _write_commits.size() > 64:
					_write_commits.pop_front()
			else:
				_pending_frame = _next_bar_frame(maxi(_pending_frame,_written_frame))
				_deferred_boundaries += 1
		var local_frame: int = posmod(_written_frame,_preview_samples.size())
		var count: int = mini(available,_preview_samples.size()-local_frame)
		if has_pending_edit and _render_revision != desired_revision and _pending_frame > _written_frame:
			count = mini(count,_pending_frame-_written_frame)
		if count <= 0:
			push_error("Preview generator refused an empty sample slice")
			break
		var slice: PackedVector2Array = _preview_samples.slice(local_frame,local_frame+count)
		if not _preview_playback.push_buffer(slice):
			break
		if _capture_preview:
			_pushed_capture.append_array(slice)
		_written_frame += count
		available -= count

func _start_preview_generator() -> void:
	if is_playing or _preview_samples.is_empty() or has_pending_edit:
		return
	var generator: AudioStreamGenerator = AudioStreamGenerator.new()
	generator.mix_rate = SAMPLE_RATE
	generator.buffer_length = PREVIEW_BUFFER_SECONDS
	_trace_preview_start("assign_stream")
	_player.stream = generator
	_trace_preview_start("play")
	_player.play()
	_trace_preview_start("get_playback")
	_preview_playback = _player.get_stream_playback() as AudioStreamGeneratorPlayback
	# Godot 4.7's playback keeps only a raw generator pointer (fixed by upstream
	# PR #124816 in 4.8). AudioServer can still mix its fade-out after stop/free.
	# Keep the resource alive exactly as long as its playback, without a cycle.
	_preview_playback.set_meta("_generator_keepalive",generator)
	_preview_buffer_capacity = _preview_playback.get_frames_available()
	_missing_preview_frames = 0
	_last_observed_skips = 0
	_underrun_observations = 0
	_preview_base_frame = roundi(_offset*SAMPLE_RATE)
	_written_frame = _preview_base_frame
	is_playing = true
	is_start_pending = false
	_trace_preview_start("pump")
	_pump_preview()
	_trace_preview_start("playing")

func _trace_preview_start(stage: String) -> void:
	_preview_start_stage = stage
	if OS.get_environment("RAINY_AUDIO_TRACE") == "1":
		print("AUDIO_PREVIEW_TRACE " + stage + " " + JSON.stringify({"frames":_preview_samples.size(),"offset":_offset,"desired":desired_revision,"applied":applied_revision}))

func _cancel_preview_context() -> void:
	_preview_context += 1
	if _edit_cancel != null:
		_edit_cancel.cancel()
	_edit_requested = false
	_prepared_edit = {}
	_preview_samples = PackedVector2Array()
	_preview_playback = null
	_applied_pcm = PackedByteArray()
	applied_tracks = []
	applied_revision = desired_revision
	_audible_commits.clear()
	_pending_frame = -1
	is_start_pending = false

func _switch_preview_context() -> void:
	var resume: bool = is_playing or is_start_pending
	if is_instance_valid(_player):
		_player.stop()
	is_playing = false
	_cancel_preview_context()
	_offset = 0.0
	_signature = ""
	is_start_pending = resume
	_queue_preview_edit()

func set_tracks(value: Array) -> void:
	if is_sequence_active or _shutting_down:
		return
	if not value.is_empty() and value[0].has("song_id"):
		set_song(str(value[0].song_id))
	var signature: String = JSON.stringify(value)
	if signature == _signature:
		return
	_signature = signature
	tracks = value.duplicate(true)
	_queue_preview_edit()

func set_segment(value: int) -> void:
	if is_sequence_active or _shutting_down:
		return
	var next_segment: int = clampi(value, 1, Catalog.section_count(song_id))
	if segment != next_segment:
		segment = next_segment
		_switch_preview_context()

func set_song(value: String) -> void:
	if is_sequence_active or _shutting_down:
		return
	if value == song_id:
		return
	var definition: Dictionary = Catalog.get_song(value)
	if definition.is_empty() or not str(definition.get("status", "")).begins_with("playable"):
		push_error("Unsupported audio song: " + value)
		return
	song_id = value
	segment = clampi(segment, 1, Catalog.section_count(song_id))
	_cache.clear()
	_preview_mix_cache.clear()
	_switch_preview_context()

func get_step_seconds() -> float:
	return Catalog.step_seconds(song_id)

func get_frame_count() -> int:
	return maxi(1, roundi(Catalog.loop_seconds(song_id, segment) * SAMPLE_RATE))

func get_loop_seconds() -> float:
	# The PCM length is the actual clock, within one sample of the score duration.
	return float(get_frame_count()) / SAMPLE_RATE

func set_volume(value: float) -> void:
	_volume = clampf(value, 0.0, 1.0)
	if is_instance_valid(_player):
		_player.volume_db = linear_to_db(maxf(_volume, 0.0001))

func start() -> void:
	if _shutting_down:
		return
	if _sequence_building:
		_sequence_should_play = true
		return
	if is_sequence_active and is_sequence_finished:
		return
	if not is_instance_valid(_player):
		return
	if not is_sequence_active:
		if is_playing:
			return
		is_start_pending = true
		if _preview_samples.is_empty() and not has_pending_edit:
			_queue_preview_edit()
		if has_pending_edit:
			_commit_paused_edit()
		_start_preview_generator()
		return
	if _dirty:
		_build_mix()
	if _player.stream == null:
		return
	if not is_playing:
		_player.play(_offset)
		is_playing = true

func stop() -> void:
	_offset = sequence_position if is_sequence_active else current_time
	is_start_pending = false
	if _sequence_building:
		_sequence_should_play = false
	is_playing = false
	if is_instance_valid(_player):
		_player.stop()
	if not is_sequence_active:
		_preview_playback = null
		_audible_commits.clear()
		if has_pending_edit:
			_commit_paused_edit()

func restart() -> void:
	stop()
	_offset = 0.0
	if is_sequence_active:
		sequence_index = 0
		is_sequence_finished = false
		segment = int(_sequence_parts[0].segment)
	start()

func _mark_dirty() -> void:
	_dirty = true
	if is_playing and not _queued:
		_queued = true
		call_deferred("_refresh")

func _refresh() -> void:
	_queued = false
	# Preview changes are prepared by the worker and written at a sample boundary.

func _build_mix() -> void:
	var frames: int = get_frame_count()
	var mixed: PackedFloat32Array = PackedFloat32Array()
	mixed.resize(frames)
	for track_value in tracks:
		var track: Dictionary = track_value
		if not bool(track.get("active", false)):
			continue
		var key: String = Score.stem_cache_key(track,segment,song_id)
		var stem: PackedFloat32Array
		if _cache.has(key):
			stem = _cache[key]
		else:
			stem = _render_stem(track)
			if _cache.size() > 48:
				_cache.clear()
			_cache[key] = stem
		for i in frames:
			mixed[i] += stem[i]
	var bytes: PackedByteArray = PackedByteArray()
	bytes.resize(frames * 2)
	for i in frames:
		var sample: float = float(mixed[i]) * 0.52
		# Soft limiting prevents stacked chord/FX voices from clipping.
		sample = sample / (1.0 + absf(sample) * 0.7)
		bytes.encode_s16(i * 2, int(clampf(sample, -0.98, 0.98) * 32767.0))
	var stream: AudioStreamWAV = AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = SAMPLE_RATE
	stream.stereo = false
	stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
	stream.loop_begin = 0
	stream.loop_end = frames
	stream.data = bytes
	# The old player keeps advancing while synthesis runs. Capture its clock
	# immediately before swapping streams so edits do not rewind the song.
	var position: float = current_time
	_player.stream = stream
	_dirty = false
	# Synchronous offline helper for waveform export/verification only.
	# Runtime start()/set_tracks() never calls this expensive method.
	_edit_requested = false
	_prepared_edit = {"pcm":bytes,"stereo":Renderer.stereo_from_pcm(bytes),"revision":desired_revision,"tracks":tracks.duplicate(true),"pcm_sha256":bytes.hex_encode().sha256_text()}
	_commit_paused_edit()
	if is_playing:
		_player.play(position)

func _render_stem(track: Dictionary) -> PackedFloat32Array:
	var timed_track: Dictionary = track.duplicate(true)
	timed_track["song_id"] = song_id
	return Renderer.render_stem(timed_track, Score.notes(timed_track, segment), get_step_seconds(), get_frame_count(), song_id == "before_rain")

func _render_note(samples: PackedFloat32Array, note: Dictionary, role: String, instrument: String) -> void:
	Renderer.render_note(samples, note, role, instrument, get_step_seconds(), song_id == "before_rain")

func _apply_effect(samples: PackedFloat32Array, effect: String) -> void:
	Renderer.apply_effect(samples, effect, get_step_seconds())

func begin_shutdown() -> Array[WeakRef]:
	# Terminal shutdown only. Normal pause/resume continues to use stop().
	if _shutting_down:
		return _shutdown_refs
	_shutting_down = true
	if is_instance_valid(_player):
		if _player.has_stream_playback():
			_shutdown_refs.append(weakref(_player.get_stream_playback()))
		if _player.stream != null:
			_shutdown_refs.append(weakref(_player.stream))
	if _preview_playback != null:
		_shutdown_refs.append(weakref(_preview_playback))
	_sequence_generation += 1
	_preview_context += 1
	_sequence_should_play = false
	is_start_pending = false
	_edit_requested = false
	_join_sequence_worker()
	if _edit_worker != null and _edit_worker.is_started():
		if _edit_cancel != null:
			_edit_cancel.cancel()
		_edit_worker.wait_to_finish()
	_edit_worker = null
	_edit_cancel = null
	if is_instance_valid(_player):
		_player.stop()
		_player.stream = null
	_preview_playback = null
	_sequence_building = false
	_audible_commits.clear()
	_prepared_edit.clear()
	applied_revision = desired_revision
	is_playing = false
	return _shutdown_refs

func _exit_tree() -> void:
	if _shutting_down:
		return
	_sequence_generation += 1
	_join_sequence_worker()
	if _edit_worker != null and _edit_worker.is_started():
		if _edit_cancel != null:
			_edit_cancel.cancel()
		_edit_worker.wait_to_finish()
	_edit_worker = null
	_edit_cancel = null
	if is_instance_valid(_player):
		_player.stop()
	is_playing = false
