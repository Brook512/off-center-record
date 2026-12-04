class_name StudioPcmRenderer
extends RefCounted
## Pure CPU renderer. Worker calls never touch Nodes, AudioServer or file caches.
const SAMPLE_RATE: int = 22050

class CancelToken extends RefCounted:
	var _mutex: Mutex = Mutex.new()
	var _cancelled: bool = false
	func cancel() -> void:
		_mutex.lock()
		_cancelled = true
		_mutex.unlock()
	func cancelled() -> bool:
		_mutex.lock()
		var value: bool = _cancelled
		_mutex.unlock()
		return value

static func render_stem(track: Dictionary, notes: Array, step_seconds: float, frames: int, legacy: bool, token: CancelToken = null) -> PackedFloat32Array:
	var samples: PackedFloat32Array = PackedFloat32Array()
	samples.resize(frames)
	for note: Dictionary in notes:
		if token != null and token.cancelled():
			return PackedFloat32Array()
		render_note(samples, note, str(track.get("role", "keys")), str(track.get("instrument", "keys")), step_seconds, legacy)
	for effect: String in track.get("effects", []):
		if token != null and token.cancelled():
			return PackedFloat32Array()
		apply_effect(samples, effect, step_seconds, token)
	return samples

static func mix_stems(stems: Array, frames: int, token: CancelToken = null) -> PackedByteArray:
	var mixed: PackedFloat32Array = PackedFloat32Array()
	mixed.resize(frames)
	for stem: PackedFloat32Array in stems:
		for index: int in frames:
			if token != null and (index & 2047) == 0 and token.cancelled():
				return PackedByteArray()
			mixed[index] += stem[index]
	var bytes: PackedByteArray = PackedByteArray()
	bytes.resize(frames * 2)
	for index: int in frames:
		if token != null and (index & 2047) == 0 and token.cancelled():
			return PackedByteArray()
		var sample: float = float(mixed[index]) * 0.52
		sample = sample / (1.0 + absf(sample) * 0.7)
		bytes.encode_s16(index * 2, int(clampf(sample, -0.98, 0.98) * 32767.0))
	return bytes

static func render_sequence(parts: Array, token: CancelToken) -> Dictionary:
	var pcm: PackedByteArray = PackedByteArray()
	var ends: Array[float] = []
	var cache: Dictionary = {}
	for part: Dictionary in parts:
		if token.cancelled():
			return {}
		var stems: Array = []
		for item: Dictionary in part.inputs:
			if token.cancelled():
				return {}
			var stem: PackedFloat32Array
			if item.has("cached"):
				stem = item.cached
			else:
				stem = render_stem(item.track, item.notes, float(part.step_seconds), int(part.frames), bool(part.legacy), token)
				cache[item.key] = stem
			stems.append(stem)
		if token.cancelled():
			return {}
		pcm.append_array(mix_stems(stems, int(part.frames),token))
		if token.cancelled():
			return {}
		ends.append(float(pcm.size() / 2) / SAMPLE_RATE)
	return {"pcm":pcm,"ends":ends,"cache":cache}

static func stereo_from_pcm(pcm: PackedByteArray, token: CancelToken = null) -> PackedVector2Array:
	var result: PackedVector2Array = PackedVector2Array()
	result.resize(pcm.size() / 2)
	for index: int in result.size():
		if token != null and (index & 2047) == 0 and token.cancelled():
			return PackedVector2Array()
		result[index] = Vector2.ONE * (float(pcm.decode_s16(index * 2)) / 32768.0)
	return result

static func render_preview(part: Dictionary, token: CancelToken) -> Dictionary:
	var result: Dictionary = render_sequence([part], token)
	if result.is_empty() or token.cancelled():
		return {}
	result["stereo"] = stereo_from_pcm(result.pcm,token)
	result["pcm_sha256"] = result.pcm.hex_encode().sha256_text()
	return {} if token.cancelled() else result

static func render_note(samples: PackedFloat32Array, note: Dictionary, role: String, instrument: String, step_seconds: float, legacy: bool) -> void:
	var drum: String = str(note.get("drum", ""))
	if drum == "<null>" or drum == "Null":
		drum = ""
	var frames: int = samples.size()
	var onset: int = roundi(float(note.get("step", 0)) * step_seconds * SAMPLE_RATE)
	var duration: float = maxf(0.004 if not legacy else 0.04, float(note.get("duration", 1.0)) * step_seconds)
	var velocity: float = float(note.get("velocity", 0.5))
	var frequency: float = 440.0 * pow(2.0, (float(note.get("pitch", 60)) - 69.0) / 12.0)
	var amplitude: float = velocity * (0.42 if role == "bass" else 0.26)
	if role == "chords":
		amplitude *= 0.67
	if instrument == "guitar":
		duration *= 0.75
	var length: int = mini(int((duration + (0.1 if legacy else 0.0)) * SAMPLE_RATE), frames)
	var phase: float = 0.0
	var phase_step: float = TAU * frequency / float(SAMPLE_RATE)
	var envelope: float = 1.0
	var elapsed_frames: int = 0
	var envelope_frames: int = length
	if not legacy and drum.is_empty() and note.has("sustain_total_steps"):
		elapsed_frames = maxi(0, roundi(float(note.get("sustain_elapsed_steps",0.0))*step_seconds*SAMPLE_RATE))
		envelope_frames = maxi(length, roundi(float(note.sustain_total_steps)*step_seconds*SAMPLE_RATE))
		phase = phase_step*elapsed_frames
		envelope = exp(-5.5*float(elapsed_frames)/float(envelope_frames))
	var decay: float = exp(-5.5 / float(maxi(envelope_frames, 1)))
	var seed: int = 1949 + onset
	var noise_previous: float = 0.0
	for j in length:
		var sample: float
		if drum == "hat" or drum == "snare":
			seed = (seed * 1664525 + 1013904223) & 0x7fffffff
			var noise: float = float(seed) / 1073741823.5 - 1.0
			sample = (noise - noise_previous) * (0.35 if drum == "hat" else 0.6)
			noise_previous = noise
		elif drum == "kick" or drum == "tom":
			var time: float = float(j) / float(SAMPLE_RATE)
			phase += TAU * ((80.0 if drum == "tom" else 38.0) + 102.0 * exp(-time * 27.0)) / float(SAMPLE_RATE)
			sample = sin(phase) * (1.2 if drum == "tom" else 1.8)
		else:
			phase += phase_step
			sample = sin(phase)
			if instrument == "synth" or role == "synth":
				sample = sample * 0.68 + sin(phase * 2.0) * 0.2 + sin(phase * 3.0) * 0.1
			elif instrument == "guitar":
				sample = sample * 0.7 + sin(phase * 2.0) * 0.2 + sin(phase * 4.0) * 0.08
			elif role != "bass":
				sample = sample * 0.85 + sin(phase * 3.0) * 0.11
		var attack: float = minf(1.0, float(j+elapsed_frames) / 130.0)
		var release: float = minf(1.0, float(envelope_frames-j-elapsed_frames) / 200.0)
		var index: int = (onset + j) % frames
		samples[index] += sample * amplitude * envelope * attack * release
		envelope *= decay

static func apply_effect(samples: PackedFloat32Array, effect: String, step_seconds: float, token: CancelToken = null) -> void:
	var frames: int = samples.size()
	var dry: PackedFloat32Array = samples.duplicate()
	if effect == "delay":
		var delay_samples: int = roundi(3.0 * step_seconds * SAMPLE_RATE)
		for i in frames:
			if token != null and (i & 2047) == 0 and token.cancelled(): return
			for tap in range(1, 4):
				var j: int = posmod(i - delay_samples * tap, frames)
				samples[i] += dry[j] * pow(0.36, tap)
	elif effect == "reverb":
		var taps: Array[int] = [1661, 2903, 4519, 6311, 8783]
		for i in frames:
			if token != null and (i & 2047) == 0 and token.cancelled(): return
			var wet: float = 0.0
			for tap in taps:
				wet += dry[posmod(i - tap, frames)] * 0.12
			samples[i] += wet
	elif effect == "filter":
		var value: float = 0.0
		for i in frames:
			if token != null and (i & 2047) == 0 and token.cancelled(): return
			value += (float(dry[i]) - value) * 0.23
			samples[i] = value
	elif effect == "chorus":
		for i in frames:
			if token != null and (i & 2047) == 0 and token.cancelled(): return
			var shift: int = 350 + int(sin(float(i) / SAMPLE_RATE * TAU * 0.5) * 95.0)
			samples[i] = dry[i] * 0.85 + dry[posmod(i - shift, frames)] * 0.28
	elif effect == "compressor":
		for i in frames:
			if token != null and (i & 2047) == 0 and token.cancelled(): return
			var value: float = float(dry[i]) * 1.7
			samples[i] = value / (1.0 + absf(value) * 2.5)
	elif effect == "sparkle":
		for i in frames:
			if token != null and (i & 2047) == 0 and token.cancelled(): return
			var high: float = float(dry[i]) - float(dry[posmod(i - 1, frames)])
			samples[i] = dry[i] + high * 1.6

