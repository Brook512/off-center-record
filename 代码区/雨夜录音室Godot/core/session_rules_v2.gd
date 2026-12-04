class_name SessionRulesV2
extends RefCounted
## Rules 2 keeps the frozen commission thresholds and economy; paired tracks
## count as one instrument, and their actual note onsets are deduplicated together.

const RULES_VERSION: int = 2
const TARGET: int = 4
const INITIAL_COINS: int = 12
const RECORD_INCOME: int = 4
const EXCHANGE_PRICE: int = 3
const FOCUS_PRICE: int = 8
const MAX_EVENTS: int = 1024
const EPSILON: float = 0.00001
const ScoreData = preload("res://core/music_score.gd")

static func commission_info(id: String) -> Dictionary:
	var definitions: Dictionary = {
		"space":{"id":"space","name":"留白委托","description":"一至两件伴奏保留呼吸，至少一件有音高。第1、3、5段收束，第2、4段增加起音、适度展开。"},
		"groove":{"id":"groove","name":"律动委托","description":"至少两件伴奏错拍接力。第1、3、5段收束，第2、4段增加起音、展开律动。"},
		"sustain":{"id":"sustain","name":"长音委托","description":"以长音托住旋律。第1、3、5段收束，第2、4段在保持长音的同时增加起音。"}
	}
	if not definitions.has(id): return {}
	var info: Dictionary = definitions[id].duplicate(true)
	info.merge({"rules_version":RULES_VERSION,"target":TARGET,"sections":5,"score_kind":"commission_stamps"})
	return info

static func phase_name(segment: int) -> String:
	return "展开" if segment in [2,4] else "收束"

static func offers(owned: Array, slots: int, coins: int, focus: String) -> Array:
	var result: Array = []
	if "keys" not in owned:
		result.append({"id":"keys","name":"获得电钢琴","desc":"解锁四张键盘乐句；下一手保证一张新乐句。","icon":"keys","price":12})
	if slots == 2:
		result.append({"id":"capacity","name":"扩充伴奏轨道","desc":"可用同器主句与尾句，再配另一件乐器；或接入三种音色。","icon":"synth","price":10})
	if focus.is_empty():
		for instrument: String in owned:
			var names: Dictionary = {"drums":"鼓组","bass":"贝斯","keys":"电钢琴"}
			result.append({"id":"focus_"+instrument,"name":str(names[instrument])+"专精","desc":"该乐器可从抽牌堆或弃牌堆免费换入；仍共用每段一次换句。","icon":instrument,"price":FOCUS_PRICE})
	result.append({"id":"continue","name":"保留预算","desc":"不购买，保留预算进入下一段。","icon":"melody","price":0})
	for offer: Dictionary in result:
		offer["enabled"] = coins >= int(offer.price)
	return result

static func _on_pulse(step: float, measures: Array, pulse: float) -> bool:
	for measure: Dictionary in measures:
		var start: float = float(measure.start_step)
		var length: float = float(measure.length_steps)
		if step >= start-EPSILON and step < start+length-EPSILON:
			var origin: float = start+length if measure.get("pickup",false) else start
			var position: float = (step-origin)/pulse
			return absf(position-roundf(position)) <= EPSILON
	return false

static func measure(tracks: Array, segment: int) -> Dictionary:
	var metrics: Dictionary = {"active_count":0,"pulse_count":0.0,"onset_density":0.0,"offpulse_ratio":0.0,"coverage_ratio":0.0,"sustain_ratio":0.0,"non_drum_duration":0.0}
	if tracks.is_empty(): return metrics
	var song: String = str(tracks[0].get("song_id",""))
	var measures: Array = SongCatalog.bar_map(song,segment)
	var pulse: float = SongCatalog.pulse_steps(song)
	if measures.is_empty() or pulse <= 0.0: return metrics
	var steps: float = float(SongCatalog.section_steps(song,segment))
	var pulses: float = 0.0
	for bar: Dictionary in measures: pulses += float(bar.length_steps)/pulse
	metrics.pulse_count = pulses
	var total_onsets: int = 0
	var offpulse_onsets: int = 0
	var occupied: Array = []
	var tonal_duration: float = 0.0
	var sustained_duration: float = 0.0
	var instruments: Dictionary = {}
	var unique_onsets: Dictionary = {}
	for track: Dictionary in tracks.slice(1):
		if not track.get("active",false): continue
		var notes: Array = ScoreData.notes(track,segment)
		if notes.is_empty(): continue
		var instrument: String = str(track.get("instrument",track.get("role","")))
		instruments[instrument] = true
		for note: Dictionary in notes:
			var onset: float = float(note.step)
			var duration: float = float(note.duration)
			var end: float = minf(steps,onset+duration)
			if onset < steps and end > maxf(0.0,onset): occupied.append(Vector2(maxf(0.0,onset),end))
			# A polyphonic chord is one onset for this instrument, but each
			# instrument's simultaneous attack remains a separate onset.
			var onset_key: String = instrument+":"+str(roundi(onset*100000.0))
			if not unique_onsets.has(onset_key):
				unique_onsets[onset_key] = true
				total_onsets += 1
				if not _on_pulse(onset,measures,pulse): offpulse_onsets += 1
			if str(note.get("drum","")) in ["","<null>","Null"]:
				tonal_duration += duration
				if duration+EPSILON >= pulse*.75: sustained_duration += duration
	occupied.sort_custom(func(a: Vector2,b: Vector2) -> bool: return a.x < b.x)
	var occupied_steps: float = 0.0
	var range_start: float = -1.0
	var range_end: float = -1.0
	for interval: Vector2 in occupied:
		if range_start < 0.0:
			range_start = interval.x
			range_end = interval.y
		elif interval.x <= range_end+EPSILON:
			range_end = maxf(range_end,interval.y)
		else:
			occupied_steps += range_end-range_start
			range_start = interval.x
			range_end = interval.y
	if range_start >= 0.0: occupied_steps += range_end-range_start
	metrics.active_count = instruments.size()
	metrics.onset_density = float(total_onsets)/pulses if pulses>0.0 else 0.0
	metrics.offpulse_ratio = float(offpulse_onsets)/total_onsets if total_onsets>0 else 0.0
	metrics.coverage_ratio = occupied_steps/steps if steps>0.0 else 0.0
	metrics.sustain_ratio = sustained_duration/tonal_duration if tonal_duration>0.0 else 0.0
	metrics.non_drum_duration = tonal_duration
	return metrics

static func _criterion(id: String, label: String, value: float, target: Variant, relation: String, description: String) -> Dictionary:
	var met: bool = false
	var fit: float = 0.0
	if relation == "max":
		met = value <= float(target)+EPSILON
		fit = 1.0 if met else float(target)/maxf(value,EPSILON)
	elif relation == "min":
		met = value+EPSILON >= float(target)
		fit = 1.0 if met else value/maxf(float(target),EPSILON)
	else:
		var lower: float = float(target[0])
		var upper: float = float(target[1])
		met = value+EPSILON >= lower and value <= upper+EPSILON
		fit = 1.0 if met else value/maxf(lower,EPSILON) if value<lower else upper/maxf(value,EPSILON)
	return {"id":id,"name":label,"value":value,"target":target,"relation":relation,"met":met,"fit":clampf(fit,0.0,1.0),"description":description}

static func evaluate(tracks: Array, segment: int, commission: String) -> Dictionary:
	var metrics: Dictionary = measure(tracks,segment)
	var criteria: Array = []
	var expanded: bool = segment in [2,4]
	match commission:
		"space":
			criteria.append(_criterion("density","起音疏密",metrics.onset_density,[1.5,2.25] if expanded else [.25,1.15],"range","展开：每个主要拍点平均1.5至2.25次起音" if expanded else "收束：每个主要拍点平均0.25至1.15次起音"))
			criteria.append(_criterion("voices","伴奏数量",metrics.active_count,[1,2],"range","使用一至两件伴奏乐器"))
			criteria.append(_criterion("coverage","留白空间",metrics.coverage_ratio,.80 if expanded else .65,"max","展开：伴奏音符覆盖时间不超过本段80%" if expanded else "收束：伴奏音符覆盖时间不超过本段65%"))
			criteria.append(_criterion("tonal_voices","有音高声部",1.0 if float(metrics.non_drum_duration)>EPSILON else 0.0,1.0,"min","至少接入一件有音高的伴奏乐器；鼓组不计入"))
		"groove":
			criteria.append(_criterion("density","起音疏密",metrics.onset_density,[2.6,4.0] if expanded else [1.5,2.5],"range","展开：每个主要拍点平均2.6至4次起音" if expanded else "收束：每个主要拍点平均1.5至2.5次起音"))
			criteria.append(_criterion("voices","伴奏数量",metrics.active_count,2,"min","至少两件伴奏乐器互相配合"))
			criteria.append(_criterion("offpulse","错拍起音",metrics.offpulse_ratio,.35,"min","至少35%的起音落在主要拍点之间"))
		"sustain":
			criteria.append(_criterion("density","起音疏密",metrics.onset_density,[1.5,2.5] if expanded else [.25,1.1],"range","展开：每个主要拍点平均1.5至2.5次起音" if expanded else "收束：每个主要拍点平均0.25至1.1次起音"))
			criteria.append(_criterion("sustain","长音支撑",metrics.sustain_ratio,.6,"min","非打击音符中，至少60%的总时值来自长度不少于四分之三主要拍的音符"))
	var met: bool = metrics.active_count>0 and not criteria.is_empty()
	var fulfillment: float = 1.0
	for criterion: Dictionary in criteria:
		met = met and bool(criterion.met)
		fulfillment = minf(fulfillment,float(criterion.fit))
	if metrics.active_count == 0 or criteria.is_empty(): fulfillment = 0.0
	var percent: int = 100 if met else mini(99,roundi(fulfillment*100.0))
	return {"score":1 if met else 0,"base":0,"bonuses":[],"events":[],"active_count":metrics.active_count,"fulfillment":percent,"met":met,"criteria":criteria,"metrics":metrics,"phase_name":phase_name(segment),"commission_id":commission,"session_rules_version":RULES_VERSION}
