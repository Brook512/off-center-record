// HDR product stage. Light cards live only in a reflection capture, so the
// turntable can rotate through them without drawing any lighting hardware.
import {
  BackSide, BoxGeometry, Color, DataTexture, DirectionalLight, HemisphereLight,
  LinearFilter, LinearSRGBColorSpace, MathUtils, Mesh, NeutralToneMapping,
  PCFShadowMap, PMREMGenerator, RepeatWrapping, RGBAFormat, Scene,
  ShaderMaterial, SRGBColorSpace
} from 'three'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'

const deg=MathUtils.degToRad
const mode={soft:'奶油柔光',strip:'高反差条灯',sunset:'日落金辉',neon:'蓝紫夜景'}
const range=(group,key,label,min,max,step=.01)=>({group,key,label,min,max,step})
const studio='反射环境',rig='柔光箱',light='光源',cast='投影'
const controls=[
 {group:studio,key:'preset',label:'棚景',options:mode},
 range(studio,'env','反射强度',0,2.5),range(studio,'turn','环境旋转 °',-180,180,1),
 range(studio,'exposure','曝光 EV',-2,2),
 range(rig,'box','主柔光箱',0,7,.05),range(rig,'width','柔光箱宽度',.12,2.1),
 range(rig,'strip','长条灯亮度',0,14,.1),range(rig,'band','条灯宽度',.12,3),
 range(rig,'card','白色反光板',0,3.5,.05),range(rig,'flag','黑旗遮光',0,1),
 range(light,'angle','主光方位 °',-180,180,1),range(light,'height','主光仰角 °',10,88,1),
 {group:light,key:'color',label:'主光颜色',type:'color'},
 range(light,'power','主光亮度',0,6),range(light,'fill','环境补光',0,2),
 {group:light,key:'rimColor',label:'轮廓光色',type:'color'},range(light,'rim','轮廓光',0,4),
 range(cast,'shadow','投影浓度',0,1),range(cast,'softness','边缘柔度',.5,6,.05)
]
const defaults={
 preset:'soft',env:.73,turn:0,exposure:-.06,
 box:2.6,width:1,strip:5.8,band:1,card:1.55,flag:.94,
 angle:-131,height:56,color:'#fff0da',power:2.5,fill:.36,rimColor:'#d8edff',rim:1.12,
 shadow:.83,softness:3.3
}
const vertexShader=`
varying vec3 vDir;
void main(){
 vDir=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const fragmentShader=`
uniform sampler2D uSource;
uniform float uHDR,uBox,uWidth,uStrip,uBand,uBounce,uFlag;
uniform int uPreset;
varying vec3 vDir;
// Angular projection onto rectangular panels. The small diffusion margin
// keeps a polished highlight continuous at oblique viewing angles.
float panel(vec3 d,vec3 axis,vec2 halfWidth,float roll,float feather){
 vec3 n=normalize(axis);
 float face=dot(d,n);
 if(face<.01)return 0.;
 vec3 u=normalize(cross(vec3(0.,1.,0.),n));
 vec2 uv=vec2(dot(d,u),dot(d,cross(n,u)))/face;
 float c=cos(roll),s=sin(roll);
 uv=abs(mat2(c,s,-s,c)*uv)-halfWidth;
 return 1.-smoothstep(-feather,feather,max(uv.x,uv.y));
}
void main(){
 vec3 d=normalize(vDir);
 vec3 sky=vec3(.165,.194,.217),floorLight=vec3(.125,.10,.092);
 vec3 key=vec3(1.,.94,.83),rim=vec3(.86,.95,1.),bounce=vec3(.88,.95,1.);
 float broad=1.,line=1.,span=1.;
 if(uPreset==1){
   sky=vec3(.032,.037,.042);floorLight=vec3(.05,.04,.034);
   broad=.48;line=1.48;span=.52;
   key=vec3(.89,.96,1.);rim=vec3(1.,.97,.91);
 }else if(uPreset==2){
   sky=vec3(.25,.108,.074);floorLight=vec3(.11,.039,.03);
   key=vec3(1.4,.61,.24);rim=vec3(1.3,.73,.36);bounce=vec3(.35,.43,.82);
   span=1.42;
 }else if(uPreset==3){
   sky=vec3(.05,.028,.16);floorLight=vec3(.027,.008,.045);
   key=vec3(.13,.69,1.55);rim=vec3(1.6,.10,.57);bounce=vec3(.15,.37,1.44);
   line=1.22;span=.73;
 }
 vec3 base=mix(floorLight,sky,smoothstep(-.28,.55,d.y));
 if(uHDR>.5){
   vec2 uv=vec2(atan(d.z,d.x)*.159154943+.5,asin(clamp(d.y,-1.,1.))*.318309886+.5);
   base=min(texture2D(uSource,uv).rgb,vec3(220.));
 }
 float mainBox=panel(d,vec3(-.93,1.02,-.39),vec2(.62*uWidth,.48),-.16,.055);
 float card=panel(d,vec3(1.,.28,-.06),vec2(.45,.76),.04,.046);
 float front=panel(d,vec3(-.32,.31,1.),vec2(.79,.58),-.08,.051);
 float topStrip=panel(d,vec3(.24,.98,-.84),vec2(1.54,.092*uBand*span),-.10,.017);
 float rearStrip=panel(d,vec3(.17,.29,.97),vec2(1.66,.072*uBand*span),.10,.014);
 float sideStrip=panel(d,vec3(-1.,.015,.27),vec2(.085*uBand*span,.91),.145,.017);
 float flag=panel(d,vec3(-.09,.045,1.),vec2(1.75,.125),.104,.022);
 flag=max(flag,panel(d,vec3(.78,.39,-.64),vec2(.12,.93),.08,.017));
 vec3 c=base+mainBox*key*uBox*broad;
 c+=uBounce*(card*bounce+front*key*.39);
 c*=1.-uFlag*flag;
 c+=uStrip*line*(rim*topStrip+key*rearStrip*.82+bounce*sideStrip*.66);
 gl_FragColor=vec4(c,1.);
}`

const bakedKeys=['preset','box','width','strip','band','card','flag']
export function normalized(settings){
 const out={...defaults}
 if(!settings||typeof settings!=='object'||Array.isArray(settings))return out
 for(const field of controls){
   if(!Object.hasOwn(settings,field.key))continue
   const v=settings[field.key]
   if(field.options){if(typeof v==='string'&&Object.hasOwn(field.options,v))out[field.key]=v}
   else if(field.type==='color'){if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))out[field.key]=v}
   else if(Number.isFinite(v))out[field.key]=MathUtils.clamp(v,field.min,field.max)
 }
 return out
}
function capture(renderer){
 if(!renderer.extensions.has('EXT_color_buffer_float')&&!renderer.extensions.has('EXT_color_buffer_half_float'))
   return {generate:()=>null,dispose(){}}
 const pmrem=new PMREMGenerator(renderer)
 const scene=new Scene()
 const uniformNames={uBox:'box',uWidth:'width',uStrip:'strip',uBand:'band',uBounce:'card',uFlag:'flag'}
 const uniforms={uPreset:{value:0},uHDR:{value:0},uSource:{value:null}}
 for(const name in uniformNames)uniforms[name]={value:0}
 const wall=new Mesh(new BoxGeometry(8,8,8),new ShaderMaterial({
   uniforms,vertexShader,fragmentShader,side:BackSide,depthTest:false,depthWrite:false,toneMapped:false
 }))
 wall.frustumCulled=false
 scene.add(wall)
 return {
  generate(p,src=null){
   for(const [name,key] of Object.entries(uniformNames))uniforms[name].value=p[key]
   uniforms.uPreset.value=Math.max(0,Object.keys(mode).indexOf(p.preset))
   uniforms.uHDR.value=src?1:0
   uniforms.uSource.value=src
   const target=pmrem.fromScene(scene,0,.1,12,{size:128})
   target.texture.name='Coast / '+p.preset
   return target
  },
  dispose(){
   wall.material.dispose();wall.geometry.dispose();pmrem.dispose()
  }
 }
}
function assign(scene,texture,p){
 scene.environment=texture
 scene.environmentIntensity=p.env
 scene.environmentRotation.set(0,deg(p.turn),0)
}

// Persist the original Radiance file, not a renderer-specific filtered texture.
const hdrLimit=24*1024*1024
const hdrTooLarge='请选择不超过 24 MiB 的 Radiance .hdr 文件'
const hdrUnsupported='此图形设备不支持 HDR 环境贴图'
function encodeHDR(bytes){
 const view=new Uint8Array(bytes)
 if(view.toBase64)return view.toBase64()
 // Keep each call below the argument limit and on a 3-byte boundary.
 const blocks=[]
 for(let i=0;i<view.length;i+=24576)
   blocks.push(btoa(String.fromCharCode(...view.subarray(i,i+24576))))
 return blocks.join('')
}
function decodeHDR(renderer,hdr){
 const data=hdr?.data
 if(typeof data!=='string'||!data||typeof hdr.name!=='string')throw Error('HDR 存档格式无效')
 if(data.length>hdrLimit/3*4)throw Error(hdrTooLarge)
 let bytes
 try{
   if(/[^A-Za-z0-9+/=]/.test(data))throw Error()
   if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(data).buffer
   else{
     const raw=atob(data),view=new Uint8Array(raw.length)
     for(let i=0;i<raw.length;i++)view[i]=raw.charCodeAt(i)
     bytes=view.buffer
   }
 }catch{throw Error('无法解码 HDR 存档')}
 return makeHDR(renderer,bytes,hdr.name)
}
// HDRLoader fills missing RLE rows with zeros. Check packet boundaries before
// allocating the full floating-point panorama from a potentially truncated save.
function completePixels(data,start,width,height){
 let pos=start
 if(width<8||data[pos]!==2||data[pos+1]!==2||(data[pos+2]&128))
   return data.length-pos===width*height*4
 for(let row=0;row<height;row++){
   if(data[pos]!==2||data[pos+1]!==2||((data[pos+2]<<8)|data[pos+3])!==width)return false
   pos+=4
   for(let left=width*4;left>0;){
     const packet=data[pos++]
     if(!packet)return false
     const count=packet>128?packet-128:packet
     pos+=packet>128?1:count
     if(pos>data.length||count>left)return false
     left-=count
   }
 }
 return true
}
function makeHDR(renderer,bytes,name){
 if(bytes.byteLength>hdrLimit)throw Error(hdrTooLarge)
 const header=new TextDecoder('latin1').decode(bytes.slice(0,65536))
 const info=header.match(/^[ \t]*-Y[ \t]+(\d+)[ \t]+\+X[ \t]+(\d+)[ \t]*\r?\n/m)
 if(!info||!/^FORMAT=32-bit_rle_rgbe\s*$/m.test(header.slice(0,info.index)))
   throw Error('无法识别 Radiance HDR 文件头')
 const width=Number(info[2]),height=Number(info[1])
 if(!width||!height||Math.max(width,height)>renderer.capabilities.maxTextureSize||width*height>33554432)
   throw Error('请使用设备支持的 HDR 分辨率，建议 4096 × 2048')
 if(!completePixels(new Uint8Array(bytes),info.index+info[0].length,width,height))
   throw Error('HDR 像素数据不完整')
 let img
 try{img=new HDRLoader().parse(bytes)}catch{throw Error('无法读取 HDR 图像，请检查文件格式与完整性')}
 if(img?.width!==width||img.height!==height||img.data?.length!==width*height*4)
   throw Error('HDR 像素数据不完整')
 const tex=new DataTexture(img.data,width,height,RGBAFormat,img.type)
 tex.name=String(name||'').split(/[\\/]/).pop().replace(/[\x00-\x1f<>"'&]/g,'').slice(0,255)||'Local HDR'
 tex.colorSpace=LinearSRGBColorSpace
 tex.flipY=true;tex.wrapS=RepeatWrapping
 tex.minFilter=tex.magFilter=LinearFilter
 tex.needsUpdate=true
 return tex
}

// Capture is renderer-specific. Never transfer a GPU texture between WebGL contexts.
export function installEnvironment(renderer,params,hdr=null){
 const p=normalized(params),capturePass=capture(renderer)
 let target,src
 try{
   if(hdr!=null)src=decodeHDR(renderer,hdr)
   target=capturePass.generate(p,src)
   if(src&&!target)throw Error(hdrUnsupported)
 }finally{capturePass.dispose();src?.dispose()}
 const texture=target?.texture||null
 return {texture,apply:scene=>assign(scene,texture,p),dispose:()=>target?.dispose()}
}

export function createRig(renderer,scene,invalidate=()=>{}){
 const params={...defaults},pass=capture(renderer)
 const saved={
  env:scene.environment, envPower:scene.environmentIntensity, turn:scene.environmentRotation.clone(),
  tone:renderer.toneMapping,exposure:renderer.toneMappingExposure,space:renderer.outputColorSpace,
  shadows:renderer.shadowMap.enabled,type:renderer.shadowMap.type,auto:renderer.shadowMap.autoUpdate
 }
 renderer.toneMapping=NeutralToneMapping
 renderer.outputColorSpace=SRGBColorSpace
 Object.assign(renderer.shadowMap,{enabled:true,type:PCFShadowMap,autoUpdate:false})
 const key=new DirectionalLight(),rim=new DirectionalLight()
 const fill=new HemisphereLight(0xfff7ee,0xd8d4d9)
 key.name='柔光主灯';rim.name='侧后轮廓灯';fill.name='天空补光'
 key.target.position.set(0,.35,0)
 rim.target.position.copy(key.target.position)
 rim.position.set(3.5,2.7,-4.1)
 key.castShadow=true
 const size=Math.min(2048,renderer.capabilities.maxTextureSize)
 key.shadow.mapSize.set(size,size)
 Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:2,far:18})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.bias=-.00008
 key.shadow.normalBias=.0035
 scene.add(key,key.target,fill,rim,rim.target)
 let target=null,source=null,payload=null,stamp='',lastSun='',lastCapture=-Infinity,timer=0,ticket=0,dead=false
 function update(force=true){
  if(dead)return
  const p=params,now=performance.now()
  const signature=bakedKeys.map(key=>p[key]).join('|')
  if(signature!==stamp){
    // Sliders that affect only rotation, exposure and light levels skip the bake.
    // Rapid edits of the panels are coalesced; update() explicitly forces a final bake.
    const left=80-(now-lastCapture)
    if(!force&&stamp&&left>0){
      if(!timer)timer=setTimeout(()=>{timer=0;if(!dead)invalidate()},left+4)
    }else{
      clearTimeout(timer);timer=0
      const previous=target
      target=pass.generate(p,source)
      previous?.dispose()
      lastCapture=now;stamp=signature
    }
  }
  assign(scene,target?.texture||null,p)
  renderer.toneMappingExposure=2**p.exposure
  const sun=p.angle+'|'+p.height
  if(lastSun!==sun){
    const a=deg(p.angle),h=deg(p.height)
    key.position.set(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h)).multiplyScalar(8).add(key.target.position)
    renderer.shadowMap.needsUpdate=true;lastSun=sun
  }
  key.color.set(p.color);key.intensity=p.power
  key.shadow.intensity=p.shadow;key.shadow.radius=p.softness
  fill.intensity=p.fill+(target?0:1.4*p.env)
  rim.color.set(p.rimColor);rim.intensity=p.rim
 }
 function render(camera,shadowDirty=true){
  if(dead)return
  update(false)
  if(shadowDirty)renderer.shadowMap.needsUpdate=true
  renderer.render(scene,camera)
 }
 function replaceHDR(tex,data){
  const old=source
  source=tex;stamp=''
  try{update()}catch(err){tex?.dispose();source=old;throw err}
  payload=tex?{name:tex.name,data}:null
  old?.dispose()
  invalidate()
  return tex?.name
 }
 async function setHDR(file){
  if(typeof file?.arrayBuffer!=='function')throw Error('请选择本地 Radiance .hdr 文件')
  if(file.size>hdrLimit)throw Error(hdrTooLarge)
  if(!target)throw Error(hdrUnsupported)
  const id=++ticket
  const bytes=await file.arrayBuffer()
  if(dead||ticket!==id)return
  return replaceHDR(makeHDR(renderer,bytes,file.name),encodeHDR(bytes))
 }
 function getHDR(){return payload&&{...payload}}
 function restoreHDR(hdr){
  if(hdr==null)return resetHDR()
  if(dead)return
  ticket++
  if(!target)throw Error(hdrUnsupported)
  if(payload&&payload.data===hdr.data&&payload.name===hdr.name)return payload.name
  return replaceHDR(decodeHDR(renderer,hdr),hdr.data)
 }
 function resetHDR(){
  ticket++
  if(!source||dead)return
  replaceHDR(null,null)
 }
 function dispose(){
  if(dead)return
  dead=true;ticket++;clearTimeout(timer)
  scene.remove(key,key.target,fill,rim,rim.target)
  scene.environment=saved.env;scene.environmentIntensity=saved.envPower
  scene.environmentRotation.copy(saved.turn)
  renderer.toneMapping=saved.tone;renderer.toneMappingExposure=saved.exposure;renderer.outputColorSpace=saved.space
  Object.assign(renderer.shadowMap,{enabled:saved.shadows,type:saved.type,autoUpdate:saved.auto,needsUpdate:true})
  key.shadow.dispose();pass.dispose();target?.dispose();source?.dispose()
  payload=source=target=null
 }
 update()
 return {params,controls,render,update,dispose,setHDR,getHDR,restoreHDR,resetHDR,environment:()=>target?.texture||null}
}

