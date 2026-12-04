extends SceneTree

const Run = preload("res://core/arrangement_run.gd")
const Music = preload("res://core/music_score.gd")
var failures: int = 0
var checks: int = 0

func _initialize() -> void:
	call_deferred("_run")

func check(condition: bool, message: String) -> void:
	checks += 1
	if not condition:
		failures += 1
		printerr("FAIL: " + message)
	else:
		print("PASS: " + message)

func _run() -> void:
	var game = Run.new()
	game.new_run(20261201, true, "before_rain")
	check(game.used() == 6 and game.tracks.size() == 7, "demo shares capacity across four tracks and two effects")
	check(game.preview().score == 504, "score matches browser reference 504")
	var before: Dictionary = game.to_dict()
	game.preview()
	game.preview()
	check(game.to_dict() == before, "preview does not advance RNG or mutate state")
	check(not game.place(game.hand[0].id, 5).is_empty(), "one phrase instance cannot occupy two tracks")
	check(game.remove_track(4).is_empty() and game.used() == 4, "withdrawing releases voice and pending effect capacity")
	check(game.tracks[4].effects == ["delay"], "effect chain stays pending on empty track")
	check(game.place(game.hand[3].id, 4).is_empty() and game.used() == 6, "refill restores pending effect cost")
	check(not game.toggle_effect("chorus", 4).is_empty(), "effect cannot exceed capacity")
	check(game.toggle_effect("delay", 2).is_empty() and game.used() == 6 and game.tracks[4].effects.is_empty(), "effect moves atomically between tracks")
	check(not game.set_instrument("guitar", 1).is_empty(), "invalid instrument role rejected")
	game = Run.new()
	game.new_run(20261201, true, "before_rain")
	var held_id: String = game.hand[4].id
	game.toggle_hold(held_id)
	var result: Dictionary = game.submit()
	check(result.ok and game.awaiting_growth and game.hand.size() == 1 and game.hand[0].id == held_id, "submit consumes used cards and retains unused instances")
	check(not game.submit().ok and game.score == 504, "submission locks exactly once")
	var restored = Run.new()
	var json_state = JSON.parse_string(JSON.stringify(game.to_dict()))
	check(restored.from_dict(json_state).is_empty(), "JSON save restores locked growth state")
	game.choose_growth("card")
	restored.choose_growth("card")
	check(game.to_dict() == restored.to_dict(), "save restores RNG and produces identical future draw")
	check(game.hand.size() == 5 and game.segment == 2 and game.used() == 0, "growth refills hand and enters next segment")
	check(game.hand[0].id == held_id, "held card occupies next hand slot")
	var saved: Dictionary = game.to_dict()
	var bad: Dictionary = saved.duplicate(true)
	bad.hand[1].id = bad.hand[0].id
	check(not game.from_dict(bad).is_empty() and game.to_dict() == saved, "duplicate-card save rejected without partial mutation")
	bad = saved.duplicate(true)
	bad.tracks[0].role = "drums"
	check(not game.from_dict(bad).is_empty(), "tampered fixed melody rejected")
	bad = saved.duplicate(true)
	bad.score += 1
	check(not game.from_dict(bad).is_empty(), "score inconsistent with history rejected")
	bad = saved.duplicate(true)
	bad.rng_state = "broken"
	check(not game.from_dict(bad).is_empty(), "invalid RNG type rejected")
	bad = saved.duplicate(true)
	bad.version = 999
	check(not game.from_dict(bad).is_empty(), "future save version rejected")
	game = Run.new()
	game.new_run(20261201, true, "before_rain")
	for section in range(1, 5):
		if section > 1:
			for i in range(game.hand.size()):
				game.place(game.hand[i].id, i + 1)
		result = game.submit()
		check(result.ok and game.history.size() == section, "section %d completes once" % section)
		var loading = Run.new()
		check(loading.from_dict(JSON.parse_string(JSON.stringify(game.to_dict()))).is_empty(), "section %d checkpoint validates" % section)
		if section < 4: game.choose_growth("capacity")
	check(game.ended and not game.awaiting_growth and not game.submit().ok, "four sections end run and cannot submit again")
	check(not game.choose_growth("capacity").is_empty(), "no growth after final section")
	game.new_run(1234, false, "before_rain")
	check(game.q == 2 and game.used() == 0, "Q2 beginner starts empty")
	game.place(game.hand[0].id, 1)
	game.toggle_discard(game.hand[4].id)
	check(game.discard.is_empty(), "mark discard is deferred")
	game.submit()
	check(game.discard.size() == 2, "submission processes marked discard")
	var melody: Array = Music.notes({"active":true,"role":"melody","pattern":0}, 1)
	check(melody.size() == 16 and Music.notes({"active":false}, 1).is_empty(), "shared music data and inactive track silence")
	check(Music.notes({"role":"melody"}, 4)[0].pitch == melody[0].pitch + 12, "final section melodic variation")
	print("RESULT: %d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)
