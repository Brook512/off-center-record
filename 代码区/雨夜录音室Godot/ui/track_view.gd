class_name TrackView
extends Control
const Score = preload("res://core/music_score.gd")
const TRACK_SHADER_PATH: String = "res://shaders/music_tracks.gdshader"
const TEXELS_PER_STEP: int = 12
const MAX_VOICES: int = 16
var _tracks: Array = []
var _segment: int = 1
var _surface: ColorRect
var _material: ShaderMaterial = ShaderMaterial.new()
var _texture: ImageTexture
var _pending_texture: ImageTexture
var _pending_tracks: Array = []
var _song_id: String = "before_rain"
var _steps: int = 64
var _seconds: float = 8.0
var render_overflow_count: int = 0
var _range_cache: Dictionary = {}

func _init() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	# Load when instanced on the main thread: nested shader preloads during
	# threaded scene parsing leak a zero-reference placeholder in Godot 4.7.2.
	_material.shader = load(TRACK_SHADER_PATH)
	_surface = ColorRect.new()
	_surface.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_surface.material = _material
	_surface.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(_surface)
	resized.connect(_resize_surface)
	set_tracks([])

func _ready() -> void:
	_resize_surface()

func _resize_surface() -> void:
	_material.set_shader_parameter("resolution", Vector2(maxf(size.x, 2.0), maxf(size.y, 2.0)))

func set_tracks(value: Array) -> void:
	_tracks = value.duplicate(true)
	if not _tracks.is_empty():
		_song_id = str(_tracks[0].get("song_id", "before_rain"))
	_steps = SongCatalog.section_steps(_song_id, _segment)
	_seconds = SongCatalog.loop_seconds(_song_id, _segment)
	# Twelve samples per sixteenth preserve binary and triplet subdivisions.
	# Separate lanes retain actual overlapping pitches rather than fake chords.
	render_overflow_count=0
	var image: Image = Image.create(_steps*TEXELS_PER_STEP,7*MAX_VOICES,false,Image.FORMAT_RGBA8)
	image.fill(Color(0.0,0.0,0.0,0.0))
	var active: PackedFloat32Array = PackedFloat32Array()
	var kinds: PackedFloat32Array = PackedFloat32Array()
	var voices: PackedFloat32Array = PackedFloat32Array()
	var phrase_modes: PackedFloat32Array = PackedFloat32Array()
	var roles: Dictionary = {"melody":0.0,"drums":1.0,"bass":2.0,"chords":3.0,"keys":4.0,"synth":5.0}
	for row in 7:
		var track: Dictionary = _tracks[row] if row < _tracks.size() else {"active":false}
		active.append(1.0 if bool(track.get("active",false)) else 0.0)
		kinds.append(float(roles.get(track.get("role","keys"),4.0)))
		phrase_modes.append(1.0 if track.get("phrase_part","")=="lead" else 2.0 if track.get("phrase_part","")=="tail" else 0.0)
		if not bool(track.get("active",false)):
			voices.append(0.0)
			continue
		voices.append(float(_draw_track(image,track,row)))
	_texture = ImageTexture.create_from_image(image)
	_material.set_shader_parameter("note_data", _texture)
	_material.set_shader_parameter("active_rows", active)
	_material.set_shader_parameter("row_kinds", kinds)
	_material.set_shader_parameter("voice_counts",voices)
	_material.set_shader_parameter("phrase_modes",phrase_modes)
	var measures: Array=SongCatalog.bar_map(_song_id,_segment)
	_material.set_shader_parameter("phrase_boundary",float(measures.back().start_step)/float(_steps) if not measures.is_empty() else 1.0)
	_material.set_shader_parameter("texels_per_step",float(TEXELS_PER_STEP))
	_material.set_shader_parameter("row_count",float(maxi(1,_tracks.size())))
	_material.set_shader_parameter("step_count",float(_steps))
	var boundaries: PackedFloat32Array=PackedFloat32Array()
	for step: float in SongCatalog.bar_boundaries(_song_id,_segment):
		boundaries.append(step/float(_steps))
	_material.set_shader_parameter("bar_boundary_count",boundaries.size())
	boundaries.resize(65)
	_material.set_shader_parameter("bar_boundaries",boundaries)
	_material.set_shader_parameter("pulse_steps",float(SongCatalog.pulse_steps(_song_id)))

func _pitch_range(track: Dictionary) -> Vector2:
	var role: String=str(track.get("role","keys"))
	var key: String=_song_id+":"+str(_segment)+":"+role
	if _range_cache.has(key): return _range_cache[key]
	var all_notes: Array=[]
	var part: Dictionary=SongCatalog.score_section(_song_id,_segment)
	if not part.is_empty():
		if role=="melody": all_notes=part.get("melody",[])
		else:
			for pattern: Array in part.get("patterns",{}).get(role,[]): all_notes.append_array(pattern)
	else: all_notes=Score.notes(track,_segment)
	var low: float=127.0
	var high: float=0.0
	for note: Dictionary in all_notes:
		low=minf(low,float(note.pitch))
		high=maxf(high,float(note.pitch))
	if all_notes.is_empty(): low=48.0; high=84.0
	var span: float=maxf(18.0,high-low+8.0)
	var result: Vector2=Vector2((low+high-span)*.5,span)
	_range_cache[key]=result
	return result

func _draw_track(image: Image, track: Dictionary, row: int) -> int:
	var notes: Array=Score.notes(track,_segment)
	var events: Array=[]
	for note: Dictionary in notes:
		events.append({"note":note,"echo":false})
		if "delay" in track.get("effects",[]):
			var echo: Dictionary=note.duplicate()
			echo.step=float(note.step)+3.0
			events.append({"note":echo,"echo":true})
	events.sort_custom(func(a: Dictionary,b: Dictionary): return float(a.note.step)<float(b.note.step))
	var endings: PackedInt32Array=PackedInt32Array()
	endings.resize(MAX_VOICES)
	var used: int=0
	var range_value: Vector2=_pitch_range(track)
	for event: Dictionary in events:
		var note: Dictionary=event.note
		var first: int=maxi(0,roundi(float(note.step)*TEXELS_PER_STEP))
		var last: int=mini(image.get_width(),maxi(first+1,roundi((float(note.step)+float(note.duration))*TEXELS_PER_STEP)))
		if first>=last: continue
		var voice: int=-1
		for lane: int in range(MAX_VOICES):
			if endings[lane]<=first:
				voice=lane
				break
		if voice<0:
			render_overflow_count+=1
			push_error("Note display exceeds %d simultaneous voices: %s/%d/%s"%[MAX_VOICES,_song_id,_segment,track.get("role","")])
			continue
		endings[voice]=last
		used=maxi(used,voice+1)
		var pitch: float=clampf((float(note.pitch)-range_value.x)/range_value.y,0.0,1.0)
		for cell: int in range(first,last):
			image.set_pixel(cell,row*MAX_VOICES+voice,Color(pitch,1.0 if cell==first else 0.0,0.0,.28 if event.echo else 1.0))
	return used

func set_segment(value: int) -> void:
	if _segment != value:
		_segment = value
		# The studio sets segment before tracks on a freshly created view.
		# Its temporary legacy/default song has only four sections.
		if not _tracks.is_empty(): set_tracks(_tracks)

func set_selected(value: int) -> void:
	_material.set_shader_parameter("selected", float(value))

func set_pending_tracks(value: Array) -> void:
	_pending_tracks = value.duplicate(true)
	var pending_image: Image = Image.create(_steps*TEXELS_PER_STEP,7*MAX_VOICES,false,Image.FORMAT_RGBA8)
	pending_image.fill(Color(0,0,0,0))
	var changed: PackedFloat32Array = PackedFloat32Array()
	var kinds: PackedFloat32Array = PackedFloat32Array()
	var voices: PackedFloat32Array = PackedFloat32Array()
	for row: int in range(7):
		var desired: Dictionary = value[row] if row < value.size() else {}
		var audible: Dictionary = _tracks[row] if row < _tracks.size() else {}
		var differs: bool = not value.is_empty() and desired != audible
		changed.append(1.0 if differs else 0.0)
		kinds.append(1.0 if desired.get("role","")=="drums" else 0.0)
		if not differs or not desired.get("active",false):
			voices.append(0.0)
			continue
		voices.append(float(_draw_track(pending_image,desired,row)))
	_pending_texture = ImageTexture.create_from_image(pending_image)
	_material.set_shader_parameter("pending_note_data",_pending_texture)
	_material.set_shader_parameter("pending_rows",changed)
	_material.set_shader_parameter("pending_drums",kinds)
	_material.set_shader_parameter("pending_voice_counts",voices)
	_material.set_shader_parameter("pending_motion",0.0 if GameSettings.get_value("accessibility","reduced_motion",false) else 1.0)

func set_playhead(seconds: float, playing: bool = true) -> void:
	_material.set_shader_parameter("playhead", fposmod(seconds,_seconds)/_seconds)
	_material.set_shader_parameter("playing", 1.0 if playing else 0.0)
