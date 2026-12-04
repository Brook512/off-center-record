extends Control

var popup: Control
var selected_song: String = "rain-night-walk"
var selections: Dictionary = {}
var song_detail: Label
var song_title: Label
var song_cover: TextureRect
var new_game_button: Button
var landing: Control
var shelf: Control
var selector_panel: Panel
var page: int = 0
var all_songs: Array = []
var page_readout: Label
var preview_audio: StudioAudio
var preview_button: Button
var is_shelf: bool = false
var turntable: Dictionary={}
var disc_angle: float=0.0
var last_preview_time: float=-1.0
var ambient_clock: float=0.0
var landing_rain: ShaderMaterial
var shelf_rain: ShaderMaterial
var preview_state: String=""

func _ready() -> void:
	ArtUI.setup_font(self)
	all_songs=SongCatalog.playable_songs()
	_build_landing()
	_build_shelf()
	_select_song(selected_song)
	_show_landing()
	if "--albums" in OS.get_cmdline_user_args(): _show_shelf()

func _build_landing() -> void:
	landing=Control.new(); landing.name="StoreEntrance"
	add_child(landing); StudioUI.rect(landing,Rect2(0,0,1920,1080))
	ArtUI.image(landing,"scenes/far-city-left.png",Rect2(0,0,1080,1080),false,false)
	ArtUI.image(landing,"scenes/far-city-right.png",Rect2(960,0,1080,1080),false,false)
	landing_rain=ArtUI.rain(landing,Rect2(0,0,1920,1080))
	var room_left: TextureRect=ArtUI.image(landing,"scenes/interior-backplate.png",Rect2(480,355,750,610),false,false)
	var room_door: TextureRect=ArtUI.image(landing,"scenes/interior-backplate.png",Rect2(1230,355,600,610),false,false)
	ArtUI.lamplight(room_left,Vector2(.76,.19),Vector2(.76,.19),.92,true)
	ArtUI.lamplight(room_door,Vector2(.49,.19),Vector2(.49,.19),.98,true)
	var rack: TextureRect=ArtUI.image(landing,"scenes/record-rack.png",Rect2(560,555,670,400),false)
	ArtUI.lamplight(rack,Vector2(.7,-.2),Vector2(.7,-.2),.65,true)
	ArtUI.image(landing,"decor/lamp-unlit.png",Rect2(995,348,125,165))
	ArtUI.image(landing,"decor/lamp-unlit.png",Rect2(1475,350,125,165))
	for n: int in range(mini(3,all_songs.size())):
		var rear_cover: TextureRect=StudioUI.paper_image(landing,StudioUI.album_cover(str(all_songs[(n+3)%all_songs.size()].id)),Rect2(660+n*150,455,115,115))
		rear_cover.modulate=Color(1.16,1.02,.8)
	for i: int in range(mini(3,all_songs.size())):
		StudioUI.paper_image(landing,StudioUI.album_cover(str(all_songs[i].id)),Rect2(620+i*180,605,155,155))
	var facade: TextureRect=ArtUI.image(landing,"scenes/store-facade.png",Rect2(330,70,1570,924),false,false)
	ArtUI.lamplight(facade,Vector2(.15,.38),Vector2(.882,.38),.65)
	ArtUI.label(landing,"雨夜录音室",Rect2(795,258,690,110),66,StudioUI.CREAM)
	var left_lamp: TextureRect=ArtUI.image(landing,"decor/lamp-unlit.png",Rect2(485,225,170,205))
	var right_lamp: TextureRect=ArtUI.image(landing,"decor/lamp-unlit.png",Rect2(1630,230,170,205))
	ArtUI.lamplight(left_lamp,Vector2(.5,.86),Vector2(.5,.86),.85)
	ArtUI.lamplight(right_lamp,Vector2(.5,.86),Vector2(.5,.86),.85)
	ArtUI.image(landing,"decor/hydrangea-corner.png",Rect2(240,675,420,405))
	var flowers: TextureRect=ArtUI.image(landing,"decor/hydrangea-corner.png",Rect2(1575,0,345,380))
	flowers.flip_h=true
	ArtUI.image(landing,"decor/hanging-medallion.png",Rect2(1340,380,290,450),false)
	ArtUI.icon(landing,"play",Rect2(1420,530,130,130))
	ArtUI.label(landing,"继续" if App.has_save() else "进店",Rect2(1390,758,195,55),34,ArtUI.INK)
	var enter: Button=ArtUI.hit(landing,Rect2(1365,502,245,316),_continue if App.has_save() else _show_shelf,"继续上次录音" if App.has_save() else "进入唱片架")
	enter.name="ContinueButton" if App.has_save() else "EnterShopButton"
	ArtUI.image(landing,"components/felt-tray.png",Rect2(1000,895,870,155),false)
	ArtUI.button(landing,"library",Rect2(1040,920,170,110),_show_shelf,"选择唱片","唱片").name="OpenAlbumsButton"
	ArtUI.button(landing,"listen",Rect2(1240,920,170,110),func(): App.show_library(),"我的作品","作品").name="LandingLibraryButton"
	ArtUI.button(landing,"settings",Rect2(1440,920,170,110),func(): popup=ArtUI.settings(self),"设置","设置").name="LandingSettingsButton"
	ArtUI.button(landing,"guide",Rect2(1640,920,170,110),func(): popup=ArtUI.guide(self),"玩法手册","手册").name="GuideButton"
	ArtUI.button(landing,"exit",Rect2(1770,25,125,125),func(): App.quit_game(),"退出游戏","退出").name="QuitButton"
	var credits: Button=ArtUI.hit(landing,Rect2(30,997,180,60),_credits,"制作与鸣谢")
	ArtUI.label(credits,"制作与鸣谢",Rect2(0,7,180,45),18)
	credits.name="CreditsButton"

func _build_shelf() -> void:
	shelf=Control.new(); shelf.name="AlbumShelf"
	add_child(shelf); StudioUI.rect(shelf,Rect2(0,0,1920,1080))
	shelf_rain=ArtUI.room(shelf)
	ArtUI.image(shelf,"scenes/record-rack.png",Rect2(35,170,1220,820),false)
	ArtUI.paper_title(shelf,"唱片架",Rect2(370,35,600,100),46)
	ArtUI.button(shelf,"back",Rect2(45,40,100,100),_show_landing,"返回店门", "",true).name="BackToEntranceButton"
	ArtUI.button(shelf,"settings",Rect2(1765,35,100,100),func(): popup=ArtUI.settings(self),"设置","",true).name="SettingsButton"
	ArtUI.button(shelf,"listen",Rect2(1625,35,100,100),func(): App.show_library(),"我的作品","",true).name="LibraryButton"
	var rack: Control=Control.new(); rack.name="RecordRack"
	shelf.add_child(rack); StudioUI.rect(rack,Rect2(100,245,1100,650))
	for i: int in range(all_songs.size()):
		var song: Dictionary=all_songs[i]
		var id: String=str(song.id)
		var local: int=i%8
		var box: Rect2=Rect2((local%4)*270,floori(local/4.0)*315,240,275)
		var b: Button=ArtUI.hit(rack,box,func(): _select_song(id),"选择 "+str(song.name))
		b.name="Song_"+id.replace("-","_")
		var cover: TextureRect=StudioUI.paper_image(b,StudioUI.album_cover(id),Rect2(10,5,220,220))
		cover.name="Cover"
		ArtUI.paper_title(b,str(song.name),Rect2(8,231,224,40),20)
		b.set_meta("album_page",floori(i/8.0))
		selections[id]=b
	ArtUI.button(shelf,"back",Rect2(340,950,90,90),func(): _change_page(-1),"上一页","",true).name="PreviousAlbumPage"
	var next: Button=ArtUI.button(shelf,"back",Rect2(875,950,90,90),func(): _change_page(1),"下一页","",true)
	next.name="NextAlbumPage"; next.get_node("Artwork").get_child(1).flip_h=true
	page_readout=ArtUI.label(shelf,"",Rect2(470,965,365,60),26)
	selector_panel=ArtUI.panel(self,Rect2(1280,145,595,875))
	selector_panel.name="SelectedRecord"
	song_title=ArtUI.paper_title(selector_panel,"",Rect2(55,30,485,85),31)
	song_title.name="SelectedTitle"
	song_title.text_overrun_behavior=TextServer.OVERRUN_TRIM_ELLIPSIS
	song_detail=ArtUI.label(selector_panel,"",Rect2(65,120,465,50),24)
	song_detail.name="SelectedDetails"
	song_cover=StudioUI.paper_image(selector_panel,StudioUI.album_cover(selected_song),Rect2(145,205,305,305))
	song_cover.name="SelectedCover"
	turntable=ArtUI.turntable(selector_panel,Rect2(55,452,485,280))
	preview_button=ArtUI.button(selector_panel,"play",Rect2(70,738,100,100),_preview,"试听固定旋律","试听",true)
	preview_button.name="PreviewAlbumButton"
	ArtUI.button(selector_panel,"record",Rect2(190,730,215,110),_commission_menu,"选择委托开始录音","接委托",true).name="CommissionButton"
	new_game_button=ArtUI.button(selector_panel,"music",Rect2(425,738,100,100),_new_game,"自由录音","自由",true)
	new_game_button.name="NewGameButton"
	_refresh_page()

func _show_landing() -> void:
	_stop_preview()
	is_shelf=false; landing.show(); shelf.hide(); selector_panel.hide()
	StudioUI.animate_in(landing)

func _show_shelf() -> void:
	is_shelf=true; landing.hide(); shelf.show(); selector_panel.show()
	StudioUI.animate_in(shelf); StudioUI.animate_in(selector_panel)

func _change_page(amount: int) -> void:
	page=posmod(page+amount,maxi(1,ceili(all_songs.size()/8.0)))
	_refresh_page()

func _refresh_page() -> void:
	for id: String in selections:
		var b: Button=selections[id]
		b.visible=int(b.get_meta("album_page"))==page
	page_readout.text="%02d  /  %02d"%[page+1,maxi(1,ceili(all_songs.size()/8.0))]

func _stop_preview() -> void:
	if is_instance_valid(preview_audio): preview_audio.stop()
	last_preview_time=-1.0
	if is_instance_valid(preview_button): preview_button.tooltip_text="试听固定旋律"

func _preview() -> void:
	if is_instance_valid(preview_audio) and (preview_audio.is_playing or preview_audio.is_start_pending):
		_stop_preview(); return
	if not is_instance_valid(preview_audio):
		preview_audio=StudioAudio.new(); add_child(preview_audio)
	var sample: ArrangementRun=ArrangementRun.new()
	sample.new_run(1,false,selected_song)
	preview_audio.set_song(selected_song)
	preview_audio.set_segment(1)
	preview_audio.set_tracks(sample.tracks)
	preview_audio.start()
	preview_button.tooltip_text="停止试听"

func _process(_delta: float) -> void:
	var reduced: bool=bool(GameSettings.get_value("accessibility","reduced_motion",false))
	if not reduced and not is_instance_valid(popup) and DisplayServer.window_is_focused(): ambient_clock+=_delta
	for material: ShaderMaterial in [landing_rain,shelf_rain]:
		if material!=null:
			material.set_shader_parameter("ambient_time",ambient_clock)
			material.set_shader_parameter("amount",0.0 if reduced else .12)
	var next_state: String="pending" if is_instance_valid(preview_audio) and preview_audio.is_start_pending else "playing" if is_instance_valid(preview_audio) and preview_audio.is_playing else "idle"
	if next_state!=preview_state and is_instance_valid(preview_button):
		preview_state=next_state
		ArtUI.set_button_content(preview_button,"clock" if preview_state=="pending" else "pause" if preview_state=="playing" else "play","准备" if preview_state=="pending" else "暂停" if preview_state=="playing" else "试听")
		preview_button.tooltip_text="取消准备" if preview_state=="pending" else "暂停试听" if preview_state=="playing" else "试听固定旋律"
	if turntable.is_empty() or not is_instance_valid(preview_audio) or not preview_audio.is_playing or preview_audio.is_start_pending:
		last_preview_time=-1.0
		return
	var current: float=preview_audio.current_time
	if last_preview_time>=0.0 and not reduced:
		var elapsed: float=current-last_preview_time
		if elapsed<0.0: elapsed+=preview_audio.get_loop_seconds()
		disc_angle=fposmod(disc_angle+minf(elapsed,.25)*TAU*33.333/60.0,TAU)
		turntable.material.set_shader_parameter("angle",disc_angle)
	last_preview_time=current

func _select_song(id: String) -> void:
	if not selections.has(id) or not SongCatalog.is_playable(id): return
	selected_song = id
	_stop_preview()
	for key: String in selections:
		var b: Button = selections[key]
		b.add_theme_stylebox_override("normal",StudioUI.flat(Color(1,.75,.3,.10),StudioUI.GOLD) if key==id else StyleBoxEmpty.new())
		b.set_meta("selected",key==id)
	var song: Dictionary = SongCatalog.get_song(id)
	var duration: float = 0.0
	for i: int in range(SongCatalog.section_count(id)):
		duration += SongCatalog.loop_seconds(id,i+1)
	song_cover.texture = StudioUI.paper_tex(StudioUI.album_cover(id))
	song_title.text = str(song.name)
	song_title.tooltip_text = str(song.name)
	var meter: Array = song.get("meter",[4,4])
	song_detail.text = "♩ %s     %d/%d     %d 段" % [str(song.bpm),int(meter[0]),int(meter[1]),SongCatalog.section_count(id)]
	song_detail.tooltip_text="完整五段约 %d 秒；%s"%[roundi(duration),"原创程序音乐" if id=="rain-night-walk" else "经典节选与游戏改编"]
	new_game_button.tooltip_text = "录制 " + str(song.name)

func _new_game() -> void:
	if not SongCatalog.is_playable(selected_song): return
	_stop_preview()
	if not App.has_save():
		App.start_run(false,selected_song)
		return
	_replace_confirmation(func(): App.start_run(false,selected_song),"ConfirmNewGameButton")

func _replace_confirmation(begin: Callable,button_name: String,commission: String="") -> void:
	var saved: Dictionary={}
	for suffix: String in ["", ".bak"]:
		var path: String=App.storage_path("run.json")+suffix
		if not FileAccess.file_exists(path): continue
		var data: Variant=JSON.parse_string(FileAccess.get_file_as_string(path))
		if data is Dictionary and data.get("run") is Dictionary:
			var candidate: ArrangementRun=ArrangementRun.new()
			if candidate.from_dict(data.run).is_empty():
				saved=data.run; break
	var d: Dictionary=ArtUI.modal(self,"开始新的唱片？",880,1280)
	popup=d.overlay
	var old_id: String=str(saved.get("song_id",""))
	var old_name: String=str(SongCatalog.get_song(old_id).get("name","未完成录音")) if not old_id.is_empty() else "无法读取旧录音"
	for index: int in range(2):
		var x: float=110+index*650
		ArtUI.image(d.panel,"components/deck-tray.png",Rect2(x,150,410,460),false)
		var song_id: String=old_id if index==0 else selected_song
		if not song_id.is_empty(): StudioUI.paper_image(d.panel,StudioUI.album_cover(song_id),Rect2(x+35,175,340,340))
		else: ArtUI.icon(d.panel,"warning",Rect2(x+110,245,190,190))
		ArtUI.paper_title(d.panel,old_name if index==0 else str(SongCatalog.get_song(selected_song).name),Rect2(x+15,525,380,65),28)
		ArtUI.label(d.panel,("未完成 · %02d / 05"%int(saved.get("segment",1))) if index==0 else CommissionUI.title(commission) if not commission.is_empty() else "新录音 · 01 / 05",Rect2(x,625,410,48),25)
	ArtUI.icon(d.panel,"exchange",Rect2(575,330,130,130))
	ArtUI.label(d.panel,"替换未完成录音；收藏作品保留。",Rect2(180,690,920,45),23,StudioUI.GOLD)
	ArtUI.button(d.panel,"back",Rect2(170,765,360,85),func(): popup.queue_free(),"保留当前未完成录音","保留旧录音").name="CancelReplaceRunButton"
	ArtUI.button(d.panel,"record",Rect2(750,765,360,85),begin,"确认替换并开始新录音","开始新录音").name=button_name

func _continue() -> void:
	_stop_preview()
	var error: String = App.load_run()
	if not error.is_empty():
		popup = StudioUI.modal(self,"无法继续录音",360).overlay
		var p: Panel = popup.get_child(0)
		StudioUI.label(p,error,Rect2(40,110,840,70),21)
		StudioUI.button(p,"返回",Rect2(320,240,260,60),func(): popup.queue_free())

func _commission_menu() -> void:
	if not SongCatalog.is_playable(selected_song): return
	_stop_preview()
	popup=CommissionUI.pick(self,func(id: String):
		if is_instance_valid(popup): popup.queue_free()
		if not App.has_save():
			_begin_commission(id)
			return
		_replace_confirmation(func(): _begin_commission(id),"ConfirmCommissionButton",id))

func _begin_commission(id: String) -> void:
	var error: String=App.start_session(selected_song,id)
	if error.is_empty(): return
	if is_instance_valid(popup): popup.queue_free()
	var d: Dictionary=StudioUI.modal(self,"暂时无法开始",360)
	popup=d.overlay
	StudioUI.label(d.panel,error,Rect2(45,110,830,90),22)
	StudioUI.button(d.panel,"返回",Rect2(330,245,260,60),func(): popup.queue_free())

func _credits() -> void:
	var d: Dictionary = StudioUI.modal(self,"制作与开源鸣谢",840)
	popup = d.overlay
	var body: String = "引擎：Godot / MIT\n基础框架：Crystal Bit Godot Game Template / MIT\n字体：霞鹜文楷、Noto Sans SC、Barlow / SIL OFL 1.1\n美术：项目既有 AI 生成素材，模块与文字独立。\n"
	var text: RichTextLabel = RichTextLabel.new()
	text.name = "CreditsText"
	text.add_text(body)
	for song: Dictionary in SongCatalog.playable_songs():
		text.add_text("\n《%s》\n%s\n" % [song.name,song.get("description","")])
		if song.id == "rain-night-walk":
			text.add_text("原创程序音乐。\n")
		else:
			var source: String = "res://third_party/music/%s/CREDITS.txt" % song.id
			if not FileAccess.file_exists(source): source = str(song.get("credits_path",""))
			text.add_text(FileAccess.get_file_as_string(source) + "\n" if FileAccess.file_exists(source) else str(song.get("attribution","详见游戏附带的音乐署名文件。")) + "\n")
			var license_url: String = str(song.get("license_url",""))
			if license_url.begins_with("https://"):
				text.push_meta(license_url)
				text.add_text("查看本曲来源许可证\n")
				text.pop()
	text.add_text("\n经典曲目为节选与游戏改编；使用自制伴奏及合成音色。\n完整许可证、谱源与改编记录随游戏提供。")
	text.meta_clicked.connect(func(meta: Variant):
		var url: String = str(meta)
		if url.begins_with("https://"): OS.shell_open(url))
	text.add_theme_font_size_override("normal_font_size",20)
	text.add_theme_color_override("default_color",StudioUI.CREAM)
	d.panel.add_child(text)
	StudioUI.rect(text,Rect2(45,100,830,620))
	StudioUI.button(d.panel,"音乐来源文件",Rect2(90,745,340,60),_open_music_credits).name = "MusicCreditsButton"
	StudioUI.button(d.panel,"返回录音室",Rect2(490,745,340,60),func(): popup.queue_free())

func _open_music_credits() -> void:
	var directory: String = OS.get_executable_path().get_base_dir().path_join("MusicCredits")
	if not DirAccess.dir_exists_absolute(directory):
		directory = ProjectSettings.globalize_path("res://third_party/music")
	if DirAccess.dir_exists_absolute(directory): OS.shell_open(directory)

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("ui_cancel"):
		if is_instance_valid(popup): popup.queue_free()
		elif is_shelf: _show_landing()
