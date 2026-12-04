extends SceneTree
const Renderer=preload("res://audio/pcm_renderer.gd")
var passed: int=0
var failed: int=0
func check(value: bool,message: String) -> void:
	if value: passed+=1
	else: failed+=1; push_error(message)
func _initialize() -> void:
	var item: Dictionary={"role":"melody","instrument":"keys","active":true,"song_id":"clair-de-lune"}
	var seconds: float=SongCatalog.step_seconds("clair-de-lune")
	for part: int in range(1,5):
		var first: Array=MusicScore.notes(item,part)
		var second: Array=MusicScore.notes(item,part+1)
		for n: Dictionary in first:
			if not n.get("tie_to_next",false): continue
			for follow: Dictionary in second:
				if not follow.get("tie_from_previous",false) or not MusicScore._same_source_note(n,follow): continue
				check(n.has("sustain_total_steps") and follow.has("sustain_total_steps"),"Source tie missing synthesis metadata")
				check(is_equal_approx(follow.sustain_elapsed_steps,n.duration),"Continuation did not retain elapsed note time")
				var left: Dictionary=n.duplicate(true)
				var right: Dictionary=follow.duplicate(true)
				left.step=0.0; right.step=0.0
				var left_frames: int=roundi(float(left.duration)*seconds*Renderer.SAMPLE_RATE)
				var right_frames: int=roundi(float(right.duration)*seconds*Renderer.SAMPLE_RATE)
				var split: PackedFloat32Array=Renderer.render_stem(item,[left],seconds,left_frames,false)
				split.append_array(Renderer.render_stem(item,[right],seconds,right_frames,false))
				var unsplit: Dictionary=left.duplicate(true)
				unsplit.duration=float(left.duration)+float(right.duration)
				unsplit.erase("sustain_total_steps");unsplit.erase("sustain_elapsed_steps")
				var continuous: PackedFloat32Array=Renderer.render_stem(item,[unsplit],seconds,left_frames+right_frames,false)
				var difference: float=0.0
				for index: int in continuous.size(): difference=maxf(difference,absf(continuous[index]-split[index]))
				check(difference<0.000001,"Split tie must equal continuous oscillator/envelope: "+str(difference))
	var final: Array=MusicScore.notes(item,5)
	check(final.filter(func(n: Dictionary): return n.get("tie_to_next",false)).all(func(n: Dictionary): return not n.has("sustain_total_steps")),"Excerpt ending must release instead of tying into missing music")
	print("SCORE_TIES_TESTS %d passed %d failed"%[passed,failed])
	quit(1 if failed else 0)
