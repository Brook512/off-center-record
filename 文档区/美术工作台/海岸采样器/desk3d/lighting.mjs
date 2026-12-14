import {createPixels,pixelDefaults,pixelFields} from './pixel.mjs'
import {
  DirectionalLight, HemisphereLight, PCFShadowMap, PMREMGenerator, MathUtils,
  WebGLRenderTarget, DepthTexture, HalfFloatType, UnsignedByteType,
  ShaderMaterial, Vector2, Matrix4, NoToneMapping
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

const modes = {
  toy:'精致玩具', cel:'海报描边', film:'暖调胶片', mint:'薄荷糖霜', night:'午夜霓虹'
}
const knob=(key,label,min,max,step=.01)=>({key,label,min,max,step})
const tint=(key,label)=>({key,label,type:'color'})
const lightFields=[
  knob('exposure','曝光 EV',-2,2),
  tint('color','主光颜色'),knob('power','主光强度',0,7),
  knob('angle','主光方位 °',-180,180,1),knob('height','主光仰角 °',10,88,1),
  knob('shadow','投影浓度',0,1),knob('softness','阴影柔度',.35,5,.05),
  knob('contact','接触阴影',0,1.3),knob('sun','斜窗日光',0,1.4),
  tint('fill','环境光颜色'),knob('ambient','环境补光',0,2.5),
  knob('env','环境反射',0,2.5),knob('turn','反射方位 °',-180,180,1),
  tint('rimColor','轮廓光颜色'),knob('rim','轮廓亮度',0,3)
]
const styleFields=[
  {key:'style',label:'画面风格',options:modes},knob('mix','风格强度',0,1),
  knob('bloom','高光辉光',0,1.6),knob('saturation','饱和度',0,1.8),
  knob('contrast','对比度',.6,1.5),knob('ink','轮廓描边',0,1),
  knob('vignette','边角压暗',0,1),knob('grain','胶片颗粒',0,1)
]
const defaults={
  color:'#fff0de',power:2.61,angle:-128,height:54,
  ambient:.26,fill:'#fff7ea',env:.285,turn:28,
  rimColor:'#dcefff',rim:.54,shadow:.82,softness:3.3,contact:1.03,sun:.42,exposure:-.28,
  style:'toy',mix:.86,bloom:.12,saturation:1.08,contrast:1.13,ink:0,vignette:.17,grain:.08
}

const vertexShader=`
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`
const highPassShader=`
uniform sampler2D uColor;
uniform vec2 uPixel;
varying vec2 vUv;
vec3 bright(vec2 uv) {
  vec3 rgb = clamp(texture2D(uColor, uv).rgb, 0., 5.);
  float peak = max(max(rgb.r, rgb.g), rgb.b);
  // Keep saturated neon, while rejecting the flatter areas of the cream housing.
  float low = min(min(rgb.r, rgb.g), rgb.b);
  return rgb * smoothstep(.59, 1.48, peak + .48 * (peak-low));
}
void main(){
  vec2 d=uPixel*1.15;
  vec3 c=bright(vUv+d)+bright(vUv-d)+bright(vUv+vec2(d.x,-d.y))+bright(vUv+vec2(-d.x,d.y));
  gl_FragColor=vec4(c*.25,1.);
}`

// Depth and linear colour arrive from the very same render, including the interactive score.
// Reconstruct the window on the desk in world space so it stays put when the camera moves.
const compositeShader=`
varying vec2 vUv;
uniform sampler2D uColor,uGlow,uDepth;
uniform vec2 uPixel;
uniform mat4 uToWorld;
uniform float uNear,uFar,uOrtho,uEV,uMix,uBloom,uSat,uContrast,uInk,uVignette,uGrain,uContact,uSun;
uniform int uMode;
float mono(vec3 c){return dot(c, vec3(.2126,.7152,.0722));}
float hash(vec2 p){
  vec3 h=fract(vec3(p.xyx)*.1031);
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float distanceAt(float z){
  if (uOrtho>.5) return z*(uFar-uNear)+uNear;
  return (uNear*uFar)/(uFar-z*(uFar-uNear));
}
float dz(vec2 delta,float z){
  return z-distanceAt(texture2D(uDepth,vUv+delta).r);
}
// Paired samples cancel the linear gradient of sloping planes. Suppress distant surfaces.
float shelter(vec2 delta,float z,float falloff){
  float a=dz(delta,z),b=dz(-delta,z);
  vec2 curve=max(vec2(a,b)+min(vec2(b,a),vec2(0.)),vec2(0.));
  vec2 o=smoothstep(vec2(falloff*.035),vec2(falloff*.35),curve)
        *(1.-smoothstep(vec2(falloff*2.),vec2(falloff*7.),curve));
  return o.x+o.y;
}
vec3 glow(vec2 uv,vec2 d){
  vec2 r=d*vec2(.707,.707);
  return texture2D(uGlow,uv).rgb*.2+
    (texture2D(uGlow,uv+vec2(d.x,0.)).rgb + texture2D(uGlow,uv-vec2(d.x,0.)).rgb+
     texture2D(uGlow,uv+vec2(0.,d.y)).rgb + texture2D(uGlow,uv-vec2(0.,d.y)).rgb)*.11+
    (texture2D(uGlow,uv+r).rgb + texture2D(uGlow,uv-r).rgb+
     texture2D(uGlow,uv+vec2(r.x,-r.y)).rgb + texture2D(uGlow,uv-vec2(r.x,-r.y)).rgb)*.09;
}
// Preserve the tone and chroma of low intensity display art. Compress only the shoulder.
vec3 shoulder(vec3 c){
  float p=max(max(c.r,c.g),c.b);
  float extra=max(0.,p-.78);
  float peak=min(.78,p)+.22*extra/(extra+.22);
  return mix(c*peak/max(p,.00001),vec3(peak),1.-1./(1.+.19*extra));
}
void main(){
  vec4 raw=texture2D(uColor,vUv);
  vec3 c=max(raw.rgb,vec3(0.));
  float depth=texture2D(uDepth,vUv).r;
  float dist=distanceAt(depth);
  vec4 p=uToWorld*vec4(vUv*2.-1.,depth*2.-1.,1.);
  vec3 world=p.xyz/p.w;
  // Scale the contact radius to the projected model size.
  vec2 d=uPixel*clamp(1./(uPixel.y*945.),.85,2.6);
  if(uContact>0. && depth<.99999){
    float corners=shelter(vec2(d.x*2.7,0.),dist,.085) + shelter(vec2(0.,d.y*2.7),dist,.085);
    float wide=shelter(d*vec2(5.,5.),dist,.17) + shelter(d*vec2(-5.,5.),dist,.17);
    float cavity=clamp(corners*.139+wide*.097,0.,.66);
    c*=max(.23,1.-uContact*cavity);
  }
  if(uSun>0. && depth<.99999){
    vec2 corner=world.xz+vec2(8.3,4.7);
    float fade=1.-smoothstep(1.12,4.4,length(corner));
    float pane=dot(corner,vec2(-.61,.8))+world.y*.27;
    float mullions=smoothstep(.07,.23,abs(pane-.5))*smoothstep(.025,.1,abs(pane+.37));
    c+=uSun*mullions*fade*vec3(1.,.62,.27)*(c*1.48+vec3(.1));
  }
  float halo=uBloom+(uMode==4?.34*uMix:0.);
  if(halo>.001)c+=glow(vUv,d*4.8)*halo*.62;
  c=sRGBTransferOETF(vec4(shoulder(c*uEV),1.)).rgb;

  float l=mono(c);
  float noise=hash(gl_FragCoord.xy)-.5;
  float edges=0.;
  if(uInk>0. || uMode==1) {
    vec2 dx=vec2(d.x,0.),dy=vec2(0.,d.y);
    float edgeZ = abs(dz(dx,dist)-dz(-dx,dist))+abs(dz(dy,dist)-dz(-dy,dist));
    float edgeL = abs(mono(texture2D(uColor,vUv+dx).rgb-texture2D(uColor,vUv-dx).rgb))
                + abs(mono(texture2D(uColor,vUv+dy).rgb-texture2D(uColor,vUv-dy).rgb));
    edges=max(smoothstep(.035,.19,edgeZ),smoothstep(.22,.74,edgeL)*.77);
  }
  vec3 grade=c;
  if(uMode==0){
    // Luminous enamel and cool teal shadows.
    grade=c+vec3(.01,.004,-.004)*smoothstep(.34,.80,l);
    grade+=vec3(-.006,.017,.012)*(1.-smoothstep(.11,.5,l));
    grade=mix(vec3(l),grade,1.045);
  }else if(uMode==1){
    float levels=l*6.;
    float q=(floor(levels)+smoothstep(.40,.60,fract(levels)))/6.;
    grade=(c-vec3(l))*1.12+q;
    grade=mix(grade,vec3(.049,.115,.128),.80*edges);
  }else if(uMode==2){
    grade=mix(vec3(l),c,.76)*vec3(.973,.875,.742)+vec3(.069,.079,.10);
    grade+=vec3(.057,.018,.0)*smoothstep(.18,.85,l)+noise*.054;
  }else if(uMode==3){
    grade=mix(vec3(l),c,.85);
    grade=1.-pow(max(vec3(0.),1.-grade),vec3(1.18,1.45,1.38));
    grade+=vec3(.07,.107,.112)*(1.-l);
    grade+=vec3(.055,-.027,.034)*smoothstep(.6,.95,l);
  }else{
    vec3 cyan=vec3(.034,.64,.92),pink=vec3(.94,.05,.56);
    vec3 neon=mix(cyan,pink,smoothstep(-.4,.42,c.r-c.b));
    float chroma=max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b);
    grade=pow(max(vec3(.0),c),vec3(1.48))*vec3(.57,.66,.87)+vec3(.039,.05,.125);
    grade+=neon*chroma*.84 + .08*smoothstep(.74,.93,l);
  }
  c=mix(c,grade,uMix);
  c=mix(c,vec3(.032,.087,.094),uInk*edges);
  c=mix(vec3(mono(c)),c,uSat);
  c=(c-.5)*uContrast+.5;
  vec2 lens=(vUv-.5)*vec2(1.26,1.);
  c*=1.-uVignette*smoothstep(.05,.75,dot(lens,lens))*.67;
  c+=noise*uGrain*.108;
  gl_FragColor=vec4(clamp(c,0.,1.),raw.a);
}`

// All fields are JSON-safe. A host can persist the values and assign them back before render.
export function createLighting({scene,renderer}){
  const params={...defaults,...pixelDefaults}
  let pixels
  const saved={
    environment:scene.environment,env:scene.environmentIntensity,turn:scene.environmentRotation.clone(),
    tone:renderer.toneMapping,shadows:renderer.shadowMap.enabled,
    shadowType:renderer.shadowMap.type,auto:renderer.shadowMap.autoUpdate
  }
  renderer.toneMapping=NoToneMapping
  Object.assign(renderer.shadowMap,{enabled:true,type:PCFShadowMap,autoUpdate:false})
  const gl=renderer.getContext()
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
  const supported=gl.getInternalformatParameter(gl.RENDERBUFFER,hdr?gl.RGBA16F:gl.RGBA8,gl.SAMPLES)
  const samples=Array.from(supported||[]).find(n=>n<=4)||0
  const type=hdr?HalfFloatType:UnsignedByteType
  const frame=new WebGLRenderTarget(1,1,{type,samples,depthTexture:new DepthTexture(1,1)})
  const bright=new WebGLRenderTarget(1,1,{type,depthBuffer:false})
  let env
  if(hdr){
    const room=new RoomEnvironment(),pmrem=new PMREMGenerator(renderer)
    // Keep a broad white roof reflection instead of an overexposed hotspot on flat plastic.
    room.children.at(-1).position.set(-5,20,-4)
    env=pmrem.fromScene(room,.032)
    scene.environment=env.texture
    room.dispose();pmrem.dispose()
  }
  const key=new DirectionalLight(),rim=new DirectionalLight(),fill=new HemisphereLight(0xffffff,0xc6cfc6)
  key.castShadow=true
  key.name='暖阳';rim.name='轮廓光';fill.name='环境补光'
  key.target.position.set(0,.85,0)
  rim.position.set(8,5,-10)
  const size=Math.min(2048,renderer.capabilities.maxTextureSize)
  key.shadow.mapSize.set(size,size)
  Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:5,far:40})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias=-.000058
  key.shadow.normalBias=.007
  scene.add(key,key.target,rim,rim.target,fill)

  const pixel=new Vector2()
  const shader=(fragmentShader,values)=>new ShaderMaterial({vertexShader,fragmentShader,
    uniforms:Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{value}])),
    depthWrite:false,depthTest:false,toneMapped:false})
  const glow=shader(highPassShader,{uColor:frame.texture,uPixel:pixel})
  const uniforms={uColor:frame.texture,uDepth:frame.depthTexture,uGlow:bright.texture,uPixel:pixel,
    uToWorld:new Matrix4(),uNear:0,uFar:0,uOrtho:0,uEV:1,uMix:0,uBloom:0,uSat:0,uContrast:0,
    uInk:0,uVignette:0,uGrain:0,uContact:0,uSun:0,uMode:0}
  const composite=shader(compositeShader,uniforms)
  const quad=new FullScreenQuad(composite)
  const first=new Vector2()
  renderer.getDrawingBufferSize(first)
  function resize(width,height){
    const w=Math.max(1,Math.floor(width)),h=Math.max(1,Math.floor(height))
    pixel.set(1/w,1/h)
    frame.setSize(w,h)
    bright.setSize(Math.ceil(w/4),Math.ceil(h/4))
  }
  resize(first.x,first.y)
  let lastSun=''
  function render(camera,timeSec,shadowDirty=false,crop=null,pixelCut=null){
    const p=params
    const phi=MathUtils.degToRad(p.angle),el=MathUtils.degToRad(p.height)
    const sun=p.angle+' / '+p.height
    if(sun!==lastSun||shadowDirty)renderer.shadowMap.needsUpdate=true
    lastSun=sun
    key.position.set(Math.sin(phi)*Math.cos(el),Math.sin(el),Math.cos(phi)*Math.cos(el)).multiplyScalar(21).add(key.target.position)
    key.intensity=p.power;key.color.set(p.color)
    key.shadow.intensity=p.shadow;key.shadow.radius=p.softness
    rim.intensity=p.rim;rim.color.set(p.rimColor)
    fill.intensity=p.ambient+(hdr?0:p.env*1.55);fill.color.set(p.fill)
    scene.environmentIntensity=p.env
    scene.environmentRotation.y=MathUtils.degToRad(p.turn)
    renderer.setRenderTarget(frame)
    renderer.render(scene,camera)
    const u=composite.uniforms
    u.uToWorld.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
    u.uNear.value=camera.near;u.uFar.value=camera.far
    u.uOrtho.value=camera.isOrthographicCamera?1:0
    u.uEV.value=2**p.exposure;u.uMix.value=p.mix
    u.uBloom.value=p.bloom;u.uSat.value=p.saturation;u.uContrast.value=p.contrast
    u.uInk.value=p.ink;u.uVignette.value=p.vignette;u.uGrain.value=p.grain
    u.uContact.value=p.contact;u.uSun.value=p.sun
    u.uMode.value=Math.max(0,Object.keys(modes).indexOf(p.style))
    if(p.bloom>.001||p.style==='night'){
      renderer.setRenderTarget(bright);quad.material=glow;quad.render(renderer)
    }
    quad.material=composite
    let output=quad
    if(p.pixelSize>1){
      pixels??=createPixels(renderer,scene,frame.depthTexture)
      output=pixels.prepare(quad,camera,p,pixelCut,frame.width,frame.height)
    }
    renderer.setRenderTarget(null)
    if(crop){
      const w=renderer.domElement.width,h=renderer.domElement.height
      const x=Math.round(w*crop[0])
      renderer.setScissor(x,0,Math.round(w*crop[1])-x,h)
      renderer.setScissorTest(true)
    }
    try{output.render(renderer)}
    finally{if(crop)renderer.setScissorTest(false)}
  }
  function dispose(){
    scene.remove(key,key.target,rim,rim.target,fill)
    pixels?.dispose();key.shadow.dispose();quad.dispose();glow.dispose();composite.dispose();frame.dispose();bright.dispose()
    scene.environment=saved.environment;scene.environmentIntensity=saved.env
    scene.environmentRotation.copy(saved.turn);env?.dispose()
    renderer.toneMapping=saved.tone
    Object.assign(renderer.shadowMap,{enabled:saved.shadows,type:saved.shadowType,autoUpdate:saved.auto})
  }
  return {params,lights:lightFields,styles:styleFields,pixelFields,pixelSplit:null,render,resize,dispose}
}
