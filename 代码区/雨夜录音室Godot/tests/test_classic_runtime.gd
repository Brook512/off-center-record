extends Node
## Real score -> note texture -> PCM, with isolated non-playing audio nodes.
const Audio = preload("res://audio/studio_audio.gd")
const Renderer = preload("res://audio/pcm_renderer.gd")
var passed: int=0
var failed: int=0
var rows: Array=[]
func check(ok: bool,message: String) -> void:
	if ok: passed+=1
	else:
		failed+=1
		push_error(message)
func _ready() -> void: _run.call_deferred()
func track(song: String,role: String,pattern: int=0) -> Dictionary:
	return {"active":true,"role":role,"instrument":"keys" if role=="melody" else role,"pattern":pattern,"effects":[],"song_id":song}
func _run() -> void:
	var view: TrackView=TrackView.new()
	get_tree().root.add_child(view)
	view.size=Vector2(1042,450)
	for song: Dictionary in SongCatalog.playable_songs():
		var id: String=song.id
		var audio: StudioAudio=Audio.new()
		get_tree().root.add_child(audio)
		audio.set_song(id)
		var joined: PackedByteArray=PackedByteArray()
		var report: Dictionary={"song":id,"parts":[],"seconds":0.0}
		for part: int in range(1,6):
			audio.set_segment(part)
			var steps: int=SongCatalog.section_steps(id,part)
			var seconds: float=SongCatalog.loop_seconds(id,part)
			var frames: int=roundi(seconds*Renderer.SAMPLE_RATE)
			var boundaries: Array[int]=audio._bar_boundary_frames()
			check(boundaries[0]==0 and boundaries[-1]==frames,id+" sample boundary endpoints")
			for i: int in range(1,boundaries.size()):
				check(boundaries[i]>boundaries[i-1],id+" positive bar duration")
				check(audio._next_bar_frame(boundaries[i-1])==boundaries[i],id+" next bar respects pickup")
				check(audio._next_bar_frame(boundaries[i],true)==boundaries[i],id+" inclusive bar boundary")
			check(audio._next_bar_frame(frames)==frames+boundaries[1],id+" next loop pickup")
			var stems: Array=[]
			var arranged: Array=[]
			for role: String in ["melody","drums","bass","keys"]:
				var item: Dictionary=track(id,role,(part-1)%4)
				arranged.append(item)
				var notes: Array=MusicScore.notes(item,part)
				stems.append(Renderer.render_stem(item,notes,seconds/steps,frames,false))
			var pcm: PackedByteArray=Renderer.mix_stems(stems,frames)
			var peak: int=0
			var square: float=0.0
			for index: int in range(0,pcm.size(),2):
				var sample: int=pcm.decode_s16(index)
				peak=maxi(peak,absi(sample)); square+=float(sample)*sample
			check(pcm.size()==frames*2 and peak>500 and peak<32767,id+" finite nonempty unclipped mix")
			joined.append_array(pcm)
			view.free()
			view=TrackView.new()
			get_tree().root.add_child(view)
			view.size=Vector2(1042,450)
			view.set_segment(part)
			for pattern: int in range(4):
				var tracks: Array=[track(id,"melody"),track(id,"drums",pattern),track(id,"bass",pattern),track(id,"keys",pattern)]
				view.set_tracks(tracks)
				check(view.render_overflow_count==0,id+" actual polyphony fits texture")
				for item: Dictionary in tracks: item.effects=["delay"]
				view.set_pending_tracks(tracks)
				check(view.render_overflow_count==0,id+" pending + delay polyphony fits texture")
			check(view._texture.get_width()==steps*12 and view._texture.get_height()==112,id+" substep texture dimensions")
			report.parts.append({"part":part,"steps":steps,"frames":frames,"bar_frames":boundaries,"peak":peak,"rms":sqrt(square/frames)/32767.0})
			report.seconds+=seconds
			await get_tree().process_frame
		var wave: AudioStreamWAV=AudioStreamWAV.new()
		wave.format=AudioStreamWAV.FORMAT_16_BITS
		wave.mix_rate=Renderer.SAMPLE_RATE
		wave.data=joined
		check(wave.save_to_wav("res://verification/music/"+id+"-v4-arrangement.wav")==OK,id+" listening sample export")
		rows.append(report)
		audio.queue_free()
		await get_tree().process_frame
	view.queue_free()
	await get_tree().process_frame
	var file: FileAccess=FileAccess.open("res://verification/music/classic-runtime.json",FileAccess.WRITE)
	file.store_string(JSON.stringify({"passed":passed,"failed":failed,"songs":rows,"listening_review":"pending human listening; PCM statistics are not an aesthetic verdict"},"\t"))
	file.close()
	print("CLASSIC_RUNTIME_TESTS %d passed %d failed"%[passed,failed])
	get_tree().quit(1 if failed else 0)
