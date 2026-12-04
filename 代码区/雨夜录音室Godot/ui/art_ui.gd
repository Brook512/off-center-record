class_name ArtUI
extends RefCounted
## Generated artwork stays independent from labels, hit areas and state feedback.
const ROOT: String = "res://assets/ui-kit/"
const INK: Color = Color("272c38")
static var _manifest: Dictionary = {}
static var _textures: Dictionary = {}

static func texture(path: String, trim: bool = true) -> Texture2D:
	var key: String = path + (":trim" if trim else ":full")
	if _textures.has(key): return _textures[key]
	if _manifest.is_empty() and FileAccess.file_exists(ROOT+"manifest.json"):
		var data: Variant = JSON.parse_string(FileAccess.get_file_as_string(ROOT+"manifest.json"))
		if data is Dictionary:
			for item: Dictionary in data.get("assets",[]): _manifest[str(item.path)] = item
	var raw: Texture2D = load(ROOT+path)
	if raw == null: return null
	var bounds: Array = _manifest.get(path,{}).get("visible_bbox_alpha16",[])
	if trim and bounds.size()==4:
		var atlas: AtlasTexture=AtlasTexture.new()
		atlas.atlas=raw
		atlas.region=Rect2(float(bounds[0]),float(bounds[1]),float(bounds[2])-float(bounds[0]),float(bounds[3])-float(bounds[1]))
		_textures[key]=atlas
	else: _textures[key]=raw
	return _textures[key]

static func image(parent: Node,path: String,box: Rect2,keep_ratio: bool = true,trim: bool = true) -> TextureRect:
	var node: TextureRect=TextureRect.new()
	node.texture=texture(path,trim)
	node.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	node.stretch_mode=TextureRect.STRETCH_KEEP_ASPECT_CENTERED if keep_ratio else TextureRect.STRETCH_SCALE
	node.texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR
	node.mouse_filter=Control.MOUSE_FILTER_IGNORE
	parent.add_child(node)
	StudioUI.rect(node,box)
	return node

static func icon(parent: Node,id: String,box: Rect2) -> TextureRect:
	var actual: String={"tail":"tail-v3","contract_groove":"contract_groove-v2"}.get(id,id)
	return image(parent,"icons/icon-"+actual+".png",box)

static func label(parent: Node,text: String,box: Rect2,font_size: int=25,color: Color=StudioUI.CREAM,center: bool=true) -> Label:
	var result: Label=StudioUI.label(parent,text,box,font_size,color)
	if center: result.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	return result

static func paper_title(parent: Node,text: String,box: Rect2,font_size: int=34) -> Label:
	image(parent,"components/paper-label.png",box,false)
	return label(parent,text,box.grow_individual(-16,0,-16,0),font_size,INK)

static func phrase_preview(parent: Node,card: Dictionary,song_id: String,segment: int,box: Rect2) -> TrackView:
	var preview: TrackView=TrackView.new()
	parent.add_child(preview)
	StudioUI.rect(preview,box)
	preview.set_segment(segment)
	preview.set_tracks([{"active":true,"song_id":song_id,"role":str(card.get("role",card.get("instrument","keys"))),"instrument":str(card.get("instrument","keys")),"pattern":int(card.get("pattern",0)),"effects":[]}])
	preview.set_selected(-1)
	preview.set_playhead(0.0,false)
	preview.set_meta("phrase_key",str(card.get("key","")))
	preview.set_meta("score_segment",segment)
	return preview

static func phrase_card(parent: Node,card: Dictionary,song_id: String,segment: int,box: Rect2,selected: bool=false) -> Control:
	var group: Control=Control.new()
	group.mouse_filter=Control.MOUSE_FILTER_IGNORE
	parent.add_child(group); StudioUI.rect(group,box)
	var w: float=box.size.x
	var h: float=box.size.y
	image(group,"cards/card-frame-"+str(card.get("instrument","keys"))+".png",Rect2(0,0,w,h),false)
	# Independent paper covers the empty baked slot at every shared card size.
	var title_height: float=clampf(h*.17,32.0,58.0)
	var title: Label=paper_title(group,str(card.get("name","")),Rect2(w*.04,-h*.01,w*.92,title_height),clampi(roundi(w*.108),14,27))
	title.name="PhraseTitle"
	icon(group,str(card.get("instrument","keys")),Rect2(w*.23,h*.25,w*.54,h*.30))
	phrase_preview(group,card,song_id,segment,Rect2(w*.10,h*.60,w*.80,h*.25)).name="ActualNotes"
	if selected:
		var outline: Panel=Panel.new()
		outline.mouse_filter=Control.MOUSE_FILTER_IGNORE
		var style: StyleBoxFlat=StudioUI.flat(Color.TRANSPARENT,StudioUI.GOLD)
		style.set_border_width_all(4); style.set_corner_radius_all(10)
		outline.add_theme_stylebox_override("panel",style)
		group.add_child(outline); StudioUI.rect(outline,Rect2(0,0,w,h))
	return group

static func button(parent: Node,id: String,box: Rect2,action: Callable,hint: String="",caption: String="",round_base: bool=false) -> Button:
	var b: Button=Button.new()
	b.tooltip_text=hint
	b.focus_mode=Control.FOCUS_ALL
	for state: String in ["normal","hover","pressed","disabled"]: b.add_theme_stylebox_override(state,StyleBoxEmpty.new())
	var focus: StyleBoxFlat=StudioUI.flat(Color.TRANSPARENT,StudioUI.GOLD)
	focus.set_border_width_all(3)
	focus.set_corner_radius_all(12)
	b.add_theme_stylebox_override("focus",focus)
	parent.add_child(b)
	StudioUI.rect(b,box)
	var visual: Control=Control.new()
	visual.name="Artwork"
	visual.mouse_filter=Control.MOUSE_FILTER_IGNORE
	b.add_child(visual)
	StudioUI.rect(visual,Rect2(Vector2.ZERO,box.size))
	visual.pivot_offset=box.size*0.5
	image(visual,"components/button-round-base.png" if round_base else "components/button-rect-base.png",Rect2(Vector2.ZERO,box.size),false)
	var horizontal: bool=not caption.is_empty() and box.size.x>=box.size.y*2.0
	var icon_height: float=minf(box.size.x*.58,box.size.y*(.52 if horizontal else .56 if not caption.is_empty() else .64))
	var icon_box: Rect2=Rect2(box.size.y*.30,(box.size.y-icon_height)*.5,icon_height,icon_height) if horizontal else Rect2((box.size.x-icon_height)*.5,box.size.y*.13,icon_height,icon_height)
	if not id.is_empty(): b.set_meta("art_icon",icon(visual,id,icon_box))
	if not caption.is_empty():
		var text_box: Rect2=Rect2(box.size.y*.95,box.size.y*.1,box.size.x-box.size.y*1.10,box.size.y*.8) if horizontal else Rect2(8,box.size.y*.62,box.size.x-16,box.size.y*.25)
		b.set_meta("art_caption",label(visual,caption,text_box,26 if horizontal else 20))
	b.set_meta("art_visual",visual)
	bind_feedback(b,visual)
	b.pressed.connect(func(): action.call_deferred())
	return b

static func set_button_content(b: Button,id: String,caption: String="") -> void:
	if b.has_meta("art_icon"):
		var glyph: TextureRect=b.get_meta("art_icon")
		var actual: String={"tail":"tail-v3","contract_groove":"contract_groove-v2"}.get(id,id)
		glyph.texture=texture("icons/icon-"+actual+".png")
	if b.has_meta("art_caption"):
		var text: Label=b.get_meta("art_caption")
		text.text=caption

static func hit(parent: Node,box: Rect2,action: Callable,hint: String="") -> Button:
	var b: Button=Button.new()
	b.tooltip_text=hint
	for state: String in ["normal","hover","pressed","disabled"]: b.add_theme_stylebox_override(state,StyleBoxEmpty.new())
	b.add_theme_stylebox_override("focus",StudioUI.flat(Color.TRANSPARENT,StudioUI.GOLD))
	parent.add_child(b)
	StudioUI.rect(b,box)
	bind_feedback(b,b)
	b.pressed.connect(func(): action.call_deferred())
	return b

static func bind_feedback(b: Button,visual: Control) -> void:
	var base_position: Vector2=visual.position
	var update: Callable=func():
		var pressed: bool=b.is_pressed()
		var hot: bool=b.is_hovered() or b.has_focus()
		var target: Color=Color(.48,.49,.52) if b.disabled else Color(.83,.83,.86) if pressed else Color(1.14,1.10,1.02) if hot else Color.WHITE
		var offset: Vector2=Vector2.ZERO if b.disabled else Vector2(0,3) if pressed else Vector2(0,-2) if hot else Vector2.ZERO
		var old: Tween=visual.get_meta("art_tween") if visual.has_meta("art_tween") else null
		if is_instance_valid(old): old.kill()
		if b.disabled or bool(GameSettings.get_value("accessibility","reduced_motion",false)):
			visual.modulate=target
			if visual!=b: visual.position=base_position
		else:
			var t: Tween=b.create_tween().set_parallel(true)
			visual.set_meta("art_tween",t)
			t.tween_property(visual,"modulate",target,.12)
			if visual!=b: t.tween_property(visual,"position",base_position+offset,.12)
	var observer: Node=b.get_node_or_null("ArtButtonState")
	if observer==null:
		observer=load("res://ui/art_button_state.gd").new()
		observer.name="ArtButtonState"
		b.add_child(observer)
	observer.callbacks.append(update)
	var feedback: Node=Engine.get_main_loop().root.get_node_or_null("UiFeedback")
	if feedback!=null and not b.has_meta("art_audio_bound"):
		feedback.attach_button(b)
		b.set_meta("art_audio_bound",true)

static func panel(parent: Node,box: Rect2,path: String="components/felt-tray.png") -> Panel:
	var p: Panel=Panel.new()
	p.add_theme_stylebox_override("panel",StyleBoxEmpty.new())
	parent.add_child(p)
	StudioUI.rect(p,box)
	image(p,path,Rect2(Vector2.ZERO,box.size),false)
	return p

static func modal(parent: Node,title: String,height: float=700,width: float=920) -> Dictionary:
	var overlay: ColorRect=ColorRect.new()
	overlay.color=Color(.015,.022,.04,.83)
	parent.add_child(overlay)
	StudioUI.rect(overlay,Rect2(0,0,1920,1080))
	var p: Panel=panel(overlay,Rect2((1920-width)/2,(1080-height)/2,width,height))
	if not title.is_empty(): paper_title(p,title,Rect2(width*.17,22,width*.66,80),34)
	StudioUI.animate_in(overlay)
	return {"overlay":overlay,"panel":p}

static func phase_strip(parent: Node,current: int,box: Rect2,finished: bool=false) -> void:
	image(parent,"decor/phase-strip.png",box,false)
	for i: int in range(5):
		var led: TextureRect=image(parent,"components/led-lens.png",Rect2(box.position+Vector2(box.size.x*(.09+i*.185),box.size.y*.24),Vector2(box.size.y*.48,box.size.y*.48)))
		led.modulate=Color("a7e8c3") if i<current-1 or finished else Color("e9b46b") if i==current-1 else Color(.20,.23,.27)

static func setup_font(root: Control) -> void:
	var theme: Theme=Theme.new()
	theme.default_font=StudioUI.font_asset("res://assets/fonts/rainy-ui-sans.woff2")
	theme.default_font_size=22
	root.theme=theme

static func lamplight(surface: TextureRect,a: Vector2,b: Vector2,strength: float=.65,interior: bool=false) -> void:
	var material: ShaderMaterial=ShaderMaterial.new()
	material.shader=load("res://shaders/ui_local_lamplight.gdshader")
	material.set_shader_parameter("surface_size",surface.size)
	material.set_shader_parameter("lamp_a",a)
	material.set_shader_parameter("lamp_b",b)
	material.set_shader_parameter("strength",strength)
	material.set_shader_parameter("interior",interior)
	surface.material=material

static func rain(parent: Node,box: Rect2) -> ShaderMaterial:
	var layer: ColorRect=ColorRect.new()
	layer.name="ExteriorRain"
	layer.mouse_filter=Control.MOUSE_FILTER_IGNORE
	var material: ShaderMaterial=ShaderMaterial.new()
	material.shader=load("res://shaders/menu_rain.gdshader")
	layer.material=material
	parent.add_child(layer); StudioUI.rect(layer,box)
	return material

static func room(parent: Node) -> ShaderMaterial:
	image(parent,"scenes/far-city-left.png",Rect2(0,0,1080,1080),false,false)
	image(parent,"scenes/far-city-right.png",Rect2(960,0,1080,1080),false,false)
	var rain_material: ShaderMaterial=rain(parent,Rect2(0,0,1920,1080))
	image(parent,"scenes/window-wall.png",Rect2(0,0,1920,880),false,false)
	image(parent,"scenes/desk-foreground.png",Rect2(0,690,1920,640),false,false)
	return rain_material

static func turntable(parent: Node,box: Rect2) -> Dictionary:
	var ratio: float=1405.0/774.0
	var w: float=minf(box.size.x,box.size.y*ratio)
	var h: float=w/ratio
	var at: Vector2=box.position+(box.size-Vector2(w,h))*.5
	var group: Control=Control.new()
	parent.add_child(group); StudioUI.rect(group,Rect2(at,Vector2(w,h)))
	group.mouse_filter=Control.MOUSE_FILTER_IGNORE
	image(group,"devices/turntable-base.png",Rect2(0,0,w,h),false)
	var disc: TextureRect=image(group,"devices/record-disc.png",Rect2(w*.10,-h*.025,w*.68,h*.55),false,false)
	var spin: ShaderMaterial=ShaderMaterial.new()
	spin.shader=load("res://shaders/ui_record_spin.gdshader")
	disc.material=spin
	# Independent fixed bearing and moving rod share a calibrated physical axle.
	image(group,"devices/tonearm-pivot.png",Rect2(w*.805,h*.12,w*.075,h*.13),false)
	var arm: TextureRect=image(group,"devices/tonearm-moving.png",Rect2(w*.465,h*.177,w*.38,h*.386),false)
	arm.pivot_offset=Vector2(w*.38*.986,h*.386*.054)
	return {"root":group,"disc":disc,"material":spin,"arm":arm}

static func settings(parent: Node,on_close: Callable=Callable()) -> ColorRect:
	var d: Dictionary=modal(parent,"设置",850,1120)
	var p: Panel=d.panel
	icon(p,"speaker",Rect2(80,126,70,70))
	label(p,"主音量",Rect2(175,137,180,50),27,StudioUI.CREAM,false)
	var slider: HSlider=HSlider.new()
	slider.min_value=0; slider.max_value=1; slider.step=.01
	slider.value=float(GameSettings.get_value("audio","master_volume",.5))
	image(p,"components/toggle-base.png",Rect2(390,145,530,40),false)
	var knob: TextureRect=image(p,"components/toggle-knob.png",Rect2(382+slider.value*492,140,48,48))
	var number: Label=label(p,str(roundi(slider.value*100)),Rect2(940,133,90,60),28)
	p.add_child(slider); StudioUI.rect(slider,Rect2(390,140,530,50))
	slider.modulate.a=0.0
	slider.tooltip_text="主音量；方向键微调"
	slider.focus_entered.connect(func(): knob.modulate=Color(1.25,1.18,1.0))
	slider.focus_exited.connect(func(): knob.modulate=Color.WHITE)
	slider.value_changed.connect(func(v: float):
		GameSettings.set_value("audio","master_volume",v)
		knob.position.x=382+v*492
		number.text=str(roundi(v*100)))
	var defs: Array=[
		["display","全屏","gfx","fullscreen",false],
		["reduced_motion","减弱动态","accessibility","reduced_motion",false],
		["bell","操作音效","audio","ui_sounds_enabled",true],
		["guide","首局提示","game","studio_tutorial_complete",false],
	]
	for i: int in range(defs.size()):
		var item: Array=defs[i]
		var y: float=235+i*108
		icon(p,item[0],Rect2(82,y,66,66))
		label(p,item[1],Rect2(175,y+8,350,50),27,StudioUI.CREAM,false)
		var toggle: Button=hit(p,Rect2(780,y,154,65),func(): pass,str(item[1]))
		toggle.name="Setting_"+str(item[3])
		toggle.toggle_mode=true
		var value: bool=bool(GameSettings.get_value(item[2],item[3],item[4]))
		toggle.button_pressed=not value if item[3]=="studio_tutorial_complete" else value
		var base: TextureRect=image(toggle,"components/toggle-base.png",Rect2(0,3,154,59),false)
		var thumb: TextureRect=image(toggle,"components/toggle-knob.png",Rect2(88 if toggle.button_pressed else 8,5,54,54))
		base.modulate=Color("a9dfbb") if toggle.button_pressed else Color("817b78")
		toggle.toggled.connect(func(v: bool):
			GameSettings.set_value(item[2],item[3],not v if item[3]=="studio_tutorial_complete" else v)
			base.modulate=Color("a9dfbb") if v else Color("817b78")
			if bool(GameSettings.get_value("accessibility","reduced_motion",false)): thumb.position.x=88 if v else 8
			else: thumb.create_tween().tween_property(thumb,"position:x",88.0 if v else 8.0,.15)
			if item[3]=="fullscreen": App.apply_settings())
	button(p,"back",Rect2(440,715,240,90),func():
		GameSettings.save(); d.overlay.queue_free()
		if on_close.is_valid(): on_close.call(),"保存并返回","返回").name="CloseSettings"
	return d.overlay

static func guide(parent: Node) -> ColorRect:
	var d: Dictionary=modal(parent,"把旋律，录成你的唱片",830,1320)
	var items: Array=[["listen","听","先听固定旋律与手牌"],["exchange","配","选牌加入伴奏，听下一小节"],["record","录","满意后录下，连续完成五段"]]
	for i: int in range(3):
		var x: float=80+i*405
		image(d.panel,"components/paper-note.png",Rect2(x,155,350,420),false)
		icon(d.panel,items[i][0],Rect2(x+100,200,150,150))
		label(d.panel,items[i][1],Rect2(x+35,365,280,65),42,INK)
		var text: Label=StudioUI.label(d.panel,items[i][2],Rect2(x+42,440,266,80),22,INK,true)
		text.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	label(d.panel,"装备解锁对应牌池；两条伴奏起步，可在段间扩充。",Rect2(100,610,1120,50),23)
	button(d.panel,"back",Rect2(535,705,250,90),func(): d.overlay.queue_free(),"返回","返回")
	return d.overlay

static func result(parent: Node,run: ArrangementRun,archived: bool,retry: Callable) -> ColorRect:
	var d: Dictionary=modal(parent,"唱片已录下" if archived else "收藏尚未完成",960,1730)
	var p: Panel=d.panel
	image(p,"components/deck-tray.png",Rect2(70,140,510,660),false)
	StudioUI.paper_image(p,StudioUI.album_cover(run.song_id),Rect2(110,160,440,440))
	paper_title(p,str(run.song_metadata().get("name",run.song_id)),Rect2(105,620,450,80),30)
	turntable(p,Rect2(650,300,930,545))
	image(p,"components/paper-note.png",Rect2(700,100,790,195),false)
	var result_text: String=("委托完成" if run.score>=run.target else "录音已保留") if run.is_session() else "作品已收藏"
	label(p,result_text if archived else "写入失败，可重试",Rect2(760,115,670,60),35,INK)
	label(p,"%d / %d"%[run.score,run.target],Rect2(790,180,605,60),34,INK)
	if archived:
		button(p,"play",Rect2(810,750,240,105),func():
			if not App.library.is_empty(): App.play_work(App.library[0]),"回放完整作品","回放").name="PlayCompletedRecord"
		button(p,"library",Rect2(1085,750,240,105),func(): App.show_library(),"打开我的唱片","唱片架").name="ResultLibraryButton"
		button(p,"home",Rect2(1360,750,240,105),func(): App.show_menu(),"返回主菜单","首页").name="ResultHomeButton"
	else:
		button(p,"save",Rect2(810,750,360,105),retry,"重试收藏","重试收藏").name="RetryArchiveButton"
		button(p,"home",Rect2(1240,750,360,105),func(): App.show_menu(),"保留录音并返回","返回")
	return d.overlay
