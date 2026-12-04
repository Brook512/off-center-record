extends Control

var active_work: Dictionary={}
var hero_cover: TextureRect
var hero_title: Label
var hero_status: Label
var play: Button
var ambient_clock: float=0.0
var room_rain: ShaderMaterial

func _ready() -> void:
	ArtUI.setup_font(self)
	room_rain=ArtUI.room(self)
	ArtUI.paper_title(self,"我的唱片",Rect2(80,35,520,95),45)
	ArtUI.button(self,"home",Rect2(1730,35,110,110),func(): App.show_menu(),"返回主菜单","",true).name="BackToMenuButton"
	ArtUI.image(self,"components/deck-tray.png",Rect2(115,155,580,530),false)
	hero_cover=StudioUI.paper_image(self,StudioUI.album_cover("rain-night-walk"),Rect2(185,150,420,420))
	hero_title=ArtUI.paper_title(self,"",Rect2(125,590,570,80),32)
	ArtUI.turntable(self,Rect2(780,215,1010,525))
	ArtUI.image(self,"components/paper-note.png",Rect2(1000,30,610,180),false)
	hero_status=ArtUI.label(self,"",Rect2(1040,75,530,75),29,ArtUI.INK)
	play=ArtUI.button(self,"play",Rect2(1120,560,300,112),_play_active,"回放完整作品","回放",true)
	play.name="PlaySelectedWork"
	var scroll: ScrollContainer=ScrollContainer.new()
	scroll.name="ArchivedRecords"
	scroll.horizontal_scroll_mode=ScrollContainer.SCROLL_MODE_DISABLED
	add_child(scroll); StudioUI.rect(scroll,Rect2(105,735,1710,315))
	var grid: GridContainer=GridContainer.new()
	grid.columns=5
	grid.add_theme_constant_override("h_separation",24)
	grid.add_theme_constant_override("v_separation",24)
	scroll.add_child(grid)
	if App.library.is_empty():
		hero_cover.hide(); hero_title.text="第一张唱片，等待你录下"
		hero_status.text="完成五段后，作品会收藏在这里"
		play.disabled=true
		play.modulate=Color(.4,.4,.43)
		var empty: Label=ArtUI.label(grid,"录完一首，再回来听听你的选择。",Rect2(0,0,1640,160),29)
		empty.custom_minimum_size=Vector2(1640,160); empty.name="EmptyLibrary"
		return
	for index: int in range(App.library.size()):
		var work: Dictionary=App.library[index]
		var id: String=str(work.get("song_id","before_rain"))
		var song: Dictionary=SongCatalog.get_song(id)
		var p: Panel=ArtUI.panel(grid,Rect2(0,0,310,290),"components/deck-tray.png")
		p.name="Work_%d"%index; p.set_meta("song_id",id)
		p.custom_minimum_size=Vector2(310,290)
		StudioUI.paper_image(p,StudioUI.album_cover(id),Rect2(30,20,190,190)).name="WorkCover"
		var title: Label=ArtUI.label(p,str(work.get("name",song.get("name",id))),Rect2(15,220,280,40),22)
		title.name="WorkTitle"; title.text_overrun_behavior=TextServer.OVERRUN_TRIM_ELLIPSIS
		var choose: Button=ArtUI.hit(p,Rect2(20,15,205,205),func(): _select(work),title.text)
		choose.name="SelectWork_%d"%index
		ArtUI.button(p,"play",Rect2(225,130,70,70),func(): App.play_work(work),"播放完整作品","",true).name="PlayWork_%d"%index
	_select(App.library[0])

func _select(work: Dictionary) -> void:
	active_work=work
	var id: String=str(work.get("song_id","before_rain"))
	hero_cover.texture=StudioUI.paper_tex(StudioUI.album_cover(id))
	hero_title.text=str(work.get("name",id))
	var session: Dictionary=work.get("run",{}).get("session",{})
	var title: String="委托完成" if not session.is_empty() and int(work.get("score",0))>=int(work.get("target",1)) else "录音已保存"
	hero_status.text="%s   %d 段\n%s / %s"%[title,work.get("history",[]).size(),work.get("score",0),work.get("target",0)]
	StudioUI.animate_in(hero_cover)

func _play_active() -> void:
	if not active_work.is_empty(): App.play_work(active_work)

func _process(delta: float) -> void:
	var reduced: bool=bool(GameSettings.get_value("accessibility","reduced_motion",false))
	if not reduced and DisplayServer.window_is_focused(): ambient_clock+=delta
	if room_rain!=null:
		room_rain.set_shader_parameter("ambient_time",ambient_clock)
		room_rain.set_shader_parameter("amount",0.0 if reduced else .12)

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("ui_cancel"): App.show_menu()
