import * as T from 'three'
import {pixelPanel} from './pixel-panel.mjs'
import {pixelDefaults} from './pixel.mjs'
import {createDeskArtist,deskLights} from './desk-artist.mjs'
import {setupBooth} from './booth.mjs'
import {makeDevice} from './device.mjs'
import {createLighting} from './lighting.mjs'
import {createMaterials} from './materials.mjs'
import {createSound} from './sound.mjs'

const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const D=globalThis.Coast,canvas=$('canvas'),s=D.initial()
const deg=T.MathUtils.degToRad,clamp=T.MathUtils.clamp
const voiceColor=['#ffad63','#93e7a6','#e3a4ff','#ffda65','#ff9888']
const range=(key,label,min,max,step=.01)=>({key,label,min,max,step})
const animFields=[range('lift','卡匣抬升',.25,1.6),range('tilt','倾角 °',-12,12,.5),range('speed','弹簧速度',6,32,1),range('spring','回弹幅度',0,1),range('press','按键行程',.01,.12,.005),range('edge','卡匣边光',0,1.6),range('glow','屏幕余辉',0,2),range('beat','节拍亮度',0,2),range('needle','表针灵敏度',0,2),range('reel','卷盘速度',0,3)]
const fx={lift:.76,tilt:4,speed:17,spring:.47,press:.082,edge:1.05,glow:1,beat:.87,needle:1.18,reel:1}
const baseFx={...fx}
const tabs={art:'美术师模式',jam:'乐句编排',material:'物件材质',light:'场景光照',look:'风格与后期',motion:'机械与光效'}
const presets={front:[0,-.09,11,0,16.97],desk:[0,-.17,27,-9,19.6],keys:[0,2.24,29,-5,11.9],deck:[5.75,-1.32,25,12,5.65]}
const pose={x:0,z:0,pitch:5,yaw:0,width:17.05}
const scoreFields=[{key:'viz',label:'屏幕标尺',options:{note:'节拍编号',wave:'实时波形'}},{key:'cover',label:'委托插画',options:{highway:'海岸公路',coast:'海湾晴昼',city:'雨夜山城',relief:'立体浮雕'}}]
let pixels,deskArt,originalEnv,booth,renderer,device,lights,mats,audio,lightBase,dirty=true,shadow=true,tab='jam',compare=false,level=0,tipTimer,last=0,highlight,highlightUntil=0
const scene=new T.Scene(), camera=new T.OrthographicCamera(-8.5,8.5,4.78,-4.78,1,62)
scene.background=new T.Color(0x123d3b)
const dataFields=[],progress=text=>$('#loader b').textContent=text
function toast(text,delay=2300){
 const el=$('#toast');el.textContent=text;el.hidden=false;clearTimeout(tipTimer)
 tipTimer=setTimeout(()=>el.hidden=true,delay)
}
function invalidate(recast=true){dirty=true;if(recast)shadow=true}
function updateCamera(){
 const p=deg(pose.pitch),q=deg(pose.yaw),w=pose.width,h=w*9/16
 Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
 camera.position.set(pose.x+25*Math.sin(p)*Math.sin(q),1+25*Math.cos(p),pose.z+25*Math.sin(p)*Math.cos(q))
 camera.up.set(-Math.cos(p)*Math.sin(q),Math.sin(p),-Math.cos(p)*Math.cos(q))
 camera.lookAt(pose.x,1,pose.z);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 invalidate(false)
}
function applyView(id){
 const [x,z,pitch,yaw,width]=presets[id];Object.assign(pose,{x,z,pitch,yaw,width});updateCamera()
 all('[data-view]').forEach(b=>b.classList.toggle('chosen',b.dataset.view===id))
}
function manualView(){all('[data-view]').forEach(b=>b.classList.remove('chosen'));updateCamera()}
function focus(obj,group=null){
 const box=new T.Box3()
 for(const part of group||[obj])box.expandByObject(part)
 const c=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
 Object.assign(pose,{x:clamp(c.x,-8,8),z:clamp(c.z,-5,5),pitch:18,yaw:-4,width:clamp(Math.max(size.x,size.z*1.77,size.y*2)*1.7,2,18)})
 pose.z-=(c.y-1)*Math.tan(deg(18))
 manualView()
}
function choose(obj,flash=true){
 if(!obj)return
 if(!obj.visible&&obj.userData.family==='浮雕明信片')s.cover='relief'
 if(obj===device.print&&s.cover==='relief')s.cover='highway'
 device.setCover();mats.pick(obj)
 if(highlight){highlight.removeFromParent();highlight.geometry.dispose();highlight.material.dispose();highlight=null}
 if(flash&&obj.visible&&obj!==device.table){
    const line=new T.LineBasicMaterial({color:0xa4ffdc,transparent:true,opacity:.63,depthWrite:false,depthTest:false})
    highlight=new T.LineSegments(new T.EdgesGeometry(obj.geometry,32),line)
    obj.add(highlight);highlight.renderOrder=50;highlightUntil=performance.now()+700
 }
 syncFields();invalidate()
}
function control(parent,obj,f,onChange=()=>invalidate()){
 const el=document.createElement('label');el.className='field'
 const name=document.createElement('span');name.textContent=f.label;el.append(name)
 const input=document.createElement(f.options?'select':'input');input.dataset.param=f.key
 const out=document.createElement('output')
 if(f.options)for(const [v,t] of Object.entries(f.options))input.add(new Option(t,v))
 else if(f.type==='color')input.type='color'
 else{Object.assign(input,{type:'range',min:f.min,max:f.max,step:f.step});el.append(out)}
 const sync=()=>{input.value=obj[f.key];out.value=String(+Number(obj[f.key]).toFixed(3))}
 input.oninput=()=>{obj[f.key]=input.type==='range'?+input.value:input.value;sync();onChange(f.key)}
 el.append(input);parent.append(el);dataFields.push(sync);sync()
}
function syncFields(){dataFields.forEach(f=>f());pixels?.refresh()}
function block(parent,title,hint=''){
 const div=document.createElement('div');div.className='block'
 div.innerHTML='<h3>'+title+'</h3>'+(hint?'<p style="margin-top:7px" class="hint">'+hint+'</p>':'')
 parent.append(div);return div
}
function btn(p,text,fn){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn;p.append(b);return b
}
function changeTab(k){
 if(k!=='look')pixels?.close()
 if(compare)toggleRef()
 if(k!=='art')deskArt?.leave()
 document.body.classList.toggle('desk-art',k==='art')
 $('#tip').hidden=true
 $('#toast').hidden=true;tab=k;all('[data-tab]').forEach(t=>{t.classList.toggle('active',t.dataset.tab===k);t.setAttribute('aria-current',String(t.dataset.tab===k))})
 all('.panel').forEach(p=>p.hidden=p.id!==k)
 $('#panelTitle').textContent=tabs[k];$('#panels').scrollTop=0
 if(highlight)highlight.visible=false
 $('#instruction').textContent=({art:'点物件调材质　·　按住 Alt 可选印字',jam:'悬停预览卡匣，点击装入或取下',material:'点选任意物件调材质，双击聚焦',light:'调整光源角度，观察机壳和卡匣投影',look:'风格作用于整个三维场景',motion:'悬停卡匣或按下录制键，实时检查动效'})[k]
 if(k==='art')deskArt.enter()
 syncFields();invalidate(false)
}
function syncUI(){
 const preview=s.hover!==-1&&!s.slots.includes(s.hover)&&s.slots.length<3
 $('#trackCount').textContent=s.slots.length+' / 3'
 all('.voice').forEach((el,i)=>{
   const live=s.slots.includes(i),on=preview&&i===s.hover
   el.setAttribute('aria-pressed',live);el.classList.toggle('preview',on)
   el.querySelector('em').textContent=live?'✓ 轨道 '+(s.slots.indexOf(i)+1):on?'预览中':s.slots.length===3?'满轨':'＋ 装入'
 })
 $('#hoverInfo').textContent=s.recording?'正在录制已装入的伴奏，完成后可保存 WAV。':preview?'预览「'+D.voices[s.hover].title+'」，点击加入当前伴奏。':'主旋律已锁定，最多同时装入三张卡匣。'
 $('#speed').textContent=s.bpm+' BPM';$('#tempo').value=s.bpm
 $('#section').textContent='0'+s.section+'　'+D.presets[s.section-1]
 $('#play').textContent=s.playing?'Ⅱ 暂停':'▶ 试听'
 $('#da-audio').textContent=s.recording?'■ 结束录制':$('#play').textContent
 $('#play').disabled=$('#seek').disabled=s.recording
 $('#rec').textContent=s.recording?'■ 取消':'● 录制'
 $('#rec').classList.toggle('on',s.recording)
 $('#loop').setAttribute('aria-pressed',s.loop)
 $('#wav').hidden=!audio.hasTake()
 all('#sections button').forEach((b,i)=>b.setAttribute('aria-pressed',s.section===i+1))
 all('#pedals button').forEach((b,i)=>b.setAttribute('aria-pressed',s.selectedFx.includes(i)))
 syncFields();invalidate()
}
function hover(i){
 if(s.recording||s.hover===i||compare)return
 s.hover=i;syncUI()
}
function card(i){
 if(s.recording)return toast('录制时已锁定编配')
 if(s.slots.includes(i))s.slots=s.slots.filter(n=>n!==i)
 else if(s.slots.length===3)return toast('三条伴奏轨已满，请先取下已装入的卡匣')
 else s.slots.push(i)
 s.hover=-1;syncUI()
}
function section(i){
 if(s.recording)return toast('请先结束录制')
 audio.stop();s.section=i+1;s.done=i;s.pos=0;device.press('Key_'+s.section);syncUI()
}
async function play(rec=false){
 if(compare)toggleRef()
 if(s.recording&&!rec)return
 device.press(rec?'Record':'Play')
 try{
  if(s.playing&&(!rec||s.recording)){
   const cancel=s.recording;audio.stop()
   if(cancel)toast('已取消本次录音')
  }else{
   await audio.play(rec)
   if(rec)toast('正在录制 16 拍，点击红色按键可取消')
  }
 }catch(e){console.error(e);toast('音频启动失败，请检查浏览器声音权限')}
 syncUI()
}
function loop(){device.press('Loop');s.loop=!s.loop;syncUI()}
function setVolume(n){s.volume=clamp(n,0,1);syncFields();invalidate()}
function act(id,hit){
 if(!id)return
 if(id.startsWith('Cart_'))return card(+id.slice(5)-1)
 if(id.startsWith('Key_'))return section(+id.slice(4)-1)
 if(id==='Play')return play()
 if(id==='Record')return play(true)
 if(id==='Loop')return loop()
 if(id==='Knob'){setVolume((s.volume+.09)%1.09);toast('音量 '+Math.round(s.volume*100)+'%',850)}
 if(id==='Screen'&&hit&&hit.uv){audio.seek((hit.uv.x*961-141)/51);invalidate(false)}
 if(id==='Cover'){const keys=Object.keys(scoreFields[1].options);s.cover=keys[(keys.indexOf(s.cover)+1)%keys.length];syncUI()}
 if(id==='Cards'){
  device.press(id);const next=D.voices.findIndex((a,i)=>!s.slots.includes(i)&&i!==s.hover)
  if(s.slots.length===3)toast('请先取下一张卡匣')
  else{hover(next);toast('预览「'+D.voices[next].title+'」')}
 }
 if(id==='Tape'){
   device.press(id);changeTab('jam');$('#pedals').scrollIntoView({block:'nearest'})
   toast('点选效果器，试听当前编配')
 }
}
function toggleRef(){
 pixels?.close()
 if(!compare&&deskArt?.split!=null)deskArt.cancelCompare()
 compare=!compare;$('#v2').hidden=!compare;$('#reference').textContent=compare?'返回 3D':'V2 原稿'
 if(compare)$('#tip').hidden=true
}
function initPanels(){
 for(const [i,a] of D.voices.entries()){
  const b=btn($('#cards'),'',()=>card(i));b.className='voice';b.setAttribute('aria-label',a.title)
  b.style.setProperty('--tint',voiceColor[i])
  b.innerHTML='<i></i><b>'+a.title+'</b><span>'+a.instrument+'</span><em></em>'
  b.onpointerenter=()=>hover(i);b.onpointerleave=()=>hover(-1)
 }
 D.presets.forEach((name,i)=>btn($('#sections'),name,()=>section(i)))
 ;['延迟','混响','压缩','失真'].forEach((name,i)=>btn($('#pedals'),name,()=>{
   s.selectedFx=s.selectedFx.includes(i)?s.selectedFx.filter(n=>n!==i):s.selectedFx.concat(i);syncUI()
 }))
 control($('#mix'),s,range('volume','总音量',0,1))
 scoreFields.forEach(f=>control($('#display'),s,f))
 let p
 const recipes=block($('#light'),'光照预设')
 const presetBar=document.createElement('div');presetBar.className='presets lightSets';recipes.append(presetBar)
 for(const [,name,preset] of deskLights)btn(presetBar,name,()=>deskArt.setLight(preset))
 for(const f of lights.lights){
  const cat={exposure:'光源与曝光',shadow:'阴影与窗光',fill:'环境与轮廓'}[f.key]
  if(cat)p=block($('#light'),cat)
  control(p,lights.params,f)
 }
 pixels=pixelPanel({lights,block,control,btn,syncFields,invalidate,changeTab})
 for(const f of lights.styles){
  if(f.key==='style')p=block($('#look'),'全局着色','实时合成场景色彩、深度轮廓与高光。')
  if(f.key==='bloom')p=block($('#look'),'后期效果')
  control(p,lights.params,f)
 }
 for(const f of animFields){
  if(f.key==='lift')p=block($('#motion'),'卡匣与按压','在设备上悬停未装入的卡匣，或点下方按钮预演。')
  if(f.key==='edge')p=block($('#motion'),'发光与节拍')
  if(f.key==='needle')p=block($('#motion'),'表针与卷盘')
  control(p,fx,f,k=>{s.glow=fx.glow;invalidate()})
 }
 const test=btn($('#motion .block'),'预演插拔',()=>{
  if(s.recording||s.slots.length>=3)return toast('请保留一个空轨并结束录制')
  const i=D.voices.findIndex((a,i)=>!s.slots.includes(i))
  hover(-1);setTimeout(()=>hover(i),360)
 })
 test.className='wide'
 btn($('#motion .block'),'试按录制键',()=>{device.press('Record');invalidate()}).className='wide'
 $('#tempo').oninput=e=>{s.bpm=+e.target.value;$('#speed').textContent=s.bpm+' BPM';invalidate(false)}
 $('#play').onclick=()=>play();$('#rec').onclick=()=>play(true);$('#loop').onclick=loop
 $('#seek').oninput=e=>{audio.seek(+e.target.value);invalidate(false)}
 $('#wav').onclick=()=>audio.download()
 $('#reference').onclick=$('#v2').onclick=toggleRef
 for(const event of ['click','input']){
   $('main').addEventListener(event,e=>{
     if(compare&&tab==='art'&&e.target.closest('#art,#da-library,#da-guidance,#da-compare'))toggleRef()
   },true)
 }
 $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#frame').requestFullscreen()
 $('#sidebar').onclick=()=>{const off=$('main').classList.toggle('collapsed');$('#sidebar').textContent=off?'展开面板':'收起面板'}
 all('[data-tab]').forEach(b=>b.onclick=()=>{if($('main').classList.contains('collapsed'))$('#sidebar').click();changeTab(b.dataset.tab)})
 all('[data-view]').forEach(b=>b.onclick=()=>{if(compare)toggleRef();applyView(b.dataset.view)})
 $('#reset').onclick=()=>{
  if(tab==='jam'){audio.stop();Object.assign(s,D.initial(),{glow:fx.glow})}
  if(tab==='material'){if(Object.keys(mats.save()).length>0&&!confirm('还原全部物件的材质？已导出的方案仍可载入。'))return;mats.reset()}
  if(tab==='light'||tab==='look')for(const f of lights[tab==='light'?'lights':'styles'])lights.params[f.key]=lightBase[f.key]
  if(tab==='look')Object.assign(lights.params,pixelDefaults)
  if(tab==='motion'){Object.assign(fx,baseFx);s.glow=fx.glow}
  syncUI();toast('已还原'+tabs[tab])
 }
}

function gestures(){
 let drag=null,over=-1
 const ray=new T.Raycaster(),uv=new T.Vector2(),tip=$('#tip')
 const hit=e=>{
  const b=canvas.getBoundingClientRect()
  uv.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2)
  ray.setFromCamera(uv,camera)
  const hits=ray.intersectObjects(device.meshes,false)
  return tab==='art'?deskArt.targets.pick(hits,e.altKey):hits.find(h=>h.object.visible)
 }
 const fieldNames={Record:'录制当前段',Play:'播放或暂停',Loop:'切换循环',Screen:'点选播放位置',Cover:'换明信片',Tape:'效果器',Cards:'预览卡匣',Knob:'上下拖动调音量'}
 function showTip(e,name){
   if(!name){tip.hidden=true;return}
   tip.textContent=name;tip.hidden=false
   const box=$('#frame').getBoundingClientRect()
   tip.style.left=clamp(e.clientX-box.left+15,5,box.width-tip.offsetWidth-6)+'px'
   tip.style.top=Math.max(4,e.clientY-box.top-40)+'px'
 }
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
   if(compare)return
   const h=hit(e),id=h?.object.userData.control
   drag={x:e.clientX,y:e.clientY,p:{...pose},id,h,vol:s.volume,pan:e.button!==0||(e.altKey&&tab!=='art'),exact:e.altKey,moved:false}
   canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
   if(compare)return
   if(drag){
    const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y
    if(!d.moved&&Math.hypot(dx,dy)<4)return
    d.moved=true;tip.hidden=true
    if(!d.pan&&tab!=='material'&&tab!=='art'&&d.id==='Knob'){
     setVolume(d.vol+(dx-dy)/190);showTip(e,'音量 '+Math.round(s.volume*100)+'%');return
    }
    if(d.pan){
     const scale=pose.width/canvas.getBoundingClientRect().width,y=deg(d.p.yaw)
     pose.x=clamp(d.p.x-scale*(dx*Math.cos(y)+dy*Math.sin(y)),-9,9)
     pose.z=clamp(d.p.z-scale*(dy*Math.cos(y)-dx*Math.sin(y)),-6,6)
    }else{pose.yaw=clamp(d.p.yaw+dx*.13,-70,70);pose.pitch=clamp(d.p.pitch+dy*.15,0,70)}
    canvas.style.cursor='grabbing';manualView()
    return
   }
   const obj=hit(e)?.object,id=obj?.userData.control||'',isMat=tab==='art'||tab==='material'||e.shiftKey
   const i=id.startsWith('Cart_')?+id.slice(5)-1:-1
   canvas.style.cursor=isMat?'crosshair':id?'pointer':'grab'
   if(tab==='jam'||tab==='motion'||tab==='look'){
    if(over!==i){if(i!==-1||over!==-1)hover(i);over=i}
   }
   if(tab==='art'&&obj)showTip(e,deskArt.targets.label(obj))
   else if(isMat&&obj)showTip(e,obj.userData.family+' · '+obj.userData.part)
   else showTip(e,i>=0?'':id.startsWith('Key_')?D.presets[+id.slice(4)-1]:fieldNames[id])
 }
 canvas.onpointerleave=()=>{tip.hidden=true;if(!drag&&over!==-1){over=-1;if(tab==='jam'||tab==='motion'||tab==='look')hover(-1)}}
 canvas.onpointercancel=()=>{drag=null;tip.hidden=true}
 canvas.onpointerup=e=>{
  const d=drag;drag=null;tip.hidden=true;canvas.style.cursor='grab'
  if(!d||d.pan||d.moved||!d.h)return
  if(tab==='art'){deskArt.select(d.h.object,d.exact);return}
  if(tab==='material'||e.shiftKey){
   if(tab!=='material')changeTab('material')
   choose(d.h.object)
  }else act(d.id,d.h)
 }
 canvas.ondblclick=e=>{
   const h=hit(e)
   if(h&&tab==='art'){deskArt.focusCurrent();return}
   if(h&&h.object!==device.table&&(tab==='material'||!h.object.userData.control))focus(h.object)
 }
 canvas.addEventListener('wheel',e=>{
   e.preventDefault()
   const h=hit(e),old=pose.width
   pose.width=clamp(old*Math.exp(e.deltaY*.001),1.6,24)
   if(h){
    pose.x=clamp(pose.x+(h.point.x-pose.x)*(1-pose.width/old),-9,9)
    pose.z=clamp(pose.z+(h.point.z-pose.z)*(1-pose.width/old),-6,6)
   }
   manualView()
 },{passive:false})
 window.addEventListener('keydown',e=>{
   if(booth?.active||e.defaultPrevented)return
   if(e.target.matches('input,select,textarea,button')||e.ctrlKey||e.metaKey)return
   if(e.code==='Space'){e.preventDefault();play()}
   if(tab==='art'){
     if(e.code==='KeyF')deskArt.focusCurrent()
     if(e.code==='Escape'){if(compare)toggleRef();else applyView('front')}
     return
   }
   if(e.code==='KeyR')play(true)
   if(e.code==='Escape'){if(compare)toggleRef();else applyView('front')}
   if(e.code==='KeyF'&&tab==='material')focus(mats.selected())
   if(/^Digit[1-5]$/.test(e.code))card(+e.code.slice(5)-1)
 })
}
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.download=name;a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function importVals(obj,src,list){
 if(!src||typeof src!=='object')return
 for(const f of list){
   const v=src[f.key]
   if(f.options){if(typeof v==='string'&&Object.hasOwn(f.options,v))obj[f.key]=v}
   else if(f.type==='color'){if(typeof v==='string'&&/^#[\da-fA-F]{6}$/.test(v))obj[f.key]=v}
   else if(Number.isFinite(v))obj[f.key]=clamp(v,f.min,f.max)
 }
}
function saveFile(){

  const {slots,hover,section,done,loop,volume,selectedFx,bpm,pos,cover,viz}=s
  const data={type:'coast-3d-1',icons:booth.save(),pose,settings:{...lights.params},fx,materials:mats.save(),session:{slots,hover,section,done,loop,volume,selectedFx,bpm,pos,cover,viz}}
  if(booth.active&&data.icons?.transfer)Object.assign(data.settings,{env:data.icons.rig.env,turn:data.icons.rig.turn})
  download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'海岸录音台-三维方案.json')
  toast('已导出材质、灯光、动效、编配和相机参数')
 }
function files(){
 $('#save').onclick=saveFile
 $('#openBooth').onclick=()=>{
  if(s.recording)return toast('请先结束录制')
  if(s.playing)audio.stop()
  if(compare)toggleRef()
  if(highlight)highlight.visible=false
  syncUI()
  const src=tab==='art'||tab==='material'?mats.selected():null
  if(tab==='art')deskArt.leave()
  try{booth.open(src)}
  catch(err){if(tab==='art')deskArt.enter();console.error(err);toast('摄影棚加载失败 · '+err.message,8000)}
 }
 $('#load').onclick=()=>$('#file').click()
 $('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  try{
   if(f.size>90*1024*1024)throw Error()
   const d=JSON.parse(await f.text())
   if(d.type!=='coast-3d-1'||!d.session||!d.settings||!d.materials||!d.pose||!d.fx)throw Error()
   const ids=(a,n)=>Array.isArray(a)?[...new Set(a.filter(v=>Number.isInteger(v)&&v>=0&&v<n))]:[]
   const q=d.session
   audio.stop()
   Object.assign(s,D.initial(),{slots:ids(q.slots,5).slice(0,3),selectedFx:ids(q.selectedFx,4),loop:q.loop!==false})
   for(const [k,a,b] of [['section',1,5],['done',0,5],['hover',-1,4],['bpm',65,156]])if(Number.isFinite(q[k]))s[k]=clamp(Math.round(q[k]),a,b)
   importVals(s,q,[...scoreFields,range('volume','',0,1),range('pos','',0,15.99)])
   importVals(pose,d.pose,[range('x','',-9,9),range('z','',-6,6),range('pitch','',0,70),range('yaw','',-70,70),range('width','',1.6,24)])
   Object.assign(lights.params,pixelDefaults)
   importVals(lights.params,d.settings,lights.lights.concat(lights.styles,lights.pixelFields))
   lights.params.pixelSize=Math.round(lights.params.pixelSize)
   importVals(fx,d.fx,animFields);s.glow=fx.glow
   booth.restore(d.icons);device.setCover()
   if(tab==='art')deskArt.leave()
   mats.load(d.materials)
   if(tab==='art')deskArt.enter()
   manualView();syncUI();toast('已载入三维方案')
  }catch{toast('请选择此录音台导出的三维方案 JSON')}
  e.target.value=''
 }
 $('#export').onclick=()=>{
   if(compare)toggleRef()
   if(highlight)highlight.visible=false
   size(1920,1080);draw(0,performance.now()/1000,true)
   canvas.toBlob(b=>{if(b){download(b,'海岸录音台-3D-1920.png');toast('已导出 1920 × 1080 三维画面')}})
   resize()
   if(deskArt.split!=null||lights.pixelSplit!=null)invalidate()
 }
}
function size(w,h){
 if(canvas.width===w&&canvas.height===h)return
 renderer.setSize(w,h,false);lights.resize(w,h);invalidate()
}
function resize(){
 // The viewport scales in CSS, preserving the native 1080p render target.
 size(1920,1080)
}
function draw(dt,t,force=false){
 // One camera, one running arrangement. Crop only the final WebGL composite.
 const split=force?null:deskArt?.split
 let moving=false
 if(split!=null&&split>0){
   const saved={...lights.params},env=scene.environment
   if(highlight)highlight.visible=false
   mats.withStock(()=>{
     Object.assign(lights.params,lightBase);scene.environment=originalEnv
     try{
       moving=device.update(dt,t,level)
       lights.render(camera,t,true,[0,split])
     }finally{
       device.restore();Object.assign(lights.params,saved);scene.environment=env
     }
   })
 }
 moving=device.update(split!=null&&split>0?0:dt,t,level)||moving
 try{
   if(split!==1)lights.render(camera,t,force||shadow||moving||s.playing||split!=null,split!=null?[split,1]:null,force?null:lights.pixelSplit)
 }
 finally{device.restore()}
 shadow=moving;dirty=moving
 $('#seek').value=s.pos
 $('#beat').textContent=String(Math.floor(s.pos)+1).padStart(2,'0')+' / 16'
}
function frame(now){
 const dt=Math.min(.1,(now-last)/1000)
 if(highlight&&highlight.visible&&now>highlightUntil){highlight.visible=false;invalidate(false)}
 if(!booth?.active&&!document.hidden&&(dirty||s.playing)&&now-last>=14){
  last=now;level=audio.tick();draw(dt,now/1000)
 }
 requestAnimationFrame(frame)
}
async function init(){
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'})
 renderer.setSize(1920,1080,false)
 lights=createLighting({scene,renderer,change:invalidate})
 lightBase={...lights.params};originalEnv=scene.environment
 device=await makeDevice(scene,s,fx,progress)
 progress('正在校准场景光照…')
 audio=createSound(s,rec=>{
  if(rec){s.done=Math.max(s.done,s.section);changeTab('jam');toast('已录完第 '+s.section+' 段，可在编曲面板下载 WAV',4600)}
  syncUI()
 })
 mats=createMaterials({meshes:device.meshes,host:$('#material'),
  focus:obj=>booth?.active?booth.focus(obj):focus(obj),
  select:obj=>booth?.active?booth.select(obj):choose(obj),
  change:()=>booth?.active?booth.changed():invalidate()})
 deskArt=createDeskArtist({device,mats,lights,lightBase,choose,focus,applyView,play:()=>play(s.recording),syncFields,invalidate,toast})
 booth=setupBooth({device,mats,lights,scene,renderer,invalidate,saveFile,leave:accept=>{
   if(tab==='art')deskArt.enter()
   syncUI();invalidate();toast(accept?'已应用摄影棚材质、造型与反射设置':'已取消，录音台保持入棚前设置')
 }})
 applyView('front');resize();initPanels();gestures();files();syncUI()
 if(location.hash==='#pixel'||(!location.hash&&globalThis.coastOffline)){changeTab('look');pixels.choose('arcade')}
 else if(location.hash!=='#jam'&&location.hash!=='#icons')changeTab('art')
 $('#summary').textContent='海岸公路　/　'+device.meshes.length+' 件可编辑物件　·　WebGL 2'
 window.addEventListener('resize',resize)
 new ResizeObserver(resize).observe(canvas)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();audio.stop();toast('显卡连接已中断，请刷新页面重新载入。',45000)})
 window.addEventListener('hashchange',()=>{if(location.hash==='#pixel'&&!booth.active){changeTab('look');pixels.choose('arcade')}})
 draw(.016,performance.now()/1000,true);$('#loader').hidden=true
 if(location.hash==='#icons')$('#openBooth').click()
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)invalidate()})
 requestAnimationFrame(frame)
}
init().catch(e=>{console.error(e);progress('三维加载失败 · '+e.message+'　请用启用硬件加速的 Chrome 或 Edge 打开完整文件夹。')})
