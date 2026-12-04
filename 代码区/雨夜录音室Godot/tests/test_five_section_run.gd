extends SceneTree

const Run = preload("res://core/arrangement_run.gd")
var passed: int = 0
var failures: Array[String] = []

func check(condition: bool, label: String) -> void:
	if condition: passed += 1
	else:
		failures.append(label)
		push_error(label)

func _init() -> void:
	call_deferred("execute")

func card_id(run: RefCounted, key: String) -> String:
	for card: Dictionary in run.hand:
		if card.key == key: return card.id
	return ""

func roundtrip(run: RefCounted, label: String) -> void:
	var restored: RefCounted = Run.new()
	var encoded: Dictionary = JSON.parse_string(JSON.stringify(run.to_dict()))
	var error: String = restored.from_dict(encoded)
	check(error.is_empty(),label + " accepts serialized save: " + error)
	check(restored.to_dict() == run.to_dict(),label + " preserves canonical state")

func execute() -> void:
	var run: RefCounted = Run.new()
	run.new_run(703460024,false,"rain-night-walk")
	check(not run.legacy_mode and run.section_count() == 5,"default native rules are five-section")
	check(run.tracks.size() == 3 and run.q == 2 and run.owned_instruments == ["drums","bass"],"starter has exactly two accompaniment tracks and two devices")
	check(run.phrases.size() == 12 and run.hand.size() == 5 and run.deck.size() == 3,"twelve definitions, eight unlocked cards")
	check(run.hand.all(func(card: Dictionary) -> bool: return card.instrument != "keys"),"locked keys cards cannot appear")
	check(run.preview().score == 0 and not run.submit().ok,"empty segment cannot score or submit")
	roundtrip(run,"initial")
	# Independent expected values are from the existing browser engine using the same
	# seed/actions, not calculated from this implementation. See 2026-12-04 UI audit.
	var expected_hands: Array = [
		["bass-roots","drums-half","bass-walking","bass-offbeat","drums-sync"],
		["bass-walking","bass-offbeat","drums-sync","keys-answer","bass-answer"],
		["bass-walking","bass-offbeat","bass-answer","keys-arp","keys-stabs"],
		["bass-walking","bass-offbeat","keys-stabs","keys-chords","drums-fill"],
		["bass-walking","keys-chords","drums-steady","drums-fill","keys-stabs"]
	]
	var plan: Array = [
		["bass-roots","drums-half"], ["bass-offbeat","drums-sync","keys-answer"],
		["bass-answer","keys-arp"], ["bass-offbeat","keys-stabs","drums-fill"],
		["bass-walking","keys-chords","drums-steady"]
	]
	var expected_scores: Array = [184,196,155,202,219]
	var growth: Array = ["keys","capacity","sync","continue"]
	for part: int in range(5):
		check(run.hand.map(func(card: Dictionary): return card.key) == expected_hands[part],"web-native deterministic draw section %d" % (part + 1))
		for key: String in plan[part]:
			var result: Dictionary = run.play_card(card_id(run,key))
			if result.get("needs_replacement",false):
				check(part == 1 and key == "keys-answer" and result.rows == [1,2],"full board asks explicit replacement")
				result = run.play_card(card_id(run,key),1)
			check(result.get("ok",false),"play " + key)
		check(run.preview().score == expected_scores[part],"web-native score section %d: %s" % [part + 1,run.preview().score])
		roundtrip(run,"editable section %d" % (part + 1))
		var submitted: Dictionary = run.submit()
		check(submitted.ok and submitted.score == expected_scores[part],"submit section %d" % (part + 1))
		var locked: String = JSON.stringify(run.to_dict())
		check(not run.submit().ok and JSON.stringify(run.to_dict()) == locked,"duplicate submit has no mutation")
		check(not run.play_card("missing").ok and not run.remove_track(1).is_empty(),"locked section rejects editing")
		roundtrip(run,"locked section %d" % (part + 1))
		if part < 4:
			check(not run.choose_growth("invalid").is_empty(),"invalid growth rejected")
			check(run.choose_growth(growth[part]).is_empty(),"growth " + growth[part])
			if part == 0:
				check(run.hand.any(func(card: Dictionary) -> bool: return card.instrument == "keys") and run.owned_instruments.has("keys"),"equipment unlock guarantees new instrument card")
			if part == 1: check(run.q == 3 and run.tracks.size() == 4,"capacity unlock creates exactly third accompaniment")
	check(run.ended and run.score == 956 and run.history.size() == 5,"five-part 956-point full browser scenario reproduced")
	var final_data: Dictionary = run.to_dict()
	var damaged: Dictionary = final_data.duplicate(true)
	damaged.score += 1
	check_rejected(run,damaged,"reject altered total")
	damaged = final_data.duplicate(true)
	damaged.history[0].score += 10
	damaged.score += 10
	check_rejected(run,damaged,"recompute history from actual notes, not only score sum")
	damaged = final_data.duplicate(true)
	damaged.history[0].tracks[1].pattern = 3
	check_rejected(run,damaged,"reject mismatched phrase pattern")
	damaged = final_data.duplicate(true)
	damaged.history[0].tracks[0].song_id = "canon-in-d"
	check_rejected(run,damaged,"reject retitled melody")
	damaged = final_data.duplicate(true)
	damaged.hand[0].id = damaged.deck[0].id if not damaged.deck.is_empty() else damaged.discard[0].id
	check_rejected(run,damaged,"reject duplicated card instance")
	damaged = final_data.duplicate(true)
	damaged.tracks[1].active = false
	check_rejected(run,damaged,"reject edited locked track")
	# First-growth alternative, no paid effects consuming the limited accompaniment.
	var alternate: RefCounted = Run.new()
	alternate.new_run(7,false,"rain-night-walk")
	check(alternate.play_card(alternate.hand[0].id).ok,"alternative initial card")
	var before_effect: int = alternate.used()
	check(alternate.toggle_effect("delay",1).is_empty() and alternate.used() == before_effect,"monitor effect does not consume accompaniment capacity")
	roundtrip(alternate,"effect enabled")
	alternate.submit()
	check(alternate.choose_growth("capacity").is_empty() and not alternate.owned_instruments.has("keys"),"capacity first keeps keys locked")
	check(alternate.growth_options().size() == 0,"growth menu hidden while editing")
	alternate.play_card(alternate.hand[0].id)
	alternate.submit()
	check(alternate.growth_options().size() == 1 and alternate.growth_options()[0].id == "keys","second growth offers missing device")
	check(alternate.choose_growth("keys").is_empty(),"second growth unlocks keys")
	roundtrip(alternate,"capacity-first third section")
	var demo: RefCounted = Run.new()
	demo.new_run(9,true,"rain-night-walk")
	check(demo.q == 3 and demo.owned_instruments.size() == 3,"modern demo is three devices, not legacy Q6")
	check(demo.used() == 3,"full demonstration starts with three audible devices")
	roundtrip(demo,"full demonstration")
	for demo_seed: int in range(20):
		var showcase: RefCounted = Run.new()
		showcase.new_run(demo_seed,true,"canon-in-d")
		check(showcase.used() == 3 and showcase.tracks.size() == 4,"canon showcase fills 3/3 for seed %d" % demo_seed)
		roundtrip(showcase,"canon showcase %d" % demo_seed)
	# Existing v1 state retains its original rules/song, including completed history.
	var legacy: RefCounted = Run.new()
	legacy.new_run(42,true,"before_rain")
	check(legacy.legacy_mode and legacy.section_count() == 4 and legacy.tracks.size() == 7,"legacy explicitly retains four parts and seven rows")
	for index: int in range(4):
		if index > 0:
			check(legacy.choose_growth("capacity").is_empty(),"legacy growth retained")
			legacy.place(legacy.hand[0].id,1)
		check(legacy.submit().ok,"legacy submit retained")
	var legacy_copy: RefCounted = Run.new()
	check(legacy_copy.from_dict(JSON.parse_string(JSON.stringify(legacy.to_dict()))).is_empty(),"legacy v1 completed save loads")
	check(legacy_copy.legacy_mode and legacy_copy.song_id == "before_rain" and legacy_copy.to_dict().version == 1 and legacy_copy.history.size() == 4,"legacy save not silently converted or retitled")
	# A second real song consumes the same rules but its own score events.
	var canon: RefCounted = Run.new()
	canon.new_run(51,false,"canon-in-d")
	for part: int in range(5):
		var seen: Array = []
		for card: Dictionary in canon.hand:
			if card.instrument not in seen:
				var applied: Dictionary = canon.play_card(card.id)
				if applied.get("ok",false): seen.append(card.instrument)
		check(canon.preview().score > 0,"canon has actual playable notes section %d" % (part + 1))
		check(canon.submit().ok,"canon five-part submit")
		roundtrip(canon,"canon section %d" % (part + 1))
		if part < 4: check(canon.choose_growth(["keys","capacity","space","continue"][part]).is_empty(),"canon growth")
	check(canon.ended and canon.history.size() == 5,"classic song full rules flow")
	# Read-only acceptance of the App archive validator, including the JSON
	# number round-trip which changes GDScript ints into parsed JSON floats.
	var app: Node = get_root().get_node("App")
	var full_data: Dictionary = canon.to_dict()
	var work: Dictionary = {"signature":JSON.stringify(full_data.history).sha256_text(),"date":"2026-12-04","score":canon.score,"target":canon.target,"history":full_data.history,"name":"D大调卡农","song_id":canon.song_id,"run":full_data}
	check(app._valid_work(work),"App validates new complete-run archive")
	check(app._valid_work(JSON.parse_string(JSON.stringify(work))),"App archive hash survives JSON number round-trip")
	var decoded_work: Dictionary = JSON.parse_string(JSON.stringify(work))
	var decoded_run: RefCounted = Run.new()
	var decode_error: String = decoded_run.from_dict(decoded_work.run)
	if not app._valid_work(decoded_work):
		print("ARCHIVE_DECODE_DIAGNOSTIC ",JSON.stringify({"run_error":decode_error,"ended":decoded_run.ended,"song_equal":decoded_work.song_id == decoded_run.song_id,"score_equal":decoded_work.score == decoded_run.score,"target_equal":decoded_work.target == decoded_run.target,"history_equal":decoded_work.history == decoded_run.history,"history_normalized_equal":decoded_run._normalise(decoded_work.history) == decoded_run.history,"signature_equal":decoded_work.signature == JSON.stringify(decoded_run.history).sha256_text()}))
	var old_data: Dictionary = legacy.to_dict()
	var old_work: Dictionary = {"signature":JSON.stringify(old_data.history).sha256_text(),"date":"2026-12-01","score":legacy.score,"target":legacy.target,"history":old_data.history,"name":"雨落之前"}
	check(app._valid_work(old_work),"App validates original history-only four-part archive")
	check(app._valid_work(JSON.parse_string(JSON.stringify(old_work))),"old four-part archive survives JSON round-trip")
	print("FIVE_SECTION_RULES_TESTS %d passed %d failed" % [passed,failures.size()])
	quit(0 if failures.is_empty() else 1)

func check_rejected(run: RefCounted, data: Dictionary, label: String) -> void:
	var before: String = JSON.stringify(run.to_dict())
	check(not run.from_dict(data).is_empty(),label)
	check(JSON.stringify(run.to_dict()) == before,label + " is transactional")
