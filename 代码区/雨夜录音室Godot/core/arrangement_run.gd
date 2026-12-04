class_name ArrangementRun
extends RefCounted
## Deterministic state. UI/platform/audio execution never advances the RNG.

const ScoreData = preload("res://core/music_score.gd")
const SessionData = preload("res://core/session_rules.gd")
const SessionDataV2 = preload("res://core/session_rules_v2.gd")
const PhraseData = preload("res://core/phrase_resolver.gd")
const SAVE_VERSION: int = 1
const DEFAULT_INSTRUMENT: Dictionary = {"melody":"keys", "drums":"drums", "bass":"bass", "chords":"guitar", "keys":"keys", "synth":"synth"}
const AVAILABLE_GROWTH: Array = [
	{"id":"capacity", "name":"扩展调音台", "desc":"编配容量上限 +1", "icon":"synth"},
	{"id":"upgrade", "name":"打磨音源", "desc":"常用音源升级，每段奖励 +24", "icon":"keys"},
	{"id":"card", "name":"夜雨新乐句", "desc":"稀有乐句混入抽牌堆，再补手牌", "icon":"sparkle"}
]
var segment: int = 1
var q: int = 6
var coins: int = 24
var score: int = 0
var target: int = 1600
var hand_limit: int = 5
var awaiting_growth: bool = false
var ended: bool = false
var history: Array = []
var hand: Array = []
var deck: Array = []
var discard: Array = []
var tracks: Array = []
var upgrades: Dictionary = {}
var instruments: Array = []
var effects: Array = []
var phrases: Array = []
var available_growth: Array = AVAILABLE_GROWTH.duplicate(true)
var song_id: String = "before_rain"
var _rng_state: int = 1
var _next_id: int = 1
var legacy_mode: bool = false
var owned_instruments: Array = ["drums", "bass"]
var specialization: String = ""
var demo_mode: bool = false
var seed: int = 1
var _legacy_catalog: Dictionary = {}
var _modern_catalog: Dictionary = {}
var session: Dictionary = {}
var _session_dispatching: bool = false

func _init() -> void:
	_legacy_catalog = _normalise(JSON.parse_string(FileAccess.get_file_as_string("res://content/catalog.json")))
	_modern_catalog = _normalise(JSON.parse_string(FileAccess.get_file_as_string("res://content/playtest_catalog.json")))
	new_run(20261201, false)

func new_run(seed_value: int = 20261201, demo: bool = false, selected_song: String = "rain-night-walk") -> void:
	if selected_song == "before_rain":
		session = {}
		_set_catalog(true)
		song_id = "before_rain"
		_legacy_new_run(seed_value, demo)
		return
	if not SongCatalog.is_playable(selected_song):
		push_error("Unsupported song: " + selected_song)
		return
	session = {}
	_set_catalog(false)
	song_id = selected_song
	seed = seed_value & 0xffffffff
	_rng_state = seed
	_next_id = 1
	segment = 1
	demo_mode = demo
	q = 3 if demo else 2
	owned_instruments = ["drums", "bass", "keys"] if demo else ["drums", "bass"]
	specialization = ""
	coins = 24
	score = 0
	target = 900
	awaiting_growth = false
	ended = false
	history = []
	upgrades = {}
	hand = []
	deck = []
	discard = []
	for definition: Dictionary in phrases:
		if definition.instrument in owned_instruments:
			deck.append(_card(definition))
	_shuffle(deck)
	_draw_to_limit()
	if demo:
		_complete_demo_hand()
	tracks = _empty_tracks()
	_refresh_growth()
	if demo:
		for card: Dictionary in hand:
			play_card(card.id)

func _complete_demo_hand() -> void:
	# The explicit showcase is a composed example, not an ordinary random draw.
	# Swap an excess instrument with the first missing instrument in the deck;
	# keep every instance and the RNG state, and never run this for normal games.
	for instrument: String in owned_instruments:
		if hand.any(func(card: Dictionary) -> bool: return card.instrument == instrument):
			continue
		var incoming_index: int = -1
		for index: int in range(deck.size()):
			if deck[index].instrument == instrument:
				incoming_index = index
				break
		if incoming_index < 0:
			continue
		for index: int in range(hand.size()):
			var current_instrument: String = hand[index].instrument
			if hand.filter(func(card: Dictionary) -> bool: return card.instrument == current_instrument).size() > 1:
				var outgoing: Dictionary = hand[index]
				hand[index] = deck[incoming_index]
				deck[incoming_index] = outgoing
				break

func _set_catalog(legacy: bool) -> void:
	legacy_mode = legacy
	var catalog: Dictionary = _legacy_catalog if legacy else _modern_catalog
	instruments = catalog.instruments.duplicate(true)
	effects = catalog.effects.duplicate(true)
	phrases = catalog.phrases.duplicate(true)
	available_growth = AVAILABLE_GROWTH.duplicate(true) if legacy else []
	if legacy:
		owned_instruments = instruments.map(func(device: Dictionary): return device.id)
		specialization = ""
		demo_mode = false

func _legacy_new_run(seed_value: int = 20261201, demo: bool = true) -> void:
	_rng_state = seed_value & 0xffffffff
	_next_id = 1
	segment = 1
	q = 6 if demo else 2
	coins = 24
	score = 0
	target = 1600
	awaiting_growth = false
	ended = false
	history = []
	upgrades = {}
	hand = []
	deck = []
	discard = []
	tracks = _empty_tracks()
	for i in range(phrases.size()):
		if i < hand_limit:
			hand.append(_card(phrases[i]))
		else:
			deck.append(_card(phrases[i]))
	_shuffle(deck)
	if demo and hand.size() >= 4:
		for i in range(4):
			place(hand[i].id, i + 1)
		toggle_effect("reverb", 3)
		toggle_effect("delay", 4)

func _card(definition: Dictionary) -> Dictionary:
	var card: Dictionary = definition.duplicate(true)
	card.merge({"id":"phrase-%d" % _next_id,"held":false,"discard":false,"level":0})
	_next_id += 1
	return card

func _random() -> float:
	_rng_state = (1664525 * _rng_state + 1013904223) & 0xffffffff
	return float(_rng_state) / 4294967296.0

func _shuffle(cards: Array) -> void:
	for i in range(cards.size() - 1, 0, -1):
		var j: int = int(floor(_random() * (i + 1)))
		var item = cards[i]
		cards[i] = cards[j]
		cards[j] = item

func _empty_tracks() -> Array:
	if not legacy_mode:
		var modern: Array = [{"active":true,"card_id":"","phrase_key":"","role":"melody","pattern":0,"instrument":"keys","effects":[],"song_id":song_id}]
		for i: int in range(q):
			modern.append(_empty_track())
		return modern
	var result: Array = [{"active":true,"card_id":"","role":"melody","pattern":0,"instrument":"keys","effects":[]}]
	for i in range(6):
		result.append({"active":false,"card_id":"","role":"keys","pattern":0,"instrument":"keys","effects":[]})
	return result

func _editable() -> String:
	if ended:
		return "整首作品已完成，请开启新一局。"
	if awaiting_growth:
		return "当前乐段已锁定，请先选择成长。"
	return ""

func _row_error(row: int) -> String:
	return "请选择一条已解锁的伴奏轨道；主旋律不能修改。" if row < 1 or row >= tracks.size() else ""

func _find(items: Array, item_id: String) -> Dictionary:
	for item in items:
		if item.id == item_id:
			return item
	return {}

func used() -> int:
	var result: int = 0
	for track in tracks.slice(1):
		if track.active:
			result += 1 + (track.effects.size() if legacy_mode else 0)
	return result

func assigned_row(card_id: String) -> int:
	for i in range(1, tracks.size()):
		if tracks[i].card_id == card_id:
			return i
	return -1

func place(card_id: String, row: int) -> String:
	if not legacy_mode:
		var result: Dictionary = play_card(card_id, row)
		return str(result.get("error", ""))
	var error: String = _editable()
	if not error.is_empty(): return error
	error = _row_error(row)
	if not error.is_empty(): return error
	var card: Dictionary = _find(hand, card_id)
	if card.is_empty(): return "这张乐句不在当前手牌中。"
	var assigned: int = assigned_row(card_id)
	if assigned == row: return ""
	if assigned != -1: return "乐句已经编配，请先撤回。"
	var track: Dictionary = tracks[row]
	if not track.active and used() + 1 + track.effects.size() > q:
		return "编配容量不足，请先撤回声部或效果器。"
	var previous: Dictionary = _find(instruments, track.instrument)
	if not track.active or not previous.get("roles", []).has(card.role):
		track.instrument = DEFAULT_INSTRUMENT[card.role]
	track.active = true
	track.card_id = card_id
	track.role = card.role
	track.pattern = int(card.pattern)
	card.held = false
	card.discard = false
	return ""

func remove_track(row: int) -> String:
	if is_session() and not _session_dispatching:
		return str(_session_action({"op":"remove","row":row}).get("error",""))
	if supports_phrase_tails(): return _session_remove_track(row)
	var error: String = _editable()
	if not error.is_empty(): return error
	error = _row_error(row)
	if not error.is_empty(): return error
	if not legacy_mode:
		tracks[row] = _empty_track()
		return ""
	tracks[row].card_id = ""
	tracks[row].active = false
	# The effect instance stays pending on this row, without costing Q.
	return ""

func toggle_effect(effect: String, row: int) -> String:
	if is_session() and not _session_dispatching:
		return str(_session_action({"op":"effect","effect":effect,"row":row}).get("error",""))
	var error: String = _editable()
	if not error.is_empty(): return error
	error = _row_error(row)
	if not error.is_empty(): return error
	if _find(effects, effect).is_empty(): return "未找到这个效果器。"
	var target_track: Dictionary = tracks[row]
	var source: Dictionary = {}
	for track in tracks:
		if track.effects.has(effect): source = track
	if target_track.effects.has(effect):
		target_track.effects.erase(effect)
		return ""
	if not target_track.active: return "请先为这条轨道放入乐句。"
	var cost: int = 0 if not source.is_empty() and source.active else 1
	if legacy_mode and used() + cost > q: return "接入效果器需要 1 格容量。"
	if not source.is_empty(): source.effects.erase(effect)
	target_track.effects.append(effect)
	return ""

func set_instrument(instrument: String, row: int) -> String:
	if is_session(): return "委托录音的乐器由乐句卡决定。"
	var error: String = _editable()
	if not error.is_empty(): return error
	error = _row_error(row)
	if not error.is_empty(): return error
	if not tracks[row].active: return "请先放入乐句。"
	if not legacy_mode and instrument not in owned_instruments: return "需要先获得对应乐器。"
	var device: Dictionary = _find(instruments, instrument)
	if device.is_empty() or not device.roles.has(tracks[row].role):
		return "音源不适配当前乐句类型。"
	tracks[row].instrument = instrument
	return ""

func toggle_hold(card_id: String) -> String:
	if is_session(): return "未使用乐句会自动保留；委托录音请使用定向换牌。"
	return _toggle_card_flag(card_id, "held", "discard")

func toggle_discard(card_id: String) -> String:
	if is_session(): return "委托录音请使用每段一次的定向换牌。"
	return _toggle_card_flag(card_id, "discard", "held")

func _toggle_card_flag(card_id: String, flag: String, other: String) -> String:
	var error: String = _editable()
	if not error.is_empty(): return error
	var card: Dictionary = _find(hand, card_id)
	if card.is_empty(): return "乐句不在手牌中。"
	if assigned_row(card_id) != -1: return "已编配的乐句会在提交后弃置。"
	card[flag] = not card[flag]
	if card[flag]: card[other] = false
	return ""

func preview() -> Dictionary:
	if is_session():
		if (awaiting_growth or ended) and not history.is_empty(): return history.back().duplicate(true)
		return _session_rules().evaluate(tracks,segment,str(session.commission_id))
	if not legacy_mode:
		if (awaiting_growth or ended) and not history.is_empty():
			return history.back().duplicate(true)
		return _modern_preview(tracks, segment, history, specialization)
	var active: Array = tracks.slice(1).filter(func(t: Dictionary) -> bool: return t.active)
	var base: int = 80 + active.size() * 70
	var bonuses: Array = []
	var events: Array = []
	var drum_onsets: Array = []
	for track in active:
		if track.role == "drums":
			for beat in ScoreData.onsets(track, segment):
				if not drum_onsets.has(beat): drum_onsets.append(beat)
	var accents: Dictionary = {}
	for track in active:
		if track.role != "bass": continue
		for beat in ScoreData.onsets(track, segment):
			var key: String = "%s:%d" % [track.instrument, int(beat)]
			if drum_onsets.has(beat) and not accents.has(key):
				accents[key] = true
				events.append({"kind":"accent","beat":beat,"instrument":track.instrument,"score":6})
	if not accents.is_empty():
		bonuses.append({"name":"重音呼应","score":accents.size() * 6,"detail":"%d 次起音对齐" % accents.size()})
	for track in active:
		if track.effects.has("delay"):
			var phrase_notes: Array = ScoreData.notes(track, segment)
			var echoes: int = 0
			for beat in ScoreData.onsets(track, segment):
				if beat + 3 >= 64: continue
				var silent: bool = true
				for note in phrase_notes:
					if note.step <= beat + 3 and note.step + note.duration > beat + 3:
						silent = false
						break
				if silent:
					echoes += 1
					events.append({"kind":"echo","beat":beat + 3,"instrument":"delay","score":6})
			if echoes > 0: bonuses.append({"name":"留白回应","score":echoes * 6,"detail":"%d 次空拍回声" % echoes})
		if track.effects.has("reverb") and track.role == "chords" and track.pattern != 2:
			bonuses.append({"name":"和声余韵","score":24,"detail":"长音和声接入混响"})
	var seen: Array = []
	for track in active:
		if seen.has(track.instrument): continue
		seen.append(track.instrument)
		var level: int = int(upgrades.get(track.instrument, 0))
		if level > 0: bonuses.append({"name":"音源调校","score":level * 24,"detail":"设备每段结算一次"})
	var total: int = base
	for bonus in bonuses: total += int(bonus.score)
	return {"score":total,"base":base,"bonuses":bonuses,"events":events}

func submit() -> Dictionary:
	if is_session() and not _session_dispatching:
		return _session_action({"op":"record"})
	var error: String = _editable()
	if not error.is_empty(): return {"ok":false,"error":error}
	if used() > q: return {"ok":false,"error":"容量超出上限。"}
	if not tracks.slice(1).any(func(t: Dictionary) -> bool: return t.active):
		return {"ok":false,"error":"请先编配至少一条伴奏。"}
	var result: Dictionary = preview()
	var locked: Dictionary = result.duplicate(true)
	locked.merge({"segment":segment,"tracks":tracks.duplicate(true)})
	if not legacy_mode:
		locked.merge({"specialization":specialization,"song_id":song_id,"slot_count":q})
	history.append(locked)
	score += int(result.score)
	coins += 8
	var retained: Array = []
	for card in hand:
		if assigned_row(card.id) != -1 or card.discard:
			card.held = false
			card.discard = false
			discard.append(card)
		else: retained.append(card)
	hand = retained
	ended = segment == section_count()
	awaiting_growth = not ended
	if not legacy_mode:
		_refresh_growth()
	result.merge({"ok":true,"error":"","segment":segment,"total":score,"coins":8,"ended":ended,"won":ended and score >= target})
	return result

func choose_growth(type: String) -> String:
	if is_session() and not _session_dispatching:
		return str(_session_action({"op":"grow","id":type}).get("error",""))
	if not legacy_mode:
		return _modern_growth(type)
	if ended or not awaiting_growth: return "完成乐段后才能选择一次成长。"
	if not ["capacity","upgrade","card"].has(type): return "无效成长选项。"
	match type:
		"capacity": q += 1
		"upgrade":
			var counts: Dictionary = {}
			var best: String = "keys"
			var maximum: int = 0
			for track in tracks.slice(1):
				if track.active:
					counts[track.instrument] = int(counts.get(track.instrument, 0)) + 1
					if counts[track.instrument] > maximum:
						maximum = counts[track.instrument]
						best = track.instrument
			upgrades[best] = int(upgrades.get(best, 0)) + 1
		"card":
			var rares: Array = phrases.filter(func(p: Dictionary) -> bool: return p.rarity == "稀有")
			if not rares.is_empty(): deck.append(_card(rares[int(floor(_random() * rares.size()))]))
			_shuffle(deck)
	segment += 1
	tracks = _empty_tracks()
	while hand.size() < hand_limit:
		if deck.is_empty() and not discard.is_empty():
			deck = discard
			discard = []
			_shuffle(deck)
		if deck.is_empty(): break
		hand.append(deck.pop_front())
	awaiting_growth = false
	return ""

func to_dict() -> Dictionary:
	if is_session():
		return _session_snapshot()
	if not legacy_mode:
		return {"version":2,"song_id":song_id,"seed":seed,"demo_mode":demo_mode,"segment":segment,"q":q,"coins":coins,"score":score,"target":target,"hand_limit":hand_limit,"awaiting_growth":awaiting_growth,"ended":ended,"history":history.duplicate(true),"hand":hand.duplicate(true),"deck":deck.duplicate(true),"discard":discard.duplicate(true),"tracks":tracks.duplicate(true),"owned_instruments":owned_instruments.duplicate(),"specialization":specialization,"upgrades":{},"rng_state":_rng_state,"next_id":_next_id}
	return {"version":SAVE_VERSION,"song_id":song_id,"segment":segment,"q":q,"coins":coins,"score":score,"target":target,"hand_limit":hand_limit,"awaiting_growth":awaiting_growth,"ended":ended,"history":history.duplicate(true),"hand":hand.duplicate(true),"deck":deck.duplicate(true),"discard":discard.duplicate(true),"tracks":tracks.duplicate(true),"upgrades":upgrades.duplicate(true),"rng_state":_rng_state,"next_id":_next_id}

func from_dict(data: Dictionary) -> String:
	# Validate on a detached candidate before changing this live run or its catalog.
	var candidate: RefCounted = get_script().new()
	if data.get("version") == 3:
		var session_error: String = candidate._restore_session(data)
		if not session_error.is_empty(): return session_error
		_apply_session_snapshot(candidate.to_dict())
		return ""
	if data.get("version") == 1:
		candidate._set_catalog(true)
		var legacy_error: String = candidate._validate_save(data)
		if not legacy_error.is_empty(): return legacy_error
		session = {}
		_set_catalog(true)
		return _legacy_from_dict(data)
	if data.get("version") != 2: return "存档版本不兼容。"
	var error: String = candidate._validate_modern(data)
	if not error.is_empty(): return error
	session = {}
	_set_catalog(false)
	_apply_modern(_normalise(data))
	return ""

func _legacy_from_dict(data: Dictionary) -> String:
	var error: String = _validate_save(data)
	if not error.is_empty(): return error
	data = _normalise(data)
	# Transactional: never partially apply invalid data to the current run.
	segment = int(data.segment)
	q = int(data.q)
	coins = int(data.coins)
	score = int(data.score)
	target = int(data.target)
	hand_limit = int(data.hand_limit)
	awaiting_growth = data.awaiting_growth
	ended = data.ended
	history = data.history.duplicate(true)
	hand = data.hand.duplicate(true)
	deck = data.deck.duplicate(true)
	discard = data.discard.duplicate(true)
	tracks = data.tracks.duplicate(true)
	upgrades = data.upgrades.duplicate(true)
	_rng_state = int(data.rng_state)
	_next_id = int(data.next_id)
	song_id = data.song_id
	return ""

func _validate_save(data: Dictionary) -> String:
	if data.get("version") != SAVE_VERSION: return "存档版本不兼容。"
	if data.get("song_id") != "before_rain": return "存档曲目尚未支持。"
	for key in ["segment","q","coins","score","target","hand_limit","rng_state","next_id"]:
		if not _is_integer(data.get(key)): return "存档数值损坏：" + key
	if int(data.segment) < 1 or int(data.segment) > 4 or int(data.q) < 2 or int(data.q) > 12:
		return "存档段落或容量无效。"
	if int(data.coins) < 0 or int(data.score) < 0 or int(data.target) != 1600 or int(data.hand_limit) != 5:
		return "存档资源无效。"
	if int(data.rng_state) < 0 or int(data.rng_state) > 0xffffffff or int(data.next_id) < 1:
		return "存档随机状态无效。"
	if not data.get("awaiting_growth") is bool or not data.get("ended") is bool:
		return "存档阶段标记无效。"
	for key in ["hand","deck","discard","tracks","history"]:
		if not data.get(key) is Array: return "存档数组损坏：" + key
	if data.hand.size() > 5 or data.tracks.size() != 7 or data.history.size() > 4:
		return "存档数量无效。"
	if not data.get("upgrades") is Dictionary: return "存档升级记录无效。"
	for instrument in data.upgrades:
		if _find(instruments, instrument).is_empty() or not _is_integer(data.upgrades[instrument]) or int(data.upgrades[instrument]) < 0 or int(data.upgrades[instrument]) > 3:
			return "存档升级记录无效。"
	var all_cards: Dictionary = {}
	for pile_name in ["hand","deck","discard"]:
		for card in data[pile_name]:
			if not card is Dictionary: return "存档乐句损坏。"
			for key in ["id","key","name","role","rarity","desc"]:
				if not card.get(key) is String: return "存档乐句字段损坏。"
			if all_cards.has(card.id) or card.id.is_empty(): return "存档存在重复乐句实例。"
			if not card.id.begins_with("phrase-") or not card.id.trim_prefix("phrase-").is_valid_int() or int(card.id.trim_prefix("phrase-")) < 1 or int(card.id.trim_prefix("phrase-")) >= int(data.next_id):
				return "存档乐句实例编号无效。"
			if not card.get("held") is bool or not card.get("discard") is bool: return "存档保留标记无效。"
			if card.held and card.discard: return "存档保留标记冲突。"
			if not _is_integer(card.get("pattern")) or not _is_integer(card.get("level")): return "存档乐句数值无效。"
			var definition: Dictionary = {}
			for phrase in phrases:
				if phrase.key == card.key: definition = phrase
			if definition.is_empty() or card.role != definition.role or int(card.pattern) != int(definition.pattern): return "存档乐句内容不匹配。"
			all_cards[card.id] = card
	if all_cards.size() < 17 or all_cards.size() > 20:
		return "存档乐句总数不完整。"
	var expected_history: int = int(data.segment) if data.awaiting_growth or data.ended else int(data.segment) - 1
	if data.history.size() != expected_history or (data.ended and (int(data.segment) != 4 or data.awaiting_growth)) or (data.awaiting_growth and int(data.segment) == 4):
		return "存档阶段与录制历史不一致。"
	var total: int = 0
	for i in range(data.history.size()):
		var item = data.history[i]
		if not item is Dictionary or item.get("segment") != i + 1 or not _is_integer(item.get("score")) or int(item.score) < 0:
			return "存档录制历史损坏。"
		if not item.get("tracks") is Array or item.tracks.size() != 7: return "存档历史轨道损坏。"
		var track_error: String = _validate_tracks(item.tracks, all_cards, true)
		if not track_error.is_empty(): return track_error
		total += int(item.score)
	if total != int(data.score): return "存档累计分数不匹配。"
	var track_error: String = _validate_tracks(data.tracks, all_cards, true)
	if not track_error.is_empty(): return track_error
	var capacity: int = 0
	for track in data.tracks.slice(1):
		if track.active:
			capacity += 1 + track.effects.size()
			if not data.awaiting_growth and not data.ended and not data.hand.any(func(c: Dictionary) -> bool: return c.id == track.card_id): return "活动乐句不在手牌中。"
	if capacity > int(data.q): return "存档编配超过容量。"
	return ""

func _validate_tracks(saved_tracks: Array, all_cards: Dictionary, check_card_content: bool) -> String:
	if not legacy_mode:
		return _validate_modern_tracks(saved_tracks, all_cards, check_card_content, song_id, owned_instruments)
	var seen_cards: Array = []
	var seen_effects: Array = []
	for i in range(saved_tracks.size()):
		var track = saved_tracks[i]
		if not track is Dictionary: return "存档轨道字段损坏。"
		if not track.get("active") is bool or not track.get("effects") is Array or not track.get("card_id") is String or not track.get("role") is String or not track.get("instrument") is String or not _is_integer(track.get("pattern")):
			return "存档轨道类型无效。"
		if not DEFAULT_INSTRUMENT.has(track.role) or _find(instruments, track.instrument).is_empty(): return "存档音源无效。"
		if i == 0:
			if not track.active or track.role != "melody" or not track.card_id.is_empty() or not track.effects.is_empty(): return "存档固定旋律损坏。"
		else:
			if track.role == "melody": return "伴奏不能复制固定旋律。"
			if track.active:
				if track.card_id.is_empty() or seen_cards.has(track.card_id): return "存档活动乐句重复。"
				seen_cards.append(track.card_id)
				if not _find(instruments, track.instrument).roles.has(track.role): return "存档音源与乐句不适配。"
				if check_card_content:
					if not all_cards.has(track.card_id): return "存档缺少活动乐句。"
					if all_cards[track.card_id].role != track.role or int(all_cards[track.card_id].pattern) != int(track.pattern): return "存档活动乐句不匹配。"
			elif not track.card_id.is_empty(): return "空轨仍引用乐句。"
		for effect in track.effects:
			if not effect is String or _find(effects, effect).is_empty() or seen_effects.has(effect): return "存档效果器重复或无效。"
			seen_effects.append(effect)
	return ""

func _is_integer(value) -> bool:
	return value is int or (value is float and is_finite(value) and value == floor(value))

func _normalise(value):
	if value is Dictionary:
		var output: Dictionary = {}
		for key in value:
			output[key] = _normalise(value[key])
		return output
	if value is Array:
		var output: Array = []
		for item in value:
			output.append(_normalise(item))
		return output
	if value is float and is_finite(value) and value == floor(value):
		return int(value)
	return value

func section_count() -> int:
	return 4 if legacy_mode else SongCatalog.section_count(song_id)

func song_metadata() -> Dictionary:
	return ScoreData.song_metadata(song_id)

func _empty_track() -> Dictionary:
	return {"active":false,"card_id":"","phrase_key":"","role":"keys","pattern":0,"instrument":"keys","effects":[],"song_id":song_id}

func play_card(card_id: String, replace_row: int = -1) -> Dictionary:
	if is_session() and not _session_dispatching:
		return _session_action({"op":"play","card_id":card_id,"replace_row":replace_row})
	if supports_phrase_tails(): return _session_play_card(card_id,replace_row)
	if legacy_mode:
		var legacy_row: int = replace_row
		if legacy_row < 1:
			for i: int in range(1, tracks.size()):
				if not tracks[i].active:
					legacy_row = i
					break
		var legacy_error: String = place(card_id, legacy_row)
		return {"ok":legacy_error.is_empty(),"error":legacy_error,"row":legacy_row,"needs_replacement":false}
	var error: String = _editable()
	if not error.is_empty(): return {"ok":false,"error":error}
	var card: Dictionary = _find(hand, card_id)
	if card.is_empty(): return {"ok":false,"error":"这张乐句不在当前手牌中。"}
	if card.instrument not in owned_instruments: return {"ok":false,"error":"需要先获得对应乐器装备。"}
	if replace_row != -1 and not _row_error(replace_row).is_empty():
		return {"ok":false,"error":_row_error(replace_row)}
	var row: int = -1
	for i: int in range(1, tracks.size()):
		if tracks[i].active and tracks[i].instrument == card.instrument:
			row = i
			break
	if row < 1 and replace_row != -1:
		row = replace_row
	if row < 1:
		for i: int in range(1, tracks.size()):
			if not tracks[i].active:
				row = i
				break
	if row < 1:
		return {"ok":false,"error":"","needs_replacement":true,"rows":range(1, tracks.size()),"candidates":range(1, tracks.size())}
	var replaced: Dictionary = _find(hand, tracks[row].card_id).duplicate(true) if tracks[row].active and tracks[row].card_id != card_id else {}
	tracks[row] = {"active":true,"card_id":card.id,"phrase_key":card.key,"role":card.role,"pattern":card.pattern,"instrument":card.instrument,"effects":[],"song_id":song_id}
	card.held = false
	card.discard = false
	return {"ok":true,"error":"","needs_replacement":false,"row":row,"replaced":replaced,"card":card.duplicate(true)}

func _draw_to_limit() -> void:
	while hand.size() < hand_limit:
		if deck.is_empty():
			if discard.is_empty(): break
			deck = discard
			discard = []
			for card: Dictionary in deck:
				card.held = false
				card.discard = false
			_shuffle(deck)
		hand.append(deck.pop_front())

func growth_options() -> Array:
	if is_session():
		if ended or not awaiting_growth: return []
		return _session_rules().offers(owned_instruments,q,coins,str(session.focus_instrument))
	if legacy_mode: return available_growth.duplicate(true)
	if ended or not awaiting_growth: return []
	if segment == 3:
		return [
			{"id":"space","name":"留白专精","desc":"后续乐段，起音落在主旋律空隙的比例 ×12。","icon":"reverb"},
			{"id":"sync","name":"切分专精","desc":"后续乐段，非正拍起音的比例 ×12。","icon":"drums"}
		]
	if segment >= 4 or demo_mode:
		return [{"id":"continue","name":"进入下一段","desc":"保留未使用乐句，补齐五张手牌。","icon":"keys"}]
	var options: Array = []
	if "keys" not in owned_instruments:
		options.append({"id":"keys","name":"获得电钢琴","desc":"解锁四张键盘乐句，下一手保证一张新乐句。","icon":"keys"})
	if q == 2:
		options.append({"id":"capacity","name":"扩充伴奏轨道","desc":"两条变三条，可同时加入三件乐器。","icon":"synth"})
	return options

func _refresh_growth() -> void:
	available_growth = growth_options()

func _modern_growth(type: String) -> String:
	if not growth_options().any(func(option: Dictionary) -> bool: return option.id == type):
		return "请选择当前可用的段间成长。"
	if type == "keys":
		owned_instruments.append("keys")
		var added: Array = []
		for definition: Dictionary in phrases:
			if definition.instrument == "keys": added.append(_card(definition))
		_shuffle(added)
		hand.append(added.pop_front())
		deck.append_array(added)
		_shuffle(deck)
	elif type == "capacity":
		q = 3
	elif type in ["space", "sync"]:
		specialization = type
	segment += 1
	awaiting_growth = false
	tracks = _empty_tracks()
	_draw_to_limit()
	_refresh_growth()
	return ""

func _onsets(notes: Array) -> Array:
	var result: Array = []
	for note: Dictionary in notes:
		if not note.step in result: result.append(note.step)
	return result

func _average_duration(notes: Array) -> float:
	if notes.is_empty(): return 0.0
	var total: float = 0.0
	for note: Dictionary in notes: total += float(note.duration)
	return total / notes.size()

func _in_gap(step: float, melody: Array) -> bool:
	for note: Dictionary in melody:
		if step >= float(note.step) and step < float(note.step) + float(note.duration): return false
	return true

func _fraction(values: Array, condition: Callable) -> float:
	if values.is_empty(): return 0.0
	return float(values.filter(condition).size()) / values.size()

func _bonus(bonuses: Array, label: String, amount: float, detail: String) -> void:
	var rounded: int = roundi(amount)
	if rounded > 0: bonuses.append({"name":label,"score":rounded,"detail":detail})

func _modern_preview(current: Array, part: int, previous_history: Array, chosen: String) -> Dictionary:
	var active: Array = current.slice(1).filter(func(track: Dictionary) -> bool: return track.active)
	if active.is_empty(): return {"score":0,"base":0,"bonuses":[],"events":[],"active_count":0}
	var current_song: String = str(current[0].song_id)
	var measures: Array = SongCatalog.bar_map(current_song,part)
	if measures.is_empty(): return {"score":0,"base":0,"bonuses":[],"events":[],"active_count":0}
	var beat_length: float = SongCatalog.pulse_steps(current_song)
	var bars: int = measures.size()
	var melody: Array = ScoreData.notes(current[0], part)
	var all_notes: Array = []
	var by_instrument: Dictionary = {}
	for track: Dictionary in active:
		var phrase_notes: Array = ScoreData.notes(track, part)
		by_instrument[track.instrument] = phrase_notes
		all_notes.append_array(phrase_notes)
	var starts: Array = _onsets(all_notes)
	var covered: Array = []
	for step in starts:
		var bar: int = _measure_at(float(step),measures)
		if not bar in covered: covered.append(bar)
	var coverage: float = float(covered.size()) / bars
	var bonuses: Array = []
	_bonus(bonuses,"节奏支点",24 * coverage,"覆盖 %d/%d 个小节" % [covered.size(),bars])
	if by_instrument.has("drums") and by_instrument.has("bass"):
		var accents: Array = _onsets(by_instrument.drums.filter(func(note: Dictionary) -> bool: return note.get("drum", "") in ["kick","snare"]))
		var bass_starts: Array = _onsets(by_instrument.bass)
		var aligned: float = _fraction(bass_starts,func(step) -> bool: return step in accents)
		var interlock: float = _fraction(bass_starts,func(step) -> bool: return not step in accents and accents.any(func(accent) -> bool: return absf(float(accent) - float(step)) <= float(beat_length) / 2.0))
		_bonus(bonuses,"重音呼应",36 * aligned,"%d%% 低音起音与鼓重音重合" % roundi(aligned * 100))
		_bonus(bonuses,"切分接力",24 * interlock,"%d%% 低音起音紧邻鼓重音" % roundi(interlock * 100))
	if by_instrument.has("keys"):
		var gaps: float = _fraction(_onsets(by_instrument["keys"]),func(step) -> bool: return _in_gap(float(step),melody))
		_bonus(bonuses,"留白回应",32 * gaps,"%d%% 键盘起音落在主旋律空隙" % roundi(gaps * 100))
		_bonus(bonuses,"和声空间",16 * clampf((_average_duration(by_instrument["keys"]) - beat_length) / (beat_length * 2.0),0,1),"持续键音托住和声")
	var focus: float = 0.0
	match part:
		1: focus = coverage
		2: focus = minf(1,_fraction(starts,func(step) -> bool: return not _on_pulse(float(step),measures,beat_length)) * 2)
		3: focus = minf(1,_fraction(starts,func(step) -> bool: return _in_gap(float(step),melody)) * 2)
		4:
			var first: int = starts.filter(func(step) -> bool: return float(step) < float(measures[0].length_steps)).size()
			var last: int = starts.filter(func(step) -> bool: return float(step) >= float(measures.back().start_step)).size()
			var pulses: float = 0.0
			for measure: Dictionary in measures: pulses += float(measure.length_steps)/beat_length
			focus = maxf(minf(1,float(starts.size()) / (pulses * 1.5)),1.0 if last > first else 0.0)
		5: focus = minf(1,_average_duration(all_notes.filter(func(note: Dictionary) -> bool: return str(note.get("drum", "")).is_empty())) / (beat_length * 2.5))
	_bonus(bonuses,"段落呼应",24 * focus,"第 %d 段的音乐形态" % part)
	if not previous_history.is_empty():
		var previous: Dictionary = previous_history.back()
		if int(previous.segment) < part:
			var familiar: bool = false
			var changed: bool = false
			for track: Dictionary in active:
				var old_matches: Array = previous.tracks.filter(func(old: Dictionary) -> bool: return old.active and old.role == track.role)
				if old_matches.is_empty(): changed = true
				else:
					familiar = true
					if _onsets(ScoreData.notes(old_matches[0], int(previous.segment))) != _onsets(ScoreData.notes(track, part)):
						changed = true
			if familiar and changed: _bonus(bonuses,"延续与变化",16,"保留熟悉音色，同时改变起音分布")
	if part >= 4 and chosen in ["space","sync"]:
		var ratio: float = _fraction(starts,func(step) -> bool: return _in_gap(float(step),melody) if chosen == "space" else not _on_pulse(float(step),measures,beat_length))
		_bonus(bonuses,"专精·留白" if chosen == "space" else "专精·切分",12 * ratio,"符合起音比例 %d%% ×12；上限12" % roundi(ratio * 100))
	var total: int = 100
	for bonus: Dictionary in bonuses: total += int(bonus.score)
	return {"score":total,"base":100,"bonuses":bonuses,"events":[],"active_count":active.size()}

func _measure_at(step: float, measures: Array) -> int:
	for index: int in range(measures.size()):
		if step >= float(measures[index].start_step) and step < float(measures[index].start_step) + float(measures[index].length_steps): return index
	return -1

func _on_pulse(step: float, measures: Array, pulse: float) -> bool:
	var index: int = _measure_at(step,measures)
	if index < 0 or pulse <= 0.0: return false
	var origin: float = float(measures[index].start_step)
	# A pickup is the tail of the preceding bar, not a fresh downbeat.
	if measures[index].get("pickup",false): origin += float(measures[index].length_steps)
	var position: float = (step-origin)/pulse
	return absf(position-roundf(position)) < 0.00001

func _apply_modern(data: Dictionary) -> void:
	song_id = data.song_id
	seed = int(data.seed)
	demo_mode = data.demo_mode
	segment = int(data.segment)
	q = int(data.q)
	coins = int(data.coins)
	score = int(data.score)
	target = 900
	hand_limit = 5
	awaiting_growth = data.awaiting_growth
	ended = data.ended
	owned_instruments = data.owned_instruments.duplicate()
	specialization = data.specialization
	_rng_state = int(data.rng_state)
	_next_id = int(data.next_id)
	upgrades = {}
	hand = _canonical_cards(data.hand)
	deck = _canonical_cards(data.deck)
	discard = _canonical_cards(data.discard)
	tracks = data.tracks.duplicate(true)
	history = []
	for snapshot: Dictionary in data.history:
		var reconstructed: Dictionary = _modern_preview(snapshot.tracks,int(snapshot.segment),history,str(snapshot.specialization))
		reconstructed.merge({"segment":snapshot.segment,"song_id":song_id,"specialization":snapshot.specialization,"slot_count":snapshot.slot_count,"tracks":snapshot.tracks.duplicate(true)})
		history.append(reconstructed)
	_refresh_growth()

func _canonical_cards(cards: Array) -> Array:
	var result: Array = []
	for card: Dictionary in cards:
		var canonical: Dictionary = _definition(card.key).duplicate(true)
		canonical.merge({"id":card.id,"held":card.held,"discard":card.discard,"level":0})
		result.append(canonical)
	return result

func _definition(key: String) -> Dictionary:
	for phrase: Dictionary in phrases:
		if phrase.key == key: return phrase
	return {}

func _validate_modern(data: Dictionary) -> String:
	if not data.get("song_id") is String or not SongCatalog.is_playable(data.song_id): return "存档曲目尚未支持或曲谱无效。"
	var sections: int = SongCatalog.section_count(data.song_id)
	for key: String in ["seed","segment","q","coins","score","target","hand_limit","rng_state","next_id"]:
		if not _is_integer(data.get(key)): return "存档数值损坏：" + key
	if int(data.seed) < 0 or int(data.seed) > 0xffffffff or int(data.rng_state) < 0 or int(data.rng_state) > 0xffffffff: return "存档随机状态无效。"
	if int(data.segment) < 1 or int(data.segment) > sections or int(data.q) not in [2,3] or data.target != 900 or data.hand_limit != 5 or int(data.score) < 0: return "存档段落或资源无效。"
	for key: String in ["demo_mode","awaiting_growth","ended"]:
		if not data.get(key) is bool: return "存档阶段标记无效。"
	if data.ended and (data.segment != sections or data.awaiting_growth) or data.awaiting_growth and data.segment == sections: return "存档完成状态无效。"
	if not data.get("specialization") is String or data.specialization not in ["","space","sync"]: return "存档专精无效。"
	if (int(data.segment) <= 3 and data.specialization != "") or (int(data.segment) >= 4 and data.specialization == ""): return "存档专精时机无效。"
	for key: String in ["owned_instruments","hand","deck","discard","tracks","history"]:
		if not data.get(key) is Array: return "存档数组损坏：" + key
	if data.owned_instruments != ["drums","bass"] and data.owned_instruments != ["drums","bass","keys"]: return "存档设备无效。"
	var owns_keys: bool = "keys" in data.owned_instruments
	if data.demo_mode:
		if not owns_keys or data.q != 3: return "满配展示状态无效。"
	else:
		if data.segment == 1 and (owns_keys or data.q != 2): return "存档初始成长无效。"
		if data.segment == 2 and (owns_keys == (data.q == 3)): return "存档第一次成长无效。"
		if data.segment >= 3 and (not owns_keys or data.q != 3): return "存档第二次成长无效。"
	if not data.get("upgrades") is Dictionary or not data.upgrades.is_empty(): return "新版存档不接受旧数值升级。"
	var expected_history: int = int(data.segment) if data.awaiting_growth or data.ended else int(data.segment) - 1
	if data.history.size() != expected_history or data.coins != 24 + expected_history * 8: return "存档录制历史或金币无效。"
	if (data.awaiting_growth or data.ended) and data.hand.size() > 4 or not (data.awaiting_growth or data.ended) and data.hand.size() != 5: return "存档手牌数量无效。"
	var all_cards: Dictionary = {}
	var seen_keys: Array = []
	for pile_name: String in ["hand","deck","discard"]:
		for card in data[pile_name]:
			if not card is Dictionary: return "存档卡牌无效。"
			for field: String in ["id","key","name","role","instrument","desc","rarity"]:
				if not card.get(field) is String: return "存档卡牌字段损坏。"
			var definition: Dictionary = _definition(card.key)
			if definition.is_empty() or not definition.instrument in data.owned_instruments or card.key in seen_keys: return "存档卡池无效。"
			if card.role != definition.role or card.instrument != definition.instrument or card.get("pattern") != definition.pattern or card.get("level") != 0: return "存档卡牌内容不匹配。"
			if not card.id.begins_with("phrase-") or not card.id.trim_prefix("phrase-").is_valid_int() or int(card.id.trim_prefix("phrase-")) < 1 or int(card.id.trim_prefix("phrase-")) >= int(data.next_id) or all_cards.has(card.id): return "存档卡牌实例无效。"
			if card.id != "phrase-%d" % int(card.id.trim_prefix("phrase-")): return "存档卡牌编号格式无效。"
			if not card.get("held") is bool or not card.get("discard") is bool or card.held and card.discard: return "存档卡牌标记无效。"
			if pile_name != "hand" and (card.held or card.discard): return "牌堆中的卡牌不应保留手牌标记。"
			seen_keys.append(card.key)
			all_cards[card.id] = card
	var expected_count: int = 12 if owns_keys else 8
	if all_cards.size() != expected_count or data.next_id != expected_count + 1: return "存档牌库不完整。"
	if data.tracks.size() != int(data.q) + 1: return "存档轨道数量无效。"
	var track_error: String = _validate_modern_tracks(data.tracks,all_cards,true,data.song_id,data.owned_instruments)
	if not track_error.is_empty(): return track_error
	if not data.awaiting_growth and not data.ended:
		for track: Dictionary in data.tracks.slice(1):
			if track.active and not data.hand.any(func(card: Dictionary) -> bool: return card.id == track.card_id and not card.held and not card.discard): return "活动乐句不在手牌中。"
	var verified: Array = []
	var total: int = 0
	for index: int in range(data.history.size()):
		var snapshot = data.history[index]
		if not snapshot is Dictionary or snapshot.get("segment") != index + 1 or snapshot.get("song_id") != data.song_id or not snapshot.get("tracks") is Array or not _is_integer(snapshot.get("score")) or not _is_integer(snapshot.get("slot_count")): return "历史段落损坏。"
		var slots: int = int(snapshot.slot_count)
		if slots not in [2,3] or snapshot.tracks.size() != slots + 1: return "历史轨道数量无效。"
		var historical_owned: Array = ["drums","bass","keys"]
		if not data.demo_mode:
			if index == 0:
				if slots != 2: return "首段历史容量无效。"
				historical_owned = ["drums","bass"]
			elif index == 1:
				if slots == 3: historical_owned = ["drums","bass"]
			elif slots != 3: return "后期历史容量无效。"
		elif slots != 3: return "展示历史容量无效。"
		if index > 0 and slots < int(data.history[index - 1].slot_count): return "历史扩轨倒退。"
		if slots > int(data.q): return "当前容量小于历史容量。"
		var expected_specialization: String = data.specialization if index >= 3 else ""
		if snapshot.get("specialization") != expected_specialization: return "历史专精无效。"
		track_error = _validate_modern_tracks(snapshot.tracks,all_cards,true,data.song_id,historical_owned)
		if not track_error.is_empty(): return track_error
		if not snapshot.tracks.slice(1).any(func(track: Dictionary) -> bool: return track.active): return "空白段落不能已录制。"
		var recalculated: Dictionary = _modern_preview(snapshot.tracks,index + 1,verified,expected_specialization)
		if snapshot.score != recalculated.score: return "历史得分与实际音符不一致。"
		verified.append(snapshot)
		total += int(recalculated.score)
	if total != int(data.score): return "累计分数与录制历史不一致。"
	if (data.awaiting_growth or data.ended) and data.tracks != data.history.back().tracks: return "已锁段编曲被修改。"
	return ""

func _validate_modern_tracks(saved: Array, all_cards: Dictionary, check_cards: bool, expected_song: String, allowed: Array) -> String:
	if saved.size() not in [3,4]: return "新版伴奏轨道数量无效。"
	var used_devices: Array = []
	var used_effects: Array = []
	for index: int in range(saved.size()):
		var track = saved[index]
		if not track is Dictionary: return "存档轨道无效。"
		if not track.get("active") is bool or not track.get("effects") is Array or not _is_integer(track.get("pattern")): return "存档轨道字段无效。"
		for key: String in ["card_id","phrase_key","role","instrument","song_id"]:
			if not track.get(key) is String: return "存档轨道字段损坏。"
		if track.song_id != expected_song: return "存档轨道曲目不匹配。"
		if index == 0:
			if not track.active or track.role != "melody" or track.instrument != "keys" or not track.card_id.is_empty() or not track.phrase_key.is_empty() or track.pattern != 0 or not track.effects.is_empty(): return "固定旋律无效。"
		elif track.active:
			var definition: Dictionary = _definition(track.phrase_key)
			if definition.is_empty() or track.instrument not in allowed or track.instrument in used_devices or track.instrument != definition.instrument or track.role != definition.role or track.pattern != definition.pattern: return "设备或乐句不适配。"
			used_devices.append(track.instrument)
			if track.card_id.is_empty(): return "活动轨道缺少卡牌。"
			if check_cards and (not all_cards.has(track.card_id) or all_cards[track.card_id].key != track.phrase_key): return "活动轨道卡牌引用无效。"
		elif not track.card_id.is_empty() or not track.phrase_key.is_empty() or not track.effects.is_empty() or track.role != "keys" or track.instrument != "keys" or track.pattern != 0:
			return "空轨内容无效。"
		for effect in track.effects:
			if effect not in ["delay","reverb"] or effect in used_effects: return "效果器无效或重复。"
			used_effects.append(effect)
	return ""

# Session schema 3 is opt-in. The v1/v2 routines above retain their published
# progression, scoring and archive reconstruction; these rules never migrate them.
func is_session() -> bool:
	return not session.is_empty()

func _session_rules() -> GDScript:
	return SessionDataV2 if supports_phrase_tails() else SessionData

func supports_phrase_tails() -> bool:
	return is_session() and int(session.get("rules_version",0)) == 2

func new_session(seed_value: int, selected_song: String, commission_id: String, rules_version: int = 1) -> String:
	if seed_value < 0 or seed_value > 0xffffffff: return "录音种子无效。"
	if not SongCatalog.is_playable(selected_song): return "这张唱片尚不能开始委托录音。"
	if rules_version not in [1,2]: return "委托规则版本尚不支持。"
	var rules: GDScript = SessionDataV2 if rules_version == 2 else SessionData
	if rules.commission_info(commission_id).is_empty(): return "未知录音委托。"
	if rules_version == 2:
		var candidate: RefCounted = get_script().new()
		candidate.new_run(seed_value,false,selected_song)
		candidate.coins = rules.INITIAL_COINS
		candidate.target = rules.TARGET
		candidate.session = {"rules_version":2,"commission_id":commission_id,"focus_instrument":"","exchange_used":false,"purchases":[],"events":[]}
		var resolved: Dictionary = candidate._session_resolve_tracks(candidate.tracks)
		if not resolved.get("ok",false): return str(resolved.error)
		candidate.tracks = resolved.tracks
		_apply_session_snapshot(candidate._session_snapshot())
		return ""
	new_run(seed_value,false,selected_song)
	coins = rules.INITIAL_COINS
	target = rules.TARGET
	session = {"rules_version":rules_version,"commission_id":commission_id,"focus_instrument":"","exchange_used":false,"purchases":[],"events":[]}
	_refresh_growth()
	return ""

func commission_info() -> Dictionary:
	return _session_rules().commission_info(str(session.commission_id)) if is_session() else {}

func session_metrics() -> Dictionary:
	return _session_rules().measure(tracks,segment) if is_session() else {}

func session_phase_name(part: int = -1) -> String:
	return _session_rules().phase_name(segment if part < 1 else part) if is_session() else ""

func session_offer(id: String) -> Dictionary:
	if not is_session(): return {}
	for offer: Dictionary in growth_options():
		if offer.id == id: return offer.duplicate(true)
	return {}

func session_exchange_cost(instrument: String) -> int:
	return 0 if is_session() and str(session.focus_instrument) == instrument else _session_rules().EXCHANGE_PRICE

func _session_exchange_piles(instrument: String) -> Array[String]:
	# Both the picker and the action validator derive legal sources here.
	# Specialization applies to the incoming instrument, never the outgoing card.
	return ["deck","discard"] if is_session() and str(session.focus_instrument) == instrument else ["deck"]

func card_exchange_candidates(instrument: String) -> Array:
	var candidates: Array = []
	if not is_session() or ended or awaiting_growth or session.exchange_used or instrument not in owned_instruments: return candidates
	for pile_name: String in _session_exchange_piles(instrument):
		var pile: Array = deck if pile_name == "deck" else discard
		for card: Dictionary in pile:
			if str(card.instrument) == instrument:
				var candidate: Dictionary = card.duplicate(true)
				candidate["pile"] = pile_name
				candidates.append(candidate)
	return candidates

func exchange_card(card_id: String, instrument: String, incoming_key: String = "") -> Dictionary:
	if not is_session(): return {"ok":false,"error":"当前录音不支持定向换牌。"}
	return _session_action({"op":"exchange","card_id":card_id,"instrument":instrument,"incoming_key":incoming_key})

func _session_snapshot() -> Dictionary:
	return {"version":3,"song_id":song_id,"seed":seed,"demo_mode":false,"segment":segment,"q":q,"coins":coins,"score":score,"target":target,"hand_limit":hand_limit,"awaiting_growth":awaiting_growth,"ended":ended,"history":history.duplicate(true),"hand":hand.duplicate(true),"deck":deck.duplicate(true),"discard":discard.duplicate(true),"tracks":tracks.duplicate(true),"owned_instruments":owned_instruments.duplicate(),"specialization":"","upgrades":{},"rng_state":_rng_state,"next_id":_next_id,"session":session.duplicate(true)}

func _apply_session_snapshot(data: Dictionary) -> void:
	_set_catalog(false)
	song_id = str(data.song_id)
	seed = int(data.seed)
	demo_mode = false
	segment = int(data.segment)
	q = int(data.q)
	coins = int(data.coins)
	score = int(data.score)
	target = SessionDataV2.TARGET if int(data.session.rules_version) == 2 else SessionData.TARGET
	hand_limit = 5
	awaiting_growth = data.awaiting_growth
	ended = data.ended
	history = data.history.duplicate(true)
	hand = data.hand.duplicate(true)
	deck = data.deck.duplicate(true)
	discard = data.discard.duplicate(true)
	tracks = data.tracks.duplicate(true)
	owned_instruments = data.owned_instruments.duplicate()
	specialization = ""
	upgrades = {}
	_rng_state = int(data.rng_state)
	_next_id = int(data.next_id)
	session = data.session.duplicate(true)
	_session_dispatching = false
	_refresh_growth()

func _restore_session(data: Dictionary) -> String:
	if not data.get("session") is Dictionary: return "委托存档缺少规则状态。"
	var saved_session: Dictionary = data.session
	if not _is_integer(saved_session.get("rules_version")) or int(saved_session.rules_version) not in [1,2]: return "委托规则版本尚不支持。"
	var rules: GDScript = SessionDataV2 if int(saved_session.rules_version) == 2 else SessionData
	if not data.get("song_id") is String or not _is_integer(data.get("seed")) or not saved_session.get("commission_id") is String: return "委托初始数据损坏。"
	if not saved_session.get("events") is Array or saved_session.events.size() > rules.MAX_EVENTS: return "委托行动记录过长或损坏。"
	var error: String = new_session(int(data.seed),str(data.song_id),str(saved_session.commission_id),int(saved_session.rules_version))
	if not error.is_empty(): return error
	for event: Variant in saved_session.events:
		if not event is Dictionary: return "委托行动记录无效。"
		var result: Dictionary = _session_action(event)
		if not result.get("ok",false): return "委托行动无法重演：" + str(result.get("error","尚未确认的操作"))
	# The action log is the sole route to a state. No serialized field is
	# trusted independently, including currency, card piles, scores or history.
	if _normalise(data) != _normalise(_session_snapshot()): return "委托存档状态与行动记录不一致。"
	return ""

func _session_event_error(event: Dictionary) -> String:
	if not event.get("op") is String: return "委托行动类型无效。"
	var fields: Dictionary = {
		"play":["op","card_id","replace_row"],"remove":["op","row"],
		"effect":["op","effect","row"],"record":["op"],"grow":["op","id"],
		"exchange":["op","card_id","instrument","incoming_key"]
	}
	if supports_phrase_tails(): fields["tail"] = ["op","card_id"]
	if not fields.has(event.op) or event.size() != fields[event.op].size() or not event.has_all(fields[event.op]): return "委托行动字段不匹配。"
	for field: String in fields[event.op]:
		if field in ["row","replace_row"]:
			if not _is_integer(event[field]) or int(event[field]) < -1 or int(event[field]) > 3: return "委托行动轨道无效。"
		elif not event[field] is String or str(event[field]).length() > 80:
			return "委托行动参数无效。"
	return ""

func _session_action(event: Dictionary) -> Dictionary:
	if not is_session(): return {"ok":false,"error":"当前不是委托录音。"}
	# JSON parses integral numbers as floats. Keep log identities canonical so
	# replaying and then saving does not change the accepted event representation.
	event = _normalise(event)
	var shape_error: String = _session_event_error(event)
	if not shape_error.is_empty(): return {"ok":false,"error":shape_error}
	# Keep enough log space to finish: each future section needs a grow, a
	# first card and a record. A fixed reserve of only record/grow would leave
	# an empty next section unable to accept its first accompaniment.
	var reserve_after: int = _session_finish_reserve()
	if str(event.op) in ["record","grow"]:
		reserve_after = maxi(0,reserve_after-1)
	elif event.op == "play" and used() == 0:
		reserve_after = maxi(0,reserve_after-1)
	elif event.op == "remove" and used() == 1 and int(event.row)>=1 and int(event.row)<tracks.size() and tracks[int(event.row)].active:
		reserve_after += 1
	if supports_phrase_tails() and event.op == "remove" and int(event.row)>=1 and int(event.row)<tracks.size():
		if tracks[int(event.row)].get("phrase_part","") == "lead" and used() == 2: reserve_after += 1
	if session.events.size()+1+reserve_after > _session_rules().MAX_EVENTS: return {"ok":false,"error":"调整次数已达上限，请录制当前段继续；空轨可先放入一张乐句。"}
	var rollback: Dictionary = _session_snapshot() if supports_phrase_tails() else {}
	var result: Dictionary = {"ok":false,"error":"未知委托行动。"}
	_session_dispatching = true
	match str(event.op):
		"play": result = play_card(str(event.card_id),int(event.replace_row))
		"remove":
			var error: String = remove_track(int(event.row))
			result = {"ok":error.is_empty(),"error":error}
		"effect":
			var error: String = toggle_effect(str(event.effect),int(event.row))
			result = {"ok":error.is_empty(),"error":error}
		"record": result = _session_record()
		"grow": result = _session_grow(str(event.id))
		"exchange": result = _session_exchange(str(event.card_id),str(event.instrument),str(event.incoming_key))
		"tail": result = _session_link_tail(str(event.card_id))
	_session_dispatching = false
	if result.get("ok",false): session.events.append(event.duplicate(true))
	elif not rollback.is_empty(): _apply_session_snapshot(rollback)
	return result

func _session_finish_reserve() -> int:
	if ended: return 0
	var future_sections: int = section_count()-segment
	if awaiting_growth: return future_sections*3
	return future_sections*3+1+(1 if used()==0 else 0)

func _session_record() -> Dictionary:
	var error: String = _editable()
	if not error.is_empty(): return {"ok":false,"error":error}
	if used() > q: return {"ok":false,"error":"伴奏轨道超过当前容量。"}
	if not tracks.slice(1).any(func(track: Dictionary) -> bool: return track.active): return {"ok":false,"error":"请先编配至少一条伴奏。"}
	var rules: GDScript = _session_rules()
	var result: Dictionary = rules.evaluate(tracks,segment,str(session.commission_id))
	var locked: Dictionary = result.duplicate(true)
	locked.merge({"segment":segment,"song_id":song_id,"slot_count":q,"specialization":"","tracks":tracks.duplicate(true),"session_state":{"rules_version":int(session.rules_version),"commission_id":session.commission_id,"focus_instrument":session.focus_instrument,"purchases":session.purchases.duplicate(true),"budget_before":coins,"exchange_used":session.exchange_used}})
	# Freeze the same decimal representation used by disk saves. Raw binary
	# metric floats can otherwise differ by one ULP after JSON parsing and make
	# an unchanged archive fail its strict history comparison. This does not
	# alter met/fit evaluation or its epsilon; only the locked data encoding.
	locked = _normalise(JSON.parse_string(JSON.stringify(locked)))
	history.append(locked)
	result = locked.duplicate(true)
	score += int(result.score)
	coins += rules.RECORD_INCOME
	var retained: Array = []
	for card: Dictionary in hand:
		if assigned_row(str(card.id)) >= 1:
			card.held = false
			card.discard = false
			discard.append(card)
		else:
			retained.append(card)
	hand = retained
	ended = segment == section_count()
	awaiting_growth = not ended
	_refresh_growth()
	result.merge({"ok":true,"error":"","segment":segment,"total":score,"coins":rules.RECORD_INCOME,"ended":ended,"won":ended and score>=target})
	return result

func _session_grow(id: String) -> Dictionary:
	if ended or not awaiting_growth: return {"ok":false,"error":"录完当前乐段后才能做一次段间选择。"}
	var offer: Dictionary = session_offer(id)
	if offer.is_empty(): return {"ok":false,"error":"这项段间选择当前不可用。"}
	var price: int = int(offer.price)
	if not offer.enabled or coins < price: return {"ok":false,"error":"录音预算不足，请选择保留预算。"}
	if id == "keys":
		var definitions: Array = phrases.filter(func(card: Dictionary) -> bool: return card.instrument == "keys")
		if definitions.size() != 4: return {"ok":false,"error":"电钢琴牌池不完整。"}
		owned_instruments.append("keys")
		var added: Array = []
		for definition: Dictionary in definitions: added.append(_card(definition))
		_shuffle(added)
		hand.append(added.pop_front())
		deck.append_array(added)
		_shuffle(deck)
	elif id == "capacity":
		q = 3
	elif id.begins_with("focus_"):
		session.focus_instrument = id.trim_prefix("focus_")
	coins -= price
	if price > 0: session.purchases.append({"after_segment":segment,"id":id,"price":price})
	segment += 1
	awaiting_growth = false
	session.exchange_used = false
	tracks = _empty_tracks()
	_draw_to_limit()
	if supports_phrase_tails():
		var resolved: Dictionary = _session_resolve_tracks(tracks)
		if not resolved.get("ok",false): return resolved
		tracks = resolved.tracks
	_refresh_growth()
	return {"ok":true,"error":"","price":price,"id":id}

func _session_exchange(card_id: String, instrument: String, incoming_key: String) -> Dictionary:
	var error: String = _editable()
	if not error.is_empty(): return {"ok":false,"error":error}
	if session.exchange_used: return {"ok":false,"error":"本段已经使用过一次定向换牌。"}
	if instrument not in owned_instruments: return {"ok":false,"error":"需要先获得对应乐器。"}
	var outgoing_index: int = -1
	for index: int in hand.size():
		if str(hand[index].id) == card_id: outgoing_index = index; break
	if outgoing_index < 0: return {"ok":false,"error":"只能换出当前手中的乐句。"}
	if assigned_row(card_id) >= 1: return {"ok":false,"error":"请先撤回这张乐句，再进行换牌。"}
	var price: int = session_exchange_cost(instrument)
	if coins < price: return {"ok":false,"error":"本次换牌需要 %d 点预算。" % price}
	var incoming_pile: String = ""
	var incoming_index: int = -1
	for pile_name: String in _session_exchange_piles(instrument):
		var pile: Array = deck if pile_name == "deck" else discard
		for index: int in pile.size():
			if str(pile[index].instrument) == instrument and (incoming_key.is_empty() or str(pile[index].key) == incoming_key):
				incoming_pile = pile_name
				incoming_index = index
				break
		if incoming_index >= 0: break
	if incoming_index < 0: return {"ok":false,"error":"牌堆中没有可换入的对应乐句。"}
	# A literal position swap conserves all instances, pile order and RNG.
	var chosen_pile: Array = deck if incoming_pile == "deck" else discard
	var outgoing: Dictionary = hand[outgoing_index]
	var incoming: Dictionary = chosen_pile[incoming_index]
	outgoing.held = false
	outgoing.discard = false
	incoming.held = false
	incoming.discard = false
	hand[outgoing_index] = incoming
	chosen_pile[incoming_index] = outgoing
	coins -= price
	session.exchange_used = true
	return {"ok":true,"error":"","price":price,"instrument":instrument,"outgoing_key":outgoing.key,"incoming_key":incoming.key,"card":incoming.duplicate(true)}

# Rules 2 owns phrase pairing. None of these helpers is used by v1/v2 or r1.
func _session_resolve_tracks(candidate: Array) -> Dictionary:
	var prepared: Array = candidate.duplicate(true)
	for index: int in range(1,prepared.size()):
		var track: Dictionary = prepared[index]
		track["phrase_rules_version"] = 2
		track["phrase_part"] = str(track.get("phrase_part","full")) if track.get("active",false) else "full"
		track["tail_partner"] = str(track.get("tail_partner","")) if track.get("active",false) else ""
	var result: Dictionary = PhraseData.resolve(prepared,segment)
	if not result.get("ok",false): return result
	# Persist exactly the same decimal representation as a JSON save.
	result["tracks"] = _normalise(JSON.parse_string(JSON.stringify(result.tracks)))
	return result

func _session_card_track(card: Dictionary) -> Dictionary:
	return {"active":true,"card_id":card.id,"phrase_key":card.key,"role":card.role,"pattern":card.pattern,"instrument":card.instrument,"effects":[],"song_id":song_id,"phrase_rules_version":2,"phrase_part":"full","tail_partner":""}

func _session_detach_row(candidate: Array, row: int) -> void:
	var track: Dictionary = candidate[row]
	var part: String = str(track.get("phrase_part","full"))
	if part in ["lead","tail"]:
		for index: int in range(1,candidate.size()):
			if candidate[index].get("active",false) and str(candidate[index].get("card_id","")) == str(track.get("tail_partner","")):
				if part == "lead": candidate[index] = _empty_track()
				else:
					candidate[index]["phrase_part"] = "full"
					candidate[index]["tail_partner"] = ""
				break
	candidate[row] = _empty_track()

func _session_play_card(card_id: String, replace_row: int) -> Dictionary:
	var error: String = _editable()
	if not error.is_empty(): return {"ok":false,"error":error}
	var card: Dictionary = _find(hand,card_id)
	if card.is_empty(): return {"ok":false,"error":"这张乐句不在当前手牌中。"}
	if card.instrument not in owned_instruments: return {"ok":false,"error":"需要先获得对应乐器装备。"}
	if replace_row != -1 and not _row_error(replace_row).is_empty(): return {"ok":false,"error":_row_error(replace_row)}
	var assigned: int = assigned_row(card_id)
	if assigned >= 1 and tracks[assigned].get("phrase_part","") == "tail": return {"ok":false,"error":"这张乐句已作为尾句接入，请先撤回尾句。"}
	var row: int = -1
	for index: int in range(1,tracks.size()):
		if tracks[index].active and tracks[index].instrument == card.instrument and tracks[index].get("phrase_part","full") != "tail":
			row = index
			break
	if row < 1 and replace_row != -1: row = replace_row
	if row < 1:
		for index: int in range(1,tracks.size()):
			if not tracks[index].active: row = index; break
	if row < 1: return {"ok":false,"error":"","needs_replacement":true,"rows":range(1,tracks.size()),"candidates":range(1,tracks.size())}
	var replaced: Dictionary = _find(hand,str(tracks[row].card_id)).duplicate(true) if tracks[row].active and tracks[row].card_id != card_id else {}
	var candidate: Array = tracks.duplicate(true)
	_session_detach_row(candidate,row)
	candidate[row] = _session_card_track(card)
	var resolved: Dictionary = _session_resolve_tracks(candidate)
	if not resolved.get("ok",false): return resolved
	tracks = resolved.tracks
	card.held = false
	card.discard = false
	return {"ok":true,"error":"","row":row,"needs_replacement":false,"replaced":replaced,"card":card.duplicate(true)}

func _session_remove_track(row: int) -> String:
	var error: String = _editable()
	if not error.is_empty(): return error
	error = _row_error(row)
	if not error.is_empty(): return error
	var candidate: Array = tracks.duplicate(true)
	_session_detach_row(candidate,row)
	var resolved: Dictionary = _session_resolve_tracks(candidate)
	if not resolved.get("ok",false): return str(resolved.error)
	tracks = resolved.tracks
	return ""

func _session_tail_plan(card_id: String) -> Dictionary:
	if not supports_phrase_tails(): return {"ok":false,"error":"这张录音使用原有规则，不支持接尾句。"}
	var error: String = _editable()
	if not error.is_empty(): return {"ok":false,"error":error}
	if session.events.size()+1+_session_finish_reserve() > _session_rules().MAX_EVENTS: return {"ok":false,"error":"调整次数已达上限，请录制当前段继续。"}
	var card: Dictionary = _find(hand,card_id)
	if card.is_empty(): return {"ok":false,"error":"尾句必须来自当前手牌。"}
	if assigned_row(card_id)>=1: return {"ok":false,"error":"这张乐句已经接入，不能重复占用轨道。"}
	if card.instrument not in owned_instruments: return {"ok":false,"error":"需要先获得对应乐器装备。"}
	var main_row: int = -1
	var tail_row: int = -1
	for index: int in range(1,tracks.size()):
		var track: Dictionary = tracks[index]
		if not track.active:
			if tail_row<1: tail_row=index
		elif track.instrument == card.instrument:
			if track.get("phrase_part","full") != "full": return {"ok":false,"error":"这件乐器已有主句和尾句，请先撤回尾句。"}
			main_row=index
	if main_row<1: return {"ok":false,"error":"先接入一张同乐器主句，再选择另一张卡接尾。"}
	if tail_row<1: return {"ok":false,"error":"接尾需要一条空伴奏轨，请先扩充或撤回其他伴奏。"}
	if str(tracks[main_row].phrase_key)==str(card.key) or int(tracks[main_row].pattern)==int(card.pattern): return {"ok":false,"error":"主句和尾句必须使用不同的乐句。"}
	var candidate: Array = tracks.duplicate(true)
	candidate[main_row]["phrase_part"]="lead"
	candidate[main_row]["tail_partner"]=card_id
	candidate[tail_row]=_session_card_track(card)
	candidate[tail_row]["phrase_part"]="tail"
	candidate[tail_row]["tail_partner"]=str(candidate[main_row].card_id)
	var resolved: Dictionary = _session_resolve_tracks(candidate)
	if not resolved.get("ok",false): return resolved
	return {"ok":true,"error":"","main_row":main_row,"tail_row":tail_row,"tracks":resolved.tracks}

func can_link_tail(card_id: String) -> Dictionary:
	var result: Dictionary = _session_tail_plan(card_id)
	result.erase("tracks")
	return result

func link_tail(card_id: String) -> Dictionary:
	if not supports_phrase_tails(): return {"ok":false,"error":"这张录音使用原有规则，不支持接尾句。"}
	return _session_action({"op":"tail","card_id":card_id})

func _session_link_tail(card_id: String) -> Dictionary:
	var result: Dictionary = _session_tail_plan(card_id)
	if not result.get("ok",false): return result
	tracks = result.tracks
	result.erase("tracks")
	result["row"] = result.tail_row
	return result
