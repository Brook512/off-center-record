class_name SongCatalog
extends RefCounted
## Steps are quarter/4. BPM counts quarter notes; pulses and bar maps carry
## compound-meter grouping and pickups independently of that transport grid.
static var _catalog: Dictionary = {}
static var _scores: Dictionary = {}
static var _validation: Dictionary = {}

static func clear_cache() -> void:
	_catalog.clear()
	_scores.clear()
	_validation.clear()

static func _load() -> void:
	if not _catalog.is_empty(): return
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://content/songs.json"))
	if parsed is Dictionary: _catalog = parsed

static func get_song(song_id: String) -> Dictionary:
	_load()
	var songs: Variant = _catalog.get("songs",[])
	if not songs is Array: return {}
	for song: Variant in songs:
		if song is Dictionary and song.get("id") == song_id:
			return song.duplicate(true)
	return {}

static func playable_songs() -> Array:
	_load()
	var result: Array = []
	var songs: Variant = _catalog.get("songs",[])
	if not songs is Array: return result
	for song: Variant in songs:
		if song is Dictionary and song.get("id") is String and is_playable(song.id):
			result.append(song.duplicate(true))
	return result

static func is_playable(song_id: String) -> bool:
	# Legacy recordings stay readable but do not become a new-release choice.
	return song_id != "before_rain" and validate_song(song_id).is_empty()

static func validate_song(song_id: String) -> String:
	if _validation.has(song_id): return str(_validation[song_id])
	var song: Dictionary = get_song(song_id)
	var error: String = _validate_metadata(song)
	var copies: int = 0
	for item: Variant in _catalog.get("songs",[]):
		if item is Dictionary and item.get("id") == song_id: copies += 1
	if copies > 1: error = "曲目标识重复。"
	if error.is_empty() and song_id != "before_rain":
		var path: String = str(song.get("score_file",""))
		if not path.begins_with("res://content/scores/") or not path.ends_with(".json") or ".." in path or not FileAccess.file_exists(path):
			error = "曲谱文件缺失或路径无效。"
		else:
			var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
			error = validate_score_data(song,parsed)
			if error.is_empty(): _scores[song_id] = parsed
	_validation[song_id] = error
	return error

static func _number(value: Variant) -> bool:
	return (value is int or value is float) and is_finite(float(value))

static func _integer(value: Variant) -> bool:
	return _number(value) and float(value) == floor(float(value))

static func _valid_meter(value: Variant) -> bool:
	return value is Array and value.size() == 2 and _integer(value[0]) and int(value[0]) in range(1,33) and _integer(value[1]) and int(value[1]) in [1,2,4,8,16]

static func _validate_metadata(song: Dictionary) -> String:
	if song.is_empty() or not song.get("id") is String or str(song.id).is_empty() or not song.get("name") is String or str(song.name).is_empty(): return "未知曲目。"
	if song.id == "before_rain":
		return "" if song.get("sections") is Array and song.sections.size() == 4 else "旧版曲目元数据损坏。"
	if not str(song.get("status","")).begins_with("playable"): return "曲目尚未开放。"
	if not _number(song.get("bpm")) or float(song.bpm) <= 0.0 or float(song.bpm) > 400.0: return "四分音符速度无效。"
	if not _valid_meter(song.get("meter")) or song.get("steps_per_beat") != 4: return "曲目拍号或十六分音符网格无效。"
	if song.has("tempo_beat_quarters") and song.tempo_beat_quarters != 1: return "本曲库 BPM 必须以四分音符计。"
	if song.has("target") and song.target != 900: return "本轮曲库目标分须为900。"
	if not song.get("sections") is Array or song.sections.size() != 5: return "新版曲目须有五个实际乐段。"
	var pulse: Variant = song.get("pulse_steps",_default_pulse(song.meter))
	if not _number(pulse) or float(pulse) <= 0.0 or float(pulse) > _meter_steps(song.meter): return "曲目脉冲无效。"
	var ids: Array = []
	for part: Variant in song.sections:
		if not part is Dictionary or not part.get("id") is String or str(part.id).is_empty() or part.id in ids: return "乐段标识无效或重复。"
		ids.append(part.id)
		if not _integer(part.get("steps")) or int(part.steps) <= 0 or int(part.steps) > 512 or not _integer(part.get("bars")) or int(part.bars) <= 0 or int(part.bars) > 64: return "乐段长度无效。"
	return ""

static func validate_score_data(song: Dictionary, score: Variant) -> String:
	var error: String = _validate_metadata(song)
	if not error.is_empty(): return error
	if not score is Dictionary or score.get("schema_version") != 1 or score.get("song_id") != song.id: return "曲谱身份或版本不符。"
	if score.get("bpm") != song.bpm or score.get("steps_per_beat") != 4 or not _valid_meter(score.get("meter")): return "曲谱时钟与曲目不符。"
	if score.meter[0] != song.meter[0] or score.meter[1] != song.meter[1]: return "曲谱拍号与曲目不符。"
	if score.has("pulse_steps") and score.pulse_steps != song.get("pulse_steps",_default_pulse(song.meter)): return "曲谱脉冲与曲目不符。"
	if score.has("tempo_beat_quarters") and score.tempo_beat_quarters != 1: return "曲谱 BPM 必须以四分音符计。"
	if not score.get("sections") is Array or score.sections.size() != song.sections.size(): return "曲谱乐段数量不符。"
	for index: int in range(song.sections.size()):
		var part: Variant = score.sections[index]
		var definition: Dictionary = song.sections[index]
		if not part is Dictionary or part.get("id") != definition.id or part.get("steps") != definition.steps or part.get("bars") != definition.bars: return "曲谱乐段身份或长度不符。"
		var measures: Array = _section_map(song,part)
		var map_error: String = _validate_map(measures,int(part.steps),int(part.bars))
		if not map_error.is_empty(): return map_error
		for measure: Dictionary in measures:
			if measure.meter != song.meter: return "本轮曲目不支持段内变拍。"
		if definition.has("bar_map"):
			var declared: Variant = definition.bar_map
			if not declared is Array or declared.size() != measures.size(): return "元数据小节映射不符。"
			for bar: int in range(measures.size()):
				if not declared[bar] is Dictionary: return "元数据小节边界不符。"
				for key: String in ["source_bar","start_step","length_steps","meter","pickup"]:
					if declared[bar].get(key) != measures[bar].get(key): return "元数据小节边界不符。"
		var notes_error: String = _validate_notes(part.get("melody"),int(part.steps),false)
		if not notes_error.is_empty(): return "主旋律：" + notes_error
		if not part.get("patterns") is Dictionary: return "伴奏牌型缺失。"
		for role: String in ["drums","bass","keys"]:
			var patterns: Variant = part.patterns.get(role)
			if not patterns is Array or patterns.size() != 4: return "每件乐器须有四个实际牌型：" + role
			for notes: Variant in patterns:
				notes_error = _validate_notes(notes,int(part.steps),role == "drums")
				if not notes_error.is_empty(): return role + "：" + notes_error
	return ""

static func _validate_notes(notes: Variant, total: int, percussion: bool) -> String:
	if not notes is Array or notes.is_empty() or notes.size() > 8192: return "音符数组为空或过大。"
	for note: Variant in notes:
		if not note is Dictionary: return "音符格式无效。"
		for key: String in ["step","duration","pitch","velocity"]:
			if not _number(note.get(key)): return "音符数值无效：" + key
		if float(note.step) < 0.0 or float(note.step) >= total or float(note.duration) <= 0.0 or float(note.step) + float(note.duration) > total + 0.00001: return "音符超出本段边界。"
		if not _integer(note.pitch) or int(note.pitch) < 0 or int(note.pitch) > 127 or float(note.velocity) <= 0.0 or float(note.velocity) > 1.0: return "音高或力度无效。"
		if str(note.get("drum","")) not in (["kick","snare","hat","tom"] if percussion else [""]): return "声部与音符类型不符。"
	return ""

static func _meter_steps(meter: Array) -> int:
	return int(float(meter[0]) * 16.0 / float(meter[1]))

static func _default_pulse(meter: Array) -> int:
	if meter[1] == 8 and meter[0] in [6,9,12]: return 6
	if meter[1] == 8 and meter[0] == 3: return 2
	return 4

static func _section_map(song: Dictionary, part: Dictionary) -> Array:
	if part.has("bar_map"):
		return part.bar_map.duplicate(true) if part.bar_map is Array else []
	var meter: Array = song.get("meter",[4,4])
	var length: int = _meter_steps(meter)
	var total: int = int(part.get("steps",int(part.get("bars",4))*length))
	if length <= 0 or total % length != 0: return []
	var result: Array = []
	for index: int in range(total / length):
		result.append({"source_bar":index+1,"start_step":index*length,"length_steps":length,"meter":meter.duplicate(),"pickup":false})
	return result

static func _validate_map(measures: Array, total: int, count: int) -> String:
	if measures.is_empty() or measures.size() != count: return "小节映射数量不符；弱起必须提供实际边界。"
	var cursor: float = 0.0
	for index: int in range(measures.size()):
		var bar: Variant = measures[index]
		if not bar is Dictionary or not _integer(bar.get("source_bar")) or int(bar.source_bar) < 0 or not _number(bar.get("start_step")) or not _number(bar.get("length_steps")) or not _valid_meter(bar.get("meter")) or not bar.get("pickup") is bool: return "小节映射格式无效。"
		if not is_equal_approx(float(bar.start_step),cursor) or float(bar.length_steps) <= 0.0: return "小节映射有间隙或重叠。"
		var full: int = _meter_steps(bar.meter)
		if bar.pickup:
			if index != 0 or float(bar.length_steps) >= full: return "弱起小节位置或长度无效。"
		elif not is_equal_approx(float(bar.length_steps),float(full)): return "完整小节长度与拍号不符。"
		cursor += float(bar.length_steps)
	return "" if is_equal_approx(cursor,float(total)) else "小节映射未覆盖完整乐段。"

static func section_count(song_id: String) -> int:
	var sections: Variant = get_song(song_id).get("sections",[])
	return sections.size() if sections is Array else 0

static func section(song_id: String, index: int) -> Dictionary:
	var sections: Variant = get_song(song_id).get("sections",[])
	if not sections is Array or index < 1 or index > sections.size() or not sections[index-1] is Dictionary: return {}
	return sections[index-1].duplicate(true)

static func steps_per_beat(song_id: String) -> int:
	var song: Dictionary = get_song(song_id)
	return int(song.get("steps_per_beat",4)) if not song.is_empty() else 0

static func pulse_steps(song_id: String) -> float:
	var song: Dictionary = get_song(song_id)
	if song.is_empty(): return 0.0
	return float(song.get("pulse_steps",_default_pulse(song.get("meter",[4,4]))))

static func bar_steps(song_id: String) -> int:
	var song: Dictionary = get_song(song_id)
	var meter: Variant = song.get("meter",[4,4])
	return _meter_steps(meter) if not song.is_empty() and _valid_meter(meter) else 0

static func section_steps(song_id: String, index: int = 1) -> int:
	var part: Dictionary = section(song_id,index)
	return int(part.get("steps",int(part.get("bars",0))*bar_steps(song_id)))

static func step_seconds(song_id: String) -> float:
	var bpm: float = float(get_song(song_id).get("bpm",0))
	return 60.0 / bpm / 4.0 if bpm > 0.0 else 0.0

static func loop_seconds(song_id: String, index: int = 1) -> float:
	return section_steps(song_id,index) * step_seconds(song_id)

static func bar_map(song_id: String, index: int = 1) -> Array:
	if not validate_song(song_id).is_empty(): return []
	var part: Dictionary = section(song_id,index) if song_id == "before_rain" else score_section(song_id,index)
	return _section_map(get_song(song_id),part) if not part.is_empty() else []

static func bar_boundaries(song_id: String, index: int = 1) -> Array:
	var measures: Array = bar_map(song_id,index)
	var result: Array = []
	for bar: Dictionary in measures: result.append(float(bar.start_step))
	if not measures.is_empty(): result.append(float(measures.back().start_step) + float(measures.back().length_steps))
	return result

static func score_section(song_id: String, index: int) -> Dictionary:
	if song_id == "before_rain" or not validate_song(song_id).is_empty(): return {}
	var parts: Array = _scores[song_id].sections
	if index < 1 or index > parts.size(): return {}
	return parts[index-1].duplicate(true)

