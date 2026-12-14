import {looks} from './light-presets.mjs'

const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const press=(btn,value)=>btn.setAttribute('aria-pressed',String(value))
const tutorialKey='coast.booth.completed.1'
export const values=[
 ['metal','金属感','塑料','金属','向右拉出金属反光'],
 ['gloss','光泽','哑光','镜面','向右让倒影更清晰'],
 ['soft','高光柔和','锐利','柔和','只调表面漆层的亮斑，玩具漆感为零时先提高漆感'],
 ['toy','玩具漆感','原色','亮漆','向右加强表面透明漆层的光泽'],
 ['vivid','色彩鲜艳','淡雅','鲜艳','保留零件的原有色相，灰白色请先选一个颜色']
]
export const colors=[['珊瑚红','#ed5842'],['杏橙','#ff9d58'],['金黄','#ffd064'],['薄荷绿','#4dd5ae'],['海蓝','#69aaf2'],['紫罗兰','#b885f5'],['米白','#fff1d7'],['墨黑','#29253a']]
function button(parent,label,fn){
 const b=document.createElement('button')
 b.type='button';b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;parent.append(b)
 return b
}
function track(input){
 input.style.setProperty('--pct',(input.value-input.min)/(input.max-input.min)*100+'%')
}
export function showLevel(input,value){
 const out=input.parentElement.querySelector('output')
 if(value!==undefined)input.value=value
 track(input);out.value=Math.round((input.value-input.min)/(input.max-input.min)*100)
}
function done(){
 try{return localStorage.getItem(tutorialKey)==='1'}catch{return false}
}
export function createArtist({mats,view,names,message,syncFields,scheduleTiles,show,pane,select,active}){
 const {state,rig}=view
 const root=$('#booth'),guide=$('#a-guide'),part=$('#a-part')
 const brightness=$('#a-exposure input')
 const levels=new Map(),thumbs=[]
 let simple=true,guideStep=done()?-1:0,suppress=false,initial,chip=null,chosen=-1,stamp=''
 const name=()=>names[state.index]||'乐器'
 const eligible=()=>state.index>=0&&view.iconItems[state.index].includes(mats.selected())
 const enabled=()=>simple&&active()
 const target=s=>s.scope==='family'?'整件'+name():s.name
 function setMode(on){
   simple=on
   root.classList.toggle('artist',on)
   press($('#a-simple'),on);press($('#a-pro'),!on)
   const shelf=on?$('#a-download'):$('#b-export')
   shelf.append($('#b-out'),$('#b-png'))
   $('#b-png').textContent=on?'导出图片':'导出 PNG ↓'
   $('#b-png').title='下载当前视角的 PNG 图片'
   $('#b-apply').title='将本次修改带回三维录音台。需要下次继续编辑时，请先保存方案'
   $('#b-save').title='下载可重新编辑的方案文件，包含图片、材质与灯光'
   $('#b-load').title='从本地载入方案文件'
   $('#b-ab').textContent=on?(state.ab?'退出对比':'前后对比'):'A / B 对照'
   $('#b-spin').textContent=state.spin?'暂停旋转':'自动旋转'
   $('#b-frame').title='仅恢复相机位置，保留材质和灯光'
   $('[data-obj=solo]').textContent=on?'看乐器':'独立乐器'
   $('[data-obj=cart]').textContent=on?'看卡匣':'连卡匣'
   if(on){$('#b-pass').value=state.pass='pbr';view.sync()}
   if(!on)pane('finish')
   guide.hidden=!on||guideStep<0
   updateGuide()
 }
 function switchMode(on){
   if(on===simple)return
   const prev=mats.artistState()
   mats.artistEnd()
   const item=mats.selected(),index=state.index
   setMode(on)
   if(on&&!eligible()){
     show(index<0?3:index)
   }else if(on&&['ball','part'].includes(state.mode)){
     show(index,'solo',item)
   }else{
     mats.filterParts(index<0?null:on||state.mode!=='cart'?view.iconItems[index]:view.cartItems[index])
     mats.pick(item)
     if(on&&prev.scope==='family')mats.setScope('family')
     if(!on&&prev.scope==='family'&&state.mode==='solo')mats.setScope('family')
   }
   syncFields();piece();view.invalidate()
 }
 function updateGuide(){
   all('.a-nudge').forEach(el=>el.classList.remove('a-nudge'))
   guide.hidden=!simple||guideStep<0
   const s=mats.artistState()
   if(chip&&chip.key===stamp){
     const node=all('[data-recipe]').find(b=>b.dataset.recipe===chip.id)
     if(node)press(node,true)
   }
   if(guide.hidden)return
   const steps=[
    ['换材质','已选'+target(s)+'。点下方的「镜面铬」试试银色。','试试镜面铬','[data-recipe=chrome]'],
    ['选灯光','选择一张灯光图，观察反光和阴影的变化。','试试日落','[data-look=sunset]'],
    ['看对比','点「前后对比」，在相同灯光下看材质变化。','开启对比','#b-ab'],
    ['完成','拖动分界线看差异。点「保存方案」下载文件，点「应用到录音台」看实机效果。','知道了',null]
   ]
   const [title,text,action,mark]=steps[guideStep]
   $('#a-step').textContent=(guideStep<3?(guideStep+1)+' / 3　':'✓　')+title
   $('#a-tip').textContent=text
   $('#a-next').textContent=action;$('#a-skip').hidden=guideStep===3
   if(mark)$(mark)?.classList.add('a-nudge')
 }
 function finishGuide(){
   guideStep=-1;updateGuide()
   try{localStorage.setItem(tutorialKey,'1')}catch{}
 }
 function advance(step){
   if(!simple||step!==guideStep)return
   guideStep++;updateGuide()
 }
 $('#a-skip').onclick=finishGuide
 $('#a-next').onclick=()=>{
   if(guideStep===0){
     $('#b-tint').checked=false
     if(!$('[data-recipe=chrome]')){
       $('#b-cat').value='全部材质';$('#b-cat').dispatchEvent(new Event('change'))
     }
     $('[data-recipe=chrome]').click()
   }else if(guideStep===1)$('[data-look=sunset]').click()
   else if(guideStep===2){if(!state.ab)$('#b-ab').click();else advance(2)}
   else finishGuide()
 }
 $('#a-tour').onclick=()=>{
   switchMode(true)
   guideStep=0;updateGuide()
   guide.scrollIntoView({block:'nearest'})
 }
 $('#a-pro').onclick=()=>switchMode(false)
 $('#a-simple').onclick=()=>switchMode(true)
 function setScope(scope){
   mats.setScope(scope)
   if(scope==='one')view.highlight(mats.selected())
   updateGuide()
 }
 $('#a-whole').onclick=()=>setScope('family')
 $('#a-one').onclick=()=>setScope('one')
 $('#a-zoom').onclick=()=>view.aim('macro',mats.selected())
 part.onchange=()=>{
   const mesh=view.iconItems[state.index].find(v=>v.userData.part===part.value)
   if(mesh)select(mesh)
 }
 $('#a-undo').onclick=()=>{mats.undo();message('已撤销上一次材质操作',1250)}
 $('#a-redo').onclick=()=>{mats.redo();message('已重做材质操作',1250)}
 $('#a-polish').onclick=()=>{
   setScope('family');$('#b-sample').click();advance(0)
 }
 $('#a-reset').onclick=()=>{
   setScope('family');$('#b-original').click()
 }
 window.addEventListener('keydown',e=>{
   if(!enabled()||e.defaultPrevented||e.target.matches('input[type=text],textarea,select'))return
   if(e.key==='Escape'&&state.ab){$('#b-ab').click();return}
   if(!e.ctrlKey&&!e.metaKey)return
   const k=e.key.toLowerCase()
   if(k!=='z'&&k!=='y')return
   e.preventDefault()
   $(k==='y'||e.shiftKey?'#a-redo':'#a-undo').click()
 })
 for(const [key,title,low,high,help] of values){
   const el=document.createElement('label')
   el.className='a-range';el.title=help
   el.innerHTML='<span>'+title+'</span><small>'+low+' <i>—</i> '+high+'</small><input type="range" min="0" max="100" step="1"><output></output>'
   $('#a-slides').append(el)
   const input=el.querySelector('input')
   input.dataset.feel=key;input.setAttribute('aria-label',title);levels.set(key,input)
   input.oninput=()=>{
     if(key==='vivid'&&/^#([a-f\d]{2})\1\1$/i.test(mats.artistState().color))message('灰白色没有色相，请先选一个颜色',1800)
     if(key==='soft'&&!mats.artistState().toy)message('先增加「玩具漆感」，再看漆层的高光',2100)
     mats.artistEdit(key,+input.value)
   }
   input.onchange=input.onblur=()=>{mats.artistEnd();refresh(mats.artistState())}
 }
 for(const [label,hex] of colors){
   const b=button($('#a-colors'),label,()=>{mats.artistEdit('color',hex);mats.artistEnd()})
   b.style.backgroundColor=hex;b.dataset.paint=hex
 }
 $('#a-color').oninput=e=>mats.artistEdit('color',e.target.value)
 $('#a-color').onchange=$('#a-color').onblur=()=>mats.artistEnd()
 function snapshotLight(){
   return {params:{...rig.params},back:state.back,contact:state.contact,hdr:rig.getHDR()}
 }
 function adjustLight(look){
   rig.restoreHDR(look.hdr||null)
   Object.assign(rig.params,look.params)
   state.back=look.back;state.contact=look.contact
   rig.update();syncFields();view.invalidate();scheduleTiles(true);syncLight()
 }
 for(const look of looks){
   const b=button($('#a-looks'),look.name,()=>{
     adjustLight(look);advance(1)
   })
   b.dataset.look=look.id
   const img=document.createElement('img'),txt=document.createElement('span')
   img.alt='';txt.textContent=look.name;b.append(img,txt)
   b.title=look.name+' · 预览图为标准样板，选用后替换当前棚光与背景'
   thumbs.push({b,img,look})
 }
 function syncLight(){
   if(!enabled())return
   for(const {b,img,look} of thumbs){
     const path='lights/'+(state.index<0?3:state.index)+'-'+look.id+'.webp'
     const url=globalThis.coastOffline?.[path]??path
     if(img.getAttribute('src')!==url)img.src=url
     press(b,!rig.getHDR()&&rig.params.preset===look.id&&state.back===look.back)
   }
   $('#a-linked').textContent=[$('#b-score').checked?'乐谱图标':'',$('#b-transfer').checked?'环境反射':''].filter(Boolean).join('、')||'关闭'
   $('#a-music').checked=$('#b-score').checked
   $('#a-environment').checked=$('#b-transfer').checked
   showLevel(brightness,rig.params.exposure)
 }
 $('#a-relight').onclick=()=>{adjustLight(initial);message('已恢复入棚时的灯光与背景',1500)}
 brightness.oninput=()=>{rig.params.exposure=+brightness.value;showLevel(brightness);view.invalidate(false)}
 brightness.onchange=()=>{syncFields();scheduleTiles(true)}
 $('#a-music').onchange=e=>{$('#b-score').checked=e.target.checked;syncLight()}
 $('#a-environment').onchange=e=>{$('#b-transfer').checked=e.target.checked;syncLight()}
 $('#a-sync details').ontoggle=e=>{
   if(e.target.open&&enabled())$('#a-sync').scrollIntoView({block:'nearest'})
 }
 function refresh(s){
   if(!enabled()||suppress)return
   const whole=s.scope==='family'
   press($('#a-whole'),whole);press($('#a-one'),!whole)
   $('#a-whole').textContent='整件'+name()
   $('#a-parts').hidden=whole
   $('#a-count').textContent='将修改 '+s.count+' 个零件'
   $('#a-dest').textContent='点选可更换'+(whole?'整件'+name():'「'+s.name+'」')+'的材质'
   $('#b-name').textContent=whole?name()+'　·　整件':name()+'　/　'+s.name
   $('#a-title').textContent=name()
   $('#a-polish').textContent='精修整件'+name()
   $('#a-reset').textContent='还原整件'+name()
   part.value=s.part
   $('#a-undo').disabled=!s.undo;$('#a-redo').disabled=!s.redo
   for(const [key,input] of levels)showLevel(input,s[key])
   $('#a-color').value=s.color
   all('[data-paint]').forEach(b=>press(b,s.color===b.dataset.paint))
   stamp=JSON.stringify([s.part,s.scope,mats.currentValues()])
   if(chip&&chip.key!==stamp){
     all('[data-recipe][aria-pressed=true]').forEach(b=>press(b,false))
     chip=null
   }
 }
 function piece(){
   if(!enabled()||state.index<0)return
   if(chosen!==state.index){
     chosen=state.index
     const options=all('#material .mat3-pick option').filter(o=>o.title)
     part.replaceChildren(...options.map(o=>new Option(o.textContent,o.title)))
   }
   syncLight();refresh(mats.artistState());updateGuide()
   $('#a-gestures').textContent=state.ab?'拖动分界线看对比　·　退出对比后可选零件':'点选零件　·　拖动旋转　·　滚轮缩放'
   $('#b-ab').textContent=state.ab?'退出对比':'前后对比'
 }
 function selected(){
   if(!enabled())return
   const s=mats.artistState()
   $('#a-side').scrollTop=0
   view.highlight(mats.selected());message('只改「'+s.name+'」　·　点「整件'+name()+'」可切回整体',1900)
 }
 function begin(on){
   suppress=true;chosen=-1;chip=null
   setMode(on)
   if(guideStep>=0)guideStep=0
 }
 function ready(){
   initial=snapshotLight();suppress=false;piece()
 }
 function recipe(btn){
   if(!simple)return
   all('[data-recipe][aria-pressed=true]').forEach(b=>press(b,false))
   chip={id:btn.dataset.recipe,key:stamp};press(btn,true);advance(0)
 }
 function compared(){
   if(state.ab)advance(2)
   else if(guideStep===3)finishGuide()
 }
 mats.onRefresh(refresh)
 return {get simple(){return simple},begin,ready,piece,selected,recipe,compared,updateGuide,switchMode}
}
