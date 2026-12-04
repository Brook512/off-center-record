extends SceneTree
## Mount a built EXE with --main-pack, then run this script by absolute path.
var paths: Array[String] = []

func _initialize() -> void:
	_collect("res://")
	var failures: Array[String] = []
	var feedback_path := str(ProjectSettings.get_setting("autoload/UiFeedback", "")).trim_prefix("*")
	if feedback_path != "res://audio/ui_feedback.gd" or not ResourceLoader.exists(feedback_path):
		failures.append("MISSING UiFeedback autoload or compiled resource")
	for script: String in ["res://core/session_rules.gd","res://core/session_rules_v2.gd","res://core/phrase_resolver.gd","res://ui/commission_ui.gd","res://ui/art_ui.gd","res://ui/art_button_state.gd","res://ui/album_environment.gd","res://shaders/album_surface.gdshader","res://shaders/album_fabric.gdshader","res://shaders/menu_rain.gdshader","res://shaders/ui_record_spin.gdshader"]:
		if not ResourceLoader.exists(script): failures.append("MISSING runtime resource "+script)
	for path: String in paths:
		if path.contains("ggt-source-cache") or path.begins_with("res://verification/") or path.begins_with("res://tests/") or path.begins_with("res://tools/") or path.begins_with("res://builds/") or path.contains("framework_smoke") or path.contains("smoke_fixture") or path.begins_with("res://audio/test_") or path.get_extension() in ["md", "cmd", "bat", "ps1"]:
			failures.append(path)
		if path.begins_with("res://third_party/music/") and path.get_extension() != "txt":
			failures.append("RESEARCH RESOURCE IN PCK " + path)
	for required: String in ["res://content/catalog.json", "res://content/playtest_catalog.json", "res://content/songs.json", "res://content/paper_skin.json", "res://content/scores/canon-in-d.json", "res://content/scores/rain-night-walk.json", "res://assets/fonts/OFL-LXGW-WenKai.txt", "res://assets/fonts/OFL-Noto-Sans-SC.txt", "res://third_party/music/canon-in-d/ATTRIBUTION.txt", "res://third_party/music/canon-in-d/mutopia-2047/CC-BY-4.0.txt", "res://third_party/ggt/LICENSE.txt", "res://third_party/godot/LICENSE.txt", "res://third_party/godot/COPYRIGHT.txt", "res://project.binary"]:
		if not paths.has(required):
			failures.append("MISSING " + required)
	var catalog: Variant=JSON.parse_string(FileAccess.get_file_as_string("res://content/songs.json"))
	var classics: int=0
	for song: Dictionary in catalog.songs:
		if not song.has("credits_path"): continue
		classics+=1
		for required: String in [str(song.score_file),str(song.credits_path)]:
			if not paths.has(required): failures.append("MISSING "+required)
	if classics!=10: failures.append("Expected ten actual classics; got "+str(classics))
	var artwork_counts: Vector2i = _audit_artwork(failures)
	if failures.is_empty():
		print("EXPORT_AUDIT_OK: %d packed files; %d UI textures with manifest bounds; %d album environments; content and licenses present; development files excluded" % [paths.size(),artwork_counts.x,artwork_counts.y])
	else:
		for failure: String in failures:
			printerr("EXPORT_AUDIT_FAIL: " + failure)
	quit(0 if failures.is_empty() else 1)

func _audit_artwork(failures: Array[String]) -> Vector2i:
	var counts: Vector2i = Vector2i.ZERO
	var ui_path: String = "res://assets/ui-kit/manifest.json"
	var environments_path: String = "res://content/album_environments.json"
	for required: String in [ui_path,environments_path]:
		if not paths.has(required): failures.append("MISSING artwork manifest "+required)
	if not FileAccess.file_exists(ui_path) or not FileAccess.file_exists(environments_path): return counts
	var ui_data: Variant = JSON.parse_string(FileAccess.get_file_as_string(ui_path))
	var environment_data: Variant = JSON.parse_string(FileAccess.get_file_as_string(environments_path))
	if not ui_data is Dictionary or not ui_data.get("assets") is Array:
		failures.append("INVALID UI artwork manifest"); return counts
	if not environment_data is Dictionary or not environment_data.get("themes") is Dictionary:
		failures.append("INVALID environment manifest"); return counts
	for asset: Dictionary in ui_data.assets:
		var relative_path: String = str(asset.get("path",""))
		var full_path: String = "res://assets/ui-kit/"+relative_path
		var texture: Texture2D = _required_texture(full_path,failures)
		if texture == null: continue
		counts.x+=1
		var dimensions: Vector2i = Vector2i(int(asset.get("width",0)),int(asset.get("height",0)))
		if Vector2i(texture.get_size()) != dimensions: failures.append("UI TEXTURE SIZE "+full_path)
		var bounds: Array = asset.get("visible_bbox_alpha16",[])
		if bounds.size()!=4:
			failures.append("MISSING UI trim bounds "+relative_path); continue
		var region: Rect2 = Rect2(float(bounds[0]),float(bounds[1]),float(bounds[2])-float(bounds[0]),float(bounds[3])-float(bounds[1]))
		if region.size.x<=0 or region.size.y<=0 or not Rect2(Vector2.ZERO,texture.get_size()).encloses(region):
			failures.append("INVALID UI trim bounds "+relative_path); continue
		# The command-line audit has no game autoloads; validate the packed texture
		# and the identical atlas bounds consumed by ArtUI without loading UI logic.
		var trimmed: AtlasTexture = AtlasTexture.new()
		trimmed.atlas=texture
		trimmed.region=region
		if trimmed.get_size()!=region.size:
			failures.append("UI ATLAS SIZE MISMATCH "+relative_path)
	if counts.x!=int(ui_data.get("summary",{}).get("total_png",-1)):
		failures.append("UI manifest count differs from loadable textures")
	var themes: Dictionary = environment_data.themes
	if themes.size()!=11: failures.append("Expected eleven album environments; got "+str(themes.size()))
	for song_id: String in themes:
		var theme: Dictionary = themes[song_id]
		var far: Texture2D = _required_texture(str(theme.get("far","")),failures)
		var source_size: Array = theme.get("source_size",[])
		if far!=null:
			counts.y+=1
			if source_size.size()!=2 or Vector2i(far.get_size())!=Vector2i(int(source_size[0]),int(source_size[1])):
				failures.append("ENVIRONMENT TEXTURE SIZE "+song_id)
		for motion: Dictionary in theme.get("motion",[]):
			var moving_texture: Texture2D = _required_texture(str(motion.get("texture","")),failures)
			var motion_size: Array = motion.get("size",[])
			if moving_texture!=null and (motion_size.size()!=2 or Vector2i(moving_texture.get_size())!=Vector2i(int(motion_size[0]),int(motion_size[1]))):
				failures.append("ENVIRONMENT MOTION SIZE "+song_id+"/"+str(motion.get("id","")))
	return counts

func _required_texture(path: String,failures: Array[String]) -> Texture2D:
	if path.is_empty() or not ResourceLoader.exists(path):
		failures.append("MISSING artwork texture "+path); return null
	var texture: Texture2D = load(path) as Texture2D
	if texture==null: failures.append("UNLOADABLE artwork texture "+path)
	return texture

func _collect(directory: String) -> void:
	var folder := DirAccess.open(directory)
	if folder == null:
		return
	folder.include_hidden = true
	for file: String in folder.get_files():
		paths.append(directory.path_join(file))
	for child: String in folder.get_directories():
		_collect(directory.path_join(child))
