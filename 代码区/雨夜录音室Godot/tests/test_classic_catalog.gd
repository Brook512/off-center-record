extends SceneTree
## Exercises real catalog, non-4/4 transport, strict score rejection, save/replay
## identities, and the record shelf without starting an audio player.
const Run = preload("res://core/arrangement_run.gd")
const EXPECTED = ["rain-night-walk","canon-in-d","fur-elise","turkish-march","sugar-plum","nocturne-op9-2","clair-de-lune","spring","the-swan","blue-danube","the-entertainer"]
var passed: int = 0
var failures: Array[String] = []
var archived: Array = []

func _init() -> void:
	call_deferred("execute")

func check(condition: bool, label: String) -> void:
	if condition: passed += 1
	else:
		failures.append(label)
		push_error(label)

func execute() -> void:
	SongCatalog.clear_cache()
	_test_invalid_data()
	_test_compound_timing()
	SongCatalog.clear_cache()
	_test_real_songs()
	_test_legacy()
	await _test_record_ui()
	print("CLASSIC_CATALOG_TESTS %d passed %d failed" % [passed,failures.size()])
	quit(0 if failures.is_empty() else 1)

func _score(id: String) -> Dictionary:
	return JSON.parse_string(FileAccess.get_file_as_string(SongCatalog.get_song(id).score_file))

func _test_invalid_data() -> void:
	var song: Dictionary = SongCatalog.get_song("rain-night-walk")
	var score: Dictionary = _score("rain-night-walk")
	check(SongCatalog.validate_score_data(song,score).is_empty(),"existing original is valid input")
	check(not SongCatalog.is_playable("missing-song") and SongCatalog.score_section("missing-song",1).is_empty(),"unknown song has no notes and is not playable")
	check(not SongCatalog.is_playable("after_midnight") and not SongCatalog.is_playable("before_rain"),"planned and archival songs excluded from new-game shelf")
	check(SongCatalog.loop_seconds("missing-song",1) == 0,"unknown song cannot silently use 4/4 duration")
	for kind: String in ["id","bpm","meter","pulse","sections","pattern","overflow","nan","bar_gap","pickup","too_long","too_many_bars"]:
		var damaged: Dictionary = score.duplicate(true)
		var meta: Dictionary = song.duplicate(true)
		match kind:
			"id": damaged.song_id = "canon-in-d"
			"bpm": damaged.bpm = 84
			"meter": damaged.meter = [3,8]
			"pulse": damaged.pulse_steps = 6
			"sections": damaged.sections.pop_back()
			"pattern": damaged.sections[0].patterns.bass.pop_back()
			"overflow": damaged.sections[0].melody[0].duration = 65
			"nan": damaged.sections[0].melody[0].step = NAN
			"bar_gap":
				damaged.sections[0].bar_map = SongCatalog.bar_map(song.id,1)
				damaged.sections[0].bar_map[1].start_step += 1
			"pickup":
				damaged.sections[0].bar_map = SongCatalog.bar_map(song.id,1)
				damaged.sections[0].bar_map[1].pickup = true
			"too_long": meta.sections[0].steps = 513
			"too_many_bars": meta.sections[0].bars = 65
		check(not SongCatalog.validate_score_data(meta,damaged).is_empty(),"reject malformed score: " + kind)
	var saved_catalog: Dictionary = SongCatalog._catalog.duplicate(true)
	SongCatalog._catalog.songs.append(song.duplicate(true))
	SongCatalog._validation.clear()
	check(not SongCatalog.is_playable(song.id),"duplicate registry identities cannot create ambiguous new games")
	SongCatalog._catalog = saved_catalog
	SongCatalog._validation.clear()
	var missing: Dictionary = song.duplicate(true)
	missing.id = "fixture-missing"
	missing.score_file = "res://content/scores/no-such-fixture.json"
	SongCatalog._catalog.songs.append(missing)
	check(not SongCatalog.is_playable(missing.id),"playable status alone does not expose a missing score")
	SongCatalog._catalog = saved_catalog.duplicate(true)
	SongCatalog._validation.clear()

func _fixture(id: String, meter: Array, pulse: int, pickup: int = 0, note_step: float = -1) -> Dictionary:
	var bar_size: int = int(meter[0] * 16 / meter[1])
	var song: Dictionary = {"id":id,"name":id,"status":"playable_test","bpm":90,"target":900,"meter":meter,"steps_per_beat":4,"pulse_steps":pulse,"sections":[]}
	var score: Dictionary = {"schema_version":1,"song_id":id,"bpm":90,"meter":meter,"steps_per_beat":4,"pulse_steps":pulse,"sections":[]}
	for part_index: int in range(5):
		var measures: Array = []
		var cursor: int = 0
		if pickup > 0:
			measures.append({"source_bar":0,"start_step":0,"length_steps":pickup,"meter":meter,"pickup":true})
			cursor = pickup
		for bar: int in range(2):
			measures.append({"source_bar":bar+1,"start_step":cursor,"length_steps":bar_size,"meter":meter,"pickup":false})
			cursor += bar_size
		var definition: Dictionary = {"id":"%s-%d" % [id,part_index+1],"steps":cursor,"bars":measures.size(),"bar_map":measures.duplicate(true)}
		song.sections.append(definition)
		var part: Dictionary = definition.duplicate(true)
		part.melody = [_note(0,1,"melody")]
		part.patterns = {}
		for role: String in ["drums","bass","keys"]:
			part.patterns[role] = []
			for pattern: int in range(4):
				var notes: Array = []
				if note_step >= 0:
					notes.append(_note(note_step,0.5,role))
				else:
					for bar: Dictionary in measures:
						notes.append(_note(float(bar.start_step),minf(1,float(bar.length_steps)),role))
				part.patterns[role].append(notes)
		score.sections.append(part)
	return {"song":song,"score":score}

func _note(step: float, duration: float, role: String) -> Dictionary:
	return {"step":step,"duration":duration,"pitch":36 if role=="drums" else 60,"velocity":0.5,"drum":"kick" if role=="drums" else ""}

func _install(fixture: Dictionary) -> void:
	var error: String = SongCatalog.validate_score_data(fixture.song,fixture.score)
	check(error.is_empty(),"synthetic score conforms to the production schema: " + fixture.song.id + " " + error)
	SongCatalog._catalog.songs.append(fixture.song.duplicate(true))
	SongCatalog._scores[fixture.song.id] = fixture.score.duplicate(true)
	SongCatalog._validation[fixture.song.id] = error

func _test_compound_timing() -> void:
	for test: Array in [[[3,8],2,6],[[9,8],6,18],[[12,8],6,24],[[3,4],4,12],[[6,4],4,24]]:
		var meter: Array = test[0]
		var id: String = "fixture-%d-%d" % [meter[0],meter[1]]
		_install(_fixture(id,meter,int(test[1])))
		check(SongCatalog.bar_steps(id) == test[2] and SongCatalog.pulse_steps(id) == test[1],id+" keeps meter and pulse independent")
		check(is_equal_approx(SongCatalog.loop_seconds(id,1),float(test[2])*2.0/6.0),id+" uses quarter BPM for actual duration")
	var pickup: Dictionary = _fixture("fixture-pickup",[3,8],2,2)
	_install(pickup)
	check(SongCatalog.bar_boundaries("fixture-pickup",1) == [0.0,2.0,8.0,14.0],"pickup preserves true first downbeat and terminal boundary")
	check(is_equal_approx(SongCatalog.loop_seconds("fixture-pickup",1),14.0/6.0),"pickup is neither dropped nor padded to 4/4")
	var mismatched: Dictionary = pickup.song.duplicate(true)
	mismatched.sections[0].bar_map[1].start_step += 2
	check(not SongCatalog.validate_score_data(mismatched,pickup.score).is_empty(),"metadata cannot disagree with score downbeats")
	_install(_fixture("fixture-pulse-on",[9,8],6,2,8))
	_install(_fixture("fixture-pulse-off",[9,8],6,2,6))
	var pulse_run: RefCounted = Run.new()
	var compound_pickup: Array = SongCatalog.bar_map("fixture-pulse-on",1)
	check(not pulse_run._on_pulse(0,compound_pickup,6) and pulse_run._on_pulse(2,compound_pickup,6),"short compound-meter pickup does not invent a new downbeat")
	var scores: Array = []
	for id: String in ["fixture-pulse-on","fixture-pulse-off"]:
		var run: RefCounted = Run.new()
		run.new_run(444,false,id)
		check(run.play_card(run.hand[0].id).ok,id+" uses a real card and MusicScore notes")
		scores.append(run._modern_preview(run.tracks,2,[],"").score)
		var restored: RefCounted = Run.new()
		check(restored.from_dict(JSON.parse_string(JSON.stringify(run.to_dict()))).is_empty(),id+" accepts a non-4/4 save")
	check(scores[1] - scores[0] == 24,"9/8 offbeat scoring follows pickup-relative dotted-quarter pulses, not quarter modulo")

func _test_real_songs() -> void:
	var songs: Array = SongCatalog.playable_songs()
	var ids: Array = songs.map(func(song: Dictionary): return song.id)
	var expected_sorted: Array = EXPECTED.duplicate()
	ids.sort()
	expected_sorted.sort()
	check(ids == expected_sorted,"shelf exposes exactly ten verified classics plus original")
	for id: String in EXPECTED:
		var error: String = SongCatalog.validate_song(id)
		check(error.is_empty(),id+" production score validates: "+error)
		if not error.is_empty(): continue
		var run: RefCounted = Run.new()
		run.new_run(703460024,false,id)
		check(run.song_id == id and not run.legacy_mode and run.section_count() == 5 and run.target == 900,id+" starts modern five-section rules")
		for index: int in range(5):
			for card: Dictionary in run.hand:
				if not run.tracks.any(func(track: Dictionary) -> bool: return track.active and track.role==card.role):
					run.play_card(card.id)
			var boundaries: Array = SongCatalog.bar_boundaries(id,index+1)
			check(boundaries.size() == int(SongCatalog.section(id,index+1).bars)+1 and boundaries[0] == 0 and boundaries.back() == SongCatalog.section_steps(id,index+1),id+" complete actual measure boundaries %d" % (index+1))
			check(not MusicScore.notes(run.tracks[0],index+1).is_empty() and run.preview().score > 0,id+" actual score notes support section %d" % (index+1))
			var resume: RefCounted = Run.new()
			check(resume.from_dict(JSON.parse_string(JSON.stringify(run.to_dict()))).is_empty(),id+" editable state restores at section %d" % (index+1))
			check(resume.preview() == run.preview(),id+" restored preview is deterministic at section %d" % (index+1))
			check(run.submit().ok and resume.submit().ok and resume.to_dict() == run.to_dict(),id+" restored recording matches original at section %d" % (index+1))
			if index < 4:
				var growth: String = ["keys","capacity","sync","continue"][index]
				check(run.choose_growth(growth).is_empty() and resume.choose_growth(growth).is_empty() and resume.to_dict() == run.to_dict(),id+" next draw and growth deterministic at section %d" % (index+1))
		var completed: Dictionary = run.to_dict()
		var copied: RefCounted = Run.new()
		check(copied.from_dict(JSON.parse_string(JSON.stringify(completed))).is_empty() and copied.ended and copied.history.size()==5 and copied.song_id==id,id+" complete album round-trip retains identity")
		for entry: Dictionary in copied.history:
			check(entry.song_id == id and entry.tracks.all(func(track: Dictionary) -> bool: return track.song_id==id),id+" replay section retains score identity %d" % entry.segment)
		var work: Dictionary = {"signature":JSON.stringify(completed.history).sha256_text(),"date":"2026-12-04","score":run.score,"target":run.target,"history":completed.history,"name":SongCatalog.get_song(id).name,"song_id":id,"run":completed}
		check(root.get_node("App")._valid_work(JSON.parse_string(JSON.stringify(work))),id+" archive validates after JSON export")
		archived.append(work)
		var damaged: Dictionary = completed.duplicate(true)
		damaged.song_id = "missing-song"
		var before: String = JSON.stringify(copied.to_dict())
		check(not copied.from_dict(damaged).is_empty() and JSON.stringify(copied.to_dict())==before,id+" unknown replacement song rejected transactionally")

func _test_legacy() -> void:
	var legacy: RefCounted = Run.new()
	legacy.new_run(42,true,"before_rain")
	for index: int in range(4):
		if index > 0:
			legacy.choose_growth("capacity")
			legacy.place(legacy.hand[0].id,1)
		legacy.submit()
	var data: Dictionary = legacy.to_dict()
	var restored: RefCounted = Run.new()
	check(restored.from_dict(JSON.parse_string(JSON.stringify(data))).is_empty() and restored.to_dict() == data,"old v1 completed game retains four-section original state")
	check(restored.section_count()==4 and restored.song_id=="before_rain" and not SongCatalog.is_playable("before_rain"),"legacy playback remains separate from modern record shelf")
	var work: Dictionary = {"signature":JSON.stringify(data.history).sha256_text(),"date":"2026-12-01","score":legacy.score,"target":legacy.target,"history":data.history,"name":"雨落之前"}
	check(root.get_node("App")._valid_work(JSON.parse_string(JSON.stringify(work))),"old history-only recording survives expanded catalog")
	archived.append(work)

func _test_record_ui() -> void:
	# Load after autoload registration: --script compiles before GameSettings
	# exists, whereas scene UI scripts normally load after the autoloads.
	var ui: GDScript = load("res://ui/studio_ui.gd")
	var menu: Control = load("res://scenes/main_menu.tscn").instantiate()
	root.add_child(menu)
	await process_frame
	check(menu.selections.size() == SongCatalog.playable_songs().size(),"record shelf is populated from verified catalog")
	check(menu.has_node("SelectedRecord/NewGameButton") and menu.has_node("SelectedRecord/ContinueButton") and menu.has_node("SelectedRecord/LibraryButton"),"primary menu controls have stable node names")
	for id: String in menu.selections:
		var button: Button = menu.selections[id]
		check(button.position.y + button.size.y <= 735 and button.position.x + button.size.x <= 1100,id+" shelf tile fits 1920x1080 rack without text overlap")
		menu._select_song(id)
		check(menu.selected_song==id and menu.song_title.text==SongCatalog.get_song(id).name and menu.song_cover.texture==ui.paper_tex(ui.album_cover(id)),id+" preview uses selected record identity and own art")
	menu._select_song("missing-song")
	check(menu.selected_song != "missing-song","invalid UI selection cannot start hidden or missing song")
	menu.free()
	var app: Node = root.get_node("App")
	var old_library: Array = app.library
	app.library = archived
	var library_scene: Control = load("res://scenes/library.tscn").instantiate()
	root.add_child(library_scene)
	await process_frame
	var grid: GridContainer = library_scene.get_node("ArchivedRecords").get_child(0)
	check(grid.get_child_count()==archived.size(),"archive shelf preserves modern and legacy recordings together")
	for index: int in range(archived.size()):
		var item: Control = grid.get_child(index)
		var work: Dictionary = archived[index]
		var id: String = str(work.get("song_id","before_rain"))
		check(item.get_node("WorkTitle").text==work.name and item.get_meta("song_id")==id and item.get_node("WorkCover").texture==ui.paper_tex(ui.album_cover(id)),id+" archive retains name and corresponding cover")
	library_scene.free()
	app.library = old_library
	await process_frame
