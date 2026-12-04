class_name CommissionUI
extends RefCounted
## Physical cards and existing instrument artwork; all labels stay editable.

const IDS: Array[String]=["space","groove","sustain"]
const TITLES: Dictionary={"space":"留出呼吸","groove":"错拍同行","sustain":"绵延余音"}
const ICONS: Dictionary={"space":"keys","groove":"drums","sustain":"bass"}
const BRIEFS: Dictionary={
	"space":"少一些声部\n让旋律有呼吸的空隙",
	"groove":"至少两件乐器\n让起音在主拍之间交错",
	"sustain":"让非打击乐音缓缓延续\n别用太多起音挤满空间"
}

static func title(id: String) -> String:
	return str(TITLES.get(id,id))

static func pick(parent: Node, chosen: Callable) -> ColorRect:
	var d: Dictionary=ArtUI.modal(parent,"选一张委托",820,1260)
	for index: int in range(IDS.size()):
		var id: String=IDS[index]
		var x: float=70+index*385
		var b: Button=ArtUI.hit(d.panel,Rect2(x,170,350,420),func(): chosen.call(id))
		b.name="Commission_"+id
		b.tooltip_text=str(BRIEFS[id])+"。选定后仍从鼓组、贝斯和两条伴奏轨开始。"
		ArtUI.image(b,"components/paper-note.png",Rect2(0,0,350,420),false)
		ArtUI.icon(b,"contract_"+id,Rect2(90,50,170,170))
		var heading: Label=StudioUI.label(b,title(id),Rect2(25,250,300,60),32,ArtUI.INK)
		heading.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
		var detail: Label=StudioUI.label(b,BRIEFS[id],Rect2(35,320,280,75),20,ArtUI.INK,true)
		detail.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	ArtUI.phase_strip(d.panel,1,Rect2(420,620,420,65))
	ArtUI.label(d.panel,"五段录音 · 四枚印章",Rect2(420,690,420,40),23)
	ArtUI.button(d.panel,"back",Rect2(90,670,220,90),func(): d.overlay.queue_free(),"返回唱片架","返回").name="CloseCommissionPicker"
	return d.overlay

static func details(parent: Node, run: ArrangementRun) -> ColorRect:
	var result: Dictionary=run.preview()
	var d: Dictionary=ArtUI.modal(parent,title(str(run.session.commission_id)),850,1510)
	ArtUI.icon(d.panel,"contract_"+str(run.session.commission_id),Rect2(75,45,90,90))
	ArtUI.label(d.panel,run.session_phase_name()+" · %d%%"%int(result.get("fulfillment",0)),Rect2(525,125,460,55),33,StudioUI.MINT)
	var criteria: Array=result.get("criteria",[])
	var width: float=minf(395.0,1360.0/maxi(1,criteria.size()))
	var start: float=(1510.0-width*criteria.size())*.5
	for index: int in range(criteria.size()):
		var criterion: Dictionary=criteria[index]
		var x: float=start+index*width
		var card: Panel=ArtUI.panel(d.panel,Rect2(x+12,215,width-24,390),"components/paper-note.png")
		card.tooltip_text=str(criterion.get("description",""))
		card.name="Criterion_"+str(criterion.id)
		var id: String=str(criterion.id)
		var met: bool=bool(criterion.get("met",false))
		var glyph: String={"density":"metronome","voices":"slots","coverage":"contract_space","tonal_voices":"keys","offpulse":"contract_groove","sustain":"contract_sustain"}.get(id,"music")
		ArtUI.icon(card,glyph,Rect2((width-144)*.5,25,120,120))
		ArtUI.label(card,str(criterion.name),Rect2(15,160,width-54,50),29,ArtUI.INK)
		_criterion_meter(card,criterion,Rect2(30,240,width-84,25))
		ArtUI.label(card,criterion_readout(criterion),Rect2(16,280,width-56,50),26,ArtUI.INK)
		var led: TextureRect=ArtUI.image(card,"components/led-lens.png",Rect2((width-64)*.5,338,40,40))
		led.modulate=StudioUI.MINT if met else StudioUI.GOLD
	ArtUI.label(d.panel,"同时满足，即可盖章",Rect2(420,635,670,48),25)
	ArtUI.button(d.panel,"back",Rect2(575,715,360,90),func(): d.overlay.queue_free(),"返回录音，继续试听","继续试听").name="CloseCommissionDetails"
	return d.overlay

static func _criterion_meter(parent: Node,criterion: Dictionary,box: Rect2) -> void:
	# The mint interval is the real accepted range; the marker is the actual metric.
	var target: Variant=criterion.get("target",0)
	var id: String=str(criterion.id)
	var maximum: float=1.0 if id in ["coverage","offpulse","sustain","tonal_voices"] else 3.0 if id=="voices" else 5.0
	var lower: float=float(target[0]) if target is Array else 0.0 if criterion.relation=="max" else float(target)
	var upper: float=float(target[1]) if target is Array else float(target) if criterion.relation=="max" else maximum
	ArtUI.image(parent,"components/toggle-base.png",box.grow_individual(7,8,7,8),false)
	var accepted: ColorRect=ColorRect.new()
	accepted.mouse_filter=Control.MOUSE_FILTER_IGNORE; accepted.color=Color(.24,.62,.45,.65)
	parent.add_child(accepted); StudioUI.rect(accepted,Rect2(box.position+Vector2(box.size.x*lower/maximum,0),Vector2(box.size.x*(upper-lower)/maximum,box.size.y)))
	var marker: TextureRect=ArtUI.image(parent,"components/toggle-knob.png",Rect2(box.position+Vector2(box.size.x*clampf(float(criterion.value)/maximum,0,1)-16,-5),Vector2(32,35)))
	marker.modulate=StudioUI.MINT if criterion.get("met",false) else Color.WHITE

static func criterion_readout(criterion: Dictionary) -> String:
	var id: String=str(criterion.get("id",""))
	var percent: bool=id in ["offpulse","coverage","sustain"]
	var number: Callable=func(value: float) -> String:
		if percent: return "%d%%"%roundi(value*100.0)
		if id in ["voices","tonal_voices"]: return str(roundi(value))
		return ("%.2f"%value).trim_suffix("0").trim_suffix(".")
	var target: Variant=criterion.get("target",0)
	var wanted: String=(number.call(float(target[0]))+"–"+number.call(float(target[1]))) if target is Array else ("≤ " if criterion.get("relation")=="max" else "≥ ")+number.call(float(target))
	return str(number.call(float(criterion.get("value",0))))+"  /  "+wanted

static func next_hint(result: Dictionary) -> String:
	if result.get("met",false): return "可以盖章"
	var weakest: Dictionary={}
	for criterion: Dictionary in result.get("criteria",[]):
		if not criterion.get("met",false) and (weakest.is_empty() or float(criterion.fit)<float(weakest.fit)): weakest=criterion
	if weakest.is_empty(): return "先加入伴奏"
	var target: Variant=weakest.target
	var below: bool=float(weakest.value)<float(target[0] if target is Array else target)
	match str(weakest.id):
		"density": return "起音太稀" if below else "起音太密"
		"voices": return "伴奏偏少" if below else "伴奏偏多"
		"coverage": return "给旋律多留些空隙"
		"sustain": return "需要更多长音"
		"offpulse": return "试试错拍乐句"
		"tonal", "tonal_voices": return "加入贝斯或键盘"
	return str(weakest.name)+("偏少" if below else "偏多")

static func workshop(parent: Node, run: ArrangementRun, chosen: Callable) -> ColorRect:
	var d: Dictionary=ArtUI.modal(parent,"",1000,1760)
	var p: Panel=d.panel
	# The drawer is its own generated physical surface, not a stretched monitor.
	p.get_child(0).queue_free()
	ArtUI.image(p,"components/workshop-drawer.png",Rect2(0,145,1760,800),false)
	ArtUI.paper_title(p,"整备 · 选一项",Rect2(60,30,530,95),43)
	ArtUI.phase_strip(p,run.segment+1,Rect2(660,45,480,75))
	ArtUI.image(p,"decor/coin-purse.png",Rect2(1320,5,320,150))
	ArtUI.icon(p,"coin",Rect2(1350,42,70,70))
	ArtUI.label(p,str(run.coins),Rect2(1440,40,150,70),44)
	ArtUI.paper_title(p,"录音已保存",Rect2(1300,155,340,65),27)
	var offers: Array=run.growth_options()
	var positions: Dictionary={"keys":Rect2(100,265,460,530),"capacity":Rect2(610,265,460,530),"continue":Rect2(1140,575,500,215)}
	var focus_index: int=0
	for offer: Dictionary in offers:
		var id: String=str(offer.id)
		if id.begins_with("focus_"):
			positions[id]=Rect2(1140+focus_index*165,275,155,260)
			focus_index+=1
	for id: String in ["keys","capacity"]:
		if not offers.any(func(o: Dictionary) -> bool: return o.id==id):
			ArtUI.image(p,"devices/keys-module.png" if id=="keys" else "devices/patchbay-three.png",Rect2(positions[id].position+Vector2(45,125),Vector2(370,240)))
			ArtUI.paper_title(p,"已拥有" if id=="keys" else "三轨已开放",Rect2(positions[id].position+Vector2(70,25),Vector2(320,60)),29)
	var help: Label=ArtUI.label(p,"选一项进入下一段；未使用的乐句保留。",Rect2(125,900,1510,55),22)
	help.name="WorkshopHelp"
	for offer: Dictionary in offers:
		var id: String=str(offer.id)
		var box: Rect2=positions[id]
		var description: String=str(offer.get("desc",""))
		if id=="capacity" and run.session.commission_id=="space" and not run.supports_phrase_tails(): description="本委托最多两件伴奏；扩轨不会帮助达标。"
		var b: Button=ArtUI.hit(p,box,func(): chosen.call(id),description)
		b.name="SessionGrowth_"+id
		b.disabled=not bool(offer.get("enabled",true))
		var title: String={"keys":"电钢琴","capacity":"扩轨","continue":"保留"}.get(id,str(offer.name).replace("专精",""))
		ArtUI.paper_title(b,title,Rect2(10,0,box.size.x-20,60),29 if box.size.x>200 else 22)
		if id=="keys":
			var phrases: Array=run.phrases.filter(func(card: Dictionary): return card.instrument=="keys")
			var next_segment: int=mini(run.segment+1,SongCatalog.section_count(run.song_id))
			for n: int in range(phrases.size()):
				var card: Control=ArtUI.phrase_card(b,phrases[n],run.song_id,next_segment,Rect2(12+n*110,92,106,180))
				card.name="UnlockPhrase_"+str(phrases[n].key)
			ArtUI.image(b,"devices/keys-module.png",Rect2(30,280,400,155))
		elif id=="capacity":
			ArtUI.image(b,"devices/patchbay-three.png",Rect2(35,95,390,160))
			ArtUI.icon(b,"slots",Rect2(150,280,160,135))
		elif id=="continue":
			ArtUI.image(b,"decor/coin-purse.png",Rect2(40,65,230,125))
			ArtUI.icon(b,"back",Rect2(310,85,70,70)).flip_h=true
		else:
			ArtUI.image(b,"decor/focus-stamp-tool.png",Rect2(30,65,95,120))
			ArtUI.icon(b,str(offer.icon),Rect2(45,112,65,65))
		var price_y: float=box.size.y-65
		ArtUI.paper_title(b,str(offer.get("price",0)),Rect2(box.size.x*.22,price_y,box.size.x*.56,55),32)
		ArtUI.icon(b,"coin",Rect2(box.size.x*.24,price_y+12,30,30))
		b.mouse_entered.connect(func(): help.text=description)
		b.focus_entered.connect(func(): help.text=description)
		if b.disabled:
			b.modulate=Color(.48,.49,.52)
			b.tooltip_text=description+"（预算不足）"
			ArtUI.icon(b,"lock",Rect2(box.size.x-55,8,43,43))
	return d.overlay

static func exchange(parent: Node, run: ArrangementRun, chosen: Callable) -> ColorRect:
	var d: Dictionary=ArtUI.modal(parent,"",1000,1760)
	d.panel.get_child(0).queue_free()
	ArtUI.image(d.panel,"components/workshop-drawer.png",Rect2(0,115,1760,840),false)
	_fill_exchange(d.panel,run,chosen,"")
	return d.overlay

static func _fill_exchange(panel: Panel, run: ArrangementRun, chosen: Callable, outgoing_id: String, incoming_key: String="", instrument: String="") -> void:
	var old: Node=panel.get_node_or_null("ExchangeChoices")
	if is_instance_valid(old):
		panel.remove_child(old); old.queue_free()
	var body: Control=Control.new()
	body.name="ExchangeChoices"
	panel.add_child(body)
	body.mouse_filter=Control.MOUSE_FILTER_PASS
	body.size=Vector2(1760,1000)
	var outgoing: Array=run.hand.filter(func(card: Dictionary): return run.assigned_row(str(card.id))<0)
	if outgoing_id.is_empty() and not outgoing.is_empty(): outgoing_id=str(outgoing[0].id)
	if instrument.is_empty():
		for owned: String in run.owned_instruments:
			if not run.card_exchange_candidates(owned).is_empty():
				instrument=owned; break
	if instrument.is_empty(): instrument="drums"
	var incoming: Array=run.card_exchange_candidates(instrument)
	if not incoming.any(func(c: Dictionary): return str(c.key)==incoming_key):
		incoming_key=str(incoming[0].key) if not incoming.is_empty() else ""
	var selected_outgoing: String=outgoing_id
	var selected_incoming: String=incoming_key
	var selected_instrument: String=instrument
	ArtUI.paper_title(body,"换一句",Rect2(70,27,350,80),40)
	for index: int in range(3):
		var id: String=["drums","bass","keys"][index]
		var tab: Button=ArtUI.button(body,id,Rect2(520+index*220,20,205,100),func(): _fill_exchange(panel,run,chosen,selected_outgoing,"",id),"选择乐器牌池",{"drums":"鼓组","bass":"贝斯","keys":"键盘"}[id])
		tab.name="ExchangeInstrument_"+id
		tab.disabled=id not in run.owned_instruments
		if tab.disabled: ArtUI.icon(tab,"lock",Rect2(160,7,32,32))
		if id==instrument: tab.get_node("Artwork").self_modulate=Color(1.28,1.16,.82)
	ArtUI.image(body,"components/paper-note.png",Rect2(1300,18,380,105),false)
	ArtUI.icon(body,"coin",Rect2(1340,43,55,55))
	ArtUI.label(body,str(run.coins),Rect2(1395,36,95,65),35,ArtUI.INK).name="ExchangeBudget"
	ArtUI.label(body,"0/1" if bool(run.session.get("exchange_used",false)) else "1/1",Rect2(1530,38,100,60),29,ArtUI.INK)
	ArtUI.paper_title(body,"换出手牌",Rect2(72,245,270,65),26)
	var selected_card: Dictionary={}
	for card: Dictionary in outgoing:
		if str(card.id)==outgoing_id: selected_card=card
	if not selected_card.is_empty():
		ArtUI.phrase_card(body,selected_card,run.song_id,run.segment,Rect2(80,325,255,340),true).name="OutgoingPhrase"
	else: ArtUI.label(body,"没有空闲手牌",Rect2(70,395,270,80),25)
	ArtUI.icon(body,"back",Rect2(335,470,55,55)).flip_h=true
	var selected: Dictionary={}
	for card: Dictionary in incoming:
		if str(card.key)==incoming_key: selected=card
	ArtUI.panel(body,Rect2(420,170,925,130))
	ArtUI.label(body,str(selected.get("name","选择乐句")),Rect2(440,180,230,42),25)
	if not selected.is_empty():
		ArtUI.phrase_preview(body,selected,run.song_id,run.segment,Rect2(690,185,620,90)).name="SelectedPhraseNotes"
		ArtUI.label(body,"本段音型",Rect2(440,233,230,35),20,StudioUI.MUTED)
	var definitions: Array=run.phrases.filter(func(card: Dictionary): return str(card.instrument)==instrument)
	for index: int in range(definitions.size()):
		var definition: Dictionary=definitions[index]
		var key: String=str(definition.key)
		var available: bool=incoming.any(func(c: Dictionary): return str(c.key)==key)
		var b: Button=ArtUI.hit(body,Rect2(410+index*240,330,220,345),func(): _fill_exchange(panel,run,chosen,selected_outgoing,key,selected_instrument),str(definition.get("desc","")))
		b.name="ExchangeIn_"+key
		b.disabled=not available
		ArtUI.phrase_card(b,definition,run.song_id,run.segment,Rect2(0,0,220,310),key==incoming_key)
		var pile: String=""
		for card: Dictionary in incoming:
			if str(card.key)==key: pile=str(card.get("pile","deck"))
		ArtUI.label(b,"弃牌堆" if pile=="discard" else "抽牌堆" if available else "暂不可换",Rect2(10,305,200,38),21)
		if not available:
			b.modulate=Color(.48,.49,.52)
			ArtUI.icon(b,"lock",Rect2(160,24,42,42))
	var price: int=run.session_exchange_cost(instrument)
	ArtUI.image(body,"components/paper-note.png",Rect2(1410,265,275,480),false)
	ArtUI.label(body,"换入后",Rect2(1430,335,235,52),30,ArtUI.INK)
	if not selected.is_empty():
		ArtUI.icon(body,instrument,Rect2(1505,400,80,80))
		ArtUI.label(body,str(selected.name),Rect2(1430,495,235,44),25,ArtUI.INK)
	ArtUI.icon(body,"coin",Rect2(1450,550,45,45))
	ArtUI.label(body,"− %d"%price,Rect2(1500,545,150,55),31,ArtUI.INK)
	ArtUI.label(body,"剩余  %d"%(run.coins-price),Rect2(1430,610,235,50),28,ArtUI.INK)
	ArtUI.label(body,"免费专精" if price==0 else "每段一次",Rect2(1430,680,235,36),20,ArtUI.INK)
	ArtUI.label(body,"可换出的手牌",Rect2(70,705,330,38),23)
	for index: int in range(outgoing.size()):
		var card: Dictionary=outgoing[index]
		var b: Button=ArtUI.hit(body,Rect2(70+index*182,760,170,110),func(): _fill_exchange(panel,run,chosen,str(card.id),selected_incoming,selected_instrument),str(card.get("desc","")))
		b.name="ExchangeOut_"+str(card.id)
		ArtUI.image(b,"components/paper-note.png",Rect2(0,0,170,110),false)
		ArtUI.icon(b,str(card.instrument),Rect2(13,14,42,42))
		ArtUI.label(b,str(card.name),Rect2(53,10,110,44),19,ArtUI.INK)
		ArtUI.phrase_preview(b,card,run.song_id,run.segment,Rect2(16,63,138,32))
		if str(card.id)==outgoing_id:
			b.add_theme_stylebox_override("normal",StudioUI.flat(Color.TRANSPARENT,StudioUI.GOLD))
	ArtUI.button(body,"back",Rect2(1030,810,275,95),func(): panel.get_parent().queue_free(),"不交换，返回录音","返回").name="CancelExchange"
	var confirm: Button=ArtUI.button(body,"exchange",Rect2(1360,810,330,95),func():
		if panel.get_meta("exchange_committed",false): return
		panel.set_meta("exchange_committed",true)
		chosen.call(selected_outgoing,selected_instrument,selected_incoming)
		if is_instance_valid(panel) and not bool(run.session.get("exchange_used",false)): panel.set_meta("exchange_committed",false),"确认支付并换入这张乐句","确认交换")
	confirm.name="ConfirmExchange"
	confirm.disabled=selected_outgoing.is_empty() or selected_incoming.is_empty() or price>run.coins or bool(run.session.get("exchange_used",false))
	ArtUI.label(body,"预算不足" if price>run.coins else "仅交换空闲手牌；当前伴奏继续。",Rect2(1020,920,670,38),21,StudioUI.GOLD if price>run.coins else StudioUI.MUTED)
