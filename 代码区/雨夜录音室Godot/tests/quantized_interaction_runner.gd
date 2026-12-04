extends "res://tests/native_release_runner.gd"
## Real viewport input into the production scenes; never emits edit_applied.
## The sample clock advances naturally: AudioStreamGenerator cannot be seeked.
## godot --headless --path . --scene res://tests/quantized_interaction_runner.tscn -- --qa

var qa_settings_original: Variant = null
var qa_settings_saved: bool = false
var applied_events: Array = []

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name() != "headless":
		printerr("Quantized interaction tests require --headless and --qa.")
		get_tree().quit(2)
		return
	app = get_node("/root/App")
	router = get_node("/root/GGT")
	for file_name: String in ["run.json","run.json.bak","library.json","library.json.bak","settings.cfg"]:
		var path: String = "user://" + file_name
		protected_files[path] = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	check(GameSettings.settings_path() == "user://qa_settings.cfg", "tutorial settings remain in the QA namespace")
	if GameSettings.settings_path() != "user://qa_settings.cfg":
		_finish()
		return
	qa_settings_original = FileAccess.get_file_as_bytes(GameSettings.settings_path()) if FileAccess.file_exists(GameSettings.settings_path()) else null
	qa_settings_saved = true
	scope = "quantized_%d_%d_" % [OS.get_process_id(),Time.get_ticks_usec()]
	app.storage_scope = scope
	app.run = null
	app.replay_work = {}
	app.library = []
	GameSettings.set_value("accessibility","reduced_motion",true)
	GameSettings.set_value("audio","master_volume",0.0)
	var qa_fps: int = 60 if "--qa-production-fps" in OS.get_cmdline_user_args() else 240
	GameSettings.set_value("gfx","fps_limit",qa_fps)
	print("QUANTIZED ENVIRONMENT: engine=%s display=%s audio=%s fps=%d master=0" % [Engine.get_version_info().string,DisplayServer.get_name(),AudioServer.get_driver_name(),Engine.max_fps])
	GameSettings.set_value("game","studio_tutorial_complete",false)
	if not await _rain_interactions():
		_finish()
		return
	if not await _canon_boundary_and_skip():
		_finish()
		return
	if not await _readonly_replay():
		_finish()
		return
	_finish()

func _open_song(song_id: String) -> Node:
	app.show_menu()
	if not await _scene(MENU): return null
	var menu: Node = get_tree().current_scene
	if not await _click(_named_button(menu,"Song_" + song_id.replace("-","_")),"select quantized test song"): return null
	var had_save: bool = app.has_save()
	if not await _click(_button(menu,"自由录音"),"open actual new run",true): return null
	if had_save and not await _click(_button(menu,"开始新录音"),"confirm new test song"): return null
	if not await _scene(STUDIO): return null
	var studio: Node = get_tree().current_scene
	check(app.run.song_id == song_id and app.run.q == 2 and app.run.used() == 0, "real menu opens the selected empty two-track song")
	# Legal deterministic fixture: all actions below still use actual viewport input.
	app.run.new_run(2,false,song_id)
	app.save_run()
	studio._render()
	if not await _settled(studio): return null
	applied_events.clear()
	studio.audio.edit_applied.connect(func(revision: int, tracks: Array):
		applied_events.append({"revision":revision,"tracks":tracks.duplicate(true)}))
	print("QUANTIZED FIXTURE: song=%s seed=2" % song_id)
	return studio

func _rain_interactions() -> bool:
	var studio: Node = await _open_song("rain-night-walk")
	if studio == null: return false
	check(studio.tutorial_stage == 1 and _visible(studio,"CoachPanel") and _visible(studio,"CoachText"), "fresh run shows the first audible-action guide")
	var first_id: String = _unassigned_card("drums")
	if not await _card_click(studio,first_id,"first drum audition"): return false
	if not await _settled(studio) or not await _audio_playing(studio): return false
	await get_tree().process_frame
	check(studio.tutorial_stage == 2 and _active_count(studio.audio.applied_tracks) == 1, "guide advances only after one accompaniment actually starts playing")
	if not await _early_bar(studio): return false
	var previous: Array = studio.audio.applied_tracks.duplicate(true)
	var pcm_before: String = studio.audio.get_applied_pcm().hex_encode().sha256_text()
	var replacement: String = _unassigned_card("drums")
	if not await _card_click(studio,replacement,"queue alternate drum card"): return false
	_pending_ui(studio,previous)
	var keys_status: Label = studio.find_child("DeviceStatus_keys",true,false)
	var bass_status: Label = studio.find_child("DeviceStatus_bass",true,false)
	var drums_status: Label = studio.find_child("DeviceStatus_drums",true,false)
	check(not app.run.owned_instruments.has("keys") and keys_status != null and not keys_status.text.contains("◌") and not keys_status.text.contains("●") and keys_status.get_theme_color("font_color") == Color("8b7e81"), "locked keyboard device never claims a pending or audible connection")
	check(app.run.owned_instruments.has("bass") and bass_status != null and not bass_status.text.contains("◌") and not bass_status.text.contains("●"), "owned but empty bass device ignores inactive placeholder changes")
	check(drums_status != null and drums_status.text.contains("◌"), "the drum device with a real queued accompaniment shows its pending marker")
	check(studio.audio.get_applied_pcm().hex_encode().sha256_text() == pcm_before, "queued edit does not replace the audible PCM before its boundary")
	check(studio.tutorial_stage == 2, "queued replacement does not prematurely advance the guide")
	var before_record: Dictionary = app.run.to_dict().duplicate(true)
	var record: Button = _named_button(studio,"RecordButton")
	await _mouse_click(record.get_global_rect().get_center())
	studio._record()
	check(not studio.recording and app.run.to_dict() == before_record, "disabled record hit and direct controller action both reject an unsettled edit")
	if not await _settled(studio): return false
	check(_tracks_equal(studio.audio.applied_tracks,app.run.tracks) and _tracks_equal(studio.view._tracks,app.run.tracks), "audible tracks and solid note lines converge to the accepted target")
	_boundary_check(studio)
	check(not _named_button(studio,"RecordButton").disabled and not _visible(studio,"PendingProgress") and studio.view._pending_tracks.is_empty(), "settled state clears pending progress and ghost notes and enables recording")

	if not await _early_bar(studio): return false
	applied_events.clear()
	previous = studio.audio.applied_tracks.duplicate(true)
	for index: int in range(3):
		if not await _card_click(studio,_unassigned_card("drums"),"rapid same-device revision " + str(index + 1)): return false
	if not await _card_click(studio,_unassigned_card("bass"),"merge bass into the latest pending arrangement"): return false
	var latest_revision: int = studio.audio.desired_revision
	var desired: Array = app.run.tracks.duplicate(true)
	_pending_ui(studio,previous)
	check(studio.tutorial_stage == 2, "two desired instruments still show the one-audible-instrument guide while queued")
	if not await _settled(studio): return false
	check(studio.audio.applied_revision == latest_revision and _tracks_equal(studio.audio.applied_tracks,desired), "rapid edits commit the final same-track choice and retain the other-track addition")
	check(applied_events.size() == 1 and applied_events[0].revision == latest_revision, "edits before the submission deadline coalesce into one audible commit")
	await get_tree().process_frame
	check(studio.tutorial_stage == 3, "guide reaches recording only after two instruments actually play")
	if not await _held_card_boundary(studio): return false
	if not await _effect_feedback(studio): return false

	if not await _early_bar(studio): return false
	if not await _card_click(studio,_unassigned_card("drums"),"queue edit before pausing"): return false
	desired = app.run.tracks.duplicate(true)
	await _escape()
	check(is_instance_valid(studio.modal) and not studio.audio.is_playing, "pause stops audition while the pending target is being prepared")
	if not await _settled(studio): return false
	check(not studio.audio.is_playing and _tracks_equal(studio.audio.applied_tracks,desired), "paused preparation silently commits the latest target without restarting audio")
	await _escape()
	if not await _audio_playing(studio): return false
	check(not is_instance_valid(studio.modal) and _tracks_equal(studio.audio.applied_tracks,desired), "resume auditions the committed paused edit")

	if not await _early_bar(studio): return false
	if not await _card_click(studio,_unassigned_card("bass"),"queue edit before leaving the studio"): return false
	check(studio.audio.has_pending_edit, "save-resume fixture leaves with an unsettled audible edit")
	var saved_target: Dictionary = app.run.to_dict().duplicate(true)
	var disk: Variant = JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("run.json")))
	check(disk is Dictionary and app.run._normalise(disk.run) == saved_target, "disk already stores the accepted target and does not depend on transport progress")
	app.show_menu()
	if not await _scene(MENU): return false
	app.run = null
	if not await _click(_button(get_tree().current_scene,"继续上次的录音"),"restore accepted queued target"): return false
	if not await _scene(STUDIO): return false
	studio = get_tree().current_scene
	if not await _settled(studio): return false
	check(app.run.to_dict() == saved_target and _tracks_equal(studio.audio.applied_tracks,app.run.tracks), "reload restores the exact target, cards and RNG with no orphan pending state")
	check(not studio.audio.is_playing and studio.tutorial_stage == 1, "restored audition stays paused and guide still requires actual playback")
	if not await _click(_named_button(studio,"PlayButton"),"audition restored arrangement"): return false
	if not await _audio_playing(studio): return false
	await get_tree().process_frame
	check(studio.tutorial_stage == 3, "restored two-instrument playback advances the audible guide")
	studio = await _restore_preview_cycles(studio,3)
	if studio == null: return false
	if not await _click(_named_button(studio,"RecordButton"),"record after queue has settled",true): return false
	if not await _record_finished(studio): return false
	check(studio.tutorial_stage == 4 and app.run.history.size() == 1 and not studio.audio.has_pending_edit, "recorded first section has no stale edit and shows the growth guide")
	var growth: Dictionary = app.run.available_growth[0]
	if not await _click(_button(studio,str(growth.name)),"first growth completes the guide",true): return false
	check(app.run.segment == 2 and studio.tutorial_stage == 0 and bool(GameSettings.get_value("game","studio_tutorial_complete",false)), "first growth completes and persists the tutorial")
	var settings_disk: ConfigFile = ConfigFile.new()
	check(settings_disk.load(GameSettings.settings_path()) == OK and bool(settings_disk.get_value("game","studio_tutorial_complete",false)), "tutorial completion survives a real settings-file read")
	if not await _settled(studio): return false
	if not await _card_click(studio,_unassigned_card("drums"),"audition after unlocking an empty keyboard device"): return false
	var unlocked_keys_status: Label = studio.find_child("DeviceStatus_keys",true,false)
	check(app.run.owned_instruments.has("keys") and studio.audio.has_pending_edit and unlocked_keys_status != null and not unlocked_keys_status.text.contains("◌") and not unlocked_keys_status.text.contains("●"), "an owned empty keyboard ignores the changed count of inactive keyboard placeholders")
	if not await _settled(studio): return false
	return true

func _canon_boundary_and_skip() -> bool:
	GameSettings.set_value("game","studio_tutorial_complete",false)
	var studio: Node = await _open_song("canon-in-d")
	if studio == null: return false
	var original: Dictionary = app.run.to_dict().duplicate(true)
	if not await _click(_named_button(studio,"SkipGuideButton"),"skip guide without changing the game",true): return false
	check(studio.tutorial_stage == 0 and not _visible(studio,"CoachPanel") and app.run.to_dict() == original, "skip changes only guide visibility and its completion setting")
	if not await _card_click(studio,_unassigned_card("drums"),"start Canon audition"): return false
	if not await _settled(studio) or not await _audio_playing(studio): return false
	if not await _early_bar(studio): return false
	var previous: Array = studio.audio.applied_tracks.duplicate(true)
	if not await _card_click(studio,_unassigned_card("bass"),"queue Canon accompaniment at 84 BPM"): return false
	_pending_ui(studio,previous)
	if not await _settled(studio): return false
	_boundary_check(studio)
	check(_tracks_equal(studio.audio.applied_tracks,app.run.tracks) and studio.tutorial_stage == 0, "Canon commits at its own clock and does not reopen a skipped guide")
	return true

func _readonly_replay() -> bool:
	var live: Dictionary = app.run.to_dict().duplicate(true)
	var disk: PackedByteArray = FileAccess.get_file_as_bytes(app.storage_path("run.json"))
	var completed: ArrangementRun = ArrangementRun.new()
	completed.new_run(2,true,"canon-in-d")
	for part: int in range(1,6):
		if part > 1:
			for card: Dictionary in completed.hand: completed.play_card(str(card.id))
		completed.submit()
		if part < 5: completed.choose_growth(str(completed.available_growth[0].id))
	var data: Dictionary = completed.to_dict()
	var work: Dictionary = {"signature":JSON.stringify(completed._normalise(data.history)).sha256_text(),"date":"2026-12-04T00:00:00","name":"量化试听回归作品","score":completed.score,"target":completed.target,"song_id":completed.song_id,"history":data.history,"run":data}
	check(app._valid_work(work), "read-only replay fixture is a fully validated five-section work")
	app.play_work(work)
	if not await _scene(STUDIO): return false
	var studio: Node = get_tree().current_scene
	check(studio.replay_preparing, "replay pause fixture catches the actual asynchronous preparation")
	await _escape()
	check(is_instance_valid(studio.modal), "Escape can open pause while a whole-work PCM is being prepared")
	var preparing_deadline: int = Time.get_ticks_msec() + 15000
	while studio.replay_preparing and Time.get_ticks_msec() < preparing_deadline:
		await get_tree().process_frame
	check(not studio.replay_preparing and not studio.audio.is_playing, "finishing preparation preserves the user's pause intent")
	await _escape()
	if not await _audio_playing(studio): return false
	check(studio.replaying and studio.audio.is_sequence_active and not studio.audio.has_pending_edit and studio.tutorial_stage == 0, "whole-work replay has neither edit queue nor beginner guide")
	var revision: int = studio.audio.desired_revision
	studio._play_card(str(app.run.hand[0].id))
	studio._record()
	var called: Array = [false]
	studio._edit(func(): called[0] = true; return "")
	check(not called[0] and not studio.audio.has_pending_edit and studio.audio.desired_revision == revision and app.run.to_dict() == live, "replay rejects edit callbacks and card/record handlers without touching the live model")
	check(FileAccess.get_file_as_bytes(app.storage_path("run.json")) == disk, "replay with quantized editing enabled leaves the run save byte-for-byte unchanged")
	return true

func _held_card_boundary(studio: Node) -> bool:
	if not await _early_bar(studio): return false
	if not await _card_click(studio,_unassigned_card("drums"),"queue revision before holding another card"): return false
	var held_id: String = _unassigned_card("drums")
	var button: Button = _named_button(studio,"Card_" + held_id.replace("-","_"))
	check(button != null,"next card remains a real hit target during a pending revision")
	if button == null: return false
	var hits: Array = [0]
	button.pressed.connect(func(): hits[0] += 1)
	var target_before_release: Dictionary = app.run.to_dict().duplicate(true)
	# parse_input_event updates global Input state as well as the real viewport.
	# Viewport.push_input alone is retained in legacy routing tests.
	var point: Vector2 = get_viewport().get_final_transform() * button.get_global_rect().get_center()
	var motion: InputEventMouseMotion = InputEventMouseMotion.new()
	motion.position = point
	motion.global_position = point
	Input.parse_input_event(motion)
	await get_tree().process_frame
	var down: InputEventMouseButton = InputEventMouseButton.new()
	down.position = point
	down.global_position = point
	down.button_index = MOUSE_BUTTON_LEFT
	down.button_mask = MOUSE_BUTTON_MASK_LEFT
	down.pressed = true
	Input.parse_input_event(down)
	await get_tree().process_frame
	check(Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) and is_instance_valid(button) and button.is_pressed(), "physical input pipeline holds the intended card across a bar boundary")
	var settled: bool = await _settled(studio)
	check(settled and is_instance_valid(button) and not button.is_queued_for_deletion() and hits[0] == 0 and app.run.to_dict() == target_before_release, "audible boundary refresh preserves the held card and does not prematurely play it")
	var up: InputEventMouseButton = InputEventMouseButton.new()
	up.position = point
	up.global_position = point
	up.button_index = MOUSE_BUTTON_LEFT
	up.pressed = false
	Input.parse_input_event(up)
	await get_tree().process_frame
	await get_tree().process_frame
	check(not Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) and hits[0] == 1 and app.run.assigned_row(held_id) > 0, "releasing a card after the bar change still applies that exact choice once")
	return await _settled(studio)

func _effect_feedback(studio: Node) -> bool:
	if not await _click(_named_button(studio,"PlayButton"),"pause before changing an effect"): return false
	check(not studio.audio.is_playing, "effect audition starts in the explicitly paused state")
	var other_led: ColorRect = studio.find_child("EffectLED_reverb",true,false)
	var previous_other: Color = other_led.color
	if not await _click(_named_button(studio,"Effect_delay"),"change only the delay effect while paused",true): return false
	var delay_led: ColorRect = studio.find_child("EffectLED_delay",true,false)
	other_led = studio.find_child("EffectLED_reverb",true,false)
	check(studio.audio.has_pending_edit and delay_led.color == StudioUI.GOLD and other_led.color == previous_other, "only the changed effect shows its pending lamp")
	if not await _settled(studio): return false
	check(not studio.audio.is_playing and studio.tutorial_stage == 1, "silent effect commit requires a new audition before the recording guide")
	var play: Button = _named_button(studio,"PlayButton")
	check(studio.coach_outlines.any(func(outline: Panel): return is_instance_valid(outline) and outline.get_global_rect().has_point(play.get_global_rect().get_center())), "paused edited arrangement highlights the actual play button")
	if not await _click(play,"listen to the silently committed effect"): return false
	if not await _audio_playing(studio): return false
	await get_tree().process_frame
	check(studio.tutorial_stage == 3, "playing the new effect restores the record guide")
	if not await _early_bar(studio): return false
	delay_led = studio.find_child("EffectLED_delay",true,false)
	var previous_delay: Color = delay_led.color
	if not await _click(_named_button(studio,"Effect_reverb"),"queue only the reverb effect",true): return false
	delay_led = studio.find_child("EffectLED_delay",true,false)
	other_led = studio.find_child("EffectLED_reverb",true,false)
	check(other_led.color == StudioUI.GOLD and delay_led.color == previous_delay, "another pending effect does not relabel the already audible delay lamp")
	return await _settled(studio)

func _restore_preview_cycles(studio: Node, count: int) -> Node:
	var expected: Dictionary = app.run.to_dict().duplicate(true)
	for cycle: int in range(count):
		app.show_menu()
		if not await _scene(MENU): return null
		if not await _click(_button(get_tree().current_scene,"继续上次的录音"),"recovery audition cycle " + str(cycle + 1)): return null
		if not await _scene(STUDIO): return null
		studio = get_tree().current_scene
		if not await _settled(studio): return null
		check(not studio.audio.is_playing and app.run.to_dict() == expected, "recovery cycle %d restores the paused exact arrangement" % (cycle + 1))
		if not await _click(_named_button(studio,"PlayButton"),"release play after recovery " + str(cycle + 1)): return null
		if not await _audio_playing(studio): return null
		check(app.run.to_dict() == expected, "recovery cycle %d starts audio without mutating the run" % (cycle + 1))
	return studio

func _pending_ui(studio: Node, audible_before: Array) -> void:
	check(studio.audio.has_pending_edit and studio.audio.desired_revision > studio.audio.applied_revision, "accepted target has a pending audio revision")
	check(_tracks_equal(studio.audio.applied_tracks,audible_before) and _tracks_equal(studio.view._tracks,audible_before), "solid note lines continue to represent the audible snapshot while queued")
	check(_tracks_equal(studio.view._pending_tracks,app.run.tracks), "ghost note preview represents the accepted target instead of the audible snapshot")
	check(_visible(studio,"PendingLabel") and _visible(studio,"PendingProgress"), "pending edit has visible text and progress feedback")
	check(_named_button(studio,"RecordButton").disabled, "record button is visibly disabled until the latest revision is audible")

func _boundary_check(studio: Node) -> void:
	var diagnostics: Dictionary = studio.audio.get_preview_diagnostics()
	var bar_frames: int = roundi(SongCatalog.bar_steps(app.run.song_id) * SongCatalog.step_seconds(app.run.song_id) * StudioAudio.SAMPLE_RATE)
	check(diagnostics.has("applied_frame") and diagnostics.has("target_frame") and diagnostics.has("written_frame"), "preview exposes sample-frame diagnostics for its real submission boundary")
	if diagnostics.has("applied_frame"):
		check(int(diagnostics.applied_frame) > 0 and int(diagnostics.applied_frame) % bar_frames == 0, "audible commit occurs on the song's actual bar boundary")
	print("QUANTIZED BOUNDARY: song=%s bar_frames=%d diagnostics=%s" % [app.run.song_id,bar_frames,JSON.stringify(diagnostics)])

func _early_bar(studio: Node) -> bool:
	if not await _settled(studio) or not await _audio_playing(studio): return false
	var bar_seconds: float = SongCatalog.bar_steps(app.run.song_id) * SongCatalog.step_seconds(app.run.song_id)
	var deadline: int = Time.get_ticks_msec() + 10000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		var phase: float = fposmod(studio.audio.current_time,bar_seconds)
		if phase >= 0.15 and phase < 0.35: return true
	check(false,"could not reach an early natural bar window")
	return false

func _settled(studio: Node) -> bool:
	var deadline: int = Time.get_ticks_msec() + 15000
	while Time.get_ticks_msec() < deadline:
		await get_tree().process_frame
		if not studio.audio.has_pending_edit and not studio.audio.is_edit_preparing and not studio.audio.is_start_pending:
			await get_tree().process_frame
			return true
	check(false,"latest audio edit did not reach an applied or silently prepared state")
	return false

func _card_click(studio: Node, card_id: String, label: String) -> bool:
	check(not card_id.is_empty(),"legal unassigned card exists: " + label)
	return false if card_id.is_empty() else await _click(_named_button(studio,"Card_" + card_id.replace("-","_")),label,true)

func _unassigned_card(instrument: String) -> String:
	for card: Dictionary in app.run.hand:
		if card.instrument == instrument and app.run.assigned_row(str(card.id)) < 0: return str(card.id)
	return ""

func _active_count(tracks: Array) -> int:
	return tracks.slice(1).filter(func(track: Dictionary): return track.get("active",false)).size()

func _tracks_equal(a: Array, b: Array) -> bool:
	return app.run._normalise(a) == app.run._normalise(b)

func _visible(parent: Node, node_name: String) -> bool:
	var found: Node = parent.find_child(node_name,true,false)
	return found is Control and found.is_visible_in_tree() and not found.is_queued_for_deletion()

func _finish() -> void:
	if finished: return
	if app != null:
		await app.prepare_shutdown_audio()
	if qa_settings_saved:
		var path: String = "user://qa_settings.cfg"
		if qa_settings_original == null:
			if FileAccess.file_exists(path): DirAccess.remove_absolute(path)
		else:
			var file: FileAccess = FileAccess.open(path,FileAccess.WRITE)
			if file != null:
				file.store_buffer(qa_settings_original)
				file.close()
		var restored: Variant = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
		check(restored == qa_settings_original,"pre-test QA settings bytes are restored after tutorial tests")
	print("QUANTIZED INTERACTION SUMMARY: %d checks, %d failures" % [checks,failures])
	super._finish()
