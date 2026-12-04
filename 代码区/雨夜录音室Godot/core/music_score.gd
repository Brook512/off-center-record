class_name MusicScore
extends RefCounted

const Catalog = preload("res://core/song_catalog.gd")
const Phrases = preload("res://core/phrase_resolver.gd")

const LOOP_SECONDS: float = 8.0
const STEP_SECONDS: float = 0.125
const MELODY: Array = [72, 75, 79, 77, 75, 72, 70, 67, 68, 72, 75, 72, 70, 67, 65, 67]
const ROOTS: Array = [48, 44, 51, 46]
const CHORDS: Array = [[60, 63, 67], [56, 60, 63], [63, 67, 70], [58, 62, 65]]

static func song_metadata(song_id: String) -> Dictionary:
	return Catalog.get_song(song_id)

static func section_steps(song_id: String, segment: int = 1) -> int:
	return Catalog.section_steps(song_id, segment)

static func bar_steps(song_id: String) -> int:
	return Catalog.bar_steps(song_id)

static func steps_per_beat(song_id: String) -> int:
	return Catalog.steps_per_beat(song_id)

static func notes(track: Dictionary, segment: int = 1) -> Array:
	if not track.get("active", true):
		return []
	var song_id: String = str(track.get("song_id", "before_rain"))
	if song_id == "before_rain":
		return _legacy_notes(track, segment)
	var part: Dictionary = Catalog.score_section(song_id, segment)
	if part.is_empty():
		return []
	var role: String = str(track.get("role", "keys"))
	if role == "melody":
		return _connected_melody(song_id, segment, part.get("melody", []).duplicate(true))
	if Phrases.is_phrase_track(track):
		return Phrases.notes(track,segment)
	var patterns: Array = part.get("patterns", {}).get(role, [])
	var pattern: int = int(track.get("pattern", 0))
	if pattern < 0 or pattern >= patterns.size():
		return []
	return patterns[pattern].duplicate(true)

static func stem_cache_key(track: Dictionary, segment: int, song_id: String) -> String:
	# Preserve the exact historical identity in all three rendering paths.
	var key: String = song_id+":"+str(segment)+JSON.stringify([track.get("role"),track.get("pattern"),track.get("instrument"),track.get("effects",[])])
	if song_id!="before_rain" and Phrases.is_phrase_track(track):
		var timed: Dictionary = track.duplicate(true)
		timed["song_id"] = song_id
		key += ":phrase-v2:"+JSON.stringify([timed.get("phrase_part","full"),notes(timed,segment)]).sha256_text()
	return key

static func _same_source_note(a: Dictionary, b: Dictionary) -> bool:
	return a.has("source_tick") and b.has("source_tick") and a.source_tick==b.source_tick and a.pitch==b.pitch and a.get("source_track",-1)==b.get("source_track",-1)

static func _connected_melody(song_id: String, segment: int, melody: Array) -> Array:
	# Preserve only ties with an actual neighbouring fragment in this excerpt.
	# A tie leaving the selected excerpt must still release at its final edge.
	for note: Dictionary in melody:
		if not note.get("tie_from_previous",false) and not note.get("tie_to_next",false): continue
		var elapsed: float=0.0
		var total: float=float(note.duration)
		var current: Dictionary=note
		var cursor: int=segment-1
		while cursor>=1 and current.get("tie_from_previous",false):
			var match_note: Dictionary={}
			for previous: Dictionary in Catalog.score_section(song_id,cursor).get("melody",[]):
				if previous.get("tie_to_next",false) and _same_source_note(note,previous): match_note=previous; break
			if match_note.is_empty(): break
			elapsed+=float(match_note.duration)
			total+=float(match_note.duration)
			current=match_note
			cursor-=1
		current=note
		cursor=segment+1
		while cursor<=Catalog.section_count(song_id) and current.get("tie_to_next",false):
			var match_note: Dictionary={}
			for following: Dictionary in Catalog.score_section(song_id,cursor).get("melody",[]):
				if following.get("tie_from_previous",false) and _same_source_note(note,following): match_note=following; break
			if match_note.is_empty(): break
			total+=float(match_note.duration)
			current=match_note
			cursor+=1
		if total>float(note.duration):
			note["sustain_elapsed_steps"]=elapsed
			note["sustain_total_steps"]=total
	return melody

static func _legacy_notes(track: Dictionary, segment: int = 1) -> Array:
	if not track.get("active", true):
		return []
	var role: String = track.get("role", "keys")
	var variant: int = absi(int(track.get("pattern", 0))) % 3
	var result: Array = []
	match role:
		"melody":
			for i in range(16):
				result.append(_note(i * 4, 3.5 if i % 4 == 3 else 3.0, MELODY[i] + (12 if segment == 4 else 0), 0.5))
		"drums":
			for i in range(0, 64, 2):
				result.append(_note(i, 0.6, 75, 0.34 if i % 4 == 0 else 0.19, "hat"))
			for i in range(0, 64, 8):
				result.append(_note(i, 1.8, 40, 0.85, "kick"))
				result.append(_note(i + 4, 1.3, 56, 0.52, "snare"))
			if variant > 0:
				for i in [14, 30, 46, 62]:
					result.append(_note(i, 1.4, 40, 0.45, "kick"))
		"bass":
			for bar in range(4):
				var positions: Array = [0, 6, 10, 14] if variant == 1 else [0, 8]
				for i in range(positions.size()):
					result.append(_note(bar * 16 + positions[i], 3.0 if variant == 1 else 6.5, ROOTS[bar] - 12 + (7 if i == 2 else 0), 0.65))
		"chords":
			for bar in range(4):
				var positions: Array = [0, 6, 12] if variant == 2 else [0, 8]
				for offset in positions:
					for pitch in CHORDS[bar]:
						result.append(_note(bar * 16 + offset, 3.0 if variant == 2 else 6.5, pitch, 0.3))
		_:
			for bar in range(4):
				var positions: Array = [0, 6, 10] if variant == 1 else [0, 2, 4]
				for i in range(positions.size()):
					result.append(_note(bar * 16 + positions[i], 1.7, CHORDS[bar][i % 3] + 12, 0.35 if role == "synth" else 0.43))
	result.sort_custom(func(a: Dictionary, b: Dictionary) -> bool: return a.step < b.step)
	return result

static func _note(step: int, duration: float, pitch: int, velocity: float, drum: String = "") -> Dictionary:
	return {"step": step, "duration": duration, "pitch": pitch, "velocity": velocity, "drum": drum}

static func onsets(track: Dictionary, segment: int = 1) -> Array:
	var result: Array = []
	for note in notes(track, segment):
		if track.get("role") == "drums" and note.get("drum", "") == "hat":
			continue
		if not result.has(note.step):
			result.append(note.step)
	return result
