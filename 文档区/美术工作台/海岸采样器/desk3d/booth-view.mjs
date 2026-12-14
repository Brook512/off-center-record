import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {createRig} from './booth-light.mjs'
import {forSwatch} from './library.mjs'
import {isInstrument,polishInstrument} from './samples.mjs'

const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const box=new T.Box3(),center=new T.Vector3(),dim=new T.Vector3()
function floor(){
 const el=cv(768,768),ctx=el.getContext('2d'),g=ctx.createRadialGradient(372,370,3,384,384,360)
 g.addColorStop(0,'#ffffff');g.addColorStop(.23,'#c8cfd1');g.addColorStop(.66,'#7b898f');g.addColorStop(1,'#454d52')
 ctx.fillStyle=g;ctx.fillRect(0,0,768,768)
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace
 const base=new T.Mesh(new T.PlaneGeometry(21,21),new T.MeshStandardMaterial({map:tex,color:0x386062,roughness:.94,envMapIntensity:.22}))
 base.rotation.x=-Math.PI/2;base.receiveShadow=true;base.position.y=-.001
 return base
}
// Project the actual underside onto a small depth target, with a separate contact pass.
function contacts(renderer,scene){
 const bottom=new T.OrthographicCamera(-3,3,3,-3,.1,4.35)
 bottom.position.set(0,-.11,0);bottom.up.set(0,0,1);bottom.lookAt(0,0,0)
 const depth=new T.WebGLRenderTarget(384,384,{depthTexture:new T.DepthTexture(384,384)})
 const flat=new T.MeshBasicMaterial({side:T.DoubleSide})
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{mask:{value:depth.depthTexture},power:{value:.64}},
 vertexShader:'varying vec2 p;void main(){p=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform sampler2D mask;uniform float power;
 void main(){
  float o=0.;for(int i=0;i<28;i++){
   float fi=float(i)+.5;vec2 d=vec2(cos(fi*2.39996),sin(fi*2.39996))*fi/730.;
   float h=texture2D(mask,p+d).x;o+=exp(-h*19.)/28.;
  }gl_FragColor=vec4(.016,.011,.014,power*o);
 }`})
 const layer=new T.Mesh(new T.PlaneGeometry(6,6),mat)
 layer.rotation.x=-Math.PI/2;layer.position.y=.002;layer.renderOrder=1
 return {layer,update(){
  const old=scene.overrideMaterial,rt=renderer.getRenderTarget(),shadow=renderer.shadowMap.enabled
  scene.overrideMaterial=flat;renderer.shadowMap.enabled=false
  renderer.setRenderTarget(depth);renderer.render(scene,bottom)
  renderer.setRenderTarget(rt);scene.overrideMaterial=old;renderer.shadowMap.enabled=shadow
 }}
}
function diagnostic(kind,material,cache){
 if(kind==='pbr')return material
 if(kind==='clay')return cache.clay
 if(kind==='n'){
   if(!cache.normals.has(material))cache.normals.set(material,new T.MeshNormalMaterial())
   const m=cache.normals.get(material)
   for(const key of ['normalMap','bumpMap'])if(m[key]!==material[key]){m[key]=material[key]||null;m.needsUpdate=true}
   if(material.normalScale)m.normalScale.copy(material.normalScale)
   m.bumpScale=material.bumpScale??1
   return m
 }
 if(kind==='wire')return cache.wire
 if(!cache.per.has(material))cache.per.set(material,new T.MeshBasicMaterial({toneMapped:false}))
 const m=cache.per.get(material)
 if(kind==='color')m.color.copy(material.color)
 else m.color.setScalar((kind==='r'?material.roughness:material.metalness)??0)
 const channel=kind==='r'?'g':kind==='m'?'b':''
 const map=kind==='color'?material.map:kind==='r'?material.roughnessMap:material.metalnessMap
 if(m.userData.channel!==channel){
   m.userData.channel=channel
   m.customProgramCacheKey=()=>channel
   m.onBeforeCompile=shader=>{
     if(channel)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
       '#ifdef USE_MAP\n diffuseColor.rgb *= vec3(texture2D(map,vMapUv).'+channel+');\n#endif')
   }
   m.needsUpdate=true
 }
 if(m.map!==map){m.map=map;m.needsUpdate=true}
 return m
}
function clonePart(src,geometry=src.geometry,material=src.material){
 const m=new T.Mesh(geometry,material)
 m.userData={part:src.userData.part,family:src.userData.family}
 m.position.copy(src.position);m.quaternion.copy(src.quaternion);m.scale.copy(src.scale)
 m.receiveShadow=true;m.castShadow=true
 return m
}
export function createView(canvas,device,recipes,pick){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(1);renderer.setSize(1920,1080,false);renderer.setClearColor(0,0)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-3.36,3.36,1.89,-1.89,.1,65)
 const orbit=new OrbitControls(camera,canvas)
 orbit.enableDamping=false;orbit.maxPolarAngle=Math.PI*.477;orbit.minPolarAngle=.001
 orbit.minZoom=.36;orbit.maxZoom=9;orbit.zoomToCursor=true
 const base=floor(),ao=contacts(renderer,scene),turn=new T.Group()
 scene.add(base,ao.layer,turn)
 const diag={clay:new T.MeshStandardMaterial({color:0xe2dcd0,roughness:.6}),normals:new Map(),wire:new T.MeshBasicMaterial({wireframe:true,color:0xabead2}),per:new Map()}
 const state={index:3,mode:'solo',pass:'pbr',ab:false,split:.5,back:'#31565e',contact:.77,spin:false,pose:'angled'}
 let running=false,dirty=true,shadows=true,shapeDirty=true,old=null,now=null
 let current=null,past=null,forms=null,mats=null,ref=null,sphere=null
 const invalidate=(shadow=true)=>{dirty=true;if(shadow)shadows=true}
 const rig=createRig(renderer,scene,()=>invalidate())
 const ray=new T.Raycaster(),cursor=new T.Vector2(),sources=device.meshes
 const byName=new Map(sources.map(m=>[m.userData.part,m]))
 const defaults=new Map(sources.map(m=>[m,recipes.get(m)]))
 const cartItems=device.slots.map(a=>sources.filter(m=>m.parent===a.joint))
 const iconItems=cartItems.map(l=>l.filter(isInstrument))
 function contents(index=state.index,mode=state.mode){
  if(index<0||mode==='part')return [mats.selected()]
  return mode==='cart'?cartItems[index]:iconItems[index]
 }
 function assemble(index,mode,before=false){
  const root=new T.Group(),pivot=new T.Group(),pieces=new T.Group(),links=[]
  root.add(pivot);pivot.add(pieces)
  const opt=(before?past:forms)[index]
  if(mode==='ball'){
    const src=mats.selected(),mat=before?ref.get(src).mat:src.material
    sphere ||= new T.SphereGeometry(1.23,96,64)
    sphere.setAttribute('uv1',sphere.getAttribute('uv'));sphere.setAttribute('uv2',sphere.getAttribute('uv'))
    const m=new T.Mesh(sphere,mat)
    m.castShadow=m.receiveShadow=true;pieces.add(m);links.push([m,src])
  }else{
    for(const src of contents(index,mode)){
      if(mode==='cart'&&/^(Active|Tick|Check )/.test(src.userData.part)&&!src.visible)continue
      const item=before?ref.get(src):null
      const m=clonePart(src,item?.geom,item?.mat),bind=defaults.get(src)
      m.position.copy(bind.p);m.quaternion.copy(bind.q);m.scale.copy(bind.s)
      pieces.add(m);links.push([m,src])
    }
    if(opt&&mode!=='part')polishInstrument(pieces,index,opt.weight)
  }
  box.setFromObject(pieces);box.getCenter(center);box.getSize(dim)
  const scale=mode==='ball'?1:Math.min(3.92/Math.max(.0001,dim.x),2.85/Math.max(.0001,dim.z),2.55/Math.max(.0001,dim.y))
  pieces.position.set(-center.x,-box.min.y,-center.z)
  pivot.scale.setScalar(scale);root.userData.height=dim.y*scale
  return {root,links,before,mode}
 }
 function relink(model,pass){
  for(const [m,src] of model.links){
   const b=model.before?ref.get(src):null
   if(model.mode!=='ball')m.geometry=b?.geom||src.geometry
   m.material=diagnostic(pass,b?.mat||src.material,diag)
  }
 }
 // The flash is editor-only. It never enters the mesh, its material or a PNG.
 const marker=document.createElement('div')
 marker.id='a-marker';marker.hidden=true;canvas.after(marker)
 let markerTimeout
 function highlight(src){
   const entry=now?.links.find(pair=>pair[1]===src)
   if(!entry||state.ab||state.spin)return
   const mesh=entry[0],attr=mesh.geometry.attributes.position
   mesh.updateWorldMatrix(true,false);camera.updateMatrixWorld()
   const m=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mesh.matrixWorld)
   const bounds=new T.Box3(),v=new T.Vector3()
   for(let i=0;i<attr.count;i++)bounds.expandByPoint(v.fromBufferAttribute(attr,i).applyMatrix4(m))
   const {min,max}=bounds
   marker.hidden=false
   Object.assign(marker.style,{left:(1+min.x)*50+'%',top:(1-max.y)*50+'%',width:(max.x-min.x)*50+'%',height:(max.y-min.y)*50+'%'})
   clearTimeout(markerTimeout)
   markerTimeout=setTimeout(()=>marker.hidden=true,1150)
 }
 function rebuild(){
  marker.hidden=true
  turn.clear()
  old=assemble(state.index,state.mode,true);now=assemble(state.index,state.mode)
  turn.add(now.root)
  shapeDirty=true;invalidate()
 }
 function sync(){shapeDirty=true;invalidate()}
 function aim(pose='angled',obj=null){
  state.pose=pose
  const center=new T.Vector3(0,now.root.userData.height*.44,0)
  if(obj){
   const m=now.links.find(v=>v[1]===obj)?.[0]
   if(m){box.setFromObject(m);box.getCenter(center);box.getSize(dim)}
  }
  orbit.target.copy(center)
  camera.position.copy(center).add(new T.Vector3(...(pose==='face'?[0,10,.02]:pose==='macro'?[1.6,5.6,5.3]:[.4,8.1,3.54])))
  camera.zoom=obj?T.MathUtils.clamp(2.1/Math.max(dim.x,dim.y,dim.z),1.2,6):pose==='macro'?1.47:1
  camera.updateProjectionMatrix();orbit.update();invalidate(false)
 }
 function draw({transparent=false,split=state.ab,pass=state.pass,force=false}={}){
  rig.update(force)
  scene.background=transparent?null:new T.Color(state.back).multiplyScalar(.55)
  base.material.color.set(state.back);ao.layer.material.uniforms.power.value=state.contact
  const beauty=pass==='pbr'||pass==='clay'
  const w=canvas.width,h=canvas.height
  function half(obj,l,r){
   if(l>=r)return
   turn.clear();turn.add(obj.root);relink(obj,pass)
   if((shapeDirty||split)&&beauty&&!transparent){
    base.visible=false;ao.layer.visible=false;ao.update()
   }
   base.visible=!transparent;ao.layer.visible=!transparent&&beauty
   if(split){renderer.setScissor(l,0,r-l,h);renderer.setScissorTest(true)}
   rig.render(camera,split||shadows||force)
   if(split)renderer.setScissorTest(false)
  }
  if(split)half(old,0,Math.round(state.split*w))
  half(now,split?Math.round(state.split*w):0,w)
  if(split){turn.clear();turn.add(now.root)}
  if(!transparent&&beauty)shapeDirty=false
  dirty=false;shadows=false
 }
 function panelSize(w,h){
   const a=w/h
   renderer.setSize(w,h,false)
   camera.left=-a*1.89;camera.right=a*1.89;camera.top=1.89;camera.bottom=-1.89
   camera.updateProjectionMatrix()
 }
 function capture(size,mini=false){
   const transparent=size!==1920,zoom=camera.zoom
   if(transparent){
    panelSize(size,size)
    // Fit the projected object in a square export without changing its orientation.
    camera.zoom=1;camera.updateProjectionMatrix();camera.updateMatrixWorld()
    now.root.updateWorldMatrix(true,true)
    const bounds=new T.Box3()
    const proj=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse),p=new T.Vector3()
    for(const [m] of now.links){
      const matrix=new T.Matrix4().multiplyMatrices(proj,m.matrixWorld)
      const attr=m.geometry.attributes.position
      for(let j=0;j<attr.count;j++)bounds.expandByPoint(p.fromBufferAttribute(attr,j).applyMatrix4(matrix))
    }
    bounds.getCenter(center);bounds.getSize(dim)
    camera.zoom=1.82/Math.max(.001,dim.x,dim.y)
    const offset=new T.Vector3(center.x*1.89,center.y*1.89,0).applyQuaternion(camera.quaternion)
    camera.position.add(offset);camera.updateProjectionMatrix()
    draw({transparent:true,split:false,force:true,pass:mini?'pbr':state.pass})
    camera.position.sub(offset)
   }else draw({split:false,force:true})
   const url=canvas.toDataURL('image/png')
   if(transparent){camera.zoom=zoom;panelSize(1920,1080);camera.updateMatrixWorld()}
   sync();return url
 }
 // Render the library in one atlas, with the actual reflections and PBR shaders.
 function tiles(entries,icons=false,atlas=false,high=atlas){
  const save=turn.rotation.y,cols=icons?5:Math.min(entries.length,8),rows=Math.ceil(entries.length/cols)
  if(!entries.length)return []
  const unit=atlas?512:icons?256:130
  const preview=new T.OrthographicCamera(-cols*2.5,cols*2.5,rows*2.5,-rows*2.5,.05,100)
  preview.position.set(0,30,0);preview.up.set(0,0,-1);preview.lookAt(0,0,0)
  const ball=new T.SphereGeometry(1.98,52,36),temps=[]
  base.visible=ao.layer.visible=false
  turn.clear();turn.rotation.y=0;scene.background=null
  entries.forEach((item,i)=>{
    let obj
    if(icons){
      obj=assemble(i,'solo').root;obj.rotation.x=.34
    }else{
      const m=forSwatch(item.values);temps.push(m)
      obj=new T.Mesh(ball,m)
    }
    obj.position.set((i%cols-(cols-1)/2)*5,0,(Math.floor(i/cols)-(rows-1)/2)*5)
    if(icons){
      box.setFromObject(obj);box.getCenter(center);box.getSize(dim)
      const fit=4.52/Math.max(dim.x,dim.z)
      obj.position.z-=center.z*fit
      obj.scale.setScalar(fit)
    }
    turn.add(obj)
  })
  renderer.setSize(cols*unit,rows*unit,false)
  const was=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false
  if(!high||!icons)rig.render(preview,false)
  const el=cv(unit,unit),ctx=el.getContext('2d')
  let images
  if(high&&icons){
    // One shadow frustum per instrument prevents light leaking between neighboring tiles.
    const parts=turn.children.slice(),strip=cv(unit*5,unit),out=strip.getContext('2d')
    renderer.shadowMap.enabled=was;renderer.setSize(unit,unit,false)
    preview.left=-2.5;preview.right=2.5;preview.updateProjectionMatrix()
    images=parts.map((part,i)=>{
      turn.clear();part.position.x=0;turn.add(part)
      rig.render(preview,true)
      if(atlas)out.drawImage(canvas,i*unit,0)
      else return canvas.toDataURL('image/png')
    })
    if(atlas)images=strip.toDataURL('image/png')
  }else images=entries.map((v,i)=>{
    ctx.clearRect(0,0,unit,unit)
    ctx.drawImage(canvas,(i%cols)*unit,Math.floor(i/cols)*unit,unit,unit,0,0,unit,unit)
    return el.toDataURL('image/png')
  })
  turn.clear();turn.add(now.root);turn.rotation.y=save
  renderer.shadowMap.enabled=was;panelSize(1920,1080)
  temps.forEach(m=>m.dispose());ball.dispose()
  sync();return images
 }
 let down,last=0,request
 function frame(t){
  if(!running)return
  if(!document.hidden){
    if(state.spin){turn.rotation.y+=Math.min(.08,(t-last)/1000)*.48;sync()}
    if(dirty)draw()
  }
  last=t;request=requestAnimationFrame(frame)
 }
 function locate(e){
  const b=canvas.getBoundingClientRect()
  cursor.set((e.clientX-b.left)/b.width*2-1,1-2*(e.clientY-b.top)/b.height)
  ray.setFromCamera(cursor,camera)
  const h=ray.intersectObjects(now.links.map(a=>a[0]),false)[0]
  return h&&now.links.find(([m])=>m===h.object)[1]
 }
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]})
 canvas.addEventListener('pointerup',e=>{
   if(down&&e.button===0&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<4&&state.mode!=='ball'){
     const m=locate(e);if(m)pick(m)
   }
   down=null
 })
 canvas.addEventListener('dblclick',e=>{const m=locate(e);if(m)aim('macro',m)})
 orbit.addEventListener('change',()=>{marker.hidden=true;invalidate(false)})
 function start(data){
   mats=data.mats;forms=data.forms;past=data.past;ref=new Map()
   for(const src of sources){
     const frozen=!!data.before[src.userData.part]
     const copyGeom=frozen&&!!src.geometry.getAttribute('uv2')
     ref.set(src,{geom:copyGeom?src.geometry.clone():src.geometry,mat:frozen?src.material.clone():src.material,frozen,copyGeom})
   }
   turn.rotation.y=0
   running=true;request=requestAnimationFrame(frame)
 }
 function stop(){
  running=false;cancelAnimationFrame(request);state.spin=false
  for(const item of ref?.values()||[])if(item.frozen){item.mat.dispose();if(item.copyGeom)item.geom.dispose()}
  turn.clear();old=now=ref=null
  for(const bank of [diag.per,diag.normals]){bank.forEach(m=>m.dispose());bank.clear()}
 }
 return {state,rig,highlight,contents,iconItems,cartItems,draw,aim,tiles,start,stop,rebuild,capture,sync,invalidate,renderer,resetYaw:()=>{turn.rotation.y=0;sync()}}
}
