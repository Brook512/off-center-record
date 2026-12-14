import {createArtist} from './artist.mjs'
import {createView} from './booth-view.mjs'
import {installEnvironment,normalized} from './booth-light.mjs'
import {library} from './library.mjs'
import {sampleFinish,polishInstrument} from './samples.mjs'

const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const names=['小军鼓','电贝斯','电钢琴','小号','康加鼓']
const heroes=['Snare • lacquer','Bass • sculpted body','Synth • enclosure','Trumpet • flare','Conga • maple staves']
const toUnit=v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0
const blank=()=>names.map(()=>({weight:0}))
function element(parent,tag,text,cls){
 const el=document.createElement(tag)
 if(text)el.textContent=text
 if(cls)el.className=cls
 parent.append(el);return el
}
function toggle(el,on){el.setAttribute('aria-pressed',String(on))}
function recipe(raw){
 const result={}
 for(const [k,v] of Object.entries(library[0].values)){
  const n=raw?.[k]
  if(k==='surface')result[k]=['wood','brushed','grain','linen','stock'].includes(n)?n:v
  else if(typeof v==='string')result[k]=typeof n==='string'&&/^#[0-9a-f]{6}$/i.test(n)?n:v
  else result[k]=Number.isFinite(n)?Math.max(0,Math.min(16,n)):v
 }
 return result
}
function clean(data){
 const forms=blank()
 forms.forEach((form,i)=>form.weight=toUnit(data?.forms?.[i]?.weight))
 const favorites=(Array.isArray(data?.favorites)?data.favorites:[]).slice(0,32).map((f,i)=>({
  name:typeof f?.name==='string'?f.name.slice(0,18):'收藏 '+(i+1),values:recipe(f?.values),group:'我的收藏'
 }))
 const pics=Array.isArray(data?.pics)&&data.pics.length===5&&data.pics.every(pic=>
   typeof pic==='string'&&pic.length<380000&&/^data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEA[A-Za-z0-9+/=]+$/.test(pic))?data.pics.slice():null
 return {version:1,forms,favorites,score:data?.score!==false,pics,rig:normalized(data?.rig),hdr:data?.hdr||null,transfer:data?.transfer!==false,
   back:typeof data?.back==='string'&&/^#[0-9a-f]{6}$/i.test(data.back)?data.back:'#31565e',
   contact:Number.isFinite(data?.contact)?toUnit(data.contact):.77,
   index:Number.isInteger(data?.index)&&names[data.index]?data.index:3}
}
export function setupBooth({device,mats,lights,scene,renderer,invalidate,saveFile,leave}){
 const binds=new Map(device.meshes.map(m=>[m,{p:m.position.clone(),q:m.quaternion.clone(),s:m.scale.clone()}]))
 const defaultEnv=scene.environment,material=$('#material'),origin=material.parentNode,anchor=material.nextSibling
 let artist,view,state,committed=null,environment=null,active=false,staging=false,forms,past,favorites,oldHidden,oldSelected,oldScroll
 let timer,renders=[],showing='solo',pending=0,images=[],session=0
 const syncFields=()=>renders.forEach(fn=>fn())
 const message=(text,time=2400)=>{
   clearTimeout(timer);$('#b-msg').textContent=text;$('#b-msg').hidden=false
   timer=setTimeout(()=>$('#b-msg').hidden=true,time)
 }
 function save(){
  if(!active)return committed
  const score=$('#b-score').checked
  const pics=score?view.tiles([0,1,2,3,4],true,false,true):null
  return clean({forms,favorites,score,pics,rig:view.rig.params,hdr:view.rig.getHDR(),transfer:$('#b-transfer').checked,
    back:state.back,contact:state.contact,index:state.index})
 }
 function restore(data,applyLight=false){
  const next=data?clean(data):null
  const nextEnv=next?.transfer?installEnvironment(renderer,next.rig,next.hdr):null
  if(nextEnv?.texture){
    nextEnv.apply(scene)
    if(applyLight){lights.params.env=next.rig.env;lights.params.turn=next.rig.turn}
  }else scene.environment=defaultEnv
  environment?.dispose();environment=nextEnv;committed=next
  device.score.icons(next?.score?next.pics:null,invalidate)
  device.slots.forEach((slot,i)=>polishInstrument(slot.joint,i,next?.forms[i].weight||0))
 }
 function pane(key){
  all('[data-pane]').forEach(b=>{
    toggle(b,b.dataset.pane===key)
    $('#b-'+b.dataset.pane).hidden=b.dataset.pane!==key
  })
  $('#b-scroll').scrollTop=0
 }
 function field(parent,obj,f,changed=()=>view.invalidate()){
  const row=element(parent,'label','','field')
  element(row,'span',f.label)
  const input=document.createElement(f.options?'select':'input')
  input.dataset.rig=f.key
  let out
  if(f.options)for(const [v,t] of Object.entries(f.options))input.add(new Option(t,v))
  else if(f.type==='color')input.type='color'
  else{Object.assign(input,{type:'range',min:f.min,max:f.max,step:f.step||.01});out=element(row,'output')}
  row.append(input)
  const sync=()=>{input.value=obj[f.key];if(out)out.value=String(+Number(obj[f.key]).toFixed(3))}
  input.oninput=()=>{obj[f.key]=input.type==='range'?+input.value:input.value;sync();changed()}
  renders.push(sync);sync();return input
 }
 function initRig(){
   const host=$('#b-rig'),rig=view.rig
   const create=t=>{const div=element(host,'div','','block');element(div,'h3',t);return div}
   const hdr=create('反射来源')
   hdr.insertAdjacentHTML('beforeend','<p id="b-hdr-name" class="hint"></p><input hidden id="b-hdr" type="file" accept=".hdr"><div class="row"><button id="b-environment">导入 HDR</button><button id="b-clear">内置棚景</button></div><label class="b-link"><input type="checkbox" id="b-transfer" checked> 同步反射环境到录音台</label><p class="hint">同步棚景、反射强度和方位。录音台保留原有灯光与后期，取消勾选可恢复原反射环境。</p>')
   renders.push(()=>$('#b-hdr-name').textContent=rig.getHDR()?.name||'内置棚景　·　支持本地 .hdr ≤ 24 MiB')
   $('#b-environment').onclick=()=>$('#b-hdr').click()
   $('#b-hdr').onchange=async e=>{
     const file=e.target.files[0],serial=session;e.target.value=''
     if(!file)return
     try{
       const name=await rig.setHDR(file)
       if(!name||serial!==session)return
       syncFields();message('已载入 '+name);updateTiles()
     }catch(err){message(err.message,4200)}
   }
   $('#b-clear').onclick=()=>{rig.resetHDR();syncFields();updateTiles()}
   let g,div
   for(const f of rig.controls){
     if(g!==f.group){g=f.group;div=create(g)}
     const el=field(div,rig.params,f)
     el.onchange=()=>{rig.update();scheduleTiles(true)}
   }
   const ground=create('摄影台面')
   field(ground,state,{key:'back',label:'底色',type:'color'})
   field(ground,state,{key:'contact',label:'接触阴影',min:0,max:1})
   element(ground,'button','还原棚光与台面','wide').onclick=()=>{
     Object.assign(rig.params,normalized());state.back='#31565e';state.contact=.77
     rig.resetHDR();rig.update();syncFields();updateTiles()
   }
   field($('#b-geometry'),{get weight(){return forms?.[state.index]?.weight||0},
     set weight(v){if(forms?.[state.index])forms[state.index].weight=v}},
     {key:'weight',label:'精修比例',min:0,max:1},()=>{view.rebuild();scheduleTiles()})
   element($('#b-geometry'),'p','从原始造型平滑调到样板比例。切到「连卡匣」可检查轮廓与标签间距。','hint')
 }
 function piece(){
   const src=mats.selected(),id=state.index,mode=state.mode
   $('#b-piece').textContent=$('#material [data-current]').textContent
   $('#b-piece').title=src.userData.part
   $('#b-alone').textContent=mode==='part'&&id>=0?'看整体':'单独看'
   $('#b-alone').disabled=mode==='part'&&id<0
   $('#b-name').textContent=(names[id]||'其他零件')+'　/　'+({solo:'独立乐器',cart:'连卡匣',ball:'材质球',part:'单独零件'})[mode]
   $('#b-readout').textContent=(mode==='ball'?1:view.contents().length)+' 件　·　1920 × 1080'
   $('#b-readout').hidden=state.ab
   all('[data-id]').forEach(b=>toggle(b,+b.dataset.id===id))
   all('[data-obj]').forEach(b=>{toggle(b,b.dataset.obj===mode);b.disabled=id<0&&b.dataset.obj!=='ball'})
   for(const q of ['#b-sample','#b-original','[data-rig=weight]'])$(q).disabled=id<0
   $('#b-geometry').hidden=id<0
   artist?.piece()
 }
 function focus(obj){view.aim('macro',obj)}
 function select(obj){
   if(artist?.simple&&!view.iconItems[state.index]?.includes(obj)){
     message('卡匣仅供预览。切到高级模式就能编辑卡匣。')
     return
   }
   mats.pick(obj)
   if(['part','ball'].includes(state.mode)){view.rebuild();view.aim('angled')}
   piece();artist?.selected()
 }
 function show(index,mode='solo',chosen=null){
   const keepWhole=!chosen||index!==state.index||mats.artistState().scope==='family'
   if(index<0&&mode!=='ball')mode='part'
   state.index=index;state.mode=mode
   if(['cart','solo'].includes(mode))showing=mode
   const items=index<0?null:showing==='cart'&&!artist?.simple?view.cartItems[index]:view.iconItems[index]
   mats.filterParts(items)
   const target=chosen&&(!items||items.includes(chosen))?chosen:items?.find(m=>m.userData.part.startsWith(heroes[index]))||items?.[0]||device.body
   mats.pick(target)
   if(artist?.simple&&keepWhole)mats.setScope('family')
   view.resetYaw();view.rebuild();view.aim('angled')
   $('#b-mini').replaceChildren()
   syncFields();piece()
 }
 function paintLibrary(){
   const cat=$('#b-cat').value,wrap=$('#b-swatches')
   wrap.replaceChildren()
   const saved=cat==='我的收藏'
   for(const [i,item] of (saved?favorites:library).entries()){
     if(!saved&&cat!=='全部材质'&&cat!==item.group)continue
     const b=element(wrap,'button')
     b.dataset.recipe=item.id||'user'+i
     const img=element(b,'img');img.alt='';img.src=images[saved?library.length+i:i]
     element(b,'span',item.name)
     b.title=item.name+' · 应用到当前编辑范围'
     b.onclick=()=>{
       const v={...item.values}
       if($('#b-tint').checked)delete v.color
       const count=mats.applyPreset(v)
       artist?.recipe(b)
       message(item.name+'　·　'+(count?'已调整 '+count+' 件':'当前参数一致'),1500)
     }
     if(saved){
       const del=element(b,'span','×','del');del.title='移除收藏'
       del.onclick=e=>{e.stopPropagation();favorites.splice(i,1);images.splice(i+library.length,1);paintLibrary()}
     }
   }
   artist?.updateGuide()
   if(!wrap.children.length)element(wrap,'p',artist?.simple?'在高级模式点「收藏材质」保存配方，就能在这里使用。':'选中一个零件，点击「收藏材质」保存当前参数。','hint')
 }
 function updateTiles(lib=true){
   if(!active||staging)return
   clearTimeout(pending)
   if(lib){images=view.tiles(library.concat(favorites));paintLibrary()}
   const icons=view.tiles([0,1,2,3,4],true)
   all('.b-shelf img').forEach((el,i)=>el.src=icons[i])
   view.draw()
 }
 function scheduleTiles(lib=false){
   clearTimeout(pending);pending=setTimeout(()=>updateTiles(lib),480)
 }
 function changed(){
   if(!active||staging)return
   view.sync();scheduleTiles()
 }

 function sample(allFive=false){
   const i=state.index,cur=mats.selected()
   const list=allFive?view.iconItems.flat():view.iconItems[i]
   const patches=sampleFinish(list)
   for(const value of Object.values(patches)){
     Object.assign(value,{transmission:0,thickness:0,ior:1.5})
   }
   if(allFive)mats.filterParts(null)
   const n=mats.setParts(patches)
   for(let j=0;j<forms.length;j++)if(allFive||j===i)forms[j].weight=1
   if(allFive)show(i,state.mode,cur)
   else{view.rebuild();syncFields()}
   if(!staging)scheduleTiles()
   if(!staging)message('已套用'+(allFive?'五件乐器':names[i])+'样板　·　更新 '+n+' 件')
 }
 function initUI(){
   initRig()
   names.concat('其他零件').forEach((name,i)=>{
     const btn=element($('#b-instruments'),'button')
     if(i<5)element(btn,'img','','mini').alt=''
     element(btn,'span',name);btn.dataset.id=i<5?i:-1
     if(i===5)btn.title='进入高级模式，选择录音台的其他零件'
     btn.onclick=()=>{
       if(i===5&&artist.simple)artist.switchMode(false)
       show(+btn.dataset.id,i===5?'part':showing)
       if(i===5)pane('finish')
       if(artist.simple)$('#a-side').scrollTop=0
     }
   })
   all('[data-obj]').forEach(b=>b.onclick=()=>show(state.index,b.dataset.obj,mats.selected()))
   all('[data-pane]').forEach(b=>b.onclick=()=>pane(b.dataset.pane))
   all('[data-eye]').forEach(b=>b.onclick=()=>{view.resetYaw();view.aim(b.dataset.eye)})
   $('#b-alone').onclick=()=>show(state.index,state.mode==='part'?showing:'part',mats.selected())
   $('#b-ab').onclick=e=>{
     toggle(e.currentTarget,state.ab=!state.ab)
     $('#b-curtain').hidden=!state.ab;piece();artist.compared();view.sync()
   }
   $('#b-curtain input').oninput=e=>{
     state.split=e.target.value/100;$('#b-curtain').style.setProperty('--split',e.target.value+'%')
     view.invalidate()
   }
   $('#b-spin').onclick=e=>{
     toggle(e.currentTarget,state.spin=!state.spin)
     e.currentTarget.textContent=state.spin?'暂停旋转':'自动旋转'
   }
   $('#b-frame').onclick=()=>{
     state.spin=false;toggle($('#b-spin'),false);$('#b-spin').textContent='自动旋转';view.resetYaw();view.aim('angled')
   }
   $('#b-pass').onchange=e=>{state.pass=e.target.value;view.sync()}
   for(const name of ['全部材质',...new Set(library.map(v=>v.group)),'我的收藏'])$('#b-cat').add(new Option(name,name))
   $('#b-cat').onchange=paintLibrary
   $('#b-collect').onclick=()=>{
     if(favorites.length>=32)return message('收藏已满，最多保存 32 个配方')
     const name=prompt('为材质配方命名。收藏随方案保存，外部贴图由零件单独管理。','材质 '+(favorites.length+1))
     if(!name?.trim())return
     favorites.push({name:name.trim().slice(0,18),group:'我的收藏',values:recipe(mats.currentValues())})
     $('#b-cat').value='我的收藏';updateTiles()
   }
   $('#b-refresh').onclick=()=>{
      const mini=$('#b-mini');mini.replaceChildren()
      for(const size of [48,96,144]){
        const col=element(mini,'span')
        const img=element(col,'img');img.width=size;img.height=size;img.alt='预览';img.src=view.capture(size,true)
        element(col,'small',size+' px')
      }
      view.draw()
   }
   $('#b-atlas').onclick=()=>{
     const a=document.createElement('a')
     a.download='海岸采样器-五件图标-512.png'
     a.href=view.tiles([0,1,2,3,4],true,true);a.click();view.draw()
     message('已导出透明图集　·　5 × 512 px')
   }
   $('#b-png').onclick=()=>{
     const a=document.createElement('a'),size=+$('#b-out').value
     a.download=(names[state.index]||'零件')+'-'+state.mode+'-'+state.pass+'-'+size+'.png'
     a.href=view.capture(size);a.click();view.draw()
     message('已导出调整后画面　·　'+size+' × '+(size===1920?1080:size))
   }
   $('#b-sample').onclick=()=>sample()
   $('#b-every').onclick=()=>sample(true)
   $('#b-original').onclick=()=>{
     const id=state.index
     mats.restoreParts(showing==='cart'?view.cartItems[id]:view.iconItems[id])
     forms[id].weight=past[id].weight;view.rebuild();scheduleTiles();syncFields()
     message('已还原'+names[id]+(showing==='cart'?'与卡匣':''))
   }
   $('#b-save').onclick=()=>{saveFile();view.draw();message('已保存三维方案，包含摄影棚和录音台参数')}
   const file=element($('#booth'),'input');file.type='file';file.accept='.json';file.id='b-file';file.hidden=true
   $('#b-load').onclick=()=>file.click()
   file.onchange=async()=>{
     const f=file.files[0],serial=session;file.value=''
     if(!f)return
     try{
       if(f.size>90*1024*1024)throw Error()
       const d=JSON.parse(await f.text())
       if(session!==serial||!active)return
       if(d.type!=='coast-3d-1'||!d.materials||typeof d.materials!=='object')throw Error()
       const data=clean(d.icons)
       staging=true
       applySettings(data);mats.load(d.materials)
       show(data.index);staging=false;artist.ready();updateTiles()
       message('已载入全台材质和摄影棚设置，编曲与相机保持不变')
     }catch(err){staging=false;message('无法载入，请使用本工具保存的有效方案 JSON',4200)}
   }
   $('#b-discard').onclick=()=>finish(false)
   $('#b-apply').onclick=()=>finish(true)
 }
 function applySettings(data){
   view.rig.restoreHDR(data.hdr)
   Object.assign(view.rig.params,data.rig)
   view.rig.update()
   data.forms.forEach((v,i)=>forms[i].weight=v.weight)
   favorites=data.favorites;state.back=data.back;state.contact=data.contact
   $('#b-score').checked=data.score;$('#b-transfer').checked=data.transfer;$('#b-cat').value='全部材质'
 }
 function open(start=null){
   if(active)return
   if(!view){
     view=createView($('#b-canvas'),device,binds,select)
     state=view.state;initUI()
     artist=createArtist({mats,view,names,message,syncFields,scheduleTiles,show,pane,select,active:()=>active})
   }
   const before=mats.save(),data=clean(committed)
   oldHidden=material.hidden;oldSelected=mats.selected();oldScroll=window.scrollY
   forms=blank();past=data.forms.map(v=>({...v}))
   active=true;staging=true;session++
   document.body.classList.add('inBooth');$('#booth').hidden=false
   $('#b-finish').append(material);material.hidden=false
   mats.beginStage()
   try{
     state.ab=false;state.pass='pbr';state.spin=false;state.split=.5
     $('#b-pass').value='pbr';$('#b-curtain').hidden=true;$('#b-curtain input').value='50'
     $('#b-curtain').style.setProperty('--split','50%');$('#b-msg').hidden=true
     toggle($('#b-spin'),false);toggle($('#b-ab'),false)
     applySettings(data)
     view.start({mats,forms,past,before})
     showing='solo'
     const index=start?view.cartItems.findIndex(arr=>arr.includes(start)):data.index
     const mode=start?(index<0?'part':view.iconItems[index].includes(start)?'solo':'cart'):'solo'
     artist.begin(mode==='solo')
     show(index,mode,start)
     if(start)mats.setScope('one')
     staging=false;pane('finish');artist.ready();updateTiles()
     window.scrollTo(0,0)
   }catch(err){finish(false);throw err}
 }
 function finish(accept){
   if(!active)return
   if(accept){try{restore(save(),true)}catch(err){message('无法同步反射环境 · '+err.message,5100);return}}
   session++;staging=true;clearTimeout(pending);clearTimeout(timer)
   view.stop();view.rig.resetHDR()
   mats.endStage(accept);mats.filterParts(null);mats.pick(oldSelected)
   origin.insertBefore(material,anchor);material.hidden=oldHidden
   document.body.classList.remove('inBooth');$('#booth').hidden=true
   active=false;staging=false
   leave(accept);window.scrollTo(0,oldScroll)
 }
 return {get active(){return active},open,changed,select,focus,save,restore}
}

