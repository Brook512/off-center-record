import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readModel} from '../viewer/payload.mjs'

const D=globalThis.Coast,PI=Math.PI
const matte=(color,roughness=.48,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness})
function boxUV(w,h,r){
 const x=-w/2,y=-h/2
 const sh=new T.Shape()
 sh.moveTo(x+r,y);sh.lineTo(-x-r,y);sh.quadraticCurveTo(-x,y,-x,y+r)
 sh.lineTo(-x,-y-r);sh.quadraticCurveTo(-x,-y,-x-r,-y)
 sh.lineTo(x+r,-y);sh.quadraticCurveTo(x,-y,x,-y-r)
 sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y)
 const geo=new T.ShapeGeometry(sh,10),p=geo.attributes.position,uv=geo.attributes.uv
 for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5)
 return geo
}
const cv=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el}
function map(el){
 const t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
function fabric(){
 const el=cv(512,512),ctx=el.getContext('2d'),a=ctx.createImageData(512,512)
 let seed=8119
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const i=(y*512+x)*4
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  const weave=Math.cos((x+y)*PI/4)*Math.sin(y*PI/2)*19+Math.cos((x-y)*PI/2)*12
  const v=222+(seed>>>26)-31+weave
  for(let j=0;j<3;j++)a.data[i+j]=Math.min(255,v)
  a.data[i+3]=255
 }
 ctx.putImageData(a,0,0)
 const t=map(el);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(24,24)
 const cloth=matte('#07716e',.9)
 cloth.name='Lagoon • woven cotton';cloth.map=cloth.bumpMap=t;cloth.bumpScale=.006
 const table=new T.Mesh(new T.PlaneGeometry(72,72),cloth)
 table.rotation.x=-PI/2;table.position.y=-.005
 return table
}
function simplePlane(w,h,y,material){
 const obj=new T.Mesh(new T.PlaneGeometry(w,h),material)
 obj.rotation.x=-PI/2;obj.position.y=y;return obj
}
function basic(color){return new T.MeshBasicMaterial({color,transparent:true,depthWrite:false,toneMapped:false})}
function glowFrame(cart){
 // Moulded cartridge with the same scalloped thumb cut-out as the physical shell.
 const shape=new T.Shape(),x=.957,z=1.349,r=.269
 shape.moveTo(-x+r,-z);shape.lineTo(x-r,-z);shape.quadraticCurveTo(x,-z,x,-z+r)
 shape.lineTo(x,z-r);shape.quadraticCurveTo(x,z,x-r,z)
 shape.lineTo(.355,z);shape.bezierCurveTo(.21,z-.255,-.21,z-.255,-.355,z)
 shape.lineTo(-x+r,z);shape.quadraticCurveTo(-x,z,-x,z-r)
 shape.lineTo(-x,-z+r);shape.quadraticCurveTo(-x,-z,-x+r,-z)
 const path=new T.CatmullRomCurve3(shape.getPoints(10).slice(0,-1).map(v=>new T.Vector3(v.x,.535,v.y-.02)),true)
 const neon=basic('#ffeaff'),edge=new T.Mesh(new T.TubeGeometry(path,220,.014,6,true),neon)
 const el=cv(384,494),ctx=el.getContext('2d')
 ctx.translate(192,247);ctx.lineWidth=7;ctx.strokeStyle='white';ctx.shadowColor='white'
 ctx.beginPath();path.getPoints(200).forEach(v=>ctx.lineTo(v.x*155,v.z*155));ctx.closePath()
 for(const s of [22,12,6]){ctx.shadowBlur=s;ctx.stroke()}
 const m=basic(0xffffff);m.map=map(el);m.blending=T.AdditiveBlending
 const halo=simplePlane(384/155,494/155,.548,m)
 edge.renderOrder=4;halo.renderOrder=3
 cart.add(edge,halo)
 return [edge,halo]
}
function scorePanel(s,art){
 const display=cv(1974,810),output=cv(1922,760)
 const tex=map(output)
 const glass=matte('#172223',.54);glass.envMapIntensity=.12
 glass.name='LCD • live score';glass.emissive.setRGB(1,1,1);glass.emissiveIntensity=1.18
 glass.emissiveMap=tex;glass.map=tex
 const screen=new T.Mesh(boxUV(9.618,3.82,.315),glass)
 screen.rotation.x=-PI/2;screen.position.set(.15,.996,-1.52)
 const c=output.getContext('2d')
 // A transparent playhead layer moves above the live LCD, not across the chassis.
 const sprite=cv(112,668),sc=sprite.getContext('2d')
 sc.shadowColor='#fffff9';sc.shadowBlur=17;sc.fillStyle='white'
 for(let i=0;i<2;i++){sc.fillRect(53,19,6,620);sc.fillRect(38,13,36,9)}
 const ph=basic('#fffff2');ph.map=map(sprite);ph.blending=T.AdditiveBlending
 const pointer=simplePlane(.56,3.34,.998,ph)
 pointer.position.z=-1.325;pointer.renderOrder=2
 const strip=cv(160,256),brush=strip.getContext('2d')
 const halo=brush.createLinearGradient(0,0,160,0)
 for(const [x,a] of [[0,0],[.44,.1],[.75,.44],[1,0]])halo.addColorStop(x,'rgba(211,255,250,'+a+')')
 brush.fillStyle=halo;brush.fillRect(0,0,160,256)
 const light=basic('#d6ffff');light.map=map(strip);light.blending=T.AdditiveBlending
 const tail=simplePlane(.63,3.067,.997,light)
 tail.position.z=-1.317;tail.renderOrder=1
 let last='',prevWave=null
 function update(amp,scale){
  const signature=[s.hover,...s.slots,'-',s.glow,s.recording,s.viz,s.accent].join(':')
  if(last!==signature || s.viz==='wave'&&s.wave!==prevWave){
   last=signature;prevWave=s.wave
   D.render(display,art,s,'screen')
   c.fillStyle='#051f1f';c.fillRect(0,0,1922,760)
   c.drawImage(display,24,24,1922,760,0,0,1922,760)
   tex.needsUpdate=true
  }
  pointer.position.x=-3.25+s.pos*.51
  pointer.material.opacity=.9+amp*.1
  tail.visible=s.playing&&scale>0
  const w=Math.min(.63,s.pos*.51)
  tail.scale.x=w/.63;tail.position.x=pointer.position.x-w*.5
  tail.material.opacity=scale*(.26+.48*amp)
 }
 let ticket=0
 function icons(snapshots,refresh){
  const token=++ticket
  art.liveIcons=null;last=''
  if(!snapshots)return
  const loaded=snapshots.map(url=>{const img=new Image();img.src=url;return img})
  Promise.all(loaded.map(img=>img.decode())).then(()=>{
   if(token!==ticket||loaded.some(i=>i.width!==256||i.height!==256))return
   art.liveIcons=loaded;last='';refresh()
  }).catch(()=>{})
 }
 return {screen,pointer,tail,update,icons}
}
async function loadArt(){
 const art={}
 const textures=globalThis.CoastTextures
 for(const id of ['highway','city','coast',...D.voices.map(v=>v.id)]){
   const img=new Image();art[id]=img;img.src=textures[id]
 }
 await Promise.all(Object.values(art).map(img=>img.decode()))
 globalThis.CoastTextures=null;return art
}
function postcard(art){
 const images={}
 for(const key of ['highway','city','coast']){
  const img=art[key],el=cv(888,780),ctx=el.getContext('2d')
  const scale=Math.max(888/img.width,780/img.height),w=img.width*scale,h=img.height*scale
  ctx.drawImage(img,(888-w)/2,(780-h)/2,w,h);images[key]=map(el)
 }
 const mat=matte('#fff5e6',.7);mat.name='Postcard • ink';mat.map=images.highway
 const print=new T.Mesh(boxUV(2.22,1.95,.09),mat)
 print.position.set(-6.20,1.012,-1.62);print.rotation.x=-PI/2
 return {print,images}
}
export async function makeDevice(scene,s,fx,progress){
 const [gltf,art]=await Promise.all([readModel('sampler',()=>progress('正在展开独立零件…')).then(buf=>new GLTFLoader().parseAsync(buf,'')),loadArt()])
 const root=gltf.scene.getObjectByName('Sampler')
 scene.add(root)
 const meshes=[],groups={},slots=[],panels=[],pressed=new Map(),sticker=[]
 const get=name=>root.getObjectByName(name)
 const parts=(obj,regex)=>obj.children.filter(m=>regex.test(m.userData.part))
 const byCat={'02':'机壳','03':'显示屏','04':'控制区','05':'委托单','06':'磁带','07':'卡槽'}
 const accents=['#ff9b1d','#79ffb7','#ff51ff','#ffc02c','#ff7554']
 const families=['碎拍 · 鼓','放克 · 贝斯','分解 · 键盘','齐奏 · 小号','切分 · 康加']
 const fix=(mesh,part,family,control='',shadow=true)=>{
  Object.assign(mesh.userData,{part,family,control})
  mesh.castShadow=shadow;mesh.receiveShadow=true
  if(!mesh.material.name)mesh.material.name=part
  meshes.push(mesh);return mesh
 }
 const added=(obj,part,family,id='',shadow=true,parent=root)=>{
  parent.add(obj);return fix(obj,part,family,id,shadow)
 }
 // Keep named hinges. No geometry batching: even two screws can have different finishes.
 root.traverse(obj=>{
  if(!obj.isMesh){
   if(obj!==root)groups[obj.name]=obj
   return
  }
  const {part,groupId:cat}=obj.userData
  if(/^Print •/.test(part)){
    obj.material=obj.material.clone()
    obj.material.envMapIntensity=.1;obj.material.roughness=.81
    if(obj.material.clearcoat)obj.material.clearcoat=0
    if(obj.material.name.startsWith('Print'))obj.material.color.set('#092922')
  }
  let id=obj.parent===root?'':obj.parent.name
  if(id.startsWith('Tape_'))id='Tape'
  let family=byCat[cat]||families[+cat.slice(3)-1]
  if(id==='Cards'||part==='Card well'){family='牌堆';id='Cards'}
  if(id==='Knob'||part.startsWith('Encoder')){family='音量旋钮';id='Knob'}
  if(id==='Record'||part.startsWith('Record')){family='录制键';id='Record'}
  if(id.startsWith('Key_')||part.startsWith('Key surround'))family='段落键'
  if(id==='VU_Needle'||/^(VU |Backlit|Meter|Print • VU)/.test(part))family='电平表'
  if(/^Patch|^Jack plug|^Port sleeve|^Strain|^TRS/.test(part))family='线材与插孔'
  if(cat==='05'){
    id='Cover'
    if(!/^(Countersink|Cross recess|Destination slip|Fine rule|Phillips|Print|Star)/.test(part)){
     sticker.push(obj);obj.visible=false;family='浮雕明信片'
    }
  }
  if(cat==='07'){
   let x=obj.position.x
   id='Cart_'+(1+Math.max(0,Math.min(4,Math.round((x+4.32)/2.18))))
  }
  if(part==='Backlit meter'){
   obj.material=obj.material.clone()
   obj.material.emissive.set('#ffe366');obj.material.emissiveIntensity=.27
  }
  fix(obj,part,family,id,!/^Print|^VU |^Pattern|^Rhythm|^Preset lamp|^Subdivision/.test(part))
 })
 const table=added(fabric(),'桌面 · 海湾织物','桌面','',false,scene)
 const score=scorePanel(s,art)
 added(score.screen,'实时乐谱 · 发光玻璃','显示屏','Screen',false)
 root.add(score.pointer,score.tail)
 const {print,images}=postcard(art)
 added(print,'印刷插画','委托单','Cover',false)
 const badges=parts(groups.Cart_1,/^(Active|Tick)/)
 for(let i=0;i<5;i++){
  const id='Cart_'+(i+1),joint=groups[id]
  if(i>1)for(const m of badges){
    const copy=m.clone()
    added(copy,'Check '+(i+1)+' · '+m.userData.part,families[i],id,true,joint)
  }
  slots.push({joint,origin:joint.position.clone(),i,flags:parts(joint,/^(Active|Tick|Check )/),
    glow:glowFrame(joint),notes:parts(joint,/^Rhythm/),shell:parts(joint,/^Cartridge • shell/)[0],
    factor:i===2?1:0,vel:0})
  const button=groups['Key_'+(i+1)]
  const cap=parts(button,/^Preset(\.\d+)?$/)[0],lamp=parts(button,/^Preset lamp(\.\d+)?$/)[0],number=parts(button,/^Print/)[0]
  // Neutral button paint; only the independent amber overlay changes on selection.
  if(i===2){
    cap.material=panels[0].cap.material;number.material=panels[0].number.material
    const bezel=parts(root,/^Key surround/);if(bezel.length===5)bezel[2].material=bezel[0].material
  }
  if(i===0){lamp.material=matte('#124d3e',.36);lamp.material.name='LED • glass'}else lamp.material=panels[0].lamp.material
  panels.push({button,cap,lamp,number})
 }
 const play=groups.Play,playSlats=parts(play,/^Pause bars/)
 const triangle=new T.Shape();triangle.moveTo(-.081,-.122);triangle.lineTo(.125,0);triangle.lineTo(-.081,.122);triangle.closePath()
 const glyph=new T.Mesh(new T.ExtrudeGeometry(triangle,{depth:.009,bevelSize:.01,bevelThickness:.005,bevelSegments:3}),playSlats[0].material)
 glyph.rotation.x=-PI/2;glyph.position.y=.185
 added(glyph,'播放三角','控制区','Play',false,play)
 const body=parts(root,/^Upper deck/)[0]
 const red=parts(groups.Record,/cap/)[0]
 const loop=parts(groups.Loop,/^Cycle/)
 const recLed=new T.Mesh(new T.TorusGeometry(.786,.014,8,96),basic('#ff5116'))
 recLed.rotation.x=-PI/2;recLed.position.set(6.44,1.264,-.18);root.add(recLed)
 const arrow=new T.Mesh(new T.ShapeGeometry(triangle),basic('#ffffff'))
 arrow.rotation.set(-PI/2,0,PI/2);arrow.scale.set(1,1.42,1)
 root.add(arrow)
 const beam=new T.PointLight('#f523fc',0,2.4,1.7)
 scene.add(beam)
 const keys=['Record','Play','Loop','Key_1','Key_2','Key_3','Key_4','Key_5','Cards','Tape']
 for(const k of keys)groups[k].userData.rest=groups[k].position.y

 let reel=0,monitor=1.035,artKey=''
 function press(id){pressed.set(id,0)}
 function setCover(){
   if(s.cover===artKey)return
   artKey=s.cover
   print.visible=s.cover!=='relief'
   for(const m of sticker)m.visible=!print.visible
   if(print.visible){print.material.map=images[s.cover]||images.highway;print.material.needsUpdate=true}
 }
 // Animated emission is added only for drawing, then restored before editing.
 const changed=[]
 const initialPaint=new WeakMap(meshes.map(m=>[m,m.material]))
 function pulse(m,col,strength,mix=0){
   if(!m?.isMesh||!m.visible)return
   const base=m.material
   const custom=base!==initialPaint.get(m)
   let variant=m.userData.transient
   if(!variant||variant.type!==base.type){variant?.dispose();variant=m.userData.transient=base.clone()}
   const rebuild=['map','bumpMap','normalMap','roughnessMap','metalnessMap','transparent'].some(k=>variant[k]!==base[k]) || !!variant.clearcoat!==!!base.clearcoat || !!variant.transmission!==!!base.transmission
   variant.copy(base)
   if(rebuild)variant.needsUpdate=true
   if(custom){
     mix=0
     strength*=.26
     tmpColor.copy(base.color)
   }else tmpColor.set(col)
   variant.emissive.add(tmpColor.clone().multiplyScalar(strength))
   variant.emissiveIntensity=Math.max(1,base.emissiveIntensity)
   if(mix)variant.color.lerp(tmpColor,mix)
   changed.push([m,base]);m.material=variant
 }
 const tmpColor=new T.Color()
 function restore(){for(const [obj,base] of changed)obj.material=base;changed.length=0}
 function update(dt,t,amp){
  let moving=false
  setCover()
  score.update(amp,fx.beat)
  const sel=s.slots.length<3&&s.hover>=0&&!s.slots.includes(s.hover)?s.hover:-1
  const beat=s.playing?Math.exp(-5*(s.pos%1)):0

  for(const a of slots){
    const {joint,origin,i,flags,glow,notes}=a
    const live=s.slots.includes(i),target=sel===i?1:0
    flags.forEach(m=>m.visible=live)
    // Critically damped when bounce=0. Substeps keep motion stable at low frame rates.
    let rem=Math.min(dt,.12)
    while(rem>0){
     const step=Math.min(rem,1/120),w=fx.speed
     a.vel+=((target-a.factor)*w*w-2*w*(1-fx.spring*.68)*a.vel)*step
     a.factor+=a.vel*step;rem-=step
    }
    if(Math.abs(a.factor-target)<.001&&Math.abs(a.vel)<.025){a.factor=target;a.vel=0}
    else moving=true
    const lift=Math.max(0,a.factor)
    joint.position.copy(origin)
    joint.position.y+=lift*fx.lift
    joint.position.z-=lift*Math.min(.61,.17+fx.lift*.5)
    joint.rotation.set(-lift*.043,lift*fx.tilt*PI/180,-lift*.026,'YZX')
    glow[0].visible=glow[1].visible=lift>.01&&fx.edge>0
    for(const [n,g] of glow.entries()){
      g.material.color.set(accents[i])
      if(!n)g.material.color.lerp(new T.Color('#fff8ff'),.77)
      g.material.opacity=lift*fx.edge*(n?.86:1)
    }
    if((live||target)&&beat>.01&&fx.beat){
     const j=Math.floor(s.pos)%4
     for(const note of notes){
       if(Math.abs(note.position.x-(-.6+j*.4))<.25)pulse(note,accents[i],fx.beat*beat)
     }
    }
  }
  arrow.visible=sel>=0&&fx.edge>0
  if(sel>=0){
    const a=slots[sel]
    arrow.position.set(T.MathUtils.clamp(a.origin.x,-4.28,4.58),1.08,.385)
    arrow.material.color.set(accents[sel]).multiplyScalar(1.65)
    beam.position.copy(a.joint.position);beam.position.y+=.95;beam.position.z-=1.33
    beam.color.set(accents[sel]);beam.intensity=fx.edge*.26*Math.max(0,a.factor)
  }else beam.intensity=0
  for(const [idx,p] of panels.entries()){
   const active=idx===s.section-1,done=idx<s.done&&!active
   if(active){
     pulse(p.cap,'#ff7b00',.51+.16*beat*fx.beat,.99)
     pulse(p.number,'#fff8e6',.95,1)
   }
   if(active||done)pulse(p.lamp,active?'#fff284':'#76ff20',active?1.6:1.45,.96)
  }
  for(const id of keys){
    const k=groups[id],timer=pressed.get(id)
    let press=0
    if(timer!==undefined){
     const r=timer*fx.speed*.17
     press=Math.sin(Math.min(1,r)*PI)
     if(r>=1)pressed.delete(id)
     else {pressed.set(id,timer+dt);moving=true}
    }
    const latch=(id==='Record'&&s.recording||id==='Play'&&s.playing||id==='Loop'&&s.loop)
    k.position.y=k.userData.rest+(['Tape','Cards'].includes(id)?.18:-fx.press)*(latch?.52+.48*press:press)
  }
  glyph.visible=!s.playing;playSlats.forEach(o=>o.visible=s.playing)
  recLed.visible=s.recording
  if(s.recording){
   recLed.material.opacity=.73+.27*Math.sin(t*7)
   pulse(red,'#ff350b',.18+.35*beat*fx.beat)
  }
  if(s.loop)for(const l of loop)pulse(l,'#08643f',.09)
  if(s.playing)reel+=dt*fx.reel*(s.bpm/112)*1.95
  groups.Tape_L.rotation.y=-reel;groups.Tape_R.rotation.y=-reel*1.18
  groups.Knob.rotation.y=(.5-s.volume)*4.5
  const target=1.035-(s.playing?Math.min(1.14,(.21+amp*1.58)*fx.needle):0)
  monitor=T.MathUtils.damp(monitor,target,17,dt)
  if(Math.abs(monitor-target)>.003)moving=true
  groups.VU_Needle.position.x=6.24+.18*(1-monitor)
  groups.VU_Needle.rotation.y=monitor
  return moving
 }
 return {meshes,groups,slots,body,table,score,update,restore,press,print,setCover}
}
