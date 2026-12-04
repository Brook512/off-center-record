extends SceneTree
## Independent contract/economy/save tests. No UI/audio or listening claims.
const Run = preload("res://core/arrangement_run.gd")
const Rules = preload("res://core/session_rules.gd")
const SONGS: Array[String] = ["rain-night-walk","canon-in-d","fur-elise","turkish-march","clair-de-lune","the-entertainer","nocturne-op9-2","spring","blue-danube","the-swan","sugar-plum"]
const COMMISSIONS: Array[String] = ["space","groove","sustain"]
var passed: int = 0
var failures: Array[String] = []
var cases: Array = []
var metric_oracles: Array = []
var started: int = 0

func _init() -> void:
	call_deferred("execute")

func check(condition: bool, label: String) -> void:
	if condition:
		passed += 1
	else:
		failures.append(label)
		push_error(label)

func state(run: RefCounted) -> String:
	return JSON.stringify(run.to_dict())

func cards(run: RefCounted) -> Array:
	var identities: Array = []
	for pile: Array in [run.hand,run.deck,run.discard]:
		for card: Dictionary in pile:
			identities.append(str(card.id)+":"+str(card.key))
	identities.sort()
	return identities

func roundtrip(run: RefCounted, label: String) -> void:
	var restored: RefCounted = Run.new()
	var encoded: Dictionary = JSON.parse_string(state(run))
	var error: String = restored.from_dict(encoded)
	check(error.is_empty(),label+" save accepts JSON: "+error)
	check(restored.to_dict() == run.to_dict(),label+" restores exact state including RNG/journal/history")

func reject_save(run: RefCounted, damaged: Dictionary, label: String) -> void:
	var before: String = state(run)
	check(not run.from_dict(damaged).is_empty(),label+" rejected")
	check(state(run) == before,label+" leaves live state untouched")

func reject_action(run: RefCounted, operation: Callable, label: String) -> void:
	var before: String = state(run)
	var result: Variant = operation.call()
	var rejected: bool = not str(result).is_empty() if result is String else not bool(result.get("ok",false))
	check(rejected,label+" rejected")
	check(state(run) == before,label+" changes neither snapshot nor journal")

func stock(run: RefCounted, instrument: String = "") -> Dictionary:
	for pile: Array in [run.deck,run.discard]:
		for card: Dictionary in pile:
			if instrument.is_empty() or str(card.instrument) == instrument:
				return card
	return {}

func fill(run: RefCounted, label: String) -> void:
	var seen: Array = []
	for card: Dictionary in run.hand:
		if card.instrument in seen or seen.size() >= run.q:
			continue
		var result: Dictionary = run.play_card(str(card.id))
		check(result.get("ok",false),label+" place owned "+str(card.instrument))
		if result.get("ok",false):
			seen.append(card.instrument)
	check(run.used() > 0 and run.used() <= run.q,label+" contains valid accompaniment")

func single(run: RefCounted, label: String) -> void:
	check(run.play_card(str(run.hand[0].id)).get("ok",false),label+" places a real hand card")

func record(run: RefCounted, label: String) -> Dictionary:
	var coins_before: int = run.coins
	var score_before: int = run.score
	var preview: Dictionary = run.preview()
	var expected_phase: String = "展开" if run.segment in [2,4] else "收束"
	check(run.session_phase_name() == expected_phase and preview.get("phase_name","") == expected_phase,label+" phase follows independent 1/3/5 versus 2/4 schedule")
	check(int(preview.score) in [0,1],label+" records zero or one completion stamp")
	check(int(preview.get("fulfillment",-1)) >= 0 and int(preview.get("fulfillment",101)) <= 100,label+" live fulfillment stays in 0–100")
	check(preview.get("criteria") is Array and not preview.criteria.is_empty(),label+" exposes verifiable criteria")
	if preview.get("criteria") is Array and not preview.criteria.is_empty():
		var all_met: bool = preview.criteria.all(func(item: Dictionary): return bool(item.get("met",false)))
		check(bool(preview.get("met",false)) == all_met and (int(preview.score) == 1) == all_met,label+" stamp requires every criterion")
		check((int(preview.fulfillment) == 100) == all_met,label+" incomplete criteria never round up to 100")
	var result: Dictionary = run.submit()
	check(result.get("ok",false),label+" can record")
	check(run.coins == coins_before+4,label+" recording pays exactly four credits")
	check(run.score == score_before+int(preview.score),label+" records the displayed conformity")
	check(result.get("phase_name","") == expected_phase and run.history.back().get("phase_name","") == expected_phase,label+" recorded history retains displayed curve phase")
	check(run.history.size() == run.segment,label+" locks exactly one snapshot per section")
	reject_action(run,func(): return run.submit(),label+" duplicate record")
	return result

func check_offer(run: RefCounted, id: String, cost: int, enabled: bool, label: String) -> void:
	var offers: Array = run.growth_options().filter(func(option: Dictionary): return str(option.id) == id)
	check(offers.size() == 1,label+" growth offer remains visible")
	if not offers.is_empty():
		check(int(offers[0].get("price",-1)) == cost,label+" displays correct price")
		check(bool(offers[0].get("enabled",not enabled)) == enabled,label+" displays actual affordability")

func execute() -> void:
	started = Time.get_ticks_msec()
	if not Run.new().has_method("new_session"):
		check(false,"commission API not implemented")
		finish()
		return
	_test_initial_and_actions()
	_test_actual_music_oracles()
	_test_curve_phase_oracles()
	_test_replacement_transaction()
	_test_economy_and_exchange()
	_test_exchange_source_boundary()
	_test_action_limit_can_finish()
	_test_all_songs_and_routes()
	_test_legacy_fixture()
	finish()

func reference_tracks(song_id: String, patterns: Array) -> Array:
	var result: Array = [{"active":true,"role":"melody","instrument":"keys","pattern":0,"song_id":song_id,"effects":[]}]
	var roles: Array = ["drums","bass","keys"]
	for i: int in range(3):
		if int(patterns[i]) >= 0:
			result.append({"active":true,"role":roles[i],"instrument":roles[i],"pattern":int(patterns[i]),"song_id":song_id,"effects":[]})
	return result

func _test_actual_music_oracles() -> void:
	# Values independently enumerated directly from source JSON by the design audit.
	# These exercise the pure music-measurement API, not a fabricated playable save.
	var fixtures: Array = [
		{"song":"canon-in-d","part":1,"patterns":[-1,0,-1],"density":1.0,"off":0.0,"coverage":.925,"sustain":1.0,"pulse":16.0,"pass":[false,false,true]},
		{"song":"canon-in-d","part":1,"patterns":[-1,3,-1],"density":.75,"off":1.0/3.0,"coverage":.44375,"sustain":.4225352112676057,"pulse":16.0,"pass":[true,false,false]},
		{"song":"canon-in-d","part":1,"patterns":[0,2,-1],"density":3.0,"off":2.0/3.0,"coverage":.65,"sustain":0.0,"pulse":16.0,"pass":[false,false,false]},
		{"song":"canon-in-d","part":1,"patterns":[1,1,1],"density":6.75,"off":5.0/9.0,"coverage":.86875,"sustain":0.0,"pulse":16.0,"pass":[false,false,false]},
		{"song":"sugar-plum","part":5,"patterns":[-1,3,0],"density":1.5,"off":2.0/3.0,"coverage":.485,"sustain":.8769230769230769,"pulse":8.0,"pass":[false,true,false]}
	]
	for fixture: Dictionary in fixtures:
		var tracks: Array = reference_tracks(fixture.song,fixture.patterns)
		var measured: Dictionary = Rules.measure(tracks,int(fixture.part))
		var label: String = "%s part%d %s" % [fixture.song,fixture.part,str(fixture.patterns)]
		check(absf(float(measured.onset_density)-float(fixture.density)) < .000001,label+" independent onset density")
		check(absf(float(measured.offpulse_ratio)-float(fixture.off)) < .000001,label+" independent off-pulse ratio")
		check(absf(float(measured.coverage_ratio)-float(fixture.coverage)) < .000001,label+" independent interval-union coverage")
		check(absf(float(measured.sustain_ratio)-float(fixture.sustain)) < .000001,label+" independent duration-weighted sustain")
		check(absf(float(measured.pulse_count)-float(fixture.pulse)) < .000001,label+" independent pulse count")
		for index: int in range(3):
			var result: Dictionary = Rules.evaluate(tracks,int(fixture.part),COMMISSIONS[index])
			check(bool(result.met) == bool(fixture.pass[index]),label+" independent "+COMMISSIONS[index]+" result")
			check(int(result.score) == (1 if fixture.pass[index] else 0),label+" independent "+COMMISSIONS[index]+" stamp")
		metric_oracles.append({"fixture":fixture,"actual":measured})
	var pickup: Dictionary = Rules.measure(reference_tracks("fur-elise",[-1,0,-1]),1)
	check(absf(float(pickup.pulse_count)-13.0)<.000001,"3/8 pickup contributes one pulse to twelve full pulses")
	check(absf(float(pickup.onset_density)-1.0)<.000001 and absf(float(pickup.coverage_ratio)-.9)<.000001 and absf(float(pickup.sustain_ratio)-1.0)<.000001,"pickup actual roots preserve independent density/coverage/sustain")

func _test_curve_phase_oracles() -> void:
	# Independent design audit generated this JSON directly from source note data.
	# No expected metric or pass/fail value is calculated by production rule APIs.
	var external: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://verification/construction-curve-oracle-v5.json"))
	check(external is Array and external.size() == 12,"independent curve oracle contains twelve real-score fixtures")
	if not external is Array: return
	var metric_names: Dictionary = {"density":"onset_density","offpulse":"offpulse_ratio","coverage":"coverage_ratio","sustain":"sustain_ratio","active":"active_count"}
	for fixture: Dictionary in external:
		var tracks: Array = reference_tracks(str(fixture.song),fixture.combo)
		var measured: Dictionary = Rules.measure(tracks,int(fixture.part))
		var label: String = "%s part%d %s" % [fixture.song,fixture.part,str(fixture.combo)]
		for expected_key: String in metric_names:
			check(absf(float(measured[metric_names[expected_key]])-float(fixture.metrics[expected_key])) < .000001,label+" independent curve metric "+expected_key)
		for commission: String in COMMISSIONS:
			var result: Dictionary = Rules.evaluate(tracks,int(fixture.part),commission)
			check(bool(result.met) == bool(fixture.expected[commission]) and int(result.score) == (1 if fixture.expected[commission] else 0),label+" independent curve result "+commission)
		metric_oracles.append({"fixture":fixture,"actual":measured,"source":"independent raw-JSON curve audit"})
	for part: int in range(1,6):
		var expanded: bool = part in [2,4]
		var expected_phase: String = "展开" if expanded else "收束"
		check(Rules.phase_name(part) == expected_phase,"pure curve label part"+str(part))
		var density_ranges: Dictionary = {"space":[1.5,2.25] if expanded else [.25,1.15],"groove":[2.6,4.0] if expanded else [1.5,2.5],"sustain":[1.5,2.5] if expanded else [.25,1.1]}
		for commission: String in COMMISSIONS:
			var result: Dictionary = Rules.evaluate(reference_tracks("canon-in-d",[-1,0,-1]),part,commission)
			check(result.get("phase_name","") == expected_phase,"preview curve label "+commission+" part"+str(part))
			var density: Array = result.criteria.filter(func(criterion: Dictionary): return criterion.id == "density")
			check(density.size() == 1 and density[0].relation == "range" and density[0].target == density_ranges[commission],"frozen independent density interval "+commission+" part"+str(part))
		var space: Dictionary = Rules.evaluate(reference_tracks("canon-in-d",[2,-1,-1]),part,"space")
		var coverage: Array = space.criteria.filter(func(criterion: Dictionary): return criterion.id == "coverage")
		check(coverage.size() == 1 and coverage[0].target == (.80 if expanded else .65),"frozen independent space coverage ceiling part"+str(part))
		var tonal: Array = space.criteria.filter(func(criterion: Dictionary): return criterion.id == "tonal_voices")
		check(tonal.size() == 1 and tonal[0].value == 0 and tonal[0].target == 1 and not tonal[0].met and not space.met,"drums alone cannot fulfill pitched-voice condition part"+str(part))

func _test_initial_and_actions() -> void:
	var run: RefCounted = Run.new()
	check(run.new_session(42,"fur-elise","space").is_empty(),"start valid v3 session")
	check(run.is_session() and run.to_dict().version == 3,"session has separate v3 save schema")
	check(run.session.rules_version == 1 and run.session.commission_id == "space","rules version and commission explicit")
	check(run.coins == 12 and run.q == 2 and run.target == 4,"initial budget/capacity/four-stamp target exact")
	check(run.owned_instruments == ["drums","bass"] and run.hand.size() == 5 and cards(run).size() == 8,"equipment still gates initial eight cards")
	check(run.hand.all(func(card: Dictionary): return card.instrument != "keys"),"locked keyboard cannot enter hand")
	check(run.preview().score == 0,"empty accompaniment has no conformity")
	reject_action(run,func(): return run.submit(),"empty recording")
	reject_action(run,func(): return run.choose_growth("keys"),"growth before recording")
	reject_action(run,func(): return run.play_card("missing"),"missing card")
	reject_action(run,func(): return run.remove_track(0),"remove fixed melody")
	reject_action(run,func(): return run.toggle_effect("delay",0),"effect cannot alter fixed melody")
	reject_action(run,func(): return run.play_card(str(run.hand[0].id),0),"card cannot replace fixed melody")
	reject_action(run,func(): return run.toggle_hold(str(run.hand[0].id)),"legacy hold cannot bypass commission journal")
	reject_action(run,func(): return run.toggle_discard(str(run.hand[0].id)),"legacy discard cannot bypass commission economy")
	reject_action(run,func(): return run.set_instrument("bass",1),"instrument must follow the chosen phrase")
	reject_action(run,func(): return run.toggle_effect("unknown",1),"unknown effect")
	roundtrip(run,"initial commission")
	var before: String = state(run)
	check(not run.new_session(42,"missing-song","space").is_empty() and state(run) == before,"invalid new song leaves live run intact")
	check(not run.new_session(42,"fur-elise","unknown").is_empty() and state(run) == before,"unknown commission leaves live run intact")
	single(run,"free preview")
	var credits: int = run.coins
	check(run.toggle_effect("delay",1).is_empty() and run.coins == credits,"audition effects remain free")
	check(run.toggle_effect("delay",1).is_empty() and run.coins == credits,"removing audition effect remains free")
	roundtrip(run,"after audition actions")
	check(run.remove_track(1).is_empty() and run.used() == 0 and run.coins == credits,"removing accompaniment is free")
	roundtrip(run,"after removal")
	for field: String in ["coins","target","q","score"]:
		var damaged: Dictionary = run.to_dict().duplicate(true)
		damaged[field] = int(damaged[field])+1
		reject_save(run,damaged,"tampered "+field)
	var damaged: Dictionary = run.to_dict().duplicate(true)
	damaged.session.rules_version = 99
	reject_save(run,damaged,"unknown future rules")
	damaged = run.to_dict().duplicate(true)
	damaged.session.commission_id = "unknown-commission"
	reject_save(run,damaged,"unknown commission in save")
	damaged = run.to_dict().duplicate(true)
	damaged.session.events.append({"type":"arbitrary-command"})
	reject_save(run,damaged,"unknown action")
	damaged = run.to_dict().duplicate(true)
	damaged.session.events.pop_back()
	reject_save(run,damaged,"deleted state-changing event")
	damaged = run.to_dict().duplicate(true)
	while damaged.session.events.size() <= 1024:
		damaged.session.events.append({"type":"arbitrary-command"})
	reject_save(run,damaged,"oversized event history")

func _test_replacement_transaction() -> void:
	var run: RefCounted
	for seed_value: int in range(1,40):
		var candidate: RefCounted = Run.new()
		candidate.new_session(seed_value,"canon-in-d","groove")
		candidate.play_card(str(candidate.hand[0].id))
		candidate.submit()
		candidate.choose_growth("keys")
		var roles: Array = candidate.hand.map(func(card: Dictionary): return card.instrument)
		if "drums" in roles and "bass" in roles and "keys" in roles:
			run = candidate
			break
	check(run != null,"deterministic two-lane three-device fixture exists")
	if run == null: return
	for instrument: String in ["drums","bass"]:
		var card: Dictionary = run.hand.filter(func(item: Dictionary): return item.instrument == instrument)[0]
		check(run.play_card(str(card.id)).get("ok",false),"fill two-lane fixture "+instrument)
	var keyboard: Dictionary = run.hand.filter(func(item: Dictionary): return item.instrument == "keys")[0]
	var before: String = state(run)
	var choice: Dictionary = run.play_card(str(keyboard.id))
	check(choice.get("needs_replacement",false) and not choice.get("ok",false),"third device asks for explicit replacement")
	check(state(run) == before,"replacement prompt changes neither tracks nor action journal")
	check(run.play_card(str(keyboard.id),1).get("ok",false),"explicit replacement succeeds")
	check(run.tracks[1].instrument == "keys" and run.tracks[2].instrument == "bass" and run.q == 2,"only chosen accompaniment is replaced")
	roundtrip(run,"two-lane explicit replacement")

func _test_economy_and_exchange() -> void:
	var run: RefCounted = Run.new()
	check(run.new_session(7,"rain-night-walk","groove").is_empty(),"start paid exchange fixture")
	var incoming: Dictionary = stock(run)
	check(not incoming.is_empty(),"fixture has inventory outside hand")
	var outgoing: String = str(run.hand[0].id)
	var identities: Array = cards(run)
	var rng_before: int = run.to_dict().rng_state
	reject_action(run,func(): return run.exchange_card(outgoing,"keys","keys-chords"),"exchange into locked equipment")
	reject_action(run,func(): return run.exchange_card(outgoing,str(run.hand[1].instrument),str(run.hand[1].key)),"exchange into card already in hand")
	reject_action(run,func(): return run.exchange_card("missing",str(incoming.instrument),str(incoming.key)),"exchange missing outgoing")
	check(run.exchange_card(outgoing,str(incoming.instrument),str(incoming.key)).get("ok",false),"paid targeted exchange accepts real inventory")
	check(run.coins == 9,"paid targeted exchange costs three")
	check(cards(run) == identities and run.hand.size() == 5,"exchange conserves all eight card identities and five-card hand")
	check(run.to_dict().rng_state == rng_before,"targeted exchange does not consume random draws")
	check(run.hand.any(func(card: Dictionary): return card.id == incoming.id),"chosen inventory card enters hand")
	check(not run.hand.any(func(card: Dictionary): return card.id == outgoing),"outgoing hand card goes to inventory")
	reject_action(run,func(): return run.exchange_card(str(run.hand[0].id),str(stock(run).instrument),str(stock(run).key)),"second exchange in same section")
	roundtrip(run,"paid exchange")
	single(run,"paid exchange record")
	record(run,"paid exchange record")
	check_offer(run,"keys",12,true,"keyboard equipment")
	check_offer(run,"capacity",10,true,"third lane")
	check_offer(run,"focus_bass",8,true,"bass specialization")
	check_offer(run,"continue",0,true,"save budget")
	reject_action(run,func(): return run.exchange_card(str(run.hand[0].id),str(stock(run).instrument),str(stock(run).key)),"exchange while section locked")
	check(run.choose_growth("keys").is_empty() and run.coins == 1,"keyboard purchase consumes twelve from thirteen")
	check(run.owned_instruments.has("keys") and cards(run).size() == 12,"keyboard purchase unlocks exactly four new cards")
	check(run.hand.any(func(card: Dictionary): return card.instrument == "keys"),"keyboard purchase guarantees usable keyboard card")
	reject_action(run,func(): return run.exchange_card(str(run.hand[0].id),str(stock(run).instrument),str(stock(run).key)),"insufficient exchange budget")
	single(run,"poor purchase fixture")
	record(run,"poor purchase fixture")
	check_offer(run,"capacity",10,false,"unaffordable lane remains explained")
	reject_action(run,func(): return run.choose_growth("capacity"),"insufficient capacity budget")
	reject_action(run,func(): return run.choose_growth("keys"),"duplicate equipment purchase")
	check(run.choose_growth("continue").is_empty(),"saving budget always remains an option")
	roundtrip(run,"budget-constrained third section")
	# Guaranteed fixture with a drum in inventory after first growth.
	var focused: RefCounted
	for seed_value: int in range(1,40):
		var candidate: RefCounted = Run.new()
		candidate.new_session(seed_value,"canon-in-d","space")
		candidate.play_card(str(candidate.hand[0].id))
		candidate.submit()
		candidate.choose_growth("focus_drums")
		if not stock(candidate,"drums").is_empty() and candidate.hand.any(func(card: Dictionary): return card.instrument == "bass"):
			focused = candidate
			break
	check(focused != null,"find deterministic focus exchange fixture")
	if focused == null: return
	check(focused.coins == 8 and focused.q == 2 and not focused.owned_instruments.has("keys"),"focus costs eight and does not grant equipment/capacity")
	var bass_card: Dictionary = focused.hand.filter(func(card: Dictionary): return card.instrument == "bass")[0]
	var drum_card: Dictionary = stock(focused,"drums")
	identities = cards(focused)
	check(focused.exchange_card(str(bass_card.id),"drums",str(drum_card.key)).get("ok",false),"focus discount follows incoming instrument, not outgoing bass")
	check(focused.coins == 8 and cards(focused) == identities,"specialized exchange is free and conserves identities")
	reject_action(focused,func(): return focused.exchange_card(str(focused.hand[0].id),str(stock(focused).instrument),str(stock(focused).key)),"focus does not permit unlimited exchanges")
	roundtrip(focused,"specialized free exchange")
	single(focused,"focus next record")
	record(focused,"focus next record")
	reject_action(focused,func(): return focused.choose_growth("focus_bass"),"second mutually exclusive specialization")
	reject_action(focused,func(): return focused.choose_growth("focus_keys"),"specialize locked keyboard")
	check(focused.choose_growth("continue").is_empty(),"focused run can remain a duo")
	var assigned: String = str(focused.hand[0].id)
	check(focused.play_card(assigned).get("ok",false),"assigned exchange fixture places card")
	reject_action(focused,func(): return focused.exchange_card(assigned,str(stock(focused).instrument),str(stock(focused).key)),"cannot exchange assigned card")
	roundtrip(focused,"focused third section")

func _test_all_songs_and_routes() -> void:
	for song_id: String in SONGS:
		for commission: String in COMMISSIONS:
			for route: String in ["save","expand","focus"]:
				var run: RefCounted = Run.new()
				var label: String = song_id+"/"+commission+"/"+route
				check(run.new_session(19,song_id,commission).is_empty(),label+" starts")
				var section_scores: Array = []
				for part: int in range(1,6):
					fill(run,label+" part"+str(part))
					roundtrip(run,label+" editable"+str(part))
					var result: Dictionary = record(run,label+" part"+str(part))
					section_scores.append(int(result.get("score",-1)))
					roundtrip(run,label+" locked"+str(part))
					if part < 5:
						var growth: String = "continue"
						if route == "expand" and part == 1: growth = "keys"
						if route == "expand" and part == 3: growth = "capacity"
						if route == "focus" and part == 1: growth = "focus_bass"
						if route == "expand" and part == 4:
							reject_action(run,func(): return run.choose_growth("focus_bass"),label+" equipment breadth leaves too little for specialization")
						check(run.choose_growth(growth).is_empty(),label+" growth "+growth)
						check(run.segment == part+1 and not run.awaiting_growth,label+" advances once")
				check(run.ended and not run.awaiting_growth and run.history.size() == 5,label+" finishes all five")
				var expected_budget: int = 32 if route == "save" else 10 if route == "expand" else 24
				check(run.coins == expected_budget,label+" independent budget accounting")
				check(run.q == (3 if route == "expand" else 2),label+" does not force every route to three lanes")
				check(run.owned_instruments.has("keys") == (route == "expand"),label+" equipment breadth remains a real choice")
				reject_action(run,func(): return run.choose_growth("continue"),label+" no growth after finish")
				reject_action(run,func(): return run.play_card("missing"),label+" no placement after finish")
				var saved: Dictionary = run.to_dict()
				var damaged: Dictionary = saved.duplicate(true)
				var event_count: int = damaged.session.events.size()
				check(event_count > 0 and event_count <= 1024,label+" bounded actions recorded")
				damaged.history[0].score += 1
				damaged.score += 1
				reject_save(run,damaged,label+" altered balanced score sum")
				damaged = saved.duplicate(true)
				damaged.session.commission_id = "groove" if commission != "groove" else "space"
				reject_save(run,damaged,label+" retitled completed commission history")
				var app: Node = get_root().get_node("App")
				var work: Dictionary = {"signature":JSON.stringify(run._normalise(saved.history)).sha256_text(),"date":"2026-12-04","score":run.score,"target":run.target,"history":saved.history,"name":str(run.song_metadata().name),"song_id":song_id,"run":saved}
				check(app._valid_work(work),label+" archive accepted")
				check(app._valid_work(JSON.parse_string(JSON.stringify(work))),label+" archive survives actual JSON representation")
				cases.append({"song":song_id,"commission":commission,"route":route,"scores":section_scores,"total":run.score,"coins":run.coins,"slots":run.q,"events":event_count})

func _test_exchange_source_boundary() -> void:
	# Both fixtures create discard through real recording actions, never by editing piles.
	var run: RefCounted = Run.new()
	check(run.new_session(31,"canon-in-d","space").is_empty(),"start ordinary discard-source boundary fixture")
	var recorded: Dictionary = run.hand.filter(func(card: Dictionary): return card.instrument == "drums")[0].duplicate(true)
	check(run.play_card(str(recorded.id)).get("ok",false),"ordinary source fixture assigns real drum")
	record(run,"ordinary source fixture")
	check(run.choose_growth("continue").is_empty(),"ordinary source fixture advances without specialization")
	check(run.discard.any(func(card: Dictionary): return card.id == recorded.id),"real previously recorded drum remains in discard")
	var before: String = state(run)
	for instrument: String in ["drums","bass"]:
		_assert_exchange_sources(run,instrument,false,"ordinary "+instrument)
	check(state(run) == before,"ordinary UI candidate queries do not consume money/RNG or change journal")
	var credits: int = run.coins
	var rng_before: int = run.to_dict().rng_state
	reject_action(run,func(): return run.exchange_card(str(run.hand[0].id),"drums",str(recorded.key)),"ordinary backend rejects explicitly requested discard phrase")
	check(run.coins == credits and run.to_dict().rng_state == rng_before and not run.session.exchange_used,"rejected discard request leaves money/RNG/once-per-section entitlement intact")
	var deck_card: Dictionary = run.deck[0].duplicate(true)
	var identities: Array = cards(run)
	check(run.exchange_card(str(run.hand[0].id),str(deck_card.instrument),str(deck_card.key)).get("ok",false),"ordinary exchange can still use real deck after rejected discard request")
	check(run.coins == credits-3 and run.to_dict().rng_state == rng_before and cards(run) == identities,"ordinary deck exchange pays three without changing RNG or identities")
	roundtrip(run,"ordinary deck-only exchange")

	var focused: RefCounted = Run.new()
	check(focused.new_session(31,"canon-in-d","space").is_empty(),"start focused discard-source boundary fixture")
	var old_drums: Dictionary = focused.hand.filter(func(card: Dictionary): return card.instrument == "drums")[0].duplicate(true)
	var old_bass: Dictionary = focused.hand.filter(func(card: Dictionary): return card.instrument == "bass")[0].duplicate(true)
	check(focused.play_card(str(old_drums.id)).get("ok",false),"focused source fixture assigns real drum")
	check(focused.play_card(str(old_bass.id)).get("ok",false),"focused source fixture assigns real bass")
	record(focused,"focused source fixture")
	check(focused.choose_growth("focus_drums").is_empty(),"focused source fixture purchases actual drum specialization")
	check(focused.discard.any(func(card: Dictionary): return card.id == old_drums.id) and focused.discard.any(func(card: Dictionary): return card.id == old_bass.id),"both actually recorded phrases remain in discard")
	before = state(focused)
	_assert_exchange_sources(focused,"drums",true,"specialized drums")
	_assert_exchange_sources(focused,"bass",false,"non-specialized bass")
	check(state(focused) == before,"specialized UI candidate queries do not consume money/RNG or change journal")
	var outgoing: Dictionary = focused.hand.filter(func(card: Dictionary): return card.instrument == "bass")[0].duplicate(true)
	reject_action(focused,func(): return focused.exchange_card(str(outgoing.id),"bass",str(old_bass.key)),"drum specialization cannot recall discarded bass")
	credits = focused.coins
	rng_before = focused.to_dict().rng_state
	identities = cards(focused)
	var old_deck: Array = focused.deck.duplicate(true)
	var discard_slot: int = -1
	for index: int in range(focused.discard.size()):
		if focused.discard[index].id == old_drums.id: discard_slot = index
	check(discard_slot >= 0,"specialized recall has actual discard source slot")
	check(focused.exchange_card(str(outgoing.id),"drums",str(old_drums.key)).get("ok",false),"matching specialization recalls exact previously recorded drum from discard")
	check(focused.coins == credits and focused.to_dict().rng_state == rng_before,"specialized discard recall is free and does not draw RNG")
	check(cards(focused) == identities and focused.deck == old_deck,"specialized discard recall conserves identities and leaves deck order untouched")
	check(focused.hand.any(func(card: Dictionary): return card.id == old_drums.id) and not focused.discard.any(func(card: Dictionary): return card.id == old_drums.id),"recalled real drum moves from discard into hand")
	if discard_slot >= 0:
		check(focused.discard[discard_slot].id == outgoing.id,"outgoing bass occupies exact recalled drum discard slot")
	check(focused.session.exchange_used and focused.card_exchange_candidates("drums").is_empty(),"free recall consumes the same once-per-section exchange")
	reject_action(focused,func(): return focused.exchange_card(str(focused.hand[0].id),"drums",""),"free discard recall cannot repeat in same section")
	roundtrip(focused,"specialized discard recall")

func _assert_exchange_sources(run: RefCounted, instrument: String, allow_discard: bool, label: String) -> void:
	var actual: Array = []
	for candidate: Dictionary in run.card_exchange_candidates(instrument):
		actual.append(str(candidate.id)+":"+str(candidate.get("pile","missing")))
		check(candidate.get("pile","") == "deck" or (allow_discard and candidate.get("pile","") == "discard"),label+" candidate does not expose unauthorized source")
	var expected: Array = []
	for card: Dictionary in run.deck:
		if card.instrument == instrument: expected.append(str(card.id)+":deck")
	if allow_discard:
		for card: Dictionary in run.discard:
			if card.instrument == instrument: expected.append(str(card.id)+":discard")
	actual.sort()
	expected.sort()
	check(actual == expected,label+" UI candidates equal authorized real source inventory")

func _test_action_limit_can_finish() -> void:
	var run: RefCounted = Run.new()
	check(run.new_session(17,"fur-elise","space").is_empty(),"start action-budget fixture")
	single(run,"action-budget fixture")
	var blocked: bool = false
	for attempt: int in range(1100):
		var before: String = state(run)
		var error: String = run.toggle_effect("delay",1)
		if not error.is_empty():
			blocked = true
			check(state(run) == before,"action-limit rejection does not mutate state")
			break
	check(blocked and run.session.events.size() < 1024,"adjustment limit reserves room for completion")
	for part: int in range(1,6):
		if part > 1:
			check(run.choose_growth("continue").is_empty(),"action limit allows essential growth to part"+str(part))
			single(run,"action limit essential card part"+str(part))
		record(run,"action limit essential record part"+str(part))
	check(run.ended and run.history.size() == 5 and run.session.events.size() <= 1024,"a long creative session can still finish within hard bound")
	roundtrip(run,"maximal bounded action session")

func _test_legacy_fixture() -> void:
	# Historical web-native fixture values precede the new implementation.
	var run: RefCounted = Run.new()
	run.new_run(703460024,false,"rain-night-walk")
	check(not run.is_session() and run.to_dict().version == 2,"normal new_run preserves v2 rules")
	var plan: Array = [["bass-roots","drums-half"],["bass-offbeat","drums-sync","keys-answer"],["bass-answer","keys-arp"],["bass-offbeat","keys-stabs","drums-fill"],["bass-walking","keys-chords","drums-steady"]]
	var expected: Array = [184,196,155,202,219]
	var growth: Array = ["keys","capacity","sync","continue"]
	for part: int in range(5):
		for key: String in plan[part]:
			var matches: Array = run.hand.filter(func(card: Dictionary): return card.key == key)
			check(matches.size() == 1,"legacy fixture still draws "+key)
			if matches.is_empty(): continue
			var result: Dictionary = run.play_card(str(matches[0].id))
			if result.get("needs_replacement",false): result = run.play_card(str(matches[0].id),1)
			check(result.get("ok",false),"legacy fixture places "+key)
		check(run.preview().score == expected[part],"historical v2 score part"+str(part+1))
		check(run.submit().get("ok",false),"historical v2 recording")
		if part < 4: check(run.choose_growth(growth[part]).is_empty(),"historical v2 growth")
	check(run.score == 956 and run.coins == 64,"historical v2 exact final score and coins")
	var saved: Dictionary = run.to_dict()
	var session: RefCounted = Run.new()
	session.new_session(4,"fur-elise","sustain")
	check(session.from_dict(JSON.parse_string(JSON.stringify(saved))).is_empty(),"v2 can replace previously active v3 instance")
	check(not session.is_session() and session.to_dict() == saved,"v2 load clears session flags without rescore")
	var legacy: RefCounted = Run.new()
	legacy.new_run(42,true,"before_rain")
	var legacy_saved: Dictionary = legacy.to_dict()
	session.new_session(4,"fur-elise","sustain")
	check(session.from_dict(JSON.parse_string(JSON.stringify(legacy_saved))).is_empty(),"v1 can replace previously active v3 instance")
	check(not session.is_session() and session.to_dict() == legacy_saved,"v1 load remains original four-section state")

func finish() -> void:
	var report: Dictionary = {"scope":"Independent source-level curve/deck-focus/rule/economy/save/archive verification; no UI, packaged-build, audio or human listening claim","passed":passed,"failed":failures.size(),"failures":failures,"elapsed_ms":Time.get_ticks_msec()-started,"cases":cases,"actual_music_oracles":metric_oracles}
	var path: String = "res://verification/session-v5-curve-final.json"
	var file: FileAccess = FileAccess.open(path,FileAccess.WRITE)
	if file != null:
		file.store_string(JSON.stringify(report,"\t"))
		file.close()
	print("COMMISSION_RUN_TESTS %d passed %d failed; %d full runs" % [passed,failures.size(),cases.size()])
	quit(0 if failures.is_empty() else 1)
