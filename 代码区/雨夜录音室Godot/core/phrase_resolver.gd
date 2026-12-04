class_name PhraseResolver
extends RefCounted
## Rules-2 phrase scheduling. Never changes old tracks or fixed melody notes.
const Catalog = preload("res://core/song_catalog.gd")
const VERSION: int = 2
const EPSILON: float = .00001
const RESOLVED_FIELDS: Array[String] = ["resolved_notes","resolved_version","resolved_segment","resolved_source"]

static func is_phrase_track(track: Dictionary) -> bool:
	return track.get("phrase_rules_version",0) == VERSION and str(track.get("role","")) != "melody"

static func tail_window(song_id: String, segment: int) -> Dictionary:
	return window_from_bars(Catalog.bar_map(song_id,segment),float(Catalog.bar_steps(song_id)),float(Catalog.section_steps(song_id,segment)))

static func window_from_bars(bars: Array, full_bar_steps: float, section_steps: float) -> Dictionary:
	if bars.is_empty() or full_bar_steps <= 0.0 or section_steps <= 0.0:
		return {"ok":false,"error":"这一段没有可接尾的完整小节。"}
	var complete: int = 0
	for bar: Dictionary in bars:
		if not bar.get("pickup",false) and absf(float(bar.get("length_steps",0))-full_bar_steps) <= EPSILON:
			complete += 1
	var last: Dictionary = bars.back()
	var start: float = float(last.get("start_step",0))
	var length: float = float(last.get("length_steps",0))
	if complete < 2 or last.get("pickup",false) or absf(length-full_bar_steps)>EPSILON or absf(start+length-section_steps)>EPSILON or start<=0.0:
		return {"ok":false,"error":"接尾需要至少两个完整小节，且本段以完整小节结束。"}
	return {"ok":true,"error":"","start":start,"end":section_steps}

static func source_notes(track: Dictionary, segment: int) -> Array:
	var section: Dictionary = Catalog.score_section(str(track.get("song_id","")),segment)
	var patterns: Array = section.get("patterns",{}).get(str(track.get("role","")),[])
	var pattern: int = int(track.get("pattern",-1))
	return patterns[pattern].duplicate(true) if pattern>=0 and pattern<patterns.size() else []

static func slice_notes(notes: Array, part: String, start: float, end: float) -> Array:
	var result: Array = []
	for original: Dictionary in notes:
		var onset: float = float(original.get("step",0))
		var duration: float = float(original.get("duration",0))
		# A tail has only its original new attacks. Never manufacture an onset
		# from a sustained note that began before this last bar.
		if onset<0.0 or onset>=end or duration<=0.0: continue
		if part=="lead" and onset>=start: continue
		if part=="tail" and onset<start: continue
		var note: Dictionary = original.duplicate(true)
		var limit: float = start if part=="lead" else end
		note.duration = minf(duration,limit-onset)
		if float(note.duration)<=0.0: continue
		# Accompaniment phrases restart/release inside their own window. Fixed
		# melody ties are processed by MusicScore and never pass through here.
		for key: String in ["tie_from_previous","tie_to_next","sustain_elapsed_steps","sustain_total_steps"]:
			note.erase(key)
		result.append(note)
	return result

static func _identity(track: Dictionary, segment: int, window: Dictionary) -> Dictionary:
	return {"version":VERSION,"song_id":str(track.get("song_id","")),"segment":segment,"role":str(track.get("role","")),"instrument":str(track.get("instrument","")),"pattern":int(track.get("pattern",-1)),"phrase_key":str(track.get("phrase_key","")),"card_id":str(track.get("card_id","")),"part":str(track.get("phrase_part","full")),"partner":str(track.get("tail_partner","")),"start":float(window.get("start",0)),"end":float(window.get("end",0))}

static func notes(track: Dictionary, segment: int) -> Array:
	if not track.get("active",false): return []
	var part: String = str(track.get("phrase_part","full"))
	var raw: Array = source_notes(track,segment)
	if part=="full": return raw
	if part not in ["lead","tail"]: return []
	var window: Dictionary = tail_window(str(track.get("song_id","")),segment)
	if not window.ok: return []
	# Stored notes are derived data, never authority. Recompute after edits,
	# segment changes or JSON restore so stale/forged caches cannot play audio.
	return slice_notes(raw,part,float(window.start),float(window.end))

static func _fingerprint(notes_value: Array) -> Array:
	var result: Array = []
	for note: Dictionary in notes_value:
		result.append([float(note.get("step",0)),float(note.get("duration",0)),float(note.get("pitch",0)),float(note.get("velocity",0)),str(note.get("drum",""))])
	result.sort_custom(func(a: Array,b: Array) -> bool: return JSON.stringify(a)<JSON.stringify(b))
	return result

static func resolve(tracks: Array, segment: int) -> Dictionary:
	var result: Array = tracks.duplicate(true)
	var groups: Dictionary = {}
	var by_id: Dictionary = {}
	for index: int in range(result.size()):
		if not result[index] is Dictionary: return {"ok":false,"error":"乐句轨道数据无效。","tracks":[]}
		var track: Dictionary = result[index]
		if not is_phrase_track(track): continue
		for field: String in RESOLVED_FIELDS: track.erase(field)
		if not track.get("active",false): continue
		var instrument: String = str(track.get("instrument",""))
		var card_id: String = str(track.get("card_id",""))
		if instrument not in ["drums","bass","keys"] or str(track.get("role",""))!=instrument or card_id.is_empty() or by_id.has(card_id):
			return {"ok":false,"error":"乐句设备或卡牌身份无效。","tracks":[]}
		by_id[card_id] = index
		if not groups.has(instrument): groups[instrument]=[]
		groups[instrument].append(index)
	for instrument: String in groups:
		var indexes: Array = groups[instrument]
		if indexes.size()>2: return {"ok":false,"error":"每件乐器最多使用一句主句和一句尾句。","tracks":[]}
		if indexes.size()==1:
			var full: Dictionary = result[indexes[0]]
			if full.get("phrase_part","full")!="full" or not str(full.get("tail_partner","")).is_empty():
				return {"ok":false,"error":"主句和尾句必须成对接入。","tracks":[]}
			var raw: Array = source_notes(full,segment)
			if raw.is_empty(): return {"ok":false,"error":"这张乐句在本段没有可演奏的音符。","tracks":[]}
			_write_resolved(full,raw,segment,{})
			continue
		var first: Dictionary = result[indexes[0]]
		var second: Dictionary = result[indexes[1]]
		var lead: Dictionary = first if first.get("phrase_part")=="lead" else second
		var tail: Dictionary = second if first.get("phrase_part")=="lead" else first
		if lead.get("phrase_part")!="lead" or tail.get("phrase_part")!="tail" or str(lead.get("tail_partner",""))!=str(tail.card_id) or str(tail.get("tail_partner",""))!=str(lead.card_id):
			return {"ok":false,"error":"同一乐器的主句与尾句连接不完整。","tracks":[]}
		if lead.get("song_id")!=tail.get("song_id") or lead.get("pattern")==tail.get("pattern") or str(lead.get("phrase_key",""))==str(tail.get("phrase_key","")):
			return {"ok":false,"error":"请用同一首歌中不同的乐句接尾。","tracks":[]}
		var window: Dictionary = tail_window(str(lead.get("song_id","")),segment)
		if not window.ok: return {"ok":false,"error":window.error,"tracks":[]}
		var lead_raw: Array = source_notes(lead,segment)
		var leading: Array = slice_notes(lead_raw,"lead",float(window.start),float(window.end))
		var ending: Array = slice_notes(source_notes(tail,segment),"tail",float(window.start),float(window.end))
		if leading.is_empty(): return {"ok":false,"error":"主句在收尾小节之前没有音符。","tracks":[]}
		if ending.is_empty(): return {"ok":false,"error":"这张乐句在收尾小节没有起音。","tracks":[]}
		if _fingerprint(leading+ending)==_fingerprint(lead_raw): return {"ok":false,"error":"这个尾句不会改变当前主句的演奏。","tracks":[]}
		_write_resolved(lead,leading,segment,window)
		_write_resolved(tail,ending,segment,window)
	return {"ok":true,"error":"","tracks":result}

static func _write_resolved(track: Dictionary, value: Array, segment: int, window: Dictionary) -> void:
	track["resolved_notes"] = value.duplicate(true)
	track["resolved_version"] = VERSION
	track["resolved_segment"] = segment
	track["resolved_source"] = _identity(track,segment,window)
