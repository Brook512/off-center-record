extends "res://tests/session_flow_runner.gd"
## Real press/release tests for the versioned phrase-pair UI. No signal injection.

func _run() -> void:
	if not "--qa" in OS.get_cmdline_user_args() or DisplayServer.get_name()!="headless":
		get_tree().quit(2)
		return
	app=get_node("/root/App")
	router=get_node("/root/GGT")
	for filename: String in ["run.json","run.json.bak","library.json","library.json.bak","settings.cfg"]:
		var path: String="user://"+filename
		protected_files[path]=FileAccess.get_file_as_bytes(path) if FileAccess.file_exists(path) else null
	scope="phrase_flow_%d_%d_"%[OS.get_process_id(),Time.get_ticks_usec()]
	app.storage_scope=scope
	app.run=null
	app.replay_work={}
	app.library=[_legacy_work()]
	GameSettings.set_value("audio","master_volume",0.0)
	GameSettings.set_value("gfx","fps_limit",60)
	GameSettings.set_value("accessibility","reduced_motion",true)
	GameSettings.set_value("game","studio_tutorial_complete",true)
	print("PHRASE ENVIRONMENT: real viewport input; rule 2; headless 60fps; muted; isolated saves")
	if not await _phrase_flow():
		_finish()
		return
	var recorded: Dictionary=app.library[0].duplicate(true)
	check(recorded.run.session.rules_version==2 and app._valid_work(recorded),"paired recording archives with verified rule 2 event reconstruction")
	var identity: String=recorded.signature
	app.library=[]
	app._load_library()
	check(app.library.size()==2 and app.library[0].signature==identity,"new paired work coexists with old four-section work after cold collection reload")
	await _replay_work(recorded)
	_finish()

func _phrase_flow() -> bool:
	app.show_menu()
	if not await _scene(MENU): return false
	var menu: Node=get_tree().current_scene
	if not await _click(_named_button(menu,"Song_fur_elise"),"select album for phrase construction"): return false
	if not await _click(_named_button(menu,"CommissionButton"),"open new contract",true): return false
	if not await _click(_named_button(menu,"Commission_groove"),"new menu chooses rule 2",true): return false
	if not await _scene(STUDIO): return false
	check(app.run.supports_phrase_tails(),"new menu contract explicitly enables phrase tails")
	# Deterministic initial hand, created through the public constructor, then
	# genuinely saved and resumed. Never mutate piles, budget or history.
	var fixture: ArrangementRun=ArrangementRun.new()
	check(fixture.new_session(31,"fur-elise","groove",2).is_empty(),"deterministic public constructor accepted")
	app.run=fixture
	check(app.save_run(),"save isolated initial rule 2 fixture")
	app.show_menu()
	if not await _scene(MENU): return false
	app.run=null
	if not await _click(_named_button(get_tree().current_scene,"ContinueButton"),"continue seeded public run"): return false
	if not await _scene(STUDIO): return false
	var paired_sections: int=0
	for part: int in range(1,6):
		var studio: Node=get_tree().current_scene
		if not await _wait_edit_ready(studio): return false
		var pair: Array=_find_pair(app.run)
		if not pair.is_empty():
			if not await _click(_named_button(studio,"Card_"+str(pair[0]).replace("-","_")),"play main phrase",true): return false
			if not await _wait_edit_ready(studio): return false
			var before: Dictionary=app.run.to_dict().duplicate(true)
			var tail: Button=_named_button(studio,"LinkTail_"+str(pair[1]).replace("-","_"))
			check(tail!=null and not tail.disabled,"explicit tail control is available on a matching unused card")
			if tail==null or tail.disabled: return false
			check(tail.tooltip_text.contains("两张") and tail.tooltip_text.contains("占一轨"),"tail tooltip declares both consumed cards and lane cost")
			if not await _click(tail,"link last-bar tail on release",true): return false
			check(app.run.used()==2 and app.run.session_metrics().active_count==1,"two physical phrase lanes count as one instrument")
			check(app.run.coins==before.coins and app.run.hand.size()==before.hand.size(),"linking is a reversible placement with no premature card discard or budget cost")
			if not await _wait_edit_ready(studio): return false
			check(studio.audio.applied_tracks==app.run.tracks and studio.view._tracks==app.run.tracks,"audible PCM targets and solid shader notes converge on the same pair")
			check(studio.view.render_overflow_count==0,"paired shader notes fit the actual polyphony texture")
			var main_row: int=app.run.assigned_row(str(pair[0]))
			var tail_row: int=app.run.assigned_row(str(pair[1]))
			check(studio.content.find_child("PhrasePart_%d"%main_row,true,false).text.contains("主句"),"main phrase has a visible label")
			check(studio.content.find_child("PhrasePart_%d"%tail_row,true,false).text.contains("尾句"),"tail phrase has a visible label")
			if part==1:
				check(_named_button(studio,"RemoveTrack_%d"%main_row).tooltip_text.contains("整组"),"remove-main explicitly explains both returned cards")
				var different: Array=app.run.hand.filter(func(card: Dictionary): return card.instrument!=app.run.tracks[main_row].instrument)
				check(not different.is_empty(),"full pair fixture includes another instrument card")
				if different.is_empty(): return false
				if not await _click(_named_button(studio,"Card_"+str(different[0].id).replace("-","_")),"open cross-instrument replacement for a full pair",true): return false
				var replace_main: Button=_named_button(studio,"ReplaceTrack_%d"%main_row)
				var replace_tail: Button=_named_button(studio,"ReplaceTrack_%d"%tail_row)
				check(replace_main!=null and replace_main.text.contains("主句") and replace_main.text.contains("撤回整组"),"replacement identifies the main row and whole-group consequence")
				check(replace_tail!=null and replace_tail.text.contains("尾句") and replace_tail.text.contains("主句恢复全段"),"replacement distinguishes the tail and restoration consequence")
				if not await _click(replace_tail,"replace only the tail with another instrument",true): return false
				if not await _wait_edit_ready(studio): return false
				check(app.run.used()==2 and app.run.tracks[main_row].phrase_part=="full" and app.run.assigned_row(str(pair[1]))==-1,"tail replacement keeps full main and returns only former tail card")
				if not await _click(_named_button(studio,"RemoveTrack_%d"%tail_row),"withdraw temporary replacement",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"LinkTail_"+str(pair[1]).replace("-","_")),"restore pair after replacement check",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"Card_"+str(different[0].id).replace("-","_")),"open main-group replacement",true): return false
				if not await _click(_named_button(studio,"ReplaceTrack_%d"%main_row),"replace main and release whole group",true): return false
				if not await _wait_edit_ready(studio): return false
				check(app.run.used()==1 and app.run.assigned_row(str(pair[0]))==-1 and app.run.assigned_row(str(pair[1]))==-1,"main replacement returns both previous phrase cards")
				if not await _click(_named_button(studio,"RemoveTrack_%d"%main_row),"clear main replacement fixture",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"Card_"+str(pair[0]).replace("-","_")),"rebuild original main",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"LinkTail_"+str(pair[1]).replace("-","_")),"rebuild original tail",true): return false
				if not await _wait_edit_ready(studio): return false
				var alternate: Array=app.run.hand.filter(func(card: Dictionary): return card.instrument==app.run.tracks[main_row].instrument and app.run.assigned_row(str(card.id))<0)
				check(not alternate.is_empty(),"fixture retains an unused same-instrument replacement")
				if alternate.is_empty(): return false
				if not await _click(_named_button(studio,"Card_"+str(alternate[0].id).replace("-","_")),"ordinary card click replaces entire same-instrument group",true): return false
				if not await _wait_edit_ready(studio): return false
				check(app.run.used()==1 and app.run.assigned_row(str(pair[0]))==-1 and app.run.assigned_row(str(pair[1]))==-1,"ordinary replacement never silently keeps an old tail")
				if not await _click(_named_button(studio,"Card_"+str(pair[0]).replace("-","_")),"ordinary replacement restores selected main",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"LinkTail_"+str(pair[1]).replace("-","_")),"explicitly restore tail after ordinary replacement",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"RemoveTrack_%d"%tail_row),"remove tail restores full main phrase",true): return false
				check(app.run.used()==1 and app.run.tracks[main_row].get("phrase_part","")=="full","tail removal restores the main phrase without discarding its card")
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"LinkTail_"+str(pair[1]).replace("-","_")),"relink after reversible withdrawal",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"RemoveTrack_%d"%main_row),"remove whole phrase group",true): return false
				check(app.run.used()==0 and app.run.assigned_row(str(pair[0]))==-1 and app.run.assigned_row(str(pair[1]))==-1,"whole group withdrawal returns both cards and clears both lanes")
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"Card_"+str(pair[0]).replace("-","_")),"restore main for recording",true): return false
				if not await _wait_edit_ready(studio): return false
				if not await _click(_named_button(studio,"LinkTail_"+str(pair[1]).replace("-","_")),"restore tail for recording",true): return false
				if not await _wait_edit_ready(studio): return false
			if app.run.q==3:
				var instrument: String=app.run.tracks[main_row].instrument
				var other: Array=app.run.hand.filter(func(card: Dictionary): return card.instrument!=instrument)
				if not other.is_empty():
					if not await _click(_named_button(studio,"Card_"+str(other[0].id).replace("-","_")),"third lane adds the other instrument",true): return false
					if not await _wait_edit_ready(studio): return false
					check(app.run.used()==3 and app.run.session_metrics().active_count==2,"three lanes now perform two real instruments rather than three fake voices")
			paired_sections+=1
		else:
			if not await _click(_named_button(studio,"Card_"+str(app.run.hand[0].id).replace("-","_")),"place available phrase",true): return false
			if not await _wait_edit_ready(studio): return false
		var checkpoint: Dictionary=app.run.to_dict().duplicate(true)
		if part==2:
			app.show_menu()
			if not await _scene(MENU): return false
			app.run=null
			if not await _click(_named_button(get_tree().current_scene,"ContinueButton"),"continue expanded paired arrangement"): return false
			if not await _scene(STUDIO): return false
			studio=get_tree().current_scene
			check(app.run.to_dict()==checkpoint,"disk continuation reconstructs paired notes, slot ownership and events exactly")
			if not await _click(_named_button(studio,"PlayButton"),"listen to restored pair",true): return false
			if not await _wait_edit_ready(studio): return false
		if not await _click(_named_button(studio,"RecordButton"),"record phrase section %d"%part,true): return false
		if not await _record_finished(studio): return false
		check(app.run.history.back().tracks==checkpoint.tracks,"recording freezes exactly the auditioned phrase tracks")
		for track: Dictionary in checkpoint.tracks.slice(1):
			if track.active: check(app.run.discard.any(func(card: Dictionary): return card.id==track.card_id),"each used card including the tail enters discard only on record")
		if part<5:
			for detail: Node in studio.modal.find_children("GrowthDescription","Label",true,false):
				_check_wrapped_label(detail,Rect2(15,136,240,88),"rule 2 workshop text")
			if not await _click(_named_button(studio,"SessionGrowth_"+("capacity" if part==1 else "continue")),"expand or retain budget",true): return false
			check(app.run.q==3 and app.run.owned_instruments==["drums","bass"],"capacity works without purchasing a third instrument")
	check(paired_sections>=2 and app.run.ended and app.run.history.size()==5,"five-section work contains multiple recorded phrase pairs")
	return true

func _find_pair(source: ArrangementRun) -> Array:
	var candidates: Array=source.hand.duplicate(true)
	candidates.sort_custom(func(a: Dictionary,b: Dictionary): return source.hand.filter(func(c: Dictionary): return c.instrument==a.instrument).size()>source.hand.filter(func(c: Dictionary): return c.instrument==b.instrument).size())
	for main: Dictionary in candidates:
		var probe: ArrangementRun=ArrangementRun.new()
		if not probe.from_dict(source.to_dict()).is_empty(): continue
		if not probe.play_card(str(main.id)).get("ok",false): continue
		for tail: Dictionary in probe.hand:
			if probe.can_link_tail(str(tail.id)).get("ok",false): return [main.id,tail.id]
	return []
