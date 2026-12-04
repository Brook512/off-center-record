class_name StudioUI
extends RefCounted

const CREAM: Color = Color("efdfc7")
const MUTED: Color = Color("a89bb2")
const GOLD: Color = Color("e5b87b")
const MINT: Color = Color("a8ddc4")
static var textures: Dictionary = {}
static var skin: Dictionary = {}
static var song_skin: String = "rain-night-walk"
static var fonts: Dictionary = {}

static func font_asset(path: String) -> Font:
	# Reuse the same font resources across scene transitions.
	if not fonts.has(path): fonts[path]=load(path)
	return fonts[path]

static func set_song_skin(song_id: String) -> void:
	song_skin = song_id

static func theme_info(song_id: String) -> Dictionary:
	if skin.is_empty():
		skin = JSON.parse_string(FileAccess.get_file_as_string("res://content/paper_skin.json"))
	var theme_id: String = str(SongCatalog.get_song(song_id).get("theme_id",song_id))
	return skin.get("themes",{}).get(theme_id,skin.get("themes",{}).get("rain-night-walk",{})).duplicate(true)

static func theme_texture_id(song_id: String, slot: String) -> String:
	var fallback: Dictionary={"scene":"scene-room","cover":"card-back","front":"card-front","back":"card-back"}
	return str(theme_info(song_id).get(slot,fallback.get(slot,"card-back")))

static func album_cover(song_id: String) -> String:
	return theme_texture_id(song_id,"cover")

static func paper_tex(id: String) -> Texture2D:
	if skin.is_empty():
		skin = JSON.parse_string(FileAccess.get_file_as_string("res://content/paper_skin.json"))
	var cache_id: String = "paper:" + id
	if not textures.has(cache_id):
		var definition: Dictionary = skin.get("textures", {}).get(id, {})
		if definition.is_empty():
			return tex(id)
		var atlas: AtlasTexture = AtlasTexture.new()
		atlas.atlas = load(str(definition.path))
		var bounds: Array = definition.region
		atlas.region = Rect2(float(bounds[0]),float(bounds[1]),float(bounds[2]),float(bounds[3]))
		textures[cache_id] = atlas
	return textures[cache_id]

static func tex(id: String) -> Texture2D:
	if not textures.has(id):
		textures[id] = load("res://assets/" + id + ".png")
	return textures[id]

static func rect(node: Control, box: Rect2) -> Control:
	node.position = box.position
	node.size = box.size
	return node

static func setup(root: Control) -> void:
	var theme: Theme = Theme.new()
	theme.default_font = font_asset("res://assets/fonts/rainy-ui-sans.woff2")
	theme.default_font_size = 22
	root.theme = theme
	var background: TextureRect=paper_image(root,theme_texture_id(song_skin,"scene"),Rect2(0,0,1920,1080))
	background.name="SceneBackground"
	var shade: ColorRect = ColorRect.new()
	shade.color = Color(0.035,0.04,0.09,0.08)
	shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(shade)
	rect(shade,Rect2(0,0,1920,1080))

static func image(parent: Node, id: String, box: Rect2) -> TextureRect:
	var img: TextureRect = TextureRect.new()
	img.texture = tex(id)
	img.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	img.stretch_mode = TextureRect.STRETCH_SCALE
	img.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	img.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(img)
	rect(img,box)
	return img

static func paper_image(parent: Node, id: String, box: Rect2) -> TextureRect:
	var img: TextureRect = TextureRect.new()
	img.texture = paper_tex(id)
	img.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	img.stretch_mode = TextureRect.STRETCH_SCALE
	img.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	img.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(img)
	rect(img,box)
	return img

static func label(parent: Node, value: String, box: Rect2, font_size: int = 22, color: Color = CREAM, wrap: bool = false) -> Label:
	var node: Label = Label.new()
	# Establish wrapping, width and the inherited theme before shaping text.
	# Shaping at zero width raises minimum height; later widening recalculates
	# that minimum but does not shrink the already expanded Control rectangle.
	if wrap: node.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
	node.add_theme_font_size_override("font_size",font_size)
	node.add_theme_color_override("font_color",color)
	if font_size >= 28:
		node.add_theme_font_override("font",font_asset("res://assets/fonts/rainy-paper-title-500.woff2"))
	node.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rect(node,box)
	parent.add_child(node)
	node.text = value
	rect(node,box)
	return node

static func frame(parent: Node, box: Rect2) -> Panel:
	var panel: Panel = Panel.new()
	var style: StyleBoxTexture = StyleBoxTexture.new()
	style.texture = paper_tex("monitor")
	for side: int in [SIDE_LEFT,SIDE_TOP,SIDE_RIGHT,SIDE_BOTTOM]:
		style.set_texture_margin(side,48)
		style.set_expand_margin(side,3)
	panel.add_theme_stylebox_override("panel",style)
	parent.add_child(panel)
	rect(panel,box)
	return panel

static func flat(color: Color, border: Color = Color("78606e")) -> StyleBoxFlat:
	var style: StyleBoxFlat = StyleBoxFlat.new()
	style.bg_color=color
	style.border_color=border
	style.set_border_width_all(1)
	style.set_content_margin_all(8)
	return style

static func button(parent: Node, value: String, box: Rect2, callback: Callable, skin: String = "", font_size: int = 21) -> Button:
	var node: Button = Button.new()
	node.add_theme_font_size_override("font_size",font_size)
	node.add_theme_color_override("font_color",CREAM)
	if skin.is_empty():
		for state: String in ["normal","hover","pressed","disabled"]:
			var generated: StyleBoxTexture=StyleBoxTexture.new()
			generated.texture=ArtUI.texture("components/button-rect-base.png")
			generated.modulate_color=Color(.42,.44,.48) if state=="disabled" else Color.WHITE
			generated.set_content_margin_all(10)
			node.add_theme_stylebox_override(state,generated)
		node.add_theme_color_override("font_disabled_color",Color("817687"))
	else:
		for state: String in ["normal","hover","pressed","disabled"]:
			var style: StyleBoxTexture = StyleBoxTexture.new()
			style.texture=tex(skin)
			node.add_theme_stylebox_override(state,style)
	node.mouse_entered.connect(func(): _button_tint(node,Color(1.12,1.12,1.12)))
	node.mouse_exited.connect(func(): _button_tint(node,Color.WHITE))
	node.button_down.connect(func(): _button_tint(node,Color(0.82,0.86,0.88)))
	node.button_up.connect(func(): _button_tint(node,Color.WHITE))
	node.focus_entered.connect(func(): _button_tint(node,Color(1.12,1.12,1.12)))
	node.focus_exited.connect(func(): _button_tint(node,Color.WHITE))
	node.add_theme_stylebox_override("focus",flat(Color(0,0,0,0),GOLD))
	parent.add_child(node)
	rect(node,box)
	# Assign text after the inherited theme and rectangle are available.
	node.text=value
	var feedback: Node=Engine.get_main_loop().root.get_node_or_null("UiFeedback")
	if feedback!=null: feedback.attach_button(node)
	# Actions may rebuild the interface. Finish GUI release dispatch before
	# detaching its focused/pressed Button and changing hit-test targets.
	node.pressed.connect(func(): callback.call_deferred())
	return node

static func cue(name: String) -> void:
	var feedback: Node=Engine.get_main_loop().root.get_node_or_null("UiFeedback")
	if feedback!=null: feedback.play_cue(name)

static func _button_tint(node: Button, color: Color) -> void:
	if node.disabled:
		return
	var previous: Tween=node.get_meta("hover_tween") if node.has_meta("hover_tween") else null
	if is_instance_valid(previous):
		previous.kill()
	if bool(GameSettings.get_value("accessibility","reduced_motion",false)):
		node.modulate=color
		return
	var tween: Tween=node.create_tween()
	node.set_meta("hover_tween",tween)
	tween.tween_property(node,"modulate",color,0.12)

static func modal(parent: Node, title: String, height: float = 600) -> Dictionary:
	return ArtUI.modal(parent,title,height,920)

static func animate_in(node: Control) -> void:
	if bool(GameSettings.get_value("accessibility","reduced_motion",false)):
		return
	node.modulate.a=0.0
	var tween: Tween=node.create_tween()
	tween.tween_property(node,"modulate:a",1.0,0.3)

static func settings(parent: Node, on_close: Callable = Callable()) -> ColorRect:
	return ArtUI.settings(parent,on_close)
