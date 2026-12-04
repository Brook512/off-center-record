extends "res://tests/input_pipeline_runner.gd"
## Real native scenes, release-triggered input, mixed-version collection and disk checkpoints.
## godot --headless --path <project> --scene res://tests/native_release_runner.tscn -- --qa
## Inherited cleanup removes only this process's uniquely scoped QA files.

var native_qa_settings_snapshot: Variant = null
var native_qa_settings_protected: bool = false

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	if "--qa" in OS.get_cmdline_user_args() and GameSettings.settings_path() == "user://qa_settings.cfg":
		native_qa_settings_snapshot = FileAccess.get_file_as_bytes(GameSettings.settings_path()) if FileAccess.file_exists(GameSettings.settings_path()) else null
		native_qa_settings_protected = true
	get_tree().current_scene = null
	get_tree().create_timer(1800.0 if "--qa-all-classics" in OS.get_cmdline_user_args() else 180.0,true,false,true).timeout.connect(func():
		if not finished:
			check(false,"native sequence watchdog timed out")
			_finish())
	_run.call_deferred()

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name() != "headless":
		printerr("Native release tests require --headless and --qa.")
		get_tree().quit(2)
		return
	app = get_node("/root/App")
	router = get_node("/root/GGT")
	for file_name: String in ["run.json", "run.json.bak", "library.json", "library.json.bak", "settings.cfg"]:
		var path: String = "user://" + file_name
		protected_files[path] = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope = "native_release_%d_%d_" % [OS.get_process_id(), Time.get_ticks_usec()]
	app.storage_scope = scope
	app.run = null
	app.replay_work = {}
	app.library = []
	GameSettings.set_value("accessibility", "reduced_motion", true)
	GameSettings.set_value("audio", "master_volume", 0.0)
	var qa_fps: int = 60 if "--qa-production-fps" in OS.get_cmdline_user_args() else 240
	GameSettings.set_value("gfx", "fps_limit", qa_fps)
	print("NATIVE ENVIRONMENT: engine=%s display=%s audio=%s fps=%d master=0" % [Engine.get_version_info().string,DisplayServer.get_name(),AudioServer.get_driver_name(),Engine.max_fps])
	check(app.qa_mode and app.storage_path("run.json").begins_with("user://" + scope + "qa_"), "native QA uses isolated storage")
	var legacy_work: Dictionary = _legacy_work()
	check(app._valid_work(legacy_work), "real four-section legacy work remains valid without a nested run")
	app.library = [legacy_work]
	check(app.write_json(app.storage_path("library.json"), {"version":1,"works":app.library}), "legacy collection fixture is written only in the isolated scope")
	app.library = []
	app._load_library()
	check(app.library.size() == 1 and app.library[0].history.size() == 4, "legacy collection survives a real JSON disk round trip")
	var song_ids: Array=["rain-night-walk","canon-in-d"]
	if "--qa-all-classics" in OS.get_cmdline_user_args():
		song_ids=SongCatalog.playable_songs().map(func(song: Dictionary): return str(song.id))
	for song_id: String in song_ids:
		if not await _complete_song(song_id):
			_finish()
			return
	check(app.library.size() == song_ids.size()+1, "collection retains legacy and all tested five-section works")
	var signatures: Array = app.library.map(func(work: Dictionary): return work.signature)
	app.library = []
	app._load_library()
	check(app.library.size() == song_ids.size()+1 and app.library.map(func(work: Dictionary): return work.signature) == signatures, "cold collection load preserves all tested work identities and ordering")
	if app.library.size() == song_ids.size()+1:
		for work: Dictionary in app.library.duplicate(true):
			if not await _replay_work(work):
				_finish()
				return
	_finish()

func _complete_song(song_id: String) -> bool:
	app.show_menu()
	if not await _scene(MENU): return false
	var menu: Node = get_tree().current_scene
	if _named_button(menu,"OpenAlbumsButton") != null:
		if not await _click(_named_button(menu,"OpenAlbumsButton"),"open album shelf"): return false
	check(_named_button(menu,"Song_rain_night_walk") != null and _named_button(menu,"Song_canon_in_d") != null, "main menu exposes both actual playable songs")
	if not await _click(_named_button(menu,"Song_" + song_id.replace("-","_")), "choose " + song_id): return false
	check(menu.selected_song == song_id, "song-cover release selects " + song_id)
	var start: Button = _named_button(menu,"NewGameButton")
	var had_save: bool = app.has_save()
	if not await _click(start,"new game " + song_id,true): return false
	if had_save:
		check(is_instance_valid(menu.popup), "starting another run opens the overwrite confirmation")
		if not await _click(_named_button(menu,"ConfirmNewGameButton"),"confirm next recording"): return false
	if not await _scene(STUDIO): return false
	var studio = get_tree().current_scene
	check(app.run.song_id == song_id and not app.run.legacy_mode, "new-game release launches the selected modern song")
	check(app.run.q == 2 and app.run.tracks.size() == 3 and app.run.used() == 0, "new run has a fixed melody and exactly two empty accompaniment tracks")
	check(app.run.section_count() == 5 and app.run.phrases.size() == 12 and app.run.instruments.size() == 3, "new run uses five sections, twelve card definitions and three devices")
	# The real menu/new-game input path is proven above. Use a reproducible legal
	# opening hand for the later third-device replacement regression.
	var fixture_seed: int = _replacement_fixture_seed(song_id)
	check(fixture_seed > 0, "deterministic replacement fixture has two cards from each initial device")
	if fixture_seed < 1: return false
	app.run.new_run(fixture_seed,false,song_id)
	app.save_run()
	studio._render()
	print("NATIVE FIXTURE: song=%s seed=%d" % [song_id,fixture_seed])
	check(_all_cards(app.run).size() == 8 and _all_cards(app.run).all(func(card: Dictionary): return card.instrument in ["drums","bass"]), "unowned keyboard device contributes no cards to the initial pool")
	check(_named_button(studio,"RecordButton").disabled, "record is disabled until an accompaniment is placed")
	if song_id == "canon-in-d":
		check(int(app.run.song_metadata().bpm) == 84, "Canon metadata is actually 84 BPM")
		check(is_equal_approx(studio.audio.get_loop_seconds(),SongCatalog.loop_seconds(song_id,1)) and studio.audio.get_loop_seconds() > 8.0, "Canon audio clock uses its own BPM and section length")
	var before_melody: Array = MusicScore.notes(app.run.tracks[0],1).duplicate(true)
	var first_id: String = str(app.run.hand[0].id)
	if not await _click(_named_button(studio,"Card_" + first_id.replace("-","_")),"first auto-placement",true): return false
	check(app.run.assigned_row(first_id) == 1 and app.run.used() == 1 and studio.selected_card.is_empty(), "card release automatically fills the first accompaniment without a second lane click")
	if not await _wait_edit_ready(studio) or not await _audio_playing(studio): return false
	check(MusicScore.notes(app.run.tracks[0],1) == before_melody and studio.audio.is_playing, "placing accompaniment preserves the melody and starts the real audio player")
	for part: int in range(1,6):
		studio = get_tree().current_scene
		var used_instruments: Array = []
		for track: Dictionary in app.run.tracks.slice(1):
			if track.active: used_instruments.append(track.instrument)
		# One card for each available instrument; keyboard first exercises its guaranteed unlock draw.
		for instrument: String in ["keys","drums","bass"]:
			if app.run.used() >= app.run.q: break
			if instrument in used_instruments: continue
			for card: Dictionary in app.run.hand:
				if card.instrument != instrument: continue
				if not await _click(_named_button(studio,"Card_" + str(card.id).replace("-","_")),"place " + instrument + " in section " + str(part),true): return false
				if not await _wait_edit_ready(studio): return false
				used_instruments.append(instrument)
				break
		check(app.run.segment == part and app.run.used() > 0, "section %d has playable accompaniment" % part)
		if part == 2:
			check(app.run.tracks.slice(1).any(func(track: Dictionary): return track.active and track.instrument == "keys"), "newly unlocked keyboard card becomes an active accompaniment")
			if not await _replacement_cancel(studio): return false
		var expected_score: int = int(app.run.score) + int(app.run.preview().score)
		if not await _click(_named_button(studio,"RecordButton"),"record section " + str(part),true): return false
		studio._record()
		check(app.run.history.size() == part and app.run.score == expected_score, "record release settles section %d exactly once, including repeated input" % part)
		if part == 5:
			var early_library: Variant = JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("library.json"))) if FileAccess.file_exists(app.storage_path("library.json")) else {}
			check(studio.recording and early_library is Dictionary and early_library.get("works",[]).any(func(item: Dictionary): return item.get("song_id","") == song_id and item.get("score",-1) == expected_score and item.get("history",[]).size() == 5), "final work reaches library disk before the recording animation finishes")
		if not await _record_finished(studio): return false
		var checkpoint: Variant = JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("run.json")))
		check(checkpoint is Dictionary and checkpoint.run.version == 2 and checkpoint.run.song_id == song_id and checkpoint.run.history.size() == part, "section %d reaches the versioned JSON disk save" % part)
		if part < 5:
			var growth_id: String = ["keys","capacity","space","continue"][part - 1]
			var options: Array = app.run.available_growth.filter(func(option: Dictionary): return option.id == growth_id)
			check(options.size() == 1, "expected growth option exists: " + growth_id)
			if options.is_empty(): return false
			var growth_button: Button = _named_button(studio,"FreeGrowth_" + growth_id)
			if growth_button == null: growth_button = _button(studio,str(options[0].name))
			if not await _click(growth_button,"growth " + growth_id,true): return false
			check(app.run.segment == part + 1 and not app.run.awaiting_growth, "growth release enters section %d" % (part + 1))
			if part == 1:
				check("keys" in app.run.owned_instruments and _all_cards(app.run).size() == 12 and app.run.hand.any(func(card: Dictionary): return card.instrument == "keys"), "equipment unlock adds all four keyboard cards and guarantees a new-card draw")
				var exact_checkpoint: Dictionary = app.run.to_dict().duplicate(true)
				app.show_menu()
				if not await _scene(MENU): return false
				app.run = null
				if not await _click(_named_button(get_tree().current_scene,"ContinueButton"),"resume disk checkpoint"): return false
				if not await _scene(STUDIO): return false
				check(app.run.to_dict() == exact_checkpoint, "continue restores the complete JSON state, card pool, growth and RNG")
			elif part == 2:
				check(app.run.q == 3 and app.run.tracks.size() == 4, "expansion creates exactly a third accompaniment lane")
			elif part == 3:
				check(app.run.specialization == "space", "specialization choice is persisted in the live run")
	check(app.run.ended and app.run.history.size() == 5 and not app.run.awaiting_growth, "five sections complete the actual native song")
	var work: Dictionary = app.library[0].duplicate(true)
	check(work.song_id == song_id and work.has("run") and app._valid_work(work), "completed song archives a replayable work with its complete run")
	check(work.history.size() == 5 and work.score == app.run.score, "archived song stores five sections and the actual score")
	var library_count: int = app.library.size()
	app.archive_run()
	check(app.library.size() == library_count, "repeated archive does not duplicate the same work")
	var bad: Dictionary = work.duplicate(true)
	bad.score += 1
	check(not app._valid_work(bad), "collection validation rejects score tampering")
	bad = work.duplicate(true)
	bad.song_id = "canon-in-d" if song_id == "rain-night-walk" else "rain-night-walk"
	check(not app._valid_work(bad), "collection validation rejects a mismatched song identity")
	app.library = []
	app._load_library()
	check(app.library.size() == library_count and app.library[0].signature == work.signature, "completed modern work and existing legacy work survive collection disk reload")
	return true

func _replay_work(work: Dictionary) -> bool:
	var original: Dictionary = app.run.to_dict().duplicate(true)
	var disk: PackedByteArray = FileAccess.get_file_as_bytes(app.storage_path("run.json"))
	var collection_size: int = app.library.size()
	app.play_work(work)
	if not await _scene(STUDIO): return false
	var studio = get_tree().current_scene
	if not await _audio_playing(studio): return false
	check(studio.replaying and studio.run != app.run and studio.audio.is_playing, "archived playback starts in an isolated model: " + str(work.name))
	check(studio.content.find_child("ScorePreview",true,false)==null,"read-only replay hides projected future score")
	if not studio.run.legacy_mode:
		check(_named_button(studio,"DeckPileButton")==null and _named_button(studio,"DiscardPileButton")==null,"read-only replay hides the final run inventory")
		check(_named_button(studio,"DeviceInfo_keys").tooltip_text.contains("本段"),"replay devices describe this recorded section instead of final ownership")
		check(studio.content.find_child("SessionBudget",true,false)==null,"replay never shows the final budget as historical state")
	check(studio.audio.is_sequence_active and studio.audio._player.stream.loop_mode == AudioStreamWAV.LOOP_DISABLED, "whole-work playback uses a continuous non-looping PCM stream")
	await _escape()
	check(is_instance_valid(studio.modal) and not studio.audio.is_playing, "Escape pauses completed-work playback and opens the pause menu")
	await _escape()
	check(not is_instance_valid(studio.modal) and studio.audio.is_playing, "second Escape resumes the same completed-work playback")
	check(app.run.to_dict() == original, "replay pause and resume do not mutate App.run or score")
	var replay_before: Dictionary = studio.run.to_dict().duplicate(true)
	studio._record()
	studio._grow("capacity")
	if not studio.run.hand.is_empty(): studio._play_card(str(studio.run.hand[0].id))
	if not studio.run.hand.is_empty() and studio.has_method("_link_tail"): studio._link_tail(str(studio.run.hand[0].id))
	check(studio.run.to_dict() == replay_before and not studio.recording, "replay rejects record, growth and card placement")
	if work.get("song_id","") == "canon-in-d":
		if not await _natural_canon(studio,work): return false
	else:
		var position: float = 0.0
		for index: int in range(1,work.history.size()):
			position += SongCatalog.loop_seconds(studio.run.song_id,index)
			studio.audio._player.seek(position + 0.1)
			await _replay_index(studio,index)
			check(studio.replay_index == index and studio.run.tracks == work.history[index].tracks, "real playback controller advances archived section %d" % (index + 1))
		studio.audio._player.seek(studio.audio._player.stream.get_length() - 0.05)
		await _replay_finished(studio)
	check(studio.replay_finished and not studio.audio.is_playing, "archived playback stops at its own section count")
	check(app.run.to_dict() == original and app.library.size() == collection_size, "replay never changes the live score, run or collection")
	check(FileAccess.get_file_as_bytes(app.storage_path("run.json")) == disk, "replay preserves the run save byte for byte")
	app.show_library()
	if not await _scene(LIBRARY): return false
	check(_button(get_tree().current_scene,"播放完整作品") != null, "library scene exposes actual replay buttons")
	return true

func _replacement_cancel(studio: Node) -> bool:
	var active: Array = app.run.tracks.slice(1).map(func(track: Dictionary): return track.instrument if track.active else "")
	var candidates: Array = app.run.hand.filter(func(card: Dictionary): return card.instrument not in active)
	check(app.run.used() == app.run.q and not candidates.is_empty(), "full two-track fixture has a third-device card for replacement")
	if candidates.is_empty(): return false
	var card_id: String = str(candidates[0].id)
	var before: Dictionary = app.run.to_dict().duplicate(true)
	check(studio.audio.is_playing, "replacement starts while the arrangement is being auditioned")
	if not await _click(_named_button(studio,"Card_" + card_id.replace("-","_")),"open full-track replacement",true): return false
	check(is_instance_valid(studio.modal) and not studio.audio.is_playing and app.run.to_dict() == before, "replacement prompt pauses audio without committing a change")
	if not await _click(_button(studio,"保留当前编曲"),"cancel replacement while previously playing",true): return false
	check(not is_instance_valid(studio.modal) and studio.audio.is_playing and app.run.to_dict() == before, "replacement cancellation restores the previously playing audition")
	studio.audio.stop()
	studio._render()
	if not await _click(_named_button(studio,"Card_" + card_id.replace("-","_")),"open replacement while already paused",true): return false
	if not await _click(_button(studio,"保留当前编曲"),"cancel replacement while previously paused",true): return false
	check(not is_instance_valid(studio.modal) and not studio.audio.is_playing and app.run.to_dict() == before, "replacement cancellation preserves a previously paused audition")
	studio.audio.start()
	return true

func _replacement_fixture_seed(song_id: String) -> int:
	var fixture: ArrangementRun = ArrangementRun.new()
	for candidate: int in range(1,101):
		fixture.new_run(candidate,false,song_id)
		var drums: int = fixture.hand.filter(func(card: Dictionary): return card.instrument == "drums").size()
		if drums >= 2 and drums <= 3: return candidate
	return -1

func _escape() -> void:
	var key: InputEventKey = InputEventKey.new()
	key.keycode = KEY_ESCAPE
	key.physical_keycode = KEY_ESCAPE
	key.pressed = true
	get_viewport().push_input(key,true)
	await get_tree().process_frame
	key = InputEventKey.new()
	key.keycode = KEY_ESCAPE
	key.physical_keycode = KEY_ESCAPE
	key.pressed = false
	get_viewport().push_input(key,true)
	await get_tree().process_frame

func _natural_canon(studio: Node, work: Dictionary) -> bool:
	var duration: float = studio.audio._player.stream.get_length()
	var expected: float = 0.0
	for part: int in range(1,6): expected += SongCatalog.loop_seconds("canon-in-d",part)
	check(absf(duration - expected) < 0.001 and absf(expected - 57.142857) < 0.001, "Canon contains the actual 57.142857-second five-section PCM")
	var stream_id: int = studio.audio._player.stream.get_instance_id()
	var source_hash: String = studio.audio.sequence_source_hash
	var finish_signals: Array = [0]
	studio.audio.sequence_finished.connect(func(): finish_signals[0] += 1)
	var visited: Array[int] = [0]
	var started: int = Time.get_ticks_msec()
	var previous_time: int = started
	var largest_frame_ms: int = 0
	while not studio.replay_finished and Time.get_ticks_msec() - started < 65000:
		await get_tree().process_frame
		var now: int = Time.get_ticks_msec()
		largest_frame_ms = maxi(largest_frame_ms,now - previous_time)
		previous_time = now
		if not studio.replay_index in visited:
			visited.append(studio.replay_index)
			check(studio.run.tracks == work.history[studio.replay_index].tracks and studio.audio._player.stream.get_instance_id() == stream_id, "natural Canon playback enters section %d without rebuilding the PCM" % (studio.replay_index + 1))
	var elapsed: float = (Time.get_ticks_msec() - started) / 1000.0
	print("NATURAL CANON: %.3f seconds, sections=%s, max_frame=%d ms, build=%d ms, chunk=%d ms" % [elapsed,str(visited),largest_frame_ms,studio.audio.sequence_build_ms,studio.audio.sequence_longest_chunk_ms])
	check(studio.replay_finished and visited == [0,1,2,3,4], "unmodified sample clock naturally visits all five Canon sections")
	check(elapsed >= 55.0 and elapsed < 65.0 and finish_signals[0] == 1, "Canon naturally emits exactly one completion after its real duration")
	check(studio.audio.sequence_source_hash == source_hash and studio.audio._player.stream.get_instance_id() == stream_id, "natural playback retains the immutable source and same PCM")
	return studio.replay_finished

func _legacy_work() -> Dictionary:
	var legacy: ArrangementRun = ArrangementRun.new()
	legacy.new_run(20261201,true,"before_rain")
	for section: int in range(1,5):
		if section > 1:
			for index: int in range(legacy.hand.size()): legacy.place(str(legacy.hand[index].id),index + 1)
		legacy.submit()
		if section < 4: legacy.choose_growth("capacity")
	var data: Dictionary = legacy.to_dict()
	return {"signature":JSON.stringify(data.history).sha256_text(),"date":"2026-12-01T12:00:00","score":legacy.score,"target":legacy.target,"history":data.history,"name":"旧版四段作品"}

func _all_cards(run: ArrangementRun) -> Array:
	return run.hand + run.deck + run.discard

func _named_button(node: Node, target_name: String) -> Button:
	if node is Button and node.name == target_name and not node.is_queued_for_deletion(): return node
	for child: Node in node.get_children():
		var found: Button = _named_button(child,target_name)
		if found != null: return found
	return null

func _click(button: Button, label: String, state_must_wait: bool = false) -> bool:
	check(button != null and not button.disabled, "viewport target available: " + label)
	if button == null or button.disabled: return false
	var count: Array = [0]
	button.pressed.connect(func(): count[0] += 1)
	var snapshot: Dictionary = app.run.to_dict().duplicate(true) if app.run != null else {}
	var point: Vector2 = button.get_global_rect().get_center()
	var motion: InputEventMouseMotion = InputEventMouseMotion.new()
	motion.position = point
	motion.global_position = point
	get_viewport().push_input(motion,true)
	await get_tree().process_frame
	var down: InputEventMouseButton = InputEventMouseButton.new()
	down.position = point
	down.global_position = point
	down.button_index = MOUSE_BUTTON_LEFT
	down.button_mask = MOUSE_BUTTON_MASK_LEFT
	down.pressed = true
	get_viewport().push_input(down,true)
	await get_tree().process_frame
	check(count[0] == 0, "mouse down does not activate: " + label)
	if state_must_wait: check((app.run == null and snapshot.is_empty()) or (app.run != null and app.run.to_dict() == snapshot), "holding the button does not mutate game state: " + label)
	var up: InputEventMouseButton = InputEventMouseButton.new()
	up.position = point
	up.global_position = point
	up.button_index = MOUSE_BUTTON_LEFT
	up.button_mask = 0
	up.pressed = false
	get_viewport().push_input(up,true)
	await get_tree().process_frame
	check(count[0] == 1, "mouse release activates exactly once: " + label)
	return count[0] == 1

func _finish() -> void:
	if not finished and app != null:
		await app.prepare_shutdown_audio()
	if not finished and native_qa_settings_protected:
		var settings_path: String = "user://qa_settings.cfg"
		if native_qa_settings_snapshot == null:
			if FileAccess.file_exists(settings_path): DirAccess.remove_absolute(settings_path)
		else:
			var settings_file: FileAccess = FileAccess.open(settings_path,FileAccess.WRITE)
			if settings_file != null:
				settings_file.store_buffer(native_qa_settings_snapshot)
				settings_file.close()
		var restored_settings: Variant = FileAccess.get_file_as_bytes(settings_path) if FileAccess.file_exists(settings_path) else null
		check(restored_settings == native_qa_settings_snapshot,"native QA restores the pre-test tutorial settings bytes")
	if not finished: print("NATIVE RELEASE SUMMARY (before real-save protection checks): %d checks, %d failures" % [checks,failures])
	super._finish()
