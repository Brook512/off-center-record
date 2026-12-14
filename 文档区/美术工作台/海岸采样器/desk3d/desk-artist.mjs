import {values,colors,showLevel} from './artist.mjs'
import {library} from './library.mjs'
import {createTargets} from './desk-targets.mjs'

// Shared by the four visual cards and the precise light editor.
export const deskLights=[
 ['day','午后',{}],
 ['sunset','日落',{color:'#ffbc83',power:3.9,angle:-107,height:28,fill:'#fff0dc',ambient:.52,env:.24,rimColor:'#ffd8cb',rim:1.2,shadow:.82,softness:3.8,exposure:-.21,sun:.95}],
 ['cloud','阴天',{color:'#dcf2ff',power:1.62,height:72,fill:'#d2f2ff',env:.48,ambient:.71,rim:.82,shadow:.57,softness:4.8,sun:0,exposure:-.22}],
 ['night','深夜',{color:'#829aff',power:.87,height:36,fill:'#928bff',env:.095,ambient:.39,rimColor:'#ff5995',rim:1.19,shadow:.91,sun:0,exposure:-.25}]
]
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const press=(btn,on)=>btn.setAttribute('aria-pressed',String(on))
const tutorialKey='coast.desk.art.done.1'
function node(parent,tag,text){
 const el=document.createElement(tag)
 if(text)el.textContent=text
 parent.append(el);return el
}
function button(parent,label,attr,key,fn,image){
 const btn=node(parent,'button')
 btn.type='button';btn.dataset[attr]=key;btn.title=label;btn.setAttribute('aria-label',label)
 if(image){const pic=node(btn,'img');pic.alt='';pic.src=globalThis.coastOffline?.['desk-thumbs/'+image]??'desk-thumbs/'+image;node(btn,'span',label)}
 btn.onclick=fn;return btn
}
function slider(parent,key,title,help,lo='',hi=''){
 const row=node(parent,'label')
 row.className='a-range';row.title=help
 node(row,'span',title)
 if(lo)node(row,'small',lo+'  —  '+hi)
 const input=node(row,'input')
 Object.assign(input,{type:'range',min:0,max:100,step:1})
 input.setAttribute('aria-label',title);input.dataset.dial=key
 node(row,'output')
 return input
}
export function createDeskArtist({device,mats,lights,lightBase,choose,focus,applyView,play,syncFields,invalidate,toast}){
 const targets=createTargets(device),shortcuts=targets.shortcuts
 const controls=new Map(),adjust=new Map()
 const menu=$('#da-object'),divider=$('#da-divider')
 let enabled=false,comparing=false,muted=false,members=[],step=0,chip=null,single=false
 try{if(localStorage.getItem(tutorialKey))step=-1}catch{}
 function objectName(){
   const m=mats.selected()
   return mats.artistState().scope==='family'?targets.groupLabel(m):targets.label(m)
 }
 function instruction(){
   $('#instruction').textContent=comparing?'左右拖动分界线，退出对比后可点选物件':'点物件调材质　·　按住 Alt 可选印字'
 }
 function tutorial(){
   const bar=$('#da-guidance')
   all('main .da-prompt').forEach(b=>b.classList.remove('da-prompt'))
   bar.hidden=step<0
   if(step<0||!enabled)return
   const [title,copy,action,mark]=[
    ['1 / 3　选物件','点台上的录制键试试。美术模式下只选物件，不会开始录音。','选录制键','#da-object'],
    ['2 / 3　换材质','已选「'+objectName()+'」。点下方材质球，看看它在整台上的效果。','试试薄荷绿','[data-finish=toy]'],
    ['3 / 3　换灯光','点一张灯光图，观察整台设备和桌面的变化。','试试日落','[data-sky=sunset]'],
    ['✓　完成','改动已在录音台生效。可用「前后对比」检查，点「保存方案」留到下次。','知道了','#da-compare']
   ][step]
   $('#da-step').textContent=title;$('#da-hint').textContent=copy;$('#da-next').textContent=action
   $('#da-skip').hidden=step===3
   const el=$(mark);if(el&&!el.hidden)el.classList.add('da-prompt')
 }
 function advance(n){if(step===n){step++;tutorial()}}
 function dismiss(){
   step=-1;tutorial()
   try{localStorage.setItem(tutorialKey,'1')}catch{}
 }
 $('#da-guide').onclick=()=>{
   setComparison(false);step=0;tutorial()
   $('#da-guidance').scrollIntoView({block:'nearest'})
 }
 $('#da-skip').onclick=dismiss
 $('#da-next').onclick=()=>{
   if(!step){
     applyView('front');select(shortcuts.find(s=>s.name==='录制键').mesh)
   }else if(step===1){
     $('#da-keep').checked=false
     $('#da-category').value='全部材质';filterLibrary()
     $('[data-finish=toy]').click()
   }else if(step===2)$('[data-sky=sunset]').click()
   else dismiss()
 }
 function matchLight(values){
   return lights.lights.every(({key})=>lights.params[key]===(values[key]??lightBase[key]))
 }
 function setLight(preset){
   for(const {key} of lights.lights)lights.params[key]=preset[key]??lightBase[key]
   syncFields();syncLights();invalidate()
 }
 function syncLights(){
   for(const [id,,p] of deskLights)press($('[data-sky='+id+']'),matchLight(p))
   for(const [key,input] of adjust){
     showLevel(input,lights.params[key])
     if(key==='angle')input.parentElement.querySelector('output').value=input.value+'°'
   }
   $('#da-style').value=lights.params.style
 }
 function focusCurrent(){
   if(mats.selected()===device.table){applyView('desk');return}
   focus(mats.selected(),mats.artistState().scope==='family'?members:null)
 }
 function select(obj,precise=false,flash=true,user=true){
   if(!enabled||!obj)return
   muted=true
   try{
     const list=targets.members(obj)
     members=list.includes(obj)?list:[obj]
     mats.filterParts(members)
     choose(obj,flash)
     if(!precise&&!single&&members.length>1)mats.setScope('family')
   }finally{muted=false}
   const index=shortcuts.findIndex(q=>q.mesh===obj)
   menu.options[0].textContent=targets.label(obj)
   menu.value=index<0?'picked':String(index)
   chip=null
   refresh(mats.artistState())
   if(user){
     advance(0)
     $('#panels').scrollTop=0
   }
   tutorial()
 }
 node(menu,'option','所选物件').value='picked'
 menu.options[0].disabled=true
 shortcuts.forEach(({name},i)=>menu.add(new Option(name,String(i))))
 menu.onchange=()=>{
   const item=shortcuts[+menu.value]
   if(item){
     setComparison(false)
     if(item.mesh===device.table)applyView('desk')
     select(item.mesh)
   }
 }
 $('#da-focus').onclick=focusCurrent
 function range(whole){
   single=!whole
   mats.setScope(whole?'family':'one')
   if(!whole)choose(mats.selected())
   tutorial()
 }
 $('#da-whole').onclick=()=>range(true)
 $('#da-single').onclick=()=>range(false)
 function paint(hex){
   mats.artistEdit('color',hex);mats.artistEnd()
   advance(1)
 }
 for(const [label,hex] of colors){
   const b=button($('#da-paints'),label,'deskPaint',hex,()=>paint(hex))
   b.style.backgroundColor=hex
 }
 $('#da-color').oninput=e=>mats.artistEdit('color',e.target.value)
 $('#da-color').onchange=$('#da-color').onblur=()=>{mats.artistEnd();advance(1)}
 for(const [key,title,low,high,help] of values){
   const el=slider($('#da-knobs'),key,title,help,low,high)
   controls.set(key,el)
   el.oninput=()=>{
     if(key==='vivid'&&/^#([a-f\d]{2})\1\1$/i.test(mats.artistState().color))toast('灰白色请先选一个颜色',1500)
     if(key==='soft'&&!mats.artistState().toy)toast('先增加玩具漆感，就能看到漆层高光',1600)
     mats.artistEdit(key,+el.value)
   }
   el.onchange=()=>{mats.artistEnd();refresh(mats.artistState());advance(1)}
   el.onblur=mats.artistEnd
 }
 function history(back){
   if(back)mats.undo();else mats.redo()
   toast(back?'已撤销上一次材质操作':'已重做材质操作',1150)
 }
 $('#da-undo').onclick=()=>history(true)
 $('#da-redo').onclick=()=>history(false)
 $('#da-revert').onclick=()=>{mats.revert();toast('已还原「'+objectName()+'」的材质',1400)}
 window.addEventListener('keydown',e=>{
   if(!enabled||e.defaultPrevented)return
   if(e.key==='Escape'&&comparing){e.preventDefault();setComparison(false);return}
   if(!e.ctrlKey&&!e.metaKey)return
   const k=e.key.toLowerCase()
   if(k!=='z'&&k!=='y')return
   e.preventDefault()
   $(k==='y'||e.shiftKey?'#da-redo':'#da-undo').click()
 })
 const category=$('#da-category')
 for(const group of ['全部材质',...new Set(library.map(v=>v.group))])category.add(new Option(group,group))
 function filterLibrary(){
   for(const entry of library)$('[data-finish='+entry.id+']').hidden=category.value!=='全部材质'&&category.value!==entry.group
   tutorial()
 }
 category.onchange=filterLibrary
 function checkChips(){
   for(const b of all('[data-finish]'))press(b,b.dataset.finish===chip?.id)
 }
 function signature(){return JSON.stringify([mats.selected().userData.part,mats.artistState().scope,mats.currentValues()])}
 for(const entry of library){
   const {id,name}=entry
   button($('#da-swatches'),name,'finish',id,()=>{
     const props={...entry.values}
     if($('#da-keep').checked)delete props.color
     const changed=mats.applyPreset(props)
     chip={id,signature:signature()};checkChips();advance(1)
     toast(name+'　·　'+(changed?'已修改 '+changed+' 个零件':'当前参数一致'),1300)
   },id+'.png')
 }
 function refresh(s){
   if(!enabled||muted)return
   const mesh=mats.selected(),group=s.scope==='family'
   const title=targets.label(mesh)
   $('#da-name').textContent=title
   $('#da-name').title=mesh.userData.part
   $('#da-count').textContent='修改 '+s.count+' 件'
   $('#da-dest').textContent='点击应用到「'+(group?targets.groupLabel(mesh):title)+'」'
   $('#da-whole').textContent='整组 · '+targets.groupLabel(mesh)
   $('#da-whole').title='一起修改 '+members.length+' 个零件'
   $('#da-scope').hidden=members.length<2
   press($('#da-whole'),group);press($('#da-single'),!group)
   $('#da-color').value=s.color
   for(const b of all('[data-desk-paint]'))press(b,b.dataset.deskPaint===s.color)
   $('#da-undo').disabled=!s.undo;$('#da-redo').disabled=!s.redo;$('#da-revert').disabled=!s.changed
   for(const [k,el] of controls)showLevel(el,s[k])
   if(chip?.signature!==signature())chip=null
   checkChips()
 }
 for(const [id,name,preset] of deskLights){
   button($('#da-lights'),name,'sky',id,()=>{
     setLight(preset);advance(2)
   },id+'.webp')
 }
 for(const [key,label,help] of [
   ['exposure','画面亮度','让整个画面变暗或变亮'],['angle','光线方向','改变光源方位和投影方向'],['shadow','阴影浓度','调整投影深浅'],['mix','风格强度','调整当前全局风格的混合比例']
 ]){
   const opt=[...lights.lights,...lights.styles].find(f=>f.key===key)
   const el=slider($(key==='mix'?'#da-mix':'#da-adjust'),key,label,help)
   Object.assign(el,{min:opt.min,max:opt.max,step:opt.step})
   el.oninput=()=>{
     lights.params[key]=+el.value
     syncFields();syncLights();invalidate(key==='angle')
   }
   adjust.set(key,el)
 }
 const styles=lights.styles.find(f=>f.key==='style').options
 for(const [id,name] of Object.entries(styles))$('#da-style').add(new Option(name,id))
 $('#da-style').onchange=e=>{lights.params.style=e.target.value;syncFields();invalidate(false)}
 $('#da-light-reset').onclick=()=>setLight({})
 $('#da-audio').onclick=()=>play()
 function setComparison(on){
   comparing=on;divider.hidden=!on
   press($('#da-compare'),on)
   $('#da-compare').textContent=on?'退出对比':'前后对比'
   $('#tip').hidden=true
   instruction();invalidate()
 }
 $('#da-compare').onclick=()=>setComparison(!comparing)
 $('#da-divider input').oninput=e=>{
   divider.style.setProperty('--cut',e.target.value+'%')
   invalidate()
 }
 mats.onRefresh(refresh)
 function enter(){
   if(enabled)return
   enabled=true
   const selected=mats.selected()
   select(selected.visible?selected:device.body,false,false,false)
   syncLights();instruction();tutorial()
 }
 function leave(){
   if(!enabled)return
   enabled=false
   if(comparing)setComparison(false)
   mats.artistEnd();mats.filterParts(null)
 }
 return {enter,leave,select,focusCurrent,syncLights,setLight,targets,
   get split(){return comparing?+$('#da-divider input').value/100:null},
   get active(){return enabled},cancelCompare:()=>setComparison(false)}
}
