extends Control

const TITLES: Array[String]=["序曲","雨中的漫步","窗边的回声","最后一盏灯"]
const ROLE_NAMES: Dictionary={"melody":"主旋律","drums":"鼓组","bass":"贝斯","chords":"和弦","keys":"稀疏键盘","synth":"合成氛围"}
const ROLE_ICONS: Dictionary={"melody":"keys","drums":"drums","bass":"bass","chords":"guitar","keys":"keys","synth":"synth"}
var run: ArrangementRun
var audio: StudioAudio
var view: TrackView
var content: Control
var modal: Control
var toast_label: Label
var selected: int=4
var selected_card: String=""
var recording: bool=false
var music_signature: String=""
var replay_index: int=0
var replay_elapsed: float=0.0
var replaying: bool=false
var replay_finished: bool=false
var replay_preparing: bool=false
var paused_audio: bool=false
var pending_label: Label
var pending_progress: ProgressBar
var tutorial_stage: int=0
var coach_text: Label
var coach_outlines: Array[Panel]=[]
var reel_nodes: Array[TextureRect]=[]
var environment: Control
var application_focused: bool=true
var heard_roles: Dictionary={}
var audio_refresh_queued: bool=false
var last_presented_revision: int=-1
var has_heard_audio: bool=false
var last_auditioned_revision: int=-1

func _ready() -> void:
	run=App.run
	if run==null:
		run=ArrangementRun.new()
		App.run=run
	audio=StudioAudio.new()
	add_child(audio)
	audio.edit_queued.connect(_on_edit_queued)
	audio.edit_applied.connect(_on_edit_applied)
	# The settings service controls the Master bus; keep this player at unity gain.
	audio.set_volume(1.0)
	replaying=not App.replay_work.is_empty()
	if replaying:
		run=ArrangementRun.new()
		if App.replay_work.get("run") is Dictionary:
			run.from_dict(App.replay_work.run)
		else:
			run.new_run(1,false,"before_rain")
		_load_replay_part()
	selected=1
	StudioUI.set_song_skin(run.song_id)
	StudioUI.setup(self)
	if not run.legacy_mode:
		var old_background: Node=get_node_or_null("SceneBackground")
		if old_background!=null: old_background.queue_free()
		environment=AlbumEnvironment.create(self,run.song_id)
		move_child(environment,0)
	_render()
	StudioUI.animate_in(content)
	if replaying:
		_begin_replay.call_deferred()
	if not replaying and (run.awaiting_growth or run.ended):
		_show_result.call_deferred()
	if "--capture" in OS.get_cmdline_user_args() or "--capture-exit" in OS.get_cmdline_user_args():
		_qa_capture.call_deferred()

func _process(_delta: float) -> void:
	if is_instance_valid(environment) and environment.has_method("set_suspended"):
		environment.set_suspended(is_instance_valid(modal) or not application_focused)
	for reel: TextureRect in reel_nodes:
		if is_instance_valid(reel) and not GameSettings.get_value("accessibility","reduced_motion",false):
			reel.rotation=audio.current_time*1.6 if audio.is_playing and not audio.is_start_pending else reel.rotation
	if is_instance_valid(view):
		view.set_playhead(audio.current_time,audio.is_playing)
	if not run.legacy_mode and not replaying:
		_update_transport_widgets()
		if audio.is_playing and not audio.has_pending_edit and last_auditioned_revision!=audio.applied_revision:
			heard_roles.clear()
			for track: Dictionary in audio.applied_tracks:
				if track.get("active",false) and track.get("role","")!="melody":
					heard_roles[str(track.role)]=true
			last_auditioned_revision=audio.applied_revision
			_queue_audio_refresh()
		var alpha: float=1.0 if GameSettings.get_value("accessibility","reduced_motion",false) else .65+.25*sin(Time.get_ticks_msec()*.003)
		for outline: Panel in coach_outlines:
			if is_instance_valid(outline): outline.modulate.a=alpha
		if audio_refresh_queued and not _interaction_held():
			_refresh_audio_presentation.call_deferred()
	if replaying and not replay_preparing and audio.is_sequence_active:
		if audio.sequence_index!=replay_index:
			replay_index=audio.sequence_index
			_load_replay_part()
			_render()
		if audio.is_sequence_finished and not replay_finished:
			replay_finished=true
			_toast("整首作品回放完成 · 得分没有改变")
			_render()

func _on_edit_queued(_revision: int) -> void:
	if not run.legacy_mode and not replaying: _queue_audio_refresh()

func _on_edit_applied(revision: int,_tracks: Array) -> void:
	if run.legacy_mode or replaying: return
	if has_heard_audio and audio.is_playing and revision!=last_presented_revision:
		StudioUI.cue("apply")
	last_presented_revision=revision
	_queue_audio_refresh()

func _queue_audio_refresh() -> void:
	if audio_refresh_queued: return
	audio_refresh_queued=true
	_refresh_audio_presentation.call_deferred()

func _refresh_audio_presentation() -> void:
	if not audio_refresh_queued or not is_inside_tree(): return
	if _interaction_held():
		# Keep the pressed card alive through a beat-boundary update.
		if is_instance_valid(view):
			view.set_tracks(_audible_tracks())
			view.set_pending_tracks(run.tracks if audio.has_pending_edit else [])
		return
	audio_refresh_queued=false
	if is_inside_tree() and not run.legacy_mode and not replaying:
		_render()

func _interaction_held() -> bool:
	return Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) or Input.is_action_pressed("ui_accept")

func _sync_audio_targets() -> void:
	if replaying: return
	var signature: String=JSON.stringify([run.song_id,run.segment,run.tracks])
	if signature==music_signature: return
	music_signature=signature
	audio.set_song(run.song_id)
	audio.set_segment(run.segment)
	audio.set_tracks(run.tracks)

func _audible_tracks() -> Array:
	if replaying or run.legacy_mode: return run.tracks
	if not audio.has_pending_edit: return run.tracks
	var result: Array=audio.applied_tracks.duplicate(true)
	while result.size()<run.tracks.size():
		result.append({"active":false,"song_id":run.song_id,"role":"keys","effects":[]})
	return result

func _update_transport_widgets() -> void:
	if not is_instance_valid(pending_label): return
	var pending: bool=audio.has_pending_edit
	if audio.is_playing: has_heard_audio=true
	pending_label.text="准备音色…" if audio.is_edit_preparing else "下一小节接入 · %.1f 秒"%audio.pending_remaining_seconds if pending else ""
	pending_label.modulate=StudioUI.GOLD if pending else StudioUI.CREAM
	if is_instance_valid(pending_progress):
		pending_progress.visible=pending
		var bar_seconds: float=SongCatalog.bar_steps(run.song_id)*SongCatalog.step_seconds(run.song_id)
		pending_progress.value=0.0 if audio.is_edit_preparing else clampf(1.0-audio.pending_remaining_seconds/bar_seconds,0.0,1.0)
	var record: Button=content.get_node_or_null("RecordButton")
	if is_instance_valid(record):
		record.disabled=recording or pending or (not run.ended and not run.awaiting_growth and run.used()==0)
		record.tooltip_text="等待音色准备与节拍对齐后录制" if pending else "把听到的这一段录进唱片"

func _load_replay_part() -> void:
	var part: Dictionary=App.replay_work.history[replay_index]
	run.segment=int(part.segment)
	run.tracks=part.tracks.duplicate(true)
	run.score=int(App.replay_work.score)
	run.target=int(App.replay_work.target)
	run.q=maxi(6,run.used()) if run.legacy_mode else run.tracks.size()-1
	music_signature=""

func _begin_replay() -> void:
	if replay_preparing: return
	replay_preparing=true
	replay_finished=false
	replay_index=0
	_load_replay_part()
	_render()
	var okay: bool=await audio.play_sequence(App.replay_work.history,run.song_id)
	if not is_inside_tree(): return
	replay_preparing=false
	if not okay:
		replay_finished=true
		_toast("无法准备完整回放，请返回唱片架重试。")
	_render()

func _render() -> void:
	if not run.legacy_mode:
		_render_paper()
		return
	if is_instance_valid(content):
		remove_child(content)
		content.queue_free()
	content=Control.new()
	content.mouse_filter=Control.MOUSE_FILTER_PASS
	add_child(content)
	content.size=Vector2(1920,1080)
	StudioUI.label(content,"♫  雨夜录音室",Rect2(65,35,560,70),38)
	StudioUI.label(content,"RAINY NIGHT RECORDS",Rect2(72,99,550,27),15,StudioUI.GOLD)
	StudioUI.label(content,"%02d / 04    %s" % [run.segment,TITLES[run.segment-1]],Rect2(660,49,580,60),28)
	StudioUI.label(content,"金币  %d" % run.coins,Rect2(1250,55,180,50),25,StudioUI.GOLD)
	StudioUI.label(content,"容量  %d / %d" % [run.used(),run.q],Rect2(1450,55,230,50),25,StudioUI.MINT)
	StudioUI.button(content,"♫" if audio.is_playing else "♪",Rect2(1700,52,60,53),_toggle_audio)
	StudioUI.button(content,"Ⅱ",Rect2(1774,52,60,53),_pause)
	StudioUI.frame(content,Rect2(48,145,254,625))
	StudioUI.label(content,"音源收藏",Rect2(68,159,220,50),24)
	for index: int in range(run.instruments.size()):
		var device: Dictionary=run.instruments[index]
		var y: float=221+index*96
		var b: Button=StudioUI.button(content,"",Rect2(61,y,229,88),func(): _edit(func(): return run.set_instrument(str(device.id),selected)),"instrument-tile")
		b.tooltip_text=str(device.get("desc",""))
		StudioUI.image(b,str(device.id),Rect2(10,13,67,62))
		StudioUI.label(b,str(device.name),Rect2(85,12,140,35),20)
		StudioUI.label(b,"点击切换音源",Rect2(85,48,140,24),13,StudioUI.MUTED)
	StudioUI.label(content,"基础音源始终可用",Rect2(78,714,214,35),16,StudioUI.MUTED)
	StudioUI.frame(content,Rect2(326,145,1164,625))
	StudioUI.label(content,"雨落之前  ·  "+TITLES[run.segment-1],Rect2(350,163,700,60),29)
	StudioUI.label(content,"120 BPM   /   4:4   /   C MINOR",Rect2(1110,175,350,35),16,StudioUI.MUTED)
	StudioUI.label(content,"声部 / 音源",Rect2(350,238,170,34),16,StudioUI.MUTED)
	for bar: int in range(4):
		StudioUI.label(content,"%02d" % (bar+1),Rect2(530+bar*220,238,120,34),17,StudioUI.MUTED)
	StudioUI.label(content,"FX",Rect2(1420,238,50,34),16,StudioUI.MUTED)
	view=TrackView.new()
	content.add_child(view)
	StudioUI.rect(view,Rect2(520,280,880,448))
	view.set_tracks(run.tracks)
	view.set_segment(run.segment)
	view.set_selected(selected)
	for row: int in range(7):
		var track: Dictionary=run.tracks[row]
		var y: float=280+row*64
		var name_text: String="主旋律" if row==0 else str(ROLE_NAMES.get(track.role,"伴奏")) if track.active else "伴奏 "+str(row)
		var header: Button=StudioUI.button(content,"",Rect2(348,y,166,62),func(): _select_row(row))
		if track.active:
			StudioUI.image(header,str(track.instrument),Rect2(7,10,40,40))
		else:
			StudioUI.label(header,"＋",Rect2(8,7,40,45),25,StudioUI.MUTED)
		StudioUI.label(header,name_text,Rect2(53,5,110,29),18)
		StudioUI.label(header,"固定 · 不占容量" if row==0 else "已接入" if track.active else "未配置",Rect2(53,32,110,23),12,StudioUI.MUTED)
		var target: Button=StudioUI.button(content,"" if track.active else "＋  放置乐句",Rect2(520,y,880,64),func(): _select_row(row),"",18)
		target.add_theme_stylebox_override("normal",StudioUI.flat(Color(0,0,0,0),Color(0.6,0.5,0.7,0.08)))
		target.add_theme_stylebox_override("hover",StudioUI.flat(Color(0.7,0.7,0.9,0.09),StudioUI.GOLD))
		target.add_theme_color_override("font_color",StudioUI.MUTED)
		if not selected_card.is_empty() and row>0:
			target.add_theme_stylebox_override("normal",StudioUI.flat(Color(0.6,0.9,0.7,0.06),Color(0.6,0.9,0.7,0.4)))
		for fx_index: int in range(track.effects.size()):
			var effect: String=str(track.effects[fx_index])
			var fx: Button=StudioUI.button(content,"",Rect2(1405+(fx_index%2)*30,y+9+(fx_index/2)*25,30,30),func(): _edit(func(): return run.toggle_effect(effect,row)))
			StudioUI.image(fx,effect,Rect2(3,3,24,24))
	StudioUI.label(content,"点击声部编辑  ·  点击已用卡牌撤回" if selected_card.is_empty() else "请选择放置乐句的声部",Rect2(350,734,940,27),15,StudioUI.MUTED)
	_build_right()
	_build_hand()
	StudioUI.label(content,"OFF-CENTER RECORD    /    GODOT NATIVE",Rect2(64,1037,800,28),14,StudioUI.MUTED)
	StudioUI.label(content,"自动保存 · "+("作品回放" if replaying else "四段编曲"),Rect2(1530,1037,330,28),16,StudioUI.MUTED)
	var signature: String=JSON.stringify([run.segment,run.tracks])
	if signature!=music_signature and not replaying:
		audio.set_segment(run.segment)
		audio.set_tracks(run.tracks)
		music_signature=signature
	if is_instance_valid(modal):
		move_child(modal,get_child_count()-1)

func _build_right() -> void:
	StudioUI.frame(content,Rect2(1512,145,360,239))
	StudioUI.label(content,"唱片进度",Rect2(1534,160,310,45),24)
	StudioUI.label(content,"已得分",Rect2(1534,215,150,30),16,StudioUI.MUTED)
	StudioUI.label(content,"%04d" % run.score,Rect2(1534,248,210,58),39,StudioUI.GOLD)
	StudioUI.label(content,"目标 %d" % run.target,Rect2(1745,258,110,35),17,StudioUI.MUTED)
	if not replaying:
		var preview: Dictionary=run.preview()
		StudioUI.label(content,"本段预计  +"+str(preview.score),Rect2(1534,324,310,39),23,StudioUI.MINT)
	StudioUI.frame(content,Rect2(1512,402,360,230))
	StudioUI.label(content,"效果器",Rect2(1534,414,310,45),24)
	for i: int in range(run.effects.size()):
		var effect: Dictionary=run.effects[i]
		var b: Button=StudioUI.button(content,"",Rect2(1530+(i%2)*164,470+floori(i/2.0)*48,154,43),func(): _edit(func(): return run.toggle_effect(str(effect.id),selected)),"effect-tile")
		StudioUI.image(b,str(effect.id),Rect2(10,8,29,27))
		StudioUI.label(b,str(effect.name),Rect2(48,4,100,35),19)
		for track: Dictionary in run.tracks:
			if track.active and effect.id in track.effects:
				StudioUI.label(b,"•",Rect2(130,2,20,23),20,StudioUI.MINT)
	StudioUI.label(content,"声部与效果器共用 Q 容量",Rect2(1535,645,330,32),16,StudioUI.MUTED)
	StudioUI.button(content,"返回唱片架" if replaying else "查看作品" if run.ended else "段间成长" if run.awaiting_growth else "●  录制本段",Rect2(1520,690,345,65),func():
		if replaying:
			App.show_library()
		else:
			_record.call_deferred(),"record-button",25)
	StudioUI.label(content,"让这一刻，留在唱片里。",Rect2(1534,765,330,32),16,StudioUI.MUTED)

func _build_hand() -> void:
	StudioUI.label(content,"本段乐句   /   未用留手 · 已用弃置",Rect2(72,809,1300,35),19)
	StudioUI.image(content,"card-back",Rect2(85,859,110,158))
	StudioUI.button(content,"抽牌堆  "+str(run.deck.size()),Rect2(58,982,176,42),func(): _pile(false),"",17)
	StudioUI.image(content,"card-back",Rect2(1724,859,110,158))
	StudioUI.button(content,"弃牌堆  "+str(run.discard.size()),Rect2(1696,982,176,42),func(): _pile(true),"",17)
	if replaying:
		StudioUI.label(content,"正在回放完整作品 · 只播放，不改编配与得分",Rect2(410,895,1150,75),27,StudioUI.MINT)
		return
	for i: int in range(run.hand.size()):
		_make_card(run.hand[i],i)

func _make_card(card: Dictionary,index: int) -> void:
	var x: float=425+index*206
	var row: int=run.assigned_row(str(card.id))
	if row>0:
		var b: Button=StudioUI.button(content,"♫\n已编配\n"+str(card.name),Rect2(x,852,178,176),func(): _edit(func(): return run.remove_track(row)),"",20)
		b.modulate=Color(0.77,0.71,0.8,0.65)
		return
	var viewport: SubViewport=SubViewport.new()
	viewport.size=Vector2i(178,210)
	viewport.transparent_bg=true
	viewport.render_target_update_mode=SubViewport.UPDATE_ONCE
	content.add_child(viewport)
	var front: Control=Control.new()
	front.size=Vector2(178,210)
	front.theme=theme
	viewport.add_child(front)
	StudioUI.image(front,"card-face",Rect2(0,0,178,210))
	StudioUI.image(front,str(ROLE_ICONS.get(card.role,"keys")),Rect2(28,18,124,92))
	StudioUI.label(front,str(card.name),Rect2(15,124,155,35),21,Color("392d40"))
	StudioUI.label(front,str(ROLE_NAMES.get(card.role,""))+" · 1 格",Rect2(15,163,155,28),14,Color("6b526b"))
	var visual: TextureRect=TextureRect.new()
	visual.texture=viewport.get_texture()
	visual.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	var mat: ShaderMaterial=ShaderMaterial.new()
	mat.shader=load("res://shaders/card_tilt.gdshader")
	mat.set_shader_parameter("back_texture",StudioUI.tex("card-back"))
	visual.material=mat
	content.add_child(visual)
	StudioUI.rect(visual,Rect2(x,836,178,210))
	visual.mouse_filter=Control.MOUSE_FILTER_IGNORE
	var click: Button=StudioUI.button(content,"",Rect2(x,858,178,170),func(): selected_card=str(card.id); _render())
	for state: String in ["normal","hover","pressed"]:
		click.add_theme_stylebox_override(state,StudioUI.flat(Color(0,0,0,0),Color(0,0,0,0)))
	click.mouse_entered.connect(func(): if not bool(GameSettings.get_value("accessibility","reduced_motion",false)): create_tween().tween_property(visual,"position:y",826.0,0.15))
	click.mouse_exited.connect(func(): mat.set_shader_parameter("tilt_x",0.0); mat.set_shader_parameter("tilt_y",0.0); create_tween().tween_property(visual,"position:y",836.0,0.15))
	click.gui_input.connect(func(event: InputEvent):
		if event is InputEventMouseMotion and not bool(GameSettings.get_value("accessibility","reduced_motion",false)):
			mat.set_shader_parameter("tilt_x",(event.position.x/178.0-0.5)*0.6)
			mat.set_shader_parameter("tilt_y",(event.position.y/170.0-0.5)*0.4))
	StudioUI.button(content,"↻",Rect2(x,840,36,28),func():
		var target: float=PI if float(mat.get_shader_parameter("flip_y"))<1.0 else 0.0
		create_tween().tween_method(func(value: float): mat.set_shader_parameter("flip_y",value),float(mat.get_shader_parameter("flip_y")),target,0.01 if bool(GameSettings.get_value("accessibility","reduced_motion",false)) else 0.35),"",15)
	StudioUI.button(content,"留" if not card.held else "已留",Rect2(x+42,840,62,28),func(): _edit(func(): return run.toggle_hold(str(card.id))),"",14)
	StudioUI.button(content,"弃" if not card.discard else "已弃",Rect2(x+112,840,62,28),func(): _edit(func(): return run.toggle_discard(str(card.id))),"",14)

func _select_row(row: int) -> void:
	if replaying or recording:
		return
	if selected_card.is_empty():
		selected=row
		_render()
	else:
		var error: String=run.place(selected_card,row)
		if error.is_empty():
			selected_card=""
			selected=row
		_edit(func(): return error)

func _edit(action: Callable) -> void:
	if replaying or recording:
		return
	var error: String=action.call()
	if not error.is_empty():
		_toast(error)
		return
	App.save_run()
	_render()

func _toggle_audio() -> void:
	_trace_ui("toggle.begin")
	if replay_preparing: return
	paused_audio=false
	if replaying and replay_finished:
		_begin_replay.call_deferred()
		return
	elif audio.is_playing or audio.is_start_pending:
		audio.stop()
	else:
		audio.start()
	_trace_ui("toggle.transport_returned")
	_render()
	_trace_ui("toggle.render_returned")

func _trace_ui(stage: String) -> void:
	if OS.get_environment("RAINY_AUDIO_TRACE")=="1":
		print("UI_TRACE ",get_instance_id()," ",stage)

func _record() -> void:
	if recording or replaying:
		return
	if audio.has_pending_edit:
		StudioUI.cue("error")
		_toast("先听到新编配，再录下这一段。")
		return
	if run.ended or run.awaiting_growth:
		_show_result()
		return
	var result: Dictionary=run.submit()
	if not result.get("ok",false):
		_toast(str(result.get("error","录制失败")))
		return
	var saved: bool=App.save_run()
	# Persist the finished work before the recording animation can be interrupted.
	if run.ended:
		App.archive_run()
	recording=true
	StudioUI.cue("record")
	tutorial_stage=4 if tutorial_stage>0 else 0
	var d: Dictionary=ArtUI.modal(self,"本段已录下",470,1060)
	modal=d.overlay
	ArtUI.icon(d.panel,"record",Rect2(100,155,155,155))
	ArtUI.phase_strip(d.panel,mini(run.history.size()+1,run.section_count()),Rect2(320,165,620,95),run.ended)
	ArtUI.label(d.panel,"%02d / %02d"%[run.history.size(),run.section_count()],Rect2(360,280,250,65),39,StudioUI.GOLD)
	ArtUI.icon(d.panel,"save" if saved else "warning",Rect2(665,285,55,55))
	ArtUI.label(d.panel,"已保存" if saved else "保存待重试",Rect2(730,284,235,60),29,StudioUI.MINT if saved else StudioUI.GOLD)
	audio.start()
	await get_tree().create_timer(1.2).timeout
	if not is_inside_tree():
		return
	modal.queue_free()
	modal=null
	recording=false
	_render()
	_show_result()

func _show_result() -> void:
	audio.stop()
	paused_audio=false
	if is_instance_valid(modal):
		modal.queue_free()
	if run.is_session() and not run.ended:
		modal=CommissionUI.workshop(self,run,_grow)
		return
	if run.ended and not run.legacy_mode:
		var archived: bool=App.archive_run()
		modal=ArtUI.result(self,run,archived,_show_result)
		return
	if not run.ended and not run.legacy_mode:
		_free_growth()
		return
	var d: Dictionary=StudioUI.modal(self,"这张唱片，属于这个雨夜" if run.ended else "这一段，值得留下",630)
	modal=d.overlay
	var p: Panel=d.panel
	StudioUI.label(p,("委托印章   %d / %d" if run.is_session() else "累计得分   %d / %d") % [run.score,run.target],Rect2(45,115,830,80),38,StudioUI.GOLD)
	if run.ended:
		var archived: bool=App.archive_run()
		if not archived:
			StudioUI.label(p,"收藏暂未写入磁盘，当前录音仍在。请重试。",Rect2(45,210,830,90),25,StudioUI.GOLD).autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
			StudioUI.button(p,"重试收藏",Rect2(70,355,370,80),_show_result).name="RetryArchiveButton"
			StudioUI.button(p,"保留录音，返回菜单",Rect2(480,355,370,80),func(): App.show_menu())
			return
		StudioUI.label(p,("委托完成 · 作品已收藏" if run.is_session() else "整首录制成功") if run.score>=run.target else "%d 段已完成，下次尝试新的编配" % run.section_count(),Rect2(45,210,830,60),27,StudioUI.MINT)
		StudioUI.button(p,"前往唱片架回放",Rect2(70,355,370,80),func(): App.show_library())
		StudioUI.button(p,"新的一张唱片",Rect2(480,355,370,80),func():
			if run.is_session(): App.show_menu()
			else: App.start_run(false,run.song_id))
		StudioUI.button(p,"保存并返回主菜单",Rect2(280,500,360,60),func(): App.show_menu())
	else:
		StudioUI.label(p,"已用牌弃置，未用牌保留。选一种成长进入下一段。",Rect2(45,210,840,55),21,StudioUI.MUTED)
		for i: int in range(run.available_growth.size()):
			var growth: Dictionary=run.available_growth[i]
			var width: float=840.0 / float(run.available_growth.size())
			var b: Button=StudioUI.button(p,str(growth.name)+("\n\n"+str(growth.desc) if run.legacy_mode else ""),Rect2(40+i*width,320,width-18,180 if run.legacy_mode else 90),func(): _grow(str(growth.id)),"",19 if run.legacy_mode else 25)
			b.tooltip_text=str(growth.desc)
			if not run.legacy_mode:
				var detail: Label=StudioUI.label(p,str(growth.desc),Rect2(45+i*width,420,width-28,120),19,StudioUI.MUTED)
				detail.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART

func _free_growth() -> void:
	var d: Dictionary=ArtUI.modal(self,"整备 · 选一项",840,1380)
	modal=d.overlay
	ArtUI.icon(d.panel,"save",Rect2(480,111,42,42))
	ArtUI.label(d.panel,"%02d / %02d  ·  录音已保存"%[run.history.size(),run.section_count()],Rect2(535,108,430,50),26)
	var offers: Array=run.growth_options()
	var width: float=580 if offers.size()>1 else 700
	var start: float=(1380.0-(width+40)*offers.size()+40)*.5
	for index: int in range(offers.size()):
		var offer: Dictionary=offers[index]
		var id: String=str(offer.id)
		var box: Rect2=Rect2(start+index*(width+40),190,width,545)
		var panel: Panel=ArtUI.panel(d.panel,box)
		panel.mouse_filter=Control.MOUSE_FILTER_IGNORE
		ArtUI.paper_title(panel,str(offer.name),Rect2(20,15,width-40,65),30)
		if id=="keys":
			ArtUI.image(panel,"devices/keys-module.png",Rect2(95,100,width-190,170))
			var phrases: Array=run.phrases.filter(func(card: Dictionary): return card.instrument=="keys")
			for i: int in range(phrases.size()):
				ArtUI.phrase_card(panel,phrases[i],run.song_id,mini(run.segment+1,run.section_count()),Rect2(55+i*119,292,110,145))
		elif id=="capacity":
			ArtUI.image(panel,"devices/patchbay-three.png",Rect2(90,100,width-180,200))
			ArtUI.icon(panel,"slots",Rect2(115,322,120,95))
			ArtUI.label(panel,"%d  →  3"%run.q,Rect2(270,333,200,75),44,StudioUI.MINT)
		elif id in ["space","sync"]:
			ArtUI.image(panel,"decor/focus-stamp-tool.png",Rect2(width*.5-110,105,220,250))
			ArtUI.icon(panel,"reverb" if id=="space" else "drums",Rect2(width*.5-70,232,140,110))
			ArtUI.paper_title(panel,"留出空隙" if id=="space" else "错开正拍",Rect2(120,365,width-240,60),28)
		else:
			ArtUI.image(panel,"devices/record-disc.png",Rect2(width*.5-130,110,260,260))
			ArtUI.icon(panel,"play",Rect2(width*.5-45,195,90,90))
		var description: String={"keys":"解锁四张乐句","capacity":"多一条伴奏轨道","space":"留白越多，额外得分越高","sync":"错拍越多，额外得分越高","continue":"保留未用牌，补齐五张"}.get(id,str(offer.desc))
		ArtUI.label(panel,description,Rect2(35,465,width-70,55),24)
		var choice: Button=ArtUI.hit(d.panel,box,func(): _grow(id),str(offer.desc))
		choice.name="FreeGrowth_"+id
		ArtUI.bind_feedback(choice,panel)
	ArtUI.label(d.panel,"选择后进入下一段",Rect2(390,755,600,45),23,StudioUI.MUTED)

func _grow(type: String) -> void:
	if replaying or recording:
		return
	var error: String=run.choose_growth(type)
	if not error.is_empty():
		_toast(error)
		return
	if not run.legacy_mode and not run.demo_mode and run.segment==2:
		_complete_guide()
	StudioUI.cue("growth")
	modal.queue_free()
	modal=null
	selected=1
	App.save_run()
	_render()

func _pause() -> void:
	if recording or is_instance_valid(modal): return
	paused_audio=audio.is_playing or audio.is_start_pending or (replaying and replay_preparing)
	audio.stop()
	var d: Dictionary=ArtUI.modal(self,"歇一会儿",560,1180)
	modal=d.overlay
	ArtUI.button(d.panel,"play",Rect2(80,175,300,260),_resume,"继续编配","继续").name="ResumeButton"
	ArtUI.button(d.panel,"settings",Rect2(440,175,300,260),func():
		modal.queue_free()
		modal=StudioUI.settings(self,func(): _resume()),"调整音量与表现","设置").name="PauseSettingsButton"
	ArtUI.button(d.panel,"home",Rect2(800,175,300,260),func(): App.show_menu(),"保存编配并返回店门","首页").name="PauseHomeButton"
	ArtUI.icon(d.panel,"save",Rect2(440,470,42,42))
	ArtUI.label(d.panel,"编配自动保存",Rect2(495,469,250,45),23,StudioUI.MUTED)

func _resume() -> void:
	if is_instance_valid(modal):
		modal.queue_free()
	modal=null
	var should_resume: bool=paused_audio
	paused_audio=false
	if should_resume:
		audio.start()
	_render()

func _pile(discarded: bool) -> void:
	if replaying or is_instance_valid(modal): return
	paused_audio=false
	var cards: Array=(run.discard if discarded else run.deck).duplicate(true)
	# Reading the pile never reveals or modifies the hidden draw order.
	cards.sort_custom(func(a: Dictionary,b: Dictionary): return str(a.name)<str(b.name))
	var d: Dictionary=ArtUI.modal(self,"弃牌堆" if discarded else "抽牌堆",940,1510)
	modal=d.overlay
	ArtUI.icon(d.panel,"return_hand" if discarded else "library",Rect2(70,35,80,80))
	ArtUI.paper_title(d.panel,str(cards.size()),Rect2(1300,40,115,65),33)
	if cards.is_empty():
		ArtUI.image(d.panel,"components/deck-tray.png",Rect2(500,200,510,475),false)
		ArtUI.icon(d.panel,"return_hand",Rect2(675,325,160,160)).modulate=Color(.55,.55,.57)
		ArtUI.label(d.panel,"还没有弃牌" if discarded else "抽牌堆已空",Rect2(505,700,500,60),30)
	else:
		var scroll: ScrollContainer=ScrollContainer.new()
		scroll.name="PileScroll"
		scroll.horizontal_scroll_mode=ScrollContainer.SCROLL_MODE_DISABLED
		d.panel.add_child(scroll); StudioUI.rect(scroll,Rect2(80,150,1350,635))
		var grid: GridContainer=GridContainer.new()
		grid.columns=5
		grid.add_theme_constant_override("h_separation",30)
		grid.add_theme_constant_override("v_separation",24)
		scroll.add_child(grid)
		for card: Dictionary in cards:
			var item: Control=Control.new()
			item.name="PileCard_"+str(card.id).replace("-","_")
			item.custom_minimum_size=Vector2(235,290)
			item.mouse_filter=Control.MOUSE_FILTER_STOP
			item.tooltip_text=str(card.get("desc",""))
			grid.add_child(item)
			ArtUI.phrase_card(item,card,run.song_id,run.segment,Rect2(0,0,235,290))
	ArtUI.label(d.panel,"只读 · 不改变牌堆",Rect2(200,815,430,50),23,StudioUI.MUTED)
	ArtUI.button(d.panel,"back",Rect2(855,805,440,90),func(): modal.queue_free(); modal=null,"返回录音","返回").name="ClosePileButton"

func _device_details(instrument: String) -> void:
	if recording or is_instance_valid(modal): return
	paused_audio=false
	var device: Dictionary={}
	for item: Dictionary in run.instruments:
		if str(item.id)==instrument: device=item; break
	if device.is_empty(): return
	var audible: Array=_audible_tracks()
	var active: bool=audible.any(func(t: Dictionary): return t.get("active",false) and t.get("role")==instrument)
	var owned: bool=active if replaying else instrument in run.owned_instruments
	var pending: bool=owned and audio.has_pending_edit and run.tracks.filter(func(t: Dictionary): return t.get("active",false) and t.get("role")==instrument)!=audible.filter(func(t: Dictionary): return t.get("active",false) and t.get("role")==instrument)
	var d: Dictionary=ArtUI.modal(self,str(device.name),830,1660)
	modal=d.overlay
	var module: TextureRect=ArtUI.image(d.panel,"devices/"+instrument.replace("drums","drum")+"-module.png",Rect2(65,255,410,265))
	if not owned: module.modulate=Color(.48,.49,.52)
	ArtUI.icon(d.panel,"clock" if pending else "music" if active else instrument if owned else "lock",Rect2(210,140,100,100))
	ArtUI.paper_title(d.panel,"下一小节接入" if pending else "已接入" if active else "牌池已解锁" if owned else "尚未解锁",Rect2(75,565,395,70),30)
	ArtUI.label(d.panel,"对应四张乐句" if owned else "段间获得后解锁",Rect2(680,155,700,60),29)
	var phrases: Array=run.phrases.filter(func(card: Dictionary): return str(card.instrument)==instrument)
	for index: int in range(phrases.size()):
		var card: Control=ArtUI.phrase_card(d.panel,phrases[index],run.song_id,run.segment,Rect2(560+index*250,260,225,340))
		card.name="DevicePhrase_"+str(phrases[index].key)
		if not owned: ArtUI.icon(card,"lock",Rect2(165,20,40,40))
	ArtUI.label(d.panel,"选对应乐句，设备自动接入。" if owned else "电钢琴 · 段间整备解锁",Rect2(565,635,980,52),24,StudioUI.MUTED)
	ArtUI.button(d.panel,"back",Rect2(665,725,330,80),func(): modal.queue_free(); modal=null,"返回录音","返回").name="CloseDeviceDetailsButton"

func _toast(value: String) -> void:
	if is_instance_valid(toast_label):
		toast_label.queue_free()
	toast_label=StudioUI.label(self,value,Rect2(410,766,1080,58),21,StudioUI.GOLD)
	toast_label.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	var tween: Tween=create_tween()
	tween.tween_interval(2.3)
	tween.tween_property(toast_label,"modulate:a",0.0,0.3)

func _unhandled_input(event: InputEvent) -> void:
	if recording:
		return
	if event.is_action_pressed("ui_cancel"):
		if not replaying and (run.awaiting_growth or run.ended):
			return
		if is_instance_valid(modal):
			_resume()
		else:
			_pause()

func _notification(what: int) -> void:
	if what==NOTIFICATION_APPLICATION_FOCUS_IN: application_focused=true
	if what==NOTIFICATION_APPLICATION_FOCUS_OUT: application_focused=false
	if what==NOTIFICATION_APPLICATION_FOCUS_OUT and is_instance_valid(audio):
		audio.stop()
		if not replaying:
			App.save_run()

func _qa_capture() -> void:
	# Window-manager decorations can clamp a 1920x1080 client to 1886x1061.
	# QA captures use the native display without changing persisted settings.
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN)
	await get_tree().create_timer(2.0).timeout
	var path: String="res://verification/studio-1920x1080.png"
	if not DirAccess.dir_exists_absolute("res://verification"):
		path=App.storage_path("studio-1920x1080.png")
	await RenderingServer.frame_post_draw
	var capture: Image=get_viewport().get_texture().get_image()
	var result: Error=capture.save_png(path)
	if capture.get_width()<1920 or capture.get_height()<1080:
		push_error("QA capture below required native resolution: "+str(capture.get_size()))
		result=ERR_INVALID_DATA
	if result==OK:
		print("QA_SCREENSHOT "+ProjectSettings.globalize_path(path))
	else:
		push_error("QA screenshot failed: "+error_string(result))
	if "--capture-exit" in OS.get_cmdline_user_args():
		get_tree().quit(int(result))

func _render_paper() -> void:
	_sync_audio_targets()
	if is_instance_valid(content):
		remove_child(content)
		content.queue_free()
	content=Control.new()
	content.mouse_filter=Control.MOUSE_FILTER_PASS
	add_child(content)
	content.size=Vector2(1920,1080)
	coach_outlines.clear()
	reel_nodes.clear()
	var audible: Array=_audible_tracks()
	var song: Dictionary=run.song_metadata()
	ArtUI.paper_title(content,"雨夜录音室",Rect2(32,25,350,90),40)
	ArtUI.paper_title(content,str(song.get("name",run.song_id)),Rect2(62,130,280,62),27)
	# The five physical sockets retain recorded/stamped/current distinctions.
	ArtUI.image(content,"decor/phase-strip.png",Rect2(485,28,360,72),false)
	for i: int in range(run.section_count()):
		var done: bool=i<run.history.size()
		var stamped: bool=done and (not run.is_session() or int(run.history[i].score)>0)
		var point: Vector2=Vector2(504+i*65,40)
		var lens: TextureRect=ArtUI.image(content,"components/led-lens.png",Rect2(point,Vector2(47,47)))
		lens.modulate=StudioUI.GOLD if stamped else StudioUI.MINT if i+1==run.segment else Color(.27,.30,.34) if not done else Color(.6,.65,.7)
		if stamped: ArtUI.icon(content,"save",Rect2(point+Vector2(10,10),Vector2(27,27)))
		var phase: String=run.session_phase_name(i+1) if run.is_session() else str(SongCatalog.section(run.song_id,i+1).get("name",""))
		var b: Button=ArtUI.hit(content,Rect2(point-Vector2(4,4),Vector2(55,55)),func(): _toast(phase),"第%d段 · %s"%[i+1,phase])
		b.name="SessionPhaseButton_%d"%(i+1)
		var phase_label: Label=StudioUI.label(content,phase,Rect2(point.x-5,98,65,25),15)
		phase_label.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
		phase_label.name="SessionPhase_%d"%(i+1)
		phase_label.visible=false
	ArtUI.paper_title(content,"%02d/%02d"%[run.segment,run.section_count()],Rect2(865,32,164,65),34)
	ArtUI.image(content,"components/button-rect-base.png",Rect2(1038,25,580,77),false)
	ArtUI.icon(content,"metronome",Rect2(1050,37,52,52))
	var meter: Array=song.get("meter",[4,4])
	var timing: Label=StudioUI.label(content,str(int(song.get("bpm",120))),Rect2(1110,37,90,52),31)
	timing.mouse_filter=Control.MOUSE_FILTER_PASS
	timing.tooltip_text="%d BPM · %d/%d\n速度以四分音符计，换牌跟随真实小节。"%[int(song.get("bpm",120)),int(meter[0]),int(meter[1])]
	ArtUI.icon(content,"slots",Rect2(1222,37,53,53))
	StudioUI.label(content,"%d/%d"%[run.used(),run.q],Rect2(1285,37,110,52),32,StudioUI.MINT)
	ArtUI.icon(content,"coin",Rect2(1420,37,53,53))
	var budget: Label=StudioUI.label(content,str(run.coins),Rect2(1485,37,125,52),33,StudioUI.GOLD)
	budget.name="SessionBudget"
	var play: Button=ArtUI.button(content,"pause" if audio.is_playing or audio.is_start_pending else "play",Rect2(1680,25,84,84),_toggle_audio,"试听 / 暂停")
	play.name="PlayButton"
	ArtUI.button(content,"settings",Rect2(1785,25,84,84),_pause,"设置与暂停").name="StudioSettingsButton"
	# Three distinct hardware bays. Locked hardware stays physically present.
	ArtUI.image(content,"devices/rack-three-slot.png",Rect2(18,225,356,585),false)
	for i: int in range(run.instruments.size()):
		var device: Dictionary=run.instruments[i]
		var owned: bool=run.owned_instruments.has(device.id)
		var active: bool=audible.any(func(t: Dictionary): return t.get("active",false) and t.get("role")==device.id)
		if replaying: owned=active
		var pending: bool=owned and audio.has_pending_edit and run.tracks.filter(func(t: Dictionary): return t.get("active",false) and t.get("role")==device.id)!=audible.filter(func(t: Dictionary): return t.get("active",false) and t.get("role")==device.id)
		var y: float=260+i*174
		var module: TextureRect=ArtUI.image(content,"devices/"+str(device.id).replace("drums","drum")+"-module.png",Rect2(48,y,294,151))
		module.modulate=Color.WHITE if owned else Color(.42,.44,.49)
		var info: Button=ArtUI.hit(content,Rect2(48,y,294,151),func(): _device_details(str(device.id)),str(device.name))
		info.name="DeviceInfo_"+str(device.id)
		ArtUI.bind_feedback(info,module)
		ArtUI.paper_title(content,str(device.name),Rect2(58,y-8,120,34),20)
		var state: TextureRect=ArtUI.icon(content,"clock" if pending else "music" if active else "lock" if not owned else str(device.id),Rect2(289,y+100,36,36))
		state.modulate=StudioUI.GOLD if pending else StudioUI.MINT if active else Color.WHITE
		state.name="DeviceStatus_"+str(device.id)
		if not owned: ArtUI.icon(content,"lock",Rect2(161,y+56,62,62))
		if owned: _device_cable(i,active)
	# Independent frame, dark physical screen, then live shader score.
	var screen: ColorRect=ColorRect.new()
	screen.color=Color("181e30")
	screen.mouse_filter=Control.MOUSE_FILTER_IGNORE
	content.add_child(screen); StudioUI.rect(screen,Rect2(405,175,1150,600))
	ArtUI.image(content,"components/monitor-frame.png",Rect2(385,145,1190,650),false)
	var rows: int=run.tracks.size()
	var row_height: float=490.0/float(rows)
	var bars: Array=SongCatalog.bar_map(run.song_id,run.segment)
	var section_length: float=float(SongCatalog.section_steps(run.song_id,run.segment))
	var bar_number: int=0
	for measure: Dictionary in bars:
		if not measure.get("pickup",false): bar_number+=1
		var x: float=581+float(measure.start_step)/section_length*930
		var caption: Label=StudioUI.label(content,"·" if measure.get("pickup",false) else "%02d"%bar_number,Rect2(x,209,64,32),24)
		caption.tooltip_text="弱起" if measure.get("pickup",false) else "小节 %d"%bar_number
	view=TrackView.new()
	content.add_child(view)
	StudioUI.rect(view,Rect2(575,244,930,490))
	view.set_segment(run.segment); view.set_tracks(audible)
	view.set_pending_tracks(run.tracks if not replaying and audio.has_pending_edit else [])
	view.set_selected(selected)
	for row: int in range(rows):
		var track: Dictionary=audible[row]
		var y: float=244+row*row_height
		if track.get("active",false):
			var icon: TextureRect=ArtUI.icon(content,"music" if row==0 else str(track.role),Rect2(426,y+row_height*.20,108,row_height*.57))
			if row==0: icon.modulate=Color("db9aef")
			var part: String=str(track.get("phrase_part",""))
			if row==0: ArtUI.icon(content,"lock",Rect2(526,y+row_height*.62,29,35))
			if part in ["lead","tail"]:
				var part_icon: TextureRect=ArtUI.icon(content,"tail" if part=="tail" else "music",Rect2(524,y+row_height*.60,37,37))
				part_icon.name="PhrasePart_%d"%row
		else: StudioUI.label(content,"＋",Rect2(453,y+row_height*.3,70,54),42,StudioUI.MUTED)
		var hit: Button=ArtUI.hit(content,Rect2(420,y,1085,row_height),func(): selected=row; _render(),"固定主旋律" if row==0 else "点选声部，调整效果器")
		hit.name="TrackSelect_%d"%row
		if row>0 and run.tracks[row].get("active",false) and not replaying and not run.ended and not run.awaiting_growth:
			var remove: Button=ArtUI.button(content,"return_hand",Rect2(1500,y+row_height*.34,54,54),func(): _edit(func(): return run.remove_track(row)),"撤回尾句，主句恢复全段" if run.tracks[row].get("phrase_part","")=="tail" else "撤回这件乐器的整组乐句")
			remove.name="RemoveTrack_%d"%row
	pending_label=StudioUI.label(content,"",Rect2(570,741,935,30),19,StudioUI.GOLD)
	pending_label.name="PendingLabel"
	pending_progress=ProgressBar.new()
	pending_progress.name="PendingProgress"
	pending_progress.max_value=1; pending_progress.show_percentage=false
	pending_progress.mouse_filter=Control.MOUSE_FILTER_IGNORE
	pending_progress.add_theme_stylebox_override("background",StudioUI.flat(Color("252438"),Color.TRANSPARENT))
	pending_progress.add_theme_stylebox_override("fill",StudioUI.flat(StudioUI.GOLD,Color.TRANSPARENT))
	content.add_child(pending_progress); StudioUI.rect(pending_progress,Rect2(575,735,930,4))
	pending_progress.visible=not replaying and audio.has_pending_edit
	_render_recorder(audible)
	if not replaying:
		_render_pile(false,Rect2(95,867,180,190))
		_render_pile(true,Rect2(1660,867,180,190))
		var cards: Array=run.hand.filter(func(c: Dictionary): return run.assigned_row(str(c.id))<0)
		for i: int in range(cards.size()): _paper_card(cards[i],i,cards.size())
	else:
		ArtUI.paper_title(content,"回放完成" if replay_finished else "正在准备…" if replay_preparing else "作品回放",Rect2(720,900,480,80),34)
	if run.is_session(): _render_session_hud()
	_render_coach()
	if not replaying: _update_transport_widgets()
	if is_instance_valid(modal): move_child(modal,get_child_count()-1)

func _render_recorder(audible: Array) -> void:
	if run.is_session():
		ArtUI.image(content,"decor/stamp-seal.png",Rect2(1600,112,112,112))
		ArtUI.label(content,"%d/%d"%[run.score,run.target],Rect2(1606,141,100,52),30,ArtUI.INK)
	else:
		ArtUI.paper_title(content,"%d/%d"%[run.score,run.target],Rect2(1592,119,300,57),29)
	var predicted: Dictionary=run.preview() if not replaying else {}
	var meter: Panel=ArtUI.panel(content,Rect2(1722,136 if run.is_session() else 181,170,63),"components/button-rect-base.png")
	var text: String="%d%%"%int(predicted.get("fulfillment",0)) if run.is_session() else "+%d"%int(predicted.get("score",0))
	var score: Label=ArtUI.label(meter,text if not replaying else "✓",Rect2(10,8,150,46),26,StudioUI.MINT)
	score.name="ScorePreview"
	score.mouse_filter=Control.MOUSE_FILTER_PASS
	score.tooltip_text="本段预计符合度；录制后才结算" if run.is_session() else "本段预计得分"
	ArtUI.image(content,"devices/recorder-body.png",Rect2(1590,295,306,319),false)
	for x: float in [1676.0,1811.0]:
		var reel: TextureRect=ArtUI.image(content,"devices/tape-reel.png",Rect2(x-26,413,52,52))
		reel.pivot_offset=reel.size*.5
		reel_nodes.append(reel)
	var display: Label=ArtUI.label(content,"%02d / %02d"%[run.segment,run.section_count()],Rect2(1646,320,205,47),30,StudioUI.GOLD)
	display.name="RecorderDisplay"
	var stop: Button=ArtUI.hit(content,Rect2(1673,521,52,52),func(): audio.stop(); _render(),"停止试听")
	ArtUI.image(stop,"components/stop-cap.png",Rect2(0,0,52,52))
	stop.name="StopButton"
	var record: Button=ArtUI.hit(content,Rect2(1767,506,92,92),func():
		if replaying: App.show_library()
		else: _record.call_deferred(),"录下本段" if not replaying else "返回唱片架")
	var cap: TextureRect=ArtUI.image(record,"components/record-cap.png",Rect2(0,0,92,92))
	ArtUI.bind_feedback(record,cap)
	if replaying: ArtUI.icon(record,"library",Rect2(26,26,40,40))
	record.name="RecordButton"
	record.disabled=recording or (not replaying and (audio.has_pending_edit or (not run.ended and not run.awaiting_growth and run.used()==0)))
	for i: int in range(run.effects.size()):
		var fx: Dictionary=run.effects[i]
		var x: float=1598+i*152
		var pedal: TextureRect=ArtUI.image(content,"devices/pedal-"+("teal" if i==0 else "violet")+".png",Rect2(x,652,142,151))
		var toggle: Button=ArtUI.hit(content,Rect2(x,652,142,151),func(): _edit(func(): return run.toggle_effect(str(fx.id),maxi(1,selected))),str(fx.name)+" · 应用于所选伴奏")
		toggle.name="Effect_"+str(fx.id)
		ArtUI.bind_feedback(toggle,pedal)
		var row: int=clampi(selected,1,run.tracks.size()-1)
		toggle.disabled=replaying or run.ended or run.awaiting_growth or selected<=0 or not run.tracks[row].get("active",false)
		var enabled: bool=selected>0 and str(fx.id) in audible[row].get("effects",[])
		var requested: bool=selected>0 and str(fx.id) in run.tracks[row].get("effects",[])
		var led: TextureRect=ArtUI.image(content,"components/led-lens.png",Rect2(x+61,714,19,19))
		led.name="EffectLED_"+str(fx.id)
		led.modulate=StudioUI.GOLD if audio.has_pending_edit and requested!=enabled else StudioUI.MINT if enabled else Color(.22,.25,.28)
		ArtUI.paper_title(content,str(fx.name),Rect2(x+13,804,116,32),20)
		if toggle.disabled: pedal.modulate=Color(.6,.6,.64)

func _render_pile(discarded: bool,box: Rect2) -> void:
	ArtUI.image(content,"components/deck-tray.png",box)
	var amount: int=run.discard.size() if discarded else run.deck.size()
	for i: int in range(mini(3,amount)):
		var card: TextureRect=StudioUI.paper_image(content,StudioUI.theme_texture_id(run.song_id,"back"),Rect2(box.position+Vector2(24-i*4,9-i*3),Vector2(130,148)))
		card.rotation=-.14 if not discarded else .14
		card.pivot_offset=Vector2(65,74)
	var b: Button=ArtUI.hit(content,box,func(): _pile(discarded),"弃牌堆" if discarded else "抽牌堆")
	b.name="DiscardPileButton" if discarded else "DeckPileButton"
	ArtUI.paper_title(content,str(amount),Rect2(box.position+Vector2(83,143),Vector2(83,47)),28)

func _device_cable(index: int,active: bool) -> void:
	# Two real sockets, with the metal plug tips inserted into their centers.
	var y: float=334+index*174
	var socket: TextureRect=TextureRect.new()
	var atlas: AtlasTexture=AtlasTexture.new()
	atlas.atlas=ArtUI.texture("devices/patchbay-three.png",false)
	atlas.region=Rect2(365,282,285,255)
	socket.texture=atlas
	socket.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	socket.mouse_filter=Control.MOUSE_FILTER_IGNORE
	content.add_child(socket); StudioUI.rect(socket,Rect2(356,y+28,34,34))
	var curve: Curve2D=Curve2D.new()
	curve.add_point(Vector2(364,y),Vector2.ZERO,Vector2(28,0))
	curve.add_point(Vector2(385,y+29),Vector2(0,-17),Vector2(0,20))
	curve.add_point(Vector2(341,y+45),Vector2(27,0),Vector2.ZERO)
	var points: PackedVector2Array=curve.get_baked_points()
	for width: float in [8.0,4.5]:
		var wire: Line2D=Line2D.new()
		wire.points=points; wire.width=width
		wire.default_color=Color("1d1b24") if width>5 else [Color("e9a348"),StudioUI.MINT,Color("bb8fde")][index]* (1.0 if active else .5)
		wire.antialiased=true
		content.add_child(wire)
	var out_plug: TextureRect=ArtUI.image(content,"decor/audio-jack-plug.png",Rect2(331,y-4,34,9),false)
	out_plug.flip_h=true
	ArtUI.image(content,"decor/audio-jack-plug.png",Rect2(339,y+41,34,9),false)

func _render_session_hud() -> void:
	var badge: Button=ArtUI.hit(content,Rect2(1598,107,116,120),func():
		if not is_instance_valid(modal) and not recording and not replaying:
			paused_audio=false; modal=CommissionUI.details(self,run),"查看客人偏好 · "+CommissionUI.title(str(run.session.commission_id)))
	badge.name="CommissionDetailsButton"
	badge.disabled=replaying or recording
	if replaying: return
	var exchange: Button=ArtUI.button(content,"exchange",Rect2(287,918,85,85),_open_exchange,"每段一次定向换句；点击查看费用")
	exchange.name="OpenExchangeButton"
	exchange.disabled=recording or run.awaiting_growth or run.ended or bool(run.session.get("exchange_used",false))
	var hint: Label=ArtUI.paper_title(content,CommissionUI.next_hint(run.preview()),Rect2(1600,615,285,32),19)
	hint.name="CommissionNextHint"
	hint.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	var focus: String=str(run.session.get("focus_instrument",""))
	for i: int in range(run.instruments.size()):
		if run.instruments[i].id==focus: ArtUI.icon(content,str(focus),Rect2(318,270+i*174,36,36))

func _open_exchange() -> void:
	if recording or replaying or is_instance_valid(modal) or not run.is_session(): return
	paused_audio=false
	modal=CommissionUI.exchange(self,run,func(outgoing: String,instrument: String,incoming: String):
		var result: Dictionary=run.exchange_card(outgoing,instrument,incoming)
		if not result.get("ok",false):
			_toast(str(result.get("error","暂时无法换句")))
			return
		if is_instance_valid(modal): modal.queue_free()
		modal=null
		App.save_run()
		StudioUI.cue("apply")
		_render())

func _paper_card(card: Dictionary,index: int,count: int) -> void:
	var x: float=960.0-((count-1)*184.0+172.0)*.5+index*184.0
	var viewport: SubViewport=SubViewport.new()
	viewport.size=Vector2i(178,210)
	viewport.transparent_bg=true
	viewport.render_target_update_mode=SubViewport.UPDATE_ONCE
	content.add_child(viewport)
	var front: Control=Control.new()
	front.size=Vector2(178,210)
	front.theme=theme
	viewport.add_child(front)
	ArtUI.image(front,"cards/card-frame-"+str(card.role)+".png",Rect2(0,0,178,210),false)
	var album_insert: TextureRect=StudioUI.paper_image(front,StudioUI.album_cover(run.song_id),Rect2(21,37,136,88))
	album_insert.modulate=Color(1,1,1,.19)
	ArtUI.icon(front,str(card.role),Rect2(36,42,108,91))
	var short_name: String=str(card.name)
	ArtUI.image(front,"components/paper-label.png",Rect2(10,0,158,39),false)
	var title: Label=StudioUI.label(front,short_name,Rect2(17,3,144,33),22,Color("292639"))
	title.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_override("font",StudioUI.font_asset("res://assets/fonts/rainy-paper-title-500.woff2"))
	var notes: Array=MusicScore.notes({"active":true,"song_id":run.song_id,"role":card.role,"pattern":card.pattern,"phrase_key":card.key},run.segment)
	var note_scale: float=142.0/maxf(1.0,float(SongCatalog.section_steps(run.song_id,run.segment)))
	var pitch_low: float=127.0
	var pitch_high: float=0.0
	for note: Dictionary in notes:
		pitch_low=minf(pitch_low,float(note.pitch))
		pitch_high=maxf(pitch_high,float(note.pitch))
	for note: Dictionary in notes:
		if note.get("drum","")=="hat": continue
		var mark: ColorRect=ColorRect.new()
		mark.color=Color("efa542") if card.role=="drums" else StudioUI.MINT if card.role=="bass" else Color("c88fe0")
		mark.mouse_filter=Control.MOUSE_FILTER_IGNORE
		mark.set_meta("note_step",float(note.step))
		front.add_child(mark)
		var note_x: float=18.0+float(note.step)*note_scale
		var note_y: float=167.0 if card.role=="drums" else 167.0-(float(note.pitch)-pitch_low)/maxf(12.0,pitch_high-pitch_low)*25.0
		StudioUI.rect(mark,Rect2(note_x,note_y,minf(160.0-note_x,maxf(1.2,float(note.duration)*note_scale*.9)),4))
	var visual: TextureRect=TextureRect.new()
	visual.texture=viewport.get_texture()
	visual.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	var mat: ShaderMaterial=ShaderMaterial.new()
	mat.shader=load("res://shaders/card_tilt.gdshader")
	mat.set_shader_parameter("back_texture",StudioUI.paper_tex(StudioUI.theme_texture_id(run.song_id,"back")))
	visual.material=mat
	content.add_child(visual)
	StudioUI.rect(visual,Rect2(x,839,172,204))
	visual.pivot_offset=Vector2(86,102)
	visual.mouse_filter=Control.MOUSE_FILTER_IGNORE
	var hit: Button=StudioUI.button(content,"",Rect2(x,839,172,204),func(): _play_card(str(card.id)))
	hit.name="Card_"+str(card.id).replace("-","_")
	hit.disabled=recording or run.ended or run.awaiting_growth
	hit.tooltip_text=str(card.name)+"\n"+str(card.desc)
	if run.supports_phrase_tails() and run.tracks.any(func(t: Dictionary): return t.get("active",false) and t.get("role","")!="melody" and t.get("instrument","")==card.instrument):
		hit.tooltip_text+="\n点卡：替换该乐器的整组乐句。"
		var tail_check: Dictionary=run.can_link_tail(str(card.id))
		var tail_button: Button=ArtUI.button(content,"tail",Rect2(x+116,987,52,52),func(): _link_tail(str(card.id)),"接尾：只在最后一个完整小节演奏")
		tail_button.name="LinkTail_"+str(card.id).replace("-","_")
		tail_button.disabled=hit.disabled or not bool(tail_check.get("ok",false))
		tail_button.tooltip_text="接入最后一个完整小节；主句与尾句各占一轨，录制后两张都会进入弃牌堆。" if tail_check.get("ok",false) else str(tail_check.get("error","暂不能接尾"))
		tail_button.mouse_entered.connect(func(): if not tail_button.disabled: _card_tail_preview(front,viewport,true))
		tail_button.mouse_exited.connect(func(): _card_tail_preview(front,viewport,false))
		tail_button.focus_entered.connect(func(): if not tail_button.disabled: _card_tail_preview(front,viewport,true))
		tail_button.focus_exited.connect(func(): _card_tail_preview(front,viewport,false))
	for state: String in ["normal","hover","pressed"]:
		hit.add_theme_stylebox_override(state,StudioUI.flat(Color(0,0,0,0),Color(0,0,0,0)))
	hit.mouse_entered.connect(func(): if not bool(GameSettings.get_value("accessibility","reduced_motion",false)): create_tween().tween_property(visual,"position:y",829.0,.15))
	hit.mouse_exited.connect(func(): mat.set_shader_parameter("tilt_x",0.0); mat.set_shader_parameter("tilt_y",0.0); create_tween().tween_property(visual,"position:y",839.0,.15))
	hit.button_down.connect(func(): _card_press(visual,true))
	hit.button_up.connect(func(): _card_press(visual,false))
	hit.gui_input.connect(func(event: InputEvent):
		if event is InputEventMouseMotion and not bool(GameSettings.get_value("accessibility","reduced_motion",false)):
			mat.set_shader_parameter("tilt_x",(event.position.x/172.0-.5)*.55)
			mat.set_shader_parameter("tilt_y",(event.position.y/204.0-.5)*.35))

func _card_tail_preview(front: Control, viewport: SubViewport, enabled: bool) -> void:
	if not is_instance_valid(front) or not is_instance_valid(viewport): return
	var bars: Array=SongCatalog.bar_map(run.song_id,run.segment)
	if bars.is_empty(): return
	var boundary: float=float(bars.back().start_step)
	for child: Node in front.get_children():
		if child is ColorRect and child.has_meta("note_step"):
			child.modulate.a=.12 if enabled and float(child.get_meta("note_step"))<boundary else 1.0
	viewport.render_target_update_mode=SubViewport.UPDATE_ONCE

func _card_press(visual: Control,pressed: bool) -> void:
	if not is_instance_valid(visual): return
	visual.modulate=Color(.88,.92,.95) if pressed else Color.WHITE
	if GameSettings.get_value("accessibility","reduced_motion",false): return
	if visual.has_meta("press_tween"):
		var previous: Tween=visual.get_meta("press_tween")
		if is_instance_valid(previous): previous.kill()
	var tween: Tween=create_tween()
	visual.set_meta("press_tween",tween)
	tween.tween_property(visual,"scale",Vector2(.96,.96) if pressed else Vector2.ONE,.09)

func _link_tail(card_id: String) -> void:
	if recording or replaying or run.ended or run.awaiting_growth or is_instance_valid(modal): return
	var result: Dictionary=run.link_tail(card_id)
	if not result.get("ok",false):
		StudioUI.cue("error")
		_toast(str(result.get("error","暂不能接尾")))
		return
	selected=int(result.get("row",1))
	paused_audio=false
	App.save_run()
	_render()
	audio.start()
	_toast("最后一小节接入尾句 · 两张乐句占两条轨")

func _complete_guide() -> void:
	GameSettings.set_value("game","studio_tutorial_complete",true)
	GameSettings.save()
	tutorial_stage=0

func _skip_guide() -> void:
	_complete_guide()
	_render()

func _render_coach() -> void:
	tutorial_stage=0
	if replaying or run.legacy_mode or run.demo_mode or run.segment>1 or run.ended or GameSettings.get_value("game","studio_tutorial_complete",false): return
	var needs_audition: bool=not audio.is_playing and not audio.has_pending_edit and last_auditioned_revision!=audio.applied_revision
	var arrangement_ready: bool=bool(run.preview().get("met",false)) if run.is_session() else heard_roles.size()>=2
	tutorial_stage=4 if run.awaiting_growth else 1 if heard_roles.is_empty() or needs_audition else 3 if arrangement_ready and not audio.has_pending_edit and last_auditioned_revision==audio.applied_revision else 2
	var hint: String="选张牌，听变化。" if run.used()==0 else "点 ▶，听听你的伴奏。"
	if tutorial_stage==2: hint="加另一件乐器，听它们如何配合。"
	if tutorial_stage==3: hint="满意就录下，这一段属于你。"
	if tutorial_stage==4: hint="选个新帮手，继续下一段。"
	if run.is_session():
		if tutorial_stage==2: hint="点右上角查看客人偏好；未达标也能录下。"
		if tutorial_stage==3: hint="已经符合偏好，满意就录下这一段。"
		if tutorial_stage==4: hint="新设备、专精或保留预算，选一种取舍。"
	if audio.has_pending_edit: hint="虚线是新编配，实线是当前声音。"
	var panel: Panel=ArtUI.panel(content,Rect2(430,797,1110,34),"components/paper-label.png")
	panel.name="CoachPanel"
	panel.mouse_filter=Control.MOUSE_FILTER_IGNORE
	coach_text=StudioUI.label(panel,hint,Rect2(36,1,990,32),20,ArtUI.INK)
	coach_text.name="CoachText"
	var skip: Button=ArtUI.hit(panel,Rect2(1046,-9,52,52),_skip_guide,"跳过引导")
	ArtUI.label(skip,"×",Rect2(0,0,52,52),25,ArtUI.INK)
	skip.name="SkipGuideButton"
	skip.tooltip_text="跳过引导，可在设置中重新开启"
	if audio.has_pending_edit or is_instance_valid(modal): return
	if tutorial_stage==3:
		_coach_outline(Rect2(1764,503,98,98))
	elif tutorial_stage==1 and run.used()>0:
		_coach_outline(Rect2(1660,35,96,84))
	elif tutorial_stage in [1,2]:
		var visible_cards: Array=run.hand.filter(func(c: Dictionary): return run.assigned_row(str(c.id))<0)
		for i: int in range(visible_cards.size()):
			if tutorial_stage==2 and heard_roles.has(str(visible_cards[i].role)): continue
			_coach_outline(Rect2(960.0-((visible_cards.size()-1)*184.0+172.0)*.5+i*184.0-4,835,180,212))

func _coach_outline(box: Rect2) -> void:
	var outline: Panel=Panel.new()
	outline.mouse_filter=Control.MOUSE_FILTER_IGNORE
	outline.add_theme_stylebox_override("panel",StudioUI.flat(Color.TRANSPARENT,StudioUI.GOLD))
	content.add_child(outline)
	StudioUI.rect(outline,box)
	coach_outlines.append(outline)

func _play_card(card_id: String,replace_row: int=-1) -> void:
	if recording or replaying or run.ended or run.awaiting_growth: return
	var result: Dictionary=run.play_card(card_id,replace_row)
	if result.get("needs_replacement",false):
		paused_audio=audio.is_playing or audio.is_start_pending
		audio.stop()
		var d: Dictionary=ArtUI.modal(self,"替换哪一条伴奏？",740,1120)
		modal=d.overlay
		var incoming: Dictionary={}
		for item: Dictionary in run.hand:
			if str(item.id)==card_id: incoming=item; break
		ArtUI.paper_title(d.panel,str(incoming.get("name","新乐句")),Rect2(390,115,340,52),27)
		ArtUI.icon(d.panel,str(incoming.get("role","keys")),Rect2(320,112,56,56))
		for index: int in range(result.rows.size()):
			var row: int=int(result.rows[index])
			var track: Dictionary=run.tracks[row]
			var part: String=str(track.get("phrase_part","full"))
			var box: Rect2=Rect2(55+index*340,204,310,355)
			var plate: TextureRect=ArtUI.image(d.panel,"cards/card-frame-"+str(track.role)+".png",box,false)
			var caption: String="主句" if part=="lead" else "尾句" if part=="tail" else str(ROLE_NAMES.get(track.role,"伴奏"))
			ArtUI.label(d.panel,caption,Rect2(box.position+Vector2(26,14),Vector2(258,47)),28,ArtUI.INK)
			ArtUI.icon(d.panel,str(track.role),Rect2(box.position+Vector2(92,77),Vector2(126,117)))
			_mini_phrase(d.panel,track,Rect2(box.position+Vector2(28,235),Vector2(254,63)))
			var consequences: String="撤回整组主句与尾句" if part=="lead" else "主句恢复全段演奏" if part=="tail" else "替换这一条伴奏"
			ArtUI.paper_title(d.panel,consequences,Rect2(box.position+Vector2(0,365),Vector2(310,48)),22)
			var replacement: Button=ArtUI.hit(d.panel,box,func(): modal.queue_free(); modal=null; _play_card(card_id,row),consequences)
			replacement.name="ReplaceTrack_%d"%row
			ArtUI.bind_feedback(replacement,plate)
		ArtUI.button(d.panel,"back",Rect2(435,640,250,76),_resume,"保留当前编曲","返回")
		return
	if not result.get("ok",false):
		_toast(str(result.get("error","无法接入这张乐句")))
		return
	selected=int(result.get("row",1))
	paused_audio=false
	App.save_run()
	_render()
	audio.start()

func _mini_phrase(parent: Node,track: Dictionary,box: Rect2) -> void:
	var notes: Array=MusicScore.notes(track,run.segment)
	var total: float=maxf(1,float(SongCatalog.section_steps(run.song_id,run.segment)))
	var low: float=127; var high: float=0
	for note: Dictionary in notes:
		low=minf(low,float(note.pitch)); high=maxf(high,float(note.pitch))
	for note: Dictionary in notes:
		if note.get("drum","")=="hat": continue
		var mark: ColorRect=ColorRect.new()
		mark.color=Color("efa542") if track.role=="drums" else StudioUI.MINT if track.role=="bass" else Color("c88fe0")
		mark.mouse_filter=Control.MOUSE_FILTER_IGNORE
		parent.add_child(mark)
		var x: float=float(note.step)/total*box.size.x
		var y: float=box.size.y*.6 if track.role=="drums" else box.size.y*.8-(float(note.pitch)-low)/maxf(12,high-low)*box.size.y*.65
		StudioUI.rect(mark,Rect2(box.position+Vector2(x,y),Vector2(minf(box.size.x-x,maxf(2,float(note.duration)/total*box.size.x*.88)),5)))
