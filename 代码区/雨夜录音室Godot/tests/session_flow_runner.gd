extends "res://tests/native_release_runner.gd"
## Actual Viewport input through menu, workshop, exchange, disk restore and replay.
var archive_blocker: String=""

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name()!="headless":
		printerr("Commission UI tests require --headless and --qa.")
		get_tree().quit(2)
		return
	app=get_node("/root/App")
	router=get_node("/root/GGT")
	for name: String in ["run.json","run.json.bak","library.json","library.json.bak","settings.cfg"]:
		var path: String="user://"+name
		protected_files[path]=FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope="session_flow_%d_%d_"%[OS.get_process_id(),Time.get_ticks_usec()]
	app.storage_scope=scope
	app.run=null
	app.replay_work={}
	app.library=[_legacy_work()]
	GameSettings.set_value("audio","master_volume",0.0)
	GameSettings.set_value("accessibility","reduced_motion",true)
	GameSettings.set_value("game","studio_tutorial_complete",true)
	GameSettings.set_value("gfx","fps_limit",60)
	print("SESSION ENVIRONMENT: final resources via real scenes; headless 60fps; master muted; isolated saves")
	for commission: String in ["space","groove","sustain"]:
		if not await _session_flow(commission):
			_finish()
			return
	var identities: Array=app.library.map(func(work: Dictionary): return work.signature)
	check(app.library.size()==4,"three commission works and legacy recording coexist")
	app.library=[]
	app._load_library()
	check(app.library.map(func(work: Dictionary): return work.signature)==identities,"all commission and legacy works survive cold collection validation")
	for work: Dictionary in app.library.duplicate(true):
		if not await _replay_work(work):
			_finish()
			return
	_finish()

func _session_flow(commission: String) -> bool:
	app.show_menu()
	if not await _scene(MENU): return false
	var menu: Node=get_tree().current_scene
	if not await _click(_named_button(menu,"Song_fur_elise"),"select actual Fur Elise cover"): return false
	if not await _click(_named_button(menu,"CommissionButton"),"open commission selection",true): return false
	var had_save: bool=app.has_save()
	if not await _click(_named_button(menu,"Commission_"+commission),"choose commission "+commission,true): return false
	if had_save:
		if not await _click(_named_button(menu,"ConfirmCommissionButton"),"confirm new commission",true): return false
	if not await _scene(STUDIO): return false
	var studio: Node=get_tree().current_scene
	check(app.run.is_session() and app.run.session.commission_id==commission and app.run.target==4,"menu creates selected v3 stamp contract")
	check(app.run.q==2 and app.run.owned_instruments==["drums","bass"] and app.run.coins==12,"commission starts with two lanes and finite 12 budget")
	check(_named_button(studio,"CommissionDetailsButton")!=null,"commission HUD exposes actual criterion explanation")
	for index: int in range(1,6):
		var phase: Label=studio.content.find_child("SessionPhase_%d"%index,true,false)
		check(phase!=null and phase.text==("展开" if index in [2,4] else "收束"),"five-part HUD declares phase "+str(index))
	if not await _click(_named_button(studio,"CommissionDetailsButton"),"inspect current criteria",true): return false
	var description: Label=studio.modal.find_child("CommissionDescription",true,false)
	_check_wrapped_label(description,Rect2(45,98,830,70),"commission description")
	var criterion_details: int=0
	for detail: Node in description.get_parent().get_children():
		if detail is Label and detail!=description and detail.autowrap_mode!=TextServer.AUTOWRAP_OFF:
			_check_wrapped_label(detail,Rect2(75,279+criterion_details*110,780,54),"commission criterion "+str(criterion_details+1))
			criterion_details+=1
	check(criterion_details==app.run.preview().criteria.size(),"all criterion descriptions have checked text bounds")
	if not await _click(_named_button(studio,"CloseCommissionDetails"),"return from criteria",true): return false
	for part: int in range(1,6):
		studio=get_tree().current_scene
		if part==1 or (part==2 and commission!="sustain"):
			if not await _exchange_through_ui(studio): return false
		var roles: Array=[]
		for card: Dictionary in app.run.hand.duplicate(true):
			if card.instrument in roles or roles.size()>=app.run.q: continue
			if not await _click(_named_button(studio,"Card_"+str(card.id).replace("-","_")),"commission place "+str(card.key),true): return false
			roles.append(card.instrument)
			if not await _wait_edit_ready(studio): return false
		check(app.run.used()>0,"commission has audible accompaniment in section "+str(part))
		if part==1 and commission=="space":
			GameSettings.set_value("game","studio_tutorial_complete",false)
			studio._render()
			check(studio.coach_text!=null and not studio.coach_text.text.contains("加另一件"),"space commission guide does not demand an unnecessary extra instrument")
			GameSettings.set_value("game","studio_tutorial_complete",true)
			studio._render()
		if part==3 and commission=="space":
			if not await _modal_transport_regression(studio): return false
		var expected: int=app.run.score+int(app.run.preview().score)
		var budget: int=app.run.coins
		var archive_count: int=app.library.size()
		if part==5 and commission=="sustain":
			archive_blocker=ProjectSettings.globalize_path(app.storage_path("library.json")+".tmp")
			check(not FileAccess.file_exists(archive_blocker) and not DirAccess.dir_exists_absolute(archive_blocker),"archive failure fixture is a new scoped path")
			check(DirAccess.make_dir_absolute(archive_blocker)==OK,"inject actual temporary-file write obstruction")
		if not await _click(_named_button(studio,"RecordButton"),"record commission section "+str(part),true): return false
		studio._record()
		check(app.run.score==expected and app.run.coins==budget+4 and app.run.history.size()==part,"recording settles one stamp decision and exactly one budget income")
		if not await _record_finished(studio): return false
		if not archive_blocker.is_empty():
			check(app.library.size()==archive_count,"failed archive does not publish success into in-memory collection")
			var retry: Button=_named_button(studio,"RetryArchiveButton")
			check(retry!=null,"failed archive visibly offers a retry instead of claiming collected")
			check(DirAccess.remove_absolute(archive_blocker)==OK,"remove only empty scoped archive obstruction")
			archive_blocker=""
			if not await _click(retry,"retry archiving through the real result button",true): return false
			check(app.library.size()==archive_count+1 and _named_button(studio,"RetryArchiveButton")==null,"successful retry adds one work and replaces failure UI")
		var saved: Dictionary=JSON.parse_string(FileAccess.get_file_as_string(app.storage_path("run.json")))
		check(saved.run.version==3 and saved.run.session.commission_id==commission,"real save stores v3 commission and action journal")
		if part<5:
			for detail: Node in studio.modal.find_children("GrowthDescription","Label",true,false):
				_check_wrapped_label(detail,Rect2(15,136,240,88),"workshop description")
			var desired: String="keys" if commission=="sustain" and part==1 else "capacity" if commission=="sustain" and part==4 else "focus_bass" if part==1 else "continue"
			var offer: Dictionary=app.run.session_offer(desired)
			if offer.is_empty() or not offer.enabled: desired="continue"
			var before: int=app.run.coins
			var price: int=int(app.run.session_offer(desired).price)
			if not await _click(_named_button(studio,"SessionGrowth_"+desired),"buy or save budget: "+desired,true): return false
			check(app.run.segment==part+1 and app.run.coins==before-price,"workshop advances once and charges displayed price")
			if part==1:
				var checkpoint: Dictionary=app.run.to_dict().duplicate(true)
				app.show_menu()
				if not await _scene(MENU): return false
				app.run=null
				if not await _click(_named_button(get_tree().current_scene,"ContinueButton"),"continue actual v3 save"): return false
				if not await _scene(STUDIO): return false
				check(app.run.to_dict()==checkpoint,"disk continuation restores budget, focus, card piles, history and journal exactly")
	check(app.run.ended and app.run.history.size()==5,"commission records all five sections even when not won")
	check(app._valid_work(app.library[0]) and app.library[0].run.version==3,"commission result archives a validated replayable v3 work")
	check(app.library[0].score==app.run.score and app.library[0].target==4,"collection shows actual stamps instead of old score target")
	return true

func _check_wrapped_label(label: Label, expected: Rect2, context: String) -> void:
	check(label!=null,context+" exists")
	if label==null: return
	if not label.get_rect().is_equal_approx(expected) or label.get_minimum_size().y>expected.size.y+.1:
		print("WRAP DIAGNOSTIC: ",context," text=",label.text," rect=",label.get_rect()," minimum=",label.get_minimum_size()," expected=",expected)
	check(label.get_rect().is_equal_approx(expected),context+" uses intended width AND height rather than stale zero-width minimum")
	check(label.get_minimum_size().y<=expected.size.y+.1,context+" all wrapped lines fit its allocated height")
	check(label.get_line_count()>0 and label.get_visible_line_count()==label.get_line_count(),context+" shows every wrapped line")
	var characters_checked: int=0
	var glyphs_inside: bool=true
	for index: int in range(label.text.length()):
		var glyph: Rect2=label.get_character_bounds(index)
		if glyph.size==Vector2.ZERO: continue
		characters_checked+=1
		if glyph.position.x<-.1 or glyph.position.y<-.1 or glyph.end.x>expected.size.x+.1 or glyph.end.y>expected.size.y+.1:
			glyphs_inside=false
	check(characters_checked>0 and glyphs_inside,context+" actual character drawing bounds remain inside the allocated box")

func _modal_transport_regression(studio: Node) -> bool:
	if not await _audio_playing(studio): return false
	await _escape()
	check(not studio.audio.is_playing and is_instance_valid(studio.modal),"pause captures running transport")
	await _escape()
	if not await _audio_playing(studio): return false
	check(not studio.paused_audio,"resume consumes its transport intent")
	if not await _click(_named_button(studio,"PlayButton"),"manually stop resumed audition",true): return false
	check(not studio.audio.is_playing and not studio.audio.is_start_pending,"manual pause really silences the transport")
	for popup_name: String in ["CommissionDetailsButton","OpenExchangeButton","DeckPileButton"]:
		if not await _click(_named_button(studio,popup_name),"open non-pausing information: "+popup_name,true): return false
		check(is_instance_valid(studio.modal),"informational modal is open")
		await _escape()
		check(not is_instance_valid(studio.modal) and not studio.audio.is_playing and not studio.audio.is_start_pending,"Escape closes "+popup_name+" without unexpectedly restarting music")
	if not await _click(_named_button(studio,"PlayButton"),"resume audition after informational dialogs",true): return false
	return await _audio_playing(studio)

func _finish() -> void:
	if not archive_blocker.is_empty():
		DirAccess.remove_absolute(archive_blocker)
		archive_blocker=""
	super._finish()

func _exchange_through_ui(studio: Node) -> bool:
	var incoming: Dictionary={}
	var focus: String=str(app.run.session.get("focus_instrument",""))
	var instruments: Array=[focus] if not focus.is_empty() else app.run.owned_instruments
	for instrument: String in instruments:
		var options: Array=app.run.card_exchange_candidates(instrument)
		if not options.is_empty(): incoming=options[0]; break
	if incoming.is_empty(): return true
	var outgoing: Dictionary=app.run.hand[0]
	var cost: int=app.run.session_exchange_cost(str(incoming.instrument))
	var before: Dictionary=app.run.to_dict().duplicate(true)
	var budget: int=app.run.coins
	if not await _click(_named_button(studio,"OpenExchangeButton"),"open one-per-section exchange",true): return false
	if not await _click(_named_button(studio,"ExchangeOut_"+str(outgoing.id)),"select unused outgoing phrase",true): return false
	check(app.run.to_dict()==before,"browsing exchange choices cannot spend or mutate a card")
	if not await _click(_named_button(studio,"ExchangeIn_"+str(incoming.key)),"take chosen stock phrase",true): return false
	check(app.run.coins==budget-cost and app.run.session.exchange_used,"exchange charges the correct paid or focus-free price once")
	check(app.run.hand.any(func(card: Dictionary): return card.id==incoming.id) and not app.run.hand.any(func(card: Dictionary): return card.id==outgoing.id),"chosen phrase enters hand and original returns to stock")
	check(_named_button(studio,"OpenExchangeButton").disabled,"used exchange allowance disables button until next segment")
	return true
