extends Node
## Observe actual BaseButton state, including programmatic disabled changes.
## No draw callbacks and no perpetual tween restarts.
var callbacks: Array[Callable]=[]
var previous: String=""

func _process(_delta: float) -> void:
	var b: Button=get_parent() as Button
	if b==null: return
	var state: String="%s/%s/%s/%s/%s"%[b.disabled,b.is_pressed(),b.has_focus(),b.is_hovered(),bool(GameSettings.get_value("accessibility","reduced_motion",false))]
	if state==previous: return
	previous=state
	for refresh: Callable in callbacks:
		if refresh.is_valid(): refresh.call()
