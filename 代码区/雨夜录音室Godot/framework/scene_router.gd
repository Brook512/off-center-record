extends Node
## Presentation adapter using GGT's real resource loader and scene-history services.

signal scene_transition_started(path: String, params: Dictionary)
signal scene_transition_finished
signal scene_load_failed(path: String)

const History = preload("res://third_party/ggt/core/scenes/scenes-history.gd")
const Loader = preload("res://third_party/ggt/core/utils/resource_multithread_loader.gd")
const SceneData = preload("res://third_party/ggt/core/scenes/scene-data.gd")

var _history = History.new()
var _loader = Loader.new()
var _changing_scene := false
var _layer: CanvasLayer
var _cover: ColorRect

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_layer = CanvasLayer.new()
	_layer.layer = 100
	add_child(_layer)
	_cover = ColorRect.new()
	_cover.color = Color(0.035, 0.045, 0.08, 0.0)
	_cover.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_cover.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_layer.add_child(_cover)
	call_deferred("_seed_history")

func _seed_history() -> void:
	if get_tree().current_scene != null:
		_history.add(get_tree().current_scene.scene_file_path, {})

func get_current_scene_data():
	var data = _history.get_last_loaded_scene_data()
	return data if data != null else SceneData.new()

func is_changing_scene() -> bool:
	return _changing_scene

func change_scene(path: String, params: Dictionary = {}) -> void:
	if _changing_scene:
		return
	if not ResourceLoader.exists(path, "PackedScene"):
		push_error("Scene not found: " + path)
		scene_load_failed.emit(path)
		return
	_changing_scene = true
	_cover.mouse_filter = Control.MOUSE_FILTER_STOP
	var was_paused := get_tree().paused
	get_tree().paused = true
	scene_transition_started.emit(path, params)
	await _fade(1.0)
	# GGT loader always emits, including its patched cached-resource branch.
	_loader.load_resource(path)
	var resource = await _loader.resource_loaded
	if resource is PackedScene:
		var result: Error = get_tree().change_scene_to_packed(resource)
		if result == OK:
			_history.add(path, params.duplicate(true))
			await get_tree().process_frame
		else:
			scene_load_failed.emit(path)
	else:
		scene_load_failed.emit(path)
	await _fade(0.0)
	get_tree().paused = was_paused
	_cover.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_changing_scene = false
	scene_transition_finished.emit()

func restart_scene() -> void:
	var data = get_current_scene_data()
	change_scene(data.path, data.params if data.params is Dictionary else {})

func restart_scene_with_params(params: Dictionary) -> void:
	change_scene(get_current_scene_data().path, params)

func _fade(alpha: float) -> void:
	var reduced := false
	var settings := get_node_or_null("/root/GameSettings")
	if settings:
		reduced = bool(settings.get_value("accessibility", "reduced_motion", false))
	var tween := create_tween().set_pause_mode(Tween.TWEEN_PAUSE_PROCESS)
	tween.tween_property(_cover, "color:a", alpha, 0.01 if reduced else 0.16)
	await tween.finished
