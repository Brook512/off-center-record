extends "res://tests/art_capture_runner.gd"
## Documentation recording only: actual rendered frames and normal viewport input.
## No product scene, rules, artwork or audio clock is changed by this harness.
var _recording_clip: bool=false
var _grab_busy: bool=false
var _next_frame_us: int=0
var _clip_started_us: int=0
var _frames: Array[Image]=[]
var _frame_states: Array=[]
var _clips: Array=[]
var _events: Array=[]
var _clip_id: String=""
const FPS: int=10

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or not "--readme-showcase" in OS.get_cmdline_user_args() or DisplayServer.get_name()=="headless":
		get_tree().quit(2); return
	app=get_node("/root/App"); router=get_node("/root/GGT")
	for filename: String in ["run.json","run.json.bak","library.json","library.json.bak","settings.cfg"]:
		var path: String="user://"+filename
		protected_files[path]=FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope="readme_showcase_%d_%d_"%[OS.get_process_id(),Time.get_ticks_usec()]
	app.storage_scope=scope; app.run=null; app.replay_work={}; app.library=[]
	GameSettings.set_value("audio","master_volume",0.0)
	GameSettings.set_value("gfx","fps_limit",60)
	GameSettings.set_value("accessibility","reduced_motion",false)
	GameSettings.set_value("game","studio_tutorial_complete",true)
	DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN)
	var tag: String="capture-"+str(Time.get_unix_time_from_system()).replace(".","-")
	for argument: String in OS.get_cmdline_user_args():
		if argument.begins_with("--showcase-tag="): tag=argument.trim_prefix("--showcase-tag=").validate_filename()
	capture_directory="res://verification/readme-showcase/"+tag
	if DirAccess.dir_exists_absolute(capture_directory): get_tree().quit(2); return
	DirAccess.make_dir_recursive_absolute(capture_directory)
	capture_build_hash=_build_digest(); capture_started=Time.get_datetime_string_from_system()
	if not await _arrangement_clip(): _finish(); return
	if not await _tail_clip(): _finish(); return
	if not await _unlock_clip(): _finish(); return
	_write_showcase()
	_finish()

func _process(_delta: float) -> void:
	if _recording_clip and not _grab_busy and Time.get_ticks_usec()>=_next_frame_us:
		_next_frame_us+=1000000/FPS
		_grab_frame()

func _grab_frame() -> void:
	_grab_busy=true
	await RenderingServer.frame_post_draw
	if _recording_clip:
		var picture: Image=get_viewport().get_texture().get_image()
		_frames.append(picture)
		var studio: Node=get_tree().current_scene
		var state: Dictionary={"frame":_frames.size()-1,"elapsed_ms":(Time.get_ticks_usec()-_clip_started_us)/1000.0,"segment":app.run.segment,"used":app.run.used(),"capacity":app.run.q,"owned":app.run.owned_instruments.duplicate()}
		if studio.get("audio")!=null:
			state.merge({"audio_time":studio.audio.current_time,"playing":studio.audio.is_playing,"pending":studio.audio.has_pending_edit,"preparing":studio.audio.is_start_pending})
		_frame_states.append(state)
	_grab_busy=false

func _begin_clip(id: String) -> void:
	_frames.clear(); _frame_states.clear(); _events.clear()
	_clip_id=id; _clip_started_us=Time.get_ticks_usec(); _next_frame_us=_clip_started_us
	_recording_clip=true

func _end_clip(description: String) -> void:
	_recording_clip=false
	while _grab_busy: await get_tree().process_frame
	var elapsed: float=(Time.get_ticks_usec()-_clip_started_us)/1000000.0
	var studio: Node=get_tree().current_scene
	if studio.get("audio")!=null: studio.audio.stop()
	var output: String=capture_directory+"/"+_clip_id
	DirAccess.make_dir_recursive_absolute(output)
	var frame_hashes: Array=[]
	for index: int in range(_frames.size()):
		var filename: String=output+"/%04d.png"%index
		check(_frames[index].get_size()==Vector2i(1920,1080),"native showcase frame "+_clip_id+" "+str(index))
		check(_frames[index].save_png(filename)==OK,"saved showcase frame "+str(index))
		frame_hashes.append(FileAccess.get_sha256(filename))
	_clips.append({"id":_clip_id,"description":description,"directory":output,"canvas":[1920,1080],"target_fps":FPS,"duration_seconds":elapsed,"frame_count":_frames.size(),"frame_sha256":frame_hashes,"frame_states":_frame_states.duplicate(true),"actions":_events.duplicate(true),"capture":"continuous actual Godot viewport frames; no fabricated animation; no compositing","master_muted":true})
	_frames.clear(); _frame_states.clear()
	_write_showcase()
	print("SHOWCASE_CLIP ",_clip_id," frames=",frame_hashes.size()," elapsed=",elapsed)

func _showcase_click(studio: Node,button: String,label: String) -> bool:
	_events.append({"elapsed_ms":(Time.get_ticks_usec()-_clip_started_us)/1000.0,"button":button,"description":label})
	return await _click_named(studio,button,label)

func _idle(seconds: float) -> void:
	await get_tree().create_timer(seconds).timeout

func _arrangement_clip() -> bool:
	var fixture: ArrangementRun=ArrangementRun.new()
	check(fixture.new_session(31,"rain-night-walk","groove",2).is_empty(),"opening uses legal session constructor")
	if not await _mount(fixture): return false
	var studio: Node=get_tree().current_scene
	await _wait_edit_ready(studio)
	var drum: String=""; var bass: String=""
	for card: Dictionary in fixture.hand:
		if card.instrument=="drums" and drum.is_empty(): drum=str(card.id)
		if card.instrument=="bass" and bass.is_empty(): bass=str(card.id)
	check(not drum.is_empty() and not bass.is_empty(),"opening contains both unlocked instruments")
	if drum.is_empty() or bass.is_empty(): return false
	_begin_clip("gameplay-live-arrangement")
	await _idle(.8)
	if not await _showcase_click(studio,"Card_"+drum.replace("-","_"),"place drum phrase"): return false
	if not await _wait_edit_ready(studio): return false
	await _idle(1.2)
	if not await _showcase_click(studio,"Card_"+bass.replace("-","_"),"add bass while music is playing"): return false
	if not await _wait_edit_ready(studio): return false
	await _idle(3.0)
	check(fixture.used()==2,"opening ends with two real instruments")
	await _end_clip("Start with two accompaniment lanes; click drums, then add bass during playback. Pending dashed notes settle at an actual bar boundary.")
	return true

func _tail_clip() -> bool:
	var fixture: ArrangementRun=_full_fixture("rain-night-walk")
	if fixture==null: return false
	var tail_id: String=""; var tail_row: int=-1
	for index: int in range(1,fixture.tracks.size()):
		if fixture.tracks[index].get("phrase_part","")=="tail": tail_row=index;tail_id=str(fixture.tracks[index].card_id)
	check(tail_row>0 and fixture.remove_track(tail_row).is_empty(),"remove existing tail through public rule action")
	if not await _mount(fixture): return false
	var studio: Node=get_tree().current_scene
	await _wait_edit_ready(studio)
	if not await _click_named(studio,"PlayButton","start legal expanded arrangement"): return false
	if not await _audio_playing(studio): return false
	_begin_clip("gameplay-phrase-tail")
	await _idle(.7)
	if not await _showcase_click(studio,"LinkTail_"+tail_id.replace("-","_"),"attach a same-instrument ending phrase"): return false
	if not await _wait_edit_ready(studio): return false
	var deadline: float=9.4
	while (Time.get_ticks_usec()-_clip_started_us)/1000000.0<deadline: await get_tree().process_frame
	check(fixture.used()==3 and fixture.tracks.any(func(t: Dictionary): return t.get("phrase_part","")=="tail"),"tail consumes third lane in actual rules")
	await _end_clip("Legally earned third lane: a same-instrument lead and tail occupy two physical lanes, leaving one lane for another instrument. The tail only plays the final complete bar.")
	return true

func _unlock_clip() -> bool:
	var fixture: ArrangementRun=ArrangementRun.new()
	fixture.new_run(31,false,"rain-night-walk")
	check(fixture.play_card(str(fixture.hand[0].id)).get("ok",false),"free fixture places a legal phrase")
	check(fixture.submit().get("ok",false),"free fixture earns actual first recording")
	if not await _mount(fixture): return false
	var studio: Node=get_tree().current_scene
	await _idle(.6)
	_begin_clip("gameplay-unlock")
	await _idle(1.4)
	if not await _showcase_click(studio,"FreeGrowth_keys","unlock electric piano and its four-card pool"): return false
	await _idle(1.2)
	var keys: String=""
	for card: Dictionary in fixture.hand:
		if card.instrument=="keys": keys=str(card.id); break
	check(not keys.is_empty() and fixture.q==2,"keyboard purchase unlocks cards without inventing track capacity")
	if keys.is_empty(): return false
	if not await _showcase_click(studio,"Card_"+keys.replace("-","_"),"place the guaranteed newly unlocked keyboard phrase"): return false
	if not await _wait_edit_ready(studio): return false
	await _idle(3.2)
	await _end_clip("A real first-section reward unlocks the electric piano and four matching phrase cards; the guaranteed new keyboard card enters one of the two existing accompaniment lanes.")
	return true

func _write_showcase() -> void:
	var file: FileAccess=FileAccess.open(capture_directory+"/showcase-manifest.json",FileAccess.WRITE)
	if file!=null:
		file.store_string(JSON.stringify({"schema":"rainy-night/readme-showcase/v1","started":capture_started,"runtime_sha256":capture_build_hash,"capture_harness_sha256":FileAccess.get_sha256("res://tests/readme_showcase_runner.gd"),"engine":Engine.get_version_info().string,"native_resolution":[1920,1080],"clips":_clips,"checks":checks,"failures":failures,"fixture_policy":"Only public constructor/actions; normal viewport mouse press/release. Scenario setup precedes each continuous take.","gif_is_silent":true},"\t"))
		file.close()
