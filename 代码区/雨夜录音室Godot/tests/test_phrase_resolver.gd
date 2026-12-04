extends SceneTree
const Resolver = preload("res://core/phrase_resolver.gd")
const Score = preload("res://core/music_score.gd")
const Catalog = preload("res://core/song_catalog.gd")
const Audio = preload("res://audio/studio_audio.gd")
const Renderer = preload("res://audio/pcm_renderer.gd")
var passed: int = 0
var failures: Array = []
var pairs_checked: int = 0
var valid_pairs: int = 0
var pcm_reports: Array = []

func _init() -> void: call_deferred("execute")

func check(value: bool, message: String) -> void:
	if value: passed+=1
	else:
		failures.append(message)
		push_error(message)

func track(song: String, role: String, pattern: int, part: String="full", id: String="a", partner: String="") -> Dictionary:
	return {"active":true,"song_id":song,"role":role,"instrument":role,"pattern":pattern,"effects":[],"card_id":id,"phrase_key":role+"-"+str(pattern),"phrase_rules_version":2,"phrase_part":part,"tail_partner":partner}

func pair(song: String, role: String, first: int, last: int) -> Array:
	return [track(song,role,first,"lead","a","b"),track(song,role,last,"tail","b","a")]

func synthetic_boundaries() -> void:
	var bars: Array=[{"start_step":0,"length_steps":2,"pickup":true},{"start_step":2,"length_steps":6},{"start_step":8,"length_steps":6}]
	var window: Dictionary=Resolver.window_from_bars(bars,6,14)
	check(window.ok and window.start==8 and window.end==14,"pickup uses actual last complete bar rather than last 25 percent")
	check(not Resolver.window_from_bars([bars[0],bars[1]],6,8).ok,"one complete bar plus pickup cannot be split")
	check(not Resolver.window_from_bars([{"start_step":0,"length_steps":6},{"start_step":6,"length_steps":6},{"start_step":12,"length_steps":2}],6,14).ok,"trailing incomplete bar cannot masquerade as full tail")
	check(not Resolver.window_from_bars([{"start_step":0,"length_steps":6},{"start_step":6,"length_steps":6}],6,14).ok,"bar end must match section end")
	var raw: Array=[{"step":3.0,"duration":10.0,"pitch":48,"velocity":.5,"tie_to_next":true,"sustain_total_steps":24.0},{"step":8.0,"duration":12.0,"pitch":60,"velocity":.5},{"step":13.0,"duration":4.0,"pitch":64,"velocity":.5},{"step":14.0,"duration":1.0,"pitch":67,"velocity":.5}]
	var unchanged: String=JSON.stringify(raw)
	var lead: Array=Resolver.slice_notes(raw,"lead",8,14)
	var tail: Array=Resolver.slice_notes(raw,"tail",8,14)
	check(lead.size()==1 and lead[0].step==3 and lead[0].duration==5,"synthetic sustained main note releases exactly at tail boundary")
	check(not lead[0].has("tie_to_next") and not lead[0].has("sustain_total_steps"),"clipped accompaniment cannot keep a stale continuation envelope")
	check(tail.size()==2 and tail[0].step==8 and tail[0].duration==6 and tail[1].step==13 and tail[1].duration==1,"tail retains real absolute onsets and clips release at section end")
	check(not tail.any(func(n: Dictionary): return n.pitch==48),"sustained onset before tail boundary is not restarted or carried into tail")
	check(Resolver.slice_notes([raw[0]],"tail",8,14).is_empty(),"tail containing only a crossing sustain has no new attack")
	check(JSON.stringify(raw)==unchanged,"synthetic cropping does not modify source notes")
	# Direct synthesis confirms cropping, not only metadata, stops each voice.
	var lead_stem: PackedFloat32Array=Renderer.render_stem({"role":"bass","instrument":"bass"},lead,.02,7000,false)
	var tail_stem: PackedFloat32Array=Renderer.render_stem({"role":"keys","instrument":"keys"},tail,.02,7000,false)
	var split: int=roundi(8*.02*Renderer.SAMPLE_RATE)
	var end: int=roundi(14*.02*Renderer.SAMPLE_RATE)
	check(lead_stem.slice(split).count(0.0)==lead_stem.size()-split,"synthetic main PCM is silent after exact boundary")
	check(tail_stem.slice(0,split).count(0.0)==split,"synthetic tail PCM is silent before exact boundary")
	check(tail_stem.slice(end).count(0.0)==tail_stem.size()-end,"synthetic tail PCM is silent after section end")

func actual_pairs() -> void:
	for song: Dictionary in Catalog.playable_songs():
		for segment: int in range(1,6):
			var window: Dictionary=Resolver.tail_window(song.id,segment)
			check(window.ok,"real score has valid complete tail window "+song.id+"/"+str(segment))
			for role: String in ["drums","bass","keys"]:
				for first: int in range(4):
					var full: Dictionary=track(song.id,role,first)
					var old: Dictionary=full.duplicate(true)
					old.erase("phrase_rules_version")
					check(Score.notes(full,segment)==Score.notes(old,segment),"rules2 full retains original notes "+song.id+role+str(segment)+str(first))
					for last: int in range(4):
						if first==last: continue
						pairs_checked+=1
						var input: Array=pair(song.id,role,first,last)
						var before: String=JSON.stringify(input)
						var result: Dictionary=Resolver.resolve(input,segment)
						var label: String="%s/%d/%s/%d->%d"%[song.id,segment,role,first,last]
						check(JSON.stringify(input)==before,label+" resolver leaves caller untouched")
						# Raw JSON audit correction: rain-night-walk keys-answer part5
						# last onset is47, before tail boundary48. A changed-but-empty
						# tail is still invalid under the frozen new-attack-only policy.
						var empty_tail: bool=(song.id=="sugar-plum" and segment==5 and role in ["bass","keys"]) or (song.id=="rain-night-walk" and segment==5 and role=="keys" and last==2)
						check(bool(result.ok)!=empty_tail,label+" matches independently enumerated valid/empty-tail expectation")
						if not result.ok:
							check(not str(result.error).is_empty() and result.tracks.is_empty(),label+" rejection supplies an error, no partially resolved tracks")
							continue
						valid_pairs+=1
						var leading: Array=Score.notes(result.tracks[0],segment)
						var ending: Array=Score.notes(result.tracks[1],segment)
						check(not leading.is_empty() and not ending.is_empty(),label+" both cards have actual events")
						check(leading.all(func(n: Dictionary): return n.step<window.start and n.step+n.duration<=window.start+.00001),label+" main never crosses final bar boundary")
						check(ending.all(func(n: Dictionary): return n.step>=window.start and n.step+n.duration<=window.end+.00001),label+" tail stays in its original final bar")
						check(Resolver._fingerprint(leading+ending)!=Resolver._fingerprint(Score.notes(full,segment)),label+" compound really changes notes from a full main card")
						for resolved: Dictionary in result.tracks:
							check(resolved.resolved_version==2 and resolved.resolved_segment==segment and resolved.resolved_source.song_id==song.id and resolved.resolved_notes==Score.notes(resolved,segment),label+" resolved notes carry explicit version/section/source identity")
						var forged: Dictionary=result.tracks[0].duplicate(true)
						forged.resolved_notes=[{"step":0,"duration":999,"pitch":127,"velocity":1}]
						check(Score.notes(forged,segment)==leading,label+" audio never trusts supplied resolved note cache")
	check(pairs_checked==1980 and valid_pairs==1953,"all 55 sections x 36 ordered pairs match corrected independent 1953/1980 legality")

func invalid_and_legacy() -> void:
	var good: Array=pair("canon-in-d","bass",0,2)
	for bad: Array in [[good[0]],pair("canon-in-d","bass",0,0),[good[0],track("canon-in-d","keys",2,"tail","b","a")],[good[0],good[1],track("canon-in-d","bass",3)]]:
		check(not Resolver.resolve(bad,1).ok,"broken, same-preset or overfull pair rejected")
	var asymmetric: Array=good.duplicate(true)
	asymmetric[1].tail_partner="missing"
	check(not Resolver.resolve(asymmetric,1).ok,"partner relation must be reciprocal")
	# Canonical raw-note cache is replaced only in memory for a synthetic no-op.
	Catalog.score_section("canon-in-d",1)
	var original: Dictionary=Catalog._scores["canon-in-d"].duplicate(true)
	Catalog._scores["canon-in-d"].sections[0].patterns.bass[2]=Catalog._scores["canon-in-d"].sections[0].patterns.bass[0].duplicate(true)
	check(not Resolver.resolve(good,1).ok,"different card ids with identical musical result are rejected")
	Catalog._scores["canon-in-d"]=original
	for song: String in ["before_rain","canon-in-d","clair-de-lune"]:
		for segment: int in range(1,5 if song=="before_rain" else 6):
			var melody: Dictionary={"active":true,"song_id":song,"role":"melody","instrument":"keys","pattern":0,"effects":[]}
			var raw: Array=Score.notes(melody,segment)
			var annotated: Dictionary=melody.duplicate(true)
			annotated.merge({"phrase_rules_version":2,"phrase_part":"tail","resolved_notes":[]})
			check(Score.notes(annotated,segment)==raw,"fixed melody and ties ignore phrase scheduling "+song+str(segment))
			check(Resolver.resolve([melody],segment).tracks==[melody],"unmarked old tracks are bitwise untouched by resolver")
	var old: Dictionary={"role":"bass","pattern":0,"instrument":"bass","effects":[]}
	check(Score.stem_cache_key(old,1,"canon-in-d")=="canon-in-d:1[\"bass\",0,\"bass\",[]]","v1/v2 historical cache key exact literal unchanged")

func pcm_and_cache() -> void:
	var audio: StudioAudio=Audio.new()
	root.add_child(audio)
	audio.set_process(false)
	audio.song_id="rain-night-walk"
	audio.segment=1
	var full: Dictionary=track(audio.song_id,"bass",0)
	audio.tracks=[full]
	audio._build_mix()
	var full_pcm: PackedByteArray=audio.get_applied_pcm()
	var old: Dictionary=full.duplicate(true)
	old.erase("phrase_rules_version")
	var original_pcm: PackedByteArray=Renderer.mix_stems([Renderer.render_stem(old,Score.notes(old,1),audio.get_step_seconds(),audio.get_frame_count(),false)],audio.get_frame_count())
	check(full_pcm==original_pcm,"full rules2 card produces identical PCM to old original")
	var resolved: Array=Resolver.resolve(pair(audio.song_id,"bass",0,2),1).tracks
	var stems: Array=[]
	for item: Dictionary in resolved: stems.append(Renderer.render_stem(item,Score.notes(item,1),audio.get_step_seconds(),audio.get_frame_count(),false))
	var expected: PackedByteArray=Renderer.mix_stems(stems,audio.get_frame_count())
	check(expected!=full_pcm,"real source tail audibly changes deterministic PCM samples")
	check(Score.stem_cache_key(full,1,audio.song_id)!=Score.stem_cache_key(resolved[0],1,audio.song_id),"cropped main cannot alias the full-card stem cache")
	audio.tracks=resolved
	audio._build_mix()
	check(audio.get_applied_pcm()==expected,"offline mix uses cropped stems even with full-card cache already warm")
	check(audio._cache.size()==3,"full, lead and tail have distinct cached stems")
	# Runtime preview deliberately keeps the warmed full and pair cache.
	audio.desired_revision+=1
	audio._edit_requested=true
	audio._begin_edit_worker()
	var deadline: int=Time.get_ticks_msec()+10000
	while audio._edit_worker!=null and Time.get_ticks_msec()<deadline:
		audio._poll_edit_worker()
		await process_frame
	check(audio._edit_worker==null and audio.get_applied_pcm()==expected,"runtime preview worker uses the same correct stem cache identity")
	var history: Array=[]
	var sequence_expected: PackedByteArray=PackedByteArray()
	for segment: int in range(1,6):
		var parts: Array=Resolver.resolve(pair(audio.song_id,"bass",0,2),segment).tracks
		history.append({"segment":segment,"tracks":parts})
		var part_stems: Array=[]
		var frames: int=roundi(Catalog.loop_seconds(audio.song_id,segment)*Renderer.SAMPLE_RATE)
		for item: Dictionary in parts: part_stems.append(Renderer.render_stem(item,Score.notes(item,segment),audio.get_step_seconds(),frames,false))
		sequence_expected.append_array(Renderer.mix_stems(part_stems,frames))
	check(await audio.play_sequence(history,audio.song_id),"archived five-section phrase sequence prepares successfully")
	audio.stop()
	check(audio._player.stream.data==sequence_expected,"replay worker shares the same keys and concatenates exact resolved PCM")
	pcm_reports.append({"song":audio.song_id,"full_sha256":full_pcm.hex_encode().sha256_text(),"compound_sha256":expected.hex_encode().sha256_text(),"sequence_sha256":sequence_expected.hex_encode().sha256_text()})
	audio.free()

func render_listening_pair() -> void:
	# A controlled dry comparison. Same melody, synths, sample rate and gain;
	# only the last complete bar of drums switches from fill to steady in B.
	var song: String="canon-in-d"
	var segment: int=2
	var melody: Dictionary={"active":true,"song_id":song,"role":"melody","instrument":"keys","pattern":0,"effects":[]}
	var bass: Dictionary=track(song,"bass",0)
	var drums: Dictionary=track(song,"drums",3)
	var pair_tracks: Array=Resolver.resolve(pair(song,"drums",3,0),segment).tracks
	var frames: int=roundi(Catalog.loop_seconds(song,segment)*Renderer.SAMPLE_RATE)
	var step_seconds: float=Catalog.step_seconds(song)
	var common: Array=[]
	for item: Dictionary in [melody,bass]: common.append(Renderer.render_stem(item,Score.notes(item,segment),step_seconds,frames,false))
	var a: PackedByteArray=Renderer.mix_stems(common+[Renderer.render_stem(drums,Score.notes(drums,segment),step_seconds,frames,false)],frames)
	var b_stems: Array=common.duplicate()
	for item: Dictionary in pair_tracks: b_stems.append(Renderer.render_stem(item,Score.notes(item,segment),step_seconds,frames,false))
	var b: PackedByteArray=Renderer.mix_stems(b_stems,frames)
	var boundary: int=roundi(float(Resolver.tail_window(song,segment).start)*step_seconds*Renderer.SAMPLE_RATE)
	check(a.slice(0,boundary*2)==b.slice(0,boundary*2),"controlled A/B PCM is byte-identical before actual last-bar boundary")
	check(a.slice(boundary*2)!=b.slice(boundary*2),"controlled A/B genuinely changes the final-bar samples")
	var first_changed: int=-1
	for frame: int in range(boundary,frames):
		if a.decode_s16(frame*2)!=b.decode_s16(frame*2): first_changed=frame; break
	for choice: String in ["A","B"]:
		var wav: AudioStreamWAV=AudioStreamWAV.new()
		wav.format=AudioStreamWAV.FORMAT_16_BITS
		wav.mix_rate=Renderer.SAMPLE_RATE
		wav.stereo=false
		wav.data=a if choice=="A" else b
		check(wav.save_to_wav("res://verification/phrase-v6-"+choice+"-canon-section2.wav")==OK,"controlled "+choice+" listening WAV exported")
	pcm_reports.append({"fixture":"controlled-canon-section2-dry","A":"melody + bass-roots + drums-fill full","B":"same melody/bass + drums-fill lead -> drums-steady tail","duration_seconds":float(frames)/Renderer.SAMPLE_RATE,"boundary_frame":boundary,"boundary_seconds":float(boundary)/Renderer.SAMPLE_RATE,"first_changed_frame":first_changed,"first_changed_seconds":float(first_changed)/Renderer.SAMPLE_RATE,"prefix_byte_identical":true,"A_pcm_sha256":a.hex_encode().sha256_text(),"B_pcm_sha256":b.hex_encode().sha256_text(),"listening_claim":false})

func execute() -> void:
	synthetic_boundaries()
	actual_pairs()
	invalid_and_legacy()
	await pcm_and_cache()
	render_listening_pair()
	var report: Dictionary={"passed":passed,"failed":failures.size(),"failures":failures,"pairs":pairs_checked,"valid_pairs":valid_pairs,"pcm":pcm_reports,"scope":"Actual note/PCM/cache equality, no subjective listening claim; no disk saves or QA settings written."}
	var output: FileAccess=FileAccess.open("res://verification/phrase-resolver-v6-tests.json",FileAccess.WRITE)
	output.store_string(JSON.stringify(report,"\t"))
	output.close()
	print("PHRASE_RESOLVER_TESTS ",passed," passed ",failures.size()," failed; ",valid_pairs,"/",pairs_checked," actual pairs")
	quit(0 if failures.is_empty() else 1)
