extends "res://tests/native_release_runner.gd"
## Rendered evidence only. It never awards itself visual PASS.
## Launch non-headless with -- --qa --art-capture [--art-pages|--art-themes]
## Optional: --art-theme=clair-de-lune --art-tag=round01
## Fixtures use constructors/actions and isolated saves, never forged score/history.

var capture_directory: String = ""
var capture_entries: Array = []
var capture_events: Array = []
var capture_build_hash: String = ""
var capture_started: String = ""
var capture_finishing: bool = false
var art_archive_blocker: String = ""

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	if "--qa" in OS.get_cmdline_user_args() and GameSettings.settings_path() == "user://qa_settings.cfg":
		native_qa_settings_snapshot = FileAccess.get_file_as_bytes(GameSettings.settings_path()) if FileAccess.file_exists(GameSettings.settings_path()) else null
		native_qa_settings_protected = true
	get_tree().current_scene = null
	get_tree().create_timer(1200.0,true,false,true).timeout.connect(func():
		if not finished:
			check(false,"art capture watchdog timed out")
			_finish())
	_run.call_deferred()

func _run() -> void:
	var fixtures_only: bool = "--art-fixtures-only" in OS.get_cmdline_user_args()
	if not "--qa" in OS.get_cmdline_user_args() or not "--art-capture" in OS.get_cmdline_user_args() or (DisplayServer.get_name() == "headless" and not fixtures_only):
		printerr("Art evidence requires an actual renderer, --qa and --art-capture; no captures made.")
		get_tree().quit(2)
		return
	app = get_node("/root/App")
	router = get_node("/root/GGT")
	for filename: String in ["run.json","run.json.bak","library.json","library.json.bak","settings.cfg"]:
		var path: String = "user://"+filename
		protected_files[path] = FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope = "art_capture_%d_%d_" % [OS.get_process_id(),Time.get_ticks_usec()]
	app.storage_scope = scope
	app.run = null
	app.replay_work = {}
	app.library = []
	GameSettings.set_value("audio","master_volume",0.0)
	GameSettings.set_value("gfx","fps_limit",60)
	GameSettings.set_value("accessibility","reduced_motion",false)
	GameSettings.set_value("game","studio_tutorial_complete",true)
	if not fixtures_only: DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN)
	var tag: String = "round-"+str(Time.get_unix_time_from_system()).replace(".","-")
	for argument: String in OS.get_cmdline_user_args():
		if argument.begins_with("--art-tag="):
			tag = argument.trim_prefix("--art-tag=").validate_filename()
	capture_directory = "res://verification/art-integration-20261204/"+tag
	check(not DirAccess.dir_exists_absolute(capture_directory),"capture run uses a fresh evidence directory")
	if DirAccess.dir_exists_absolute(capture_directory):
		get_tree().quit(2)
		return
	check(DirAccess.make_dir_recursive_absolute(capture_directory)==OK,"evidence directory created")
	capture_started = Time.get_datetime_string_from_system()
	capture_build_hash = _build_digest()
	var supplemental: bool = "--art-supplemental" in OS.get_cmdline_user_args()
	var pages: bool = not supplemental and not "--art-themes" in OS.get_cmdline_user_args()
	var themes: bool = not supplemental and not "--art-pages" in OS.get_cmdline_user_args()
	print("ART CAPTURE START ",capture_directory," renderer=",DisplayServer.get_name()," content=",capture_build_hash)
	if fixtures_only:
		for song: Dictionary in SongCatalog.playable_songs():
			var fixture: ArrangementRun = _full_fixture(str(song.id))
			check(fixture!=null,"legal three-lane fixture available: "+str(song.id))
			if fixture!=null:
				var restored: ArrangementRun=ArrangementRun.new()
				check(restored.from_dict(JSON.parse_string(JSON.stringify(fixture.to_dict()))).is_empty(),"full fixture JSON roundtrip: "+str(song.id))
		var winning: ArrangementRun=_winning_fixture()
		check(winning!=null and winning.ended and winning.score>=winning.target,"legal completed contract fixture exists")
		_finish()
		return
	if pages and not await _capture_pages():
		_finish()
		return
	if themes and not await _capture_themes():
		_finish()
		return
	if supplemental and not await _capture_supplemental():
		_finish()
		return
	_finish()

func _capture_supplemental() -> bool:
	# These are real reachable secondary pages, not hand-built mockups.
	var opening: ArrangementRun=ArrangementRun.new()
	check(opening.new_session(31,"canon-in-d","groove",2).is_empty(),"supplemental session uses public constructor")
	if not await _mount(opening): return false
	var studio: Node=get_tree().current_scene
	var before_readonly: Dictionary=app.run.to_dict().duplicate(true)
	await _escape()
	check(_named_button(studio,"ResumeButton")!=null and _named_button(studio,"PauseSettingsButton")!=null,"real physical pause controls are present")
	await _capture("supp-01-pause","actual Escape pause menu")
	await _escape()
	if not await _click_named(studio,"DeckPileButton","inspect actual draw pile"): return false
	await _capture("supp-02-draw-pile","actual draw-pile contents; read only")
	if not await _click_named(studio,"ClosePileButton","close read-only draw pile"): return false
	if not await _click_named(studio,"DiscardPileButton","inspect actual empty discard pile"): return false
	await _capture("supp-03-empty-discard","actual empty discard contents")
	await _escape()
	if not await _click_named(studio,"CommissionDetailsButton","open exact commission conditions"): return false
	await _capture("supp-04-commission-details","actual exact criterion values and targets")
	await _escape()
	if not await _click_named(studio,"DeviceInfo_drums","inspect owned drum device"): return false
	await _capture("supp-05-device-owned","actual owned device information")
	if not await _click_named(studio,"CloseDeviceDetailsButton","close owned device details"): return false
	if not await _click_named(studio,"DeviceInfo_keys","inspect locked keyboard"): return false
	check(_named_button(studio,"CloseDeviceDetailsButton")!=null,"locked device opens real details rather than only a toast")
	await _capture("supp-06-device-locked","actual locked device information")
	if is_instance_valid(studio.modal): await _escape()
	check(app.run.to_dict()==before_readonly,"pause, pile and device inspection preserve entire run state")
	var record: Button=_named_button(studio,"PlayButton")
	if record!=null: record.grab_focus()
	await _capture_key(KEY_TAB)
	check(get_viewport().gui_get_focus_owner()!=null,"real Tab input leaves a focused studio control")
	await _capture("supp-07-keyboard-focus","real Tab focus transition; no hover")
	var full: ArrangementRun=_full_fixture("canon-in-d")
	if full==null or not await _mount(full): return false
	studio=get_tree().current_scene
	if not await _click_named(studio,"DiscardPileButton","inspect nonempty discard"): return false
	await _capture("supp-08-used-discard","actual nonempty discard contents")
	await _escape()
	if not await _click_named(studio,"DeviceInfo_keys","inspect unlocked keyboard"): return false
	await _capture("supp-09-device-unlocked","actual unlocked keyboard information")
	if not await _click_named(studio,"CloseDeviceDetailsButton","close unlocked device details"): return false
	if not await _click_named(studio,"OpenExchangeButton","exchange with actual two-coin budget"): return false
	await _capture("supp-17-exchange-insufficient","actual insufficient budget; generated by capacity/keyboard purchases")
	var unaffordable: Button=_named_button(studio,"ConfirmExchange")
	check(unaffordable!=null and unaffordable.disabled,"insufficient-budget exchange cannot confirm")
	await _escape()
	app.show_menu()
	if not await _scene(MENU): return false
	var menu: Node=get_tree().current_scene
	if not await _click_named(menu,"GuideButton","open illustrated manual"): return false
	await _capture("supp-10-manual","actual manual from storefront")
	await _escape()
	if not await _click_named(menu,"CreditsButton","open authors and licenses"): return false
	await _capture("supp-11-credits","actual credits reading page; links not activated")
	await _escape()
	if not await _click_named(menu,"OpenAlbumsButton","open album shelf with unfinished recording"): return false
	if not await _click_named(menu,"Song_fur_elise","select a different record"): return false
	if not await _click_named(menu,"NewGameButton","request new free recording"): return false
	check(_named_button(menu,"ConfirmNewGameButton")!=null,"new recording opens actual old/new overwrite confirmation")
	await _capture("supp-12-overwrite-free","real existing-save overwrite confirmation; no destructive confirmation pressed")
	await _escape()
	if not await _click_named(menu,"CommissionButton","request another commission"): return false
	if not await _click_named(menu,"Commission_space","select space commission with existing save"): return false
	check(_named_button(menu,"ConfirmCommissionButton")!=null,"new commission opens actual overwrite confirmation")
	await _capture("supp-13-overwrite-session","real session overwrite confirmation; no confirmation pressed")
	await _escape()
	check(app.run.to_dict()==full.to_dict(),"both overwrite cancellations preserve the unfinished run")
	var free: ArrangementRun=ArrangementRun.new()
	free.new_run(31,false,"canon-in-d")
	if not await _mount(free): return false
	studio=get_tree().current_scene
	await _capture("supp-14-free-mode","real modern non-commission mode with 900-point score target")
	if not await _click_named(studio,"Card_"+str(app.run.hand[0].id).replace("-","_"),"place free-mode phrase"): return false
	if not await _wait_edit_ready(studio): return false
	if not await _click_named(studio,"RecordButton","record free-mode segment"): return false
	if not await _record_finished(studio): return false
	await _capture("supp-15-free-growth","actual free-mode post-record offers")
	var free_segment_before: int = app.run.segment
	check(not "keys" in app.run.owned_instruments and app.run.q == 2,"free growth starts with locked keyboard and two accompaniment lanes")
	if not await _click_named(studio,"FreeGrowth_keys","choose physical keyboard growth"): return false
	check("keys" in app.run.owned_instruments and app.run.segment == free_segment_before + 1 and app.run.q == 2 and not app.run.awaiting_growth,"free keyboard growth release unlocks its pool and advances once without granting capacity")
	var legacy: Dictionary=_legacy_work()
	check(app._valid_work(legacy),"supplemental four-section work is a valid action-produced legacy fixture")
	app.play_work(legacy)
	if not await _scene(STUDIO): return false
	studio=get_tree().current_scene
	if not await _audio_playing(studio): return false
	await _capture("supp-16-legacy-four-replay","actual four-section legacy work; score and history generated by legal fixture actions")
	var specialized: ArrangementRun=ArrangementRun.new()
	check(specialized.new_session(31,"canon-in-d","groove",2).is_empty(),"specialization fixture is a legal session")
	check(specialized.play_card(str(specialized.hand[0].id)).get("ok",false),"specialization fixture placed actual phrase")
	check(specialized.submit().get("ok",false),"specialization fixture recorded actual section")
	check(specialized.choose_growth("focus_drums").is_empty(),"specialization fixture bought actual drum focus")
	if not await _mount(specialized): return false
	studio=get_tree().current_scene
	if not await _click_named(studio,"OpenExchangeButton","exchange with purchased specialization"): return false
	if not await _click_named(studio,"ExchangeInstrument_drums","inspect free specialized drum candidates"): return false
	await _capture("supp-18-exchange-specialized","actual focused-instrument price is zero and uses remain one")
	await _escape()
	return true

func _capture_key(code: Key) -> void:
	for pressed: bool in [true,false]:
		var key: InputEventKey=InputEventKey.new()
		key.keycode=code
		key.physical_keycode=code
		key.pressed=pressed
		get_viewport().push_input(key,true)
		await get_tree().process_frame

func _capture_pages() -> bool:
	app.show_menu()
	if not await _scene(MENU): return false
	await _capture("01-main-menu-empty","main menu; isolated empty save")
	app.show_library()
	if not await _scene(LIBRARY): return false
	await _capture("01b-library-empty","actual empty isolated collection")
	app.show_menu()
	if not await _scene(MENU): return false
	var menu: Node = get_tree().current_scene
	if not await _click_named(menu,"OpenAlbumsButton","open album wall"): return false
	await _capture("02-album-page1","album wall page 1")
	var next_page: Button = _find_any_button(menu,["NextAlbumPage","NextAlbumsButton","AlbumNextButton","NextPageButton"])
	if next_page != null:
		if not await _click(next_page,"album page 2"): return false
		await _capture("03-album-page2","album wall page 2")
		var previous_page: Button = _find_any_button(menu,["PreviousAlbumPage","PreviousAlbumsButton","AlbumPreviousButton","PreviousPageButton"])
		if previous_page != null: await _click(previous_page,"album page 1")
	else:
		check(false,"album pagination button available for page-2 capture")
	if not await _click_named(menu,"Song_canon_in_d","select Canon"): return false
	if not await _click_named(menu,"CommissionButton","commission picker"): return false
	await _capture("04-commission-select","three actual commission options")
	await _escape()
	var opening: ArrangementRun = ArrangementRun.new()
	check(opening.new_session(31,"canon-in-d","groove",2).is_empty(),"capture opening created through public constructor")
	if not await _mount(opening): return false
	var studio: Node = get_tree().current_scene
	await _capture("05-studio-two-empty","initial two accompaniment lanes; unowned keys locked")
	var first: String = str(app.run.hand[0].id)
	if not await _click_named(studio,"Card_"+first.replace("-","_"),"place first phrase"): return false
	await _capture("06-studio-two-pending","capture after placement; manifest records actual transport state",0.0)
	if not await _wait_edit_ready(studio): return false
	await _capture("07-studio-two-audible","settled actual audio model")
	await _capture_press_cancel(studio)
	if not await _click_named(studio,"OpenExchangeButton","exchange drawer"): return false
	await _capture("08-exchange-open","exchange options and true costs")
	var before_exchange: Dictionary=app.run.to_dict().duplicate(true)
	var candidate: Button=_first_enabled_named_prefix(studio,"ExchangeIn_")
	if not await _click(candidate,"select incoming exchange candidate",true): return false
	check(app.run.to_dict()==before_exchange,"exchange selection alone does not mutate run or wallet")
	await _capture("08b-exchange-selected","selected incoming/outgoing preview before final cost confirmation")
	if not await _click_named(studio,"CancelExchange","cancel selected exchange"): return false
	check(app.run.to_dict()==before_exchange,"exchange cancel leaves full run unchanged")
	await _capture("08c-exchange-cancelled","selected exchange cancelled without state change")
	if not await _click_named(studio,"OpenExchangeButton","reopen exchange for real confirmation"): return false
	var before_coins: int=app.run.coins
	if not await _click(_named_button(studio,"ConfirmExchange"),"confirm paid exchange exactly once",true): return false
	check(app.run.coins==before_coins-3 and bool(app.run.session.get("exchange_used",false)),"ordinary exchange charges exactly three and consumes one use")
	await _capture("08d-exchange-committed","real final exchange activation; wallet and once-per-section state updated")
	if not await _click_named(studio,"StudioSettingsButton","open physical pause controls"): return false
	if not await _click_named(studio,"PauseSettingsButton","settings from pause"): return false
	check(_named_button(studio,"CloseSettings")!=null,"capture is actual settings, not the pause menu")
	await _capture("09-settings","actual settings overlay")
	if not await _click_named(studio,"CloseSettings","close actual settings"): return false
	if is_instance_valid(studio.modal): await _escape()
	GameSettings.set_value("game","studio_tutorial_complete",false)
	studio._render()
	await _capture("10-guidance","real first-use guidance")
	GameSettings.set_value("game","studio_tutorial_complete",true)
	studio._render()
	if not await _wait_edit_ready(studio): return false
	if not await _click_named(studio,"RecordButton","record actual section"): return false
	if not await _record_finished(studio): return false
	await _capture("11-workshop-can-buy","actual post-record offers")
	if not await _click_named(studio,"SessionGrowth_keys","purchase keyboard"): return false
	if not await _wait_edit_ready(studio): return false
	var keys_card: Dictionary = {}
	for card: Dictionary in app.run.hand:
		if card.instrument == "keys": keys_card=card;break
	if not keys_card.is_empty():
		if not await _click_named(studio,"Card_"+str(keys_card.id).replace("-","_"),"place unlocked keys"): return false
	if not await _wait_edit_ready(studio): return false
	if not await _click_named(studio,"RecordButton","record keyboard section"): return false
	if not await _record_finished(studio): return false
	await _capture("12-workshop-insufficient","real budget after purchasing keys; expansion may be unavailable")
	var full: ArrangementRun = _full_fixture("canon-in-d")
	if full == null or not await _mount(full): return false
	studio = get_tree().current_scene
	await _capture("13-studio-three-pair","public-action fixture: expansion, keys and main/tail pair")
	var alternate: Array = app.run.hand.filter(func(card: Dictionary): return app.run.assigned_row(str(card.id))<1 and card.instrument not in _active_roles(app.run))
	if not alternate.is_empty():
		if not await _click_named(studio,"Card_"+str(alternate[0].id).replace("-","_"),"main/tail replacement options"): return false
		await _capture("14-replacement-main-tail","actual full-lane replacement consequences")
		await _escape()
	# Complete from legal state, leaving the actual score and journal unchanged by QA.
	while not app.run.ended:
		if app.run.awaiting_growth:
			if not await _click_named(studio,"SessionGrowth_continue","retain budget"): return false
			if not await _wait_edit_ready(studio): return false
		if app.run.used()==0:
			if not await _click_named(studio,"Card_"+str(app.run.hand[0].id).replace("-","_"),"place final-stage phrase"): return false
			if not await _wait_edit_ready(studio): return false
		if not await _click_named(studio,"RecordButton","record final workflow"): return false
		if not await _record_finished(studio): return false
	await _capture("15-result","actual finished result; score is not fabricated")
	check(not app.library.is_empty(),"completed fixture archived through real UI")
	app.show_library()
	if not await _scene(LIBRARY): return false
	await _capture("16-library","saved works")
	if not app.library.is_empty():
		app.play_work(app.library[0])
		if not await _scene(STUDIO): return false
		studio = get_tree().current_scene
		if not await _audio_playing(studio): return false
		await _capture("17-replay","continuous read-only playback")
	app.show_menu()
	if not await _scene(MENU): return false
	await _capture("18-main-menu-continue","existing scoped save")
	var winning: ArrangementRun=_winning_fixture()
	if winning==null: return false
	art_archive_blocker=ProjectSettings.globalize_path(app.storage_path("library.json")+".tmp")
	check(not FileAccess.file_exists(art_archive_blocker) and not DirAccess.dir_exists_absolute(art_archive_blocker),"archive obstruction path is a new isolated fixture")
	if FileAccess.file_exists(art_archive_blocker) or DirAccess.dir_exists_absolute(art_archive_blocker): return false
	check(DirAccess.make_dir_absolute(art_archive_blocker)==OK,"real write-failure fixture created")
	if not await _mount(winning): return false
	studio=get_tree().current_scene
	await _capture("19-save-error","actual failed archive write; scoped temporary path obstruction")
	check(DirAccess.remove_absolute(art_archive_blocker)==OK,"remove empty scoped obstruction")
	art_archive_blocker=""
	if not await _click_named(studio,"RetryArchiveButton","retry real archive write"): return false
	await _capture("20-result-contract","actual legally earned completed contract")
	return true

func _capture_themes() -> bool:
	var only: String = ""
	for argument: String in OS.get_cmdline_user_args():
		if argument.begins_with("--art-theme="): only=argument.trim_prefix("--art-theme=")
	for song: Dictionary in SongCatalog.playable_songs():
		if not only.is_empty() and only!=song.id: continue
		var fixture: ArrangementRun = _full_fixture(str(song.id))
		if fixture==null or not await _mount(fixture): return false
		var studio: Node=get_tree().current_scene
		GameSettings.set_value("accessibility","reduced_motion",false)
		var prefix: String="theme-"+str(song.id)
		await _capture(prefix+"-00","full UI + environment at t0")
		for second: int in [5,10,15]:
			await get_tree().create_timer(5.0).timeout
			await _capture(prefix+"-%02d"%second,"environment timed sequence, approx %ds"%second,0.0)
		await _escape()
		await _capture(prefix+"-paused-a","pause should hold ambient pose")
		await get_tree().create_timer(1.0).timeout
		await _capture(prefix+"-paused-b","pause stable after 1 second",0.0)
		await _escape()
		GameSettings.set_value("accessibility","reduced_motion",true)
		await _capture(prefix+"-reduced-a","live reduced-motion toggle")
		await get_tree().create_timer(1.0).timeout
		await _capture(prefix+"-reduced-b","reduced-motion stable after 1 second",0.0)
		GameSettings.set_value("accessibility","reduced_motion",false)
	return true

func _mount(fixture: ArrangementRun) -> bool:
	app.run=fixture
	app.replay_work={}
	check(app.save_run(),"fixture save is a real validated public-action state")
	var roundtrip: ArrangementRun=ArrangementRun.new()
	check(roundtrip.from_dict(JSON.parse_string(JSON.stringify(fixture.to_dict()))).is_empty(),"fixture round-trips without fabricated history")
	router.change_scene(STUDIO)
	if not await _scene(STUDIO): return false
	await get_tree().create_timer(0.5).timeout
	return true

func _active_roles(fixture: ArrangementRun) -> Array:
	var roles: Array=[]
	for track: Dictionary in fixture.tracks.slice(1):
		if track.active: roles.append(track.instrument)
	return roles

func _full_fixture(song_id: String) -> ArrangementRun:
	for seed_value: int in range(1,101):
		var fixture: ArrangementRun=ArrangementRun.new()
		if not fixture.new_session(seed_value,song_id,"groove",2).is_empty(): continue
		var legal: bool=true
		for section: int in range(1,4):
			if not fixture.play_card(str(fixture.hand[0].id)).get("ok",false): legal=false;break
			if not fixture.submit().get("ok",false): legal=false;break
			if not fixture.choose_growth(["capacity","continue","keys"][section-1]).is_empty(): legal=false;break
		if not legal: continue
		for main: Dictionary in fixture.hand:
			for tail: Dictionary in fixture.hand:
				if main.id==tail.id or main.instrument!=tail.instrument: continue
				var copy: ArrangementRun=ArrangementRun.new()
				if not copy.from_dict(fixture.to_dict()).is_empty(): continue
				if not copy.play_card(str(main.id)).get("ok",false): continue
				if not copy.link_tail(str(tail.id)).get("ok",false): continue
				for other: Dictionary in copy.hand:
					if other.instrument!=main.instrument:
						copy.play_card(str(other.id))
						break
				if copy.used()==3:
					capture_events.append({"fixture":"full","song_id":song_id,"seed":seed_value,"segment":copy.segment,"actions":"public new_session/place/submit/grow/place/link_tail/place"})
					return copy
	check(false,"legal full fixture with main/tail exists: "+song_id)
	return null

func _winning_fixture() -> ArrangementRun:
	# Replays an existing audited strategy, while re-evaluating every action and
	# stamp using the current rules. Nothing reads a historical score as truth.
	var fixture: ArrangementRun=ArrangementRun.new()
	if not fixture.new_session(1024,"canon-in-d","space",2).is_empty(): return null
	var phrases: Array=[
		["bass-offbeat"],["drums-fill","keys-answer"],["bass-answer"],
		["drums-half","keys-stabs"],["bass-roots"]
	]
	for part: int in range(1,6):
		for key: String in phrases[part-1]:
			var chosen: Dictionary={}
			for card: Dictionary in fixture.hand:
				if card.key==key: chosen=card;break
			if chosen.is_empty() or not fixture.play_card(str(chosen.id)).get("ok",false):
				check(false,"audited winning route is currently legal: "+key)
				return null
		if not fixture.submit().get("ok",false): return null
		if part<5 and not fixture.choose_growth(["keys","continue","capacity","continue"][part-1]).is_empty(): return null
	if not fixture.ended or fixture.score<fixture.target:
		check(false,"audited winning route still earns actual target")
		return null
	capture_events.append({"fixture":"winning_contract","song_id":fixture.song_id,"seed":1024,"score":fixture.score,"actions":"public constructor/actions; replayed audited wide_fit route; no score/history mutation"})
	return fixture

func _click_named(node: Node,button_name: String,context: String) -> bool:
	return await _click(_named_button(node,button_name),context,true)

func _find_any_button(node: Node,names: Array[String]) -> Button:
	for button_name: String in names:
		var button: Button=_named_button(node,button_name)
		if button!=null: return button
	return null

func _capture_press_cancel(studio: Node) -> void:
	var button: Button=_named_button(studio,"RecordButton")
	if button==null or button.disabled: return
	var before: Dictionary=app.run.to_dict().duplicate(true)
	var point: Vector2=button.get_global_rect().get_center()
	var hover: InputEventMouseMotion=InputEventMouseMotion.new()
	hover.position=point
	get_viewport().push_input(hover,true)
	await get_tree().create_timer(.18).timeout
	await _capture("state-record-hover","real hovered button",0.0,false)
	var down: InputEventMouseButton=InputEventMouseButton.new()
	down.position=point
	down.button_index=MOUSE_BUTTON_LEFT
	down.button_mask=MOUSE_BUTTON_MASK_LEFT
	down.pressed=true
	get_viewport().push_input(down,true)
	await get_tree().create_timer(.12).timeout
	await _capture("state-record-pressed","real held button, before release",0.0,false)
	check(app.run.to_dict()==before,"held record does not commit")
	var away: InputEventMouseMotion=InputEventMouseMotion.new()
	away.position=Vector2(1900,1060)
	away.button_mask=MOUSE_BUTTON_MASK_LEFT
	get_viewport().push_input(away,true)
	await get_tree().process_frame
	var up: InputEventMouseButton=InputEventMouseButton.new()
	up.position=away.position
	up.button_index=MOUSE_BUTTON_LEFT
	up.pressed=false
	get_viewport().push_input(up,true)
	await get_tree().process_frame
	check(app.run.to_dict()==before,"release outside cancels record")
	await _capture("state-record-cancelled","record release outside target cancelled")

func _capture(id: String,state: String,settle_seconds: float=.45,clear_pointer: bool=true) -> void:
	if clear_pointer:
		var motion: InputEventMouseMotion=InputEventMouseMotion.new()
		motion.position=Vector2(1900,1060)
		get_viewport().push_input(motion,true)
	if settle_seconds>0.0: await get_tree().create_timer(settle_seconds).timeout
	await RenderingServer.frame_post_draw
	var picture: Image=get_viewport().get_texture().get_image()
	var file: String=capture_directory+"/"+id+".png"
	check(picture.get_width()>=1920 and picture.get_height()>=1080,"native viewport capture "+id)
	check(picture.save_png(file)==OK,"rendered PNG saved "+id)
	var scene: Node=get_tree().current_scene
	var entry: Dictionary={"id":id,"path":file,"canvas":[picture.get_width(),picture.get_height()],"state":state,"scene":scene.scene_file_path,"song_id":str(app.run.song_id) if app.run!=null else "","timestamp":Time.get_datetime_string_from_system(),"ticks_ms":Time.get_ticks_msec(),"build_sha256":capture_build_hash,"capture_source":"actual Godot viewport render; no image compositing","sha256":FileAccess.get_sha256(file),"fixture":true,"reduced_motion":GameSettings.get_value("accessibility","reduced_motion",false)}
	var focus_owner: Control=get_viewport().gui_get_focus_owner()
	entry["keyboard_focus_owner"]=str(focus_owner.get_path()) if is_instance_valid(focus_owner) else ""
	if app.run!=null: entry["run_state"]={"segment":app.run.segment,"q":app.run.q,"used":app.run.used(),"score":app.run.score,"coins":app.run.coins,"ended":app.run.ended,"awaiting_growth":app.run.awaiting_growth}
	if scene.get("audio")!=null:
		entry["transport"]={"playing":scene.audio.is_playing,"pending":scene.audio.has_pending_edit,"preparing":scene.audio.is_start_pending,"time":scene.audio.current_time}
	var controls: Array=[]
	_visible_controls(scene,controls)
	entry["visible_controls"]=controls
	capture_entries.append(entry)
	_write_manifest()
	print("ART_CAPTURE ",file)

func _visible_controls(parent: Node,result: Array) -> void:
	if parent is Control and not parent.is_visible_in_tree(): return
	if parent is Button:
		var box: Rect2=parent.get_global_rect()
		result.append({"kind":"button","name":str(parent.name),"rect":[box.position.x,box.position.y,box.size.x,box.size.y],"disabled":parent.disabled,"text":parent.text,"tooltip":parent.tooltip_text})
	elif parent is TextureRect and parent.texture!=null:
		var box: Rect2=parent.get_global_rect()
		var texture: Texture2D=parent.texture
		var source_path: String=texture.resource_path
		if texture is AtlasTexture and texture.atlas!=null: source_path=texture.atlas.resource_path
		result.append({"kind":"texture","name":str(parent.name),"rect":[box.position.x,box.position.y,box.size.x,box.size.y],"texture_size":[texture.get_width(),texture.get_height()],"source":source_path,"stretch_mode":parent.stretch_mode})
	for child: Node in parent.get_children(): _visible_controls(child,result)

func _first_enabled_named_prefix(parent: Node,prefix: String) -> Button:
	if parent is Button and str(parent.name).begins_with(prefix) and not parent.disabled and parent.is_visible_in_tree() and not parent.is_queued_for_deletion():
		return parent
	for child: Node in parent.get_children():
		var found: Button=_first_enabled_named_prefix(child,prefix)
		if found!=null: return found
	return null

func _source_files(directory: String,result: Array[String]) -> void:
	var dir: DirAccess=DirAccess.open(directory)
	if dir==null: return
	for subdir: String in dir.get_directories(): _source_files(directory+"/"+subdir,result)
	for filename: String in dir.get_files():
		if filename.get_extension() in ["gd","gdshader","tscn","json","png","woff2"]: result.append(directory+"/"+filename)

func _build_digest() -> String:
	var files: Array[String]=[]
	for directory: String in ["ui","core","audio","services","framework","content","shaders","assets","scenes"]:
		_source_files("res://"+directory,files)
	files.sort()
	var hashes: PackedStringArray=[]
	for path: String in files: hashes.append(path+":"+FileAccess.get_sha256(path))
	return "\n".join(hashes).sha256_text()

func _write_manifest() -> void:
	if capture_directory.is_empty(): return
	var data: Dictionary={"schema":"rainy-night/rendered-art-evidence/v1","started":capture_started,"build_sha256":capture_build_hash,"capture_harness_sha256":FileAccess.get_sha256("res://tests/art_capture_runner.gd"),"renderer":DisplayServer.get_name(),"engine":Engine.get_version_info().string,"master_muted":true,"scope":scope,"checks":checks,"failures":failures,"visual_qa_status":"PENDING_INDEPENDENT_REVIEW","github_gate":"CLOSED","captures":capture_entries,"events":capture_events}
	var file: FileAccess=FileAccess.open(capture_directory+"/manifest.json",FileAccess.WRITE)
	if file!=null: file.store_string(JSON.stringify(data,"\t"));file.close()

func _finish() -> void:
	if capture_finishing: return
	capture_finishing=true
	if not art_archive_blocker.is_empty():
		DirAccess.remove_absolute(art_archive_blocker)
		art_archive_blocker=""
	if not capture_build_hash.is_empty(): check(_build_digest()==capture_build_hash,"implementation and assets did not change during capture")
	_write_manifest()
	print("ART EVIDENCE COMPLETE: ",capture_entries.size()," captures; still requires independent visual review")
	super._finish()
