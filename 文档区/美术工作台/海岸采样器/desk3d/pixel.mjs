// Screen-space pixel pass for the orthographic sampler. The input is the final
// graded sRGB frame, with access to the camera's unfiltered depth attachment.
import {
  WebGLRenderTarget, NearestFilter, ShaderMaterial, Mesh, Scene, BufferGeometry,
  Float32BufferAttribute, Vector3, Vector2, DoubleSide, CustomBlending, ZeroFactor,
  OneFactor, Data3DTexture, RGBAFormat, UnsignedByteType
} from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

export const pixelPresets={
  off:    {pixelSize:1},
  soft:   {pixelSize:2,pixelPalette:'coast',pixelGrade:.53,pixelEdge:.46,pixelDither:.20,pixelProtect:1},
  arcade: {pixelSize:4,pixelPalette:'coast',pixelGrade:.90,pixelEdge:.80,pixelDither:.32,pixelProtect:1},
  retro:  {pixelSize:6,pixelPalette:'plum', pixelGrade:.94,pixelEdge:.87,pixelDither:.46,pixelProtect:.96}
}
export const pixelDefaults={...pixelPresets.arcade,...pixelPresets.off}
const unit=(key,label)=>({key,label,min:0,max:1,step:.01})
export const pixelFields=[
  {key:'pixelSize',label:'像素边长 · px',min:1,max:8,step:1},
  {key:'pixelPalette',label:'调色板',options:{coast:'海盐汽水',plum:'暮色磁带',native:'沿用底色'}},
  unit('pixelGrade','色阶强度'),unit('pixelEdge','物件描边'),unit('pixelDither','网点抖色'),unit('pixelProtect','谱面与印字保护')
]

// Hand-picked connected ramps for paper, wood, enamel, brass, mint, teal,
// violet, blue and red. Nearest-colour search happens once per palette on CPU.
const colors={
 coast:[
 '12192f 23213c 322b47 514052 766074 a48694 d0afae f6d8c3 fff5dd fffef0',
 '432b3d 6d4141 905443 b8704e d9905c eba769 fabd7c ffd393 ffe4b2 fff0cd',
 '50213b 842d41 ab3440 dc4136 f65939 ff7c41 ff9951 ffad5b fdc867 ffdf71 fff59e',
 '142139 162f3b 174045 1e5550 237064 298979 38a183 54db99 83f9ac c4ffca',
 '1d303c 2b4f4a 437252 6e9b5c 8bbc59 a1d368 c6e47a e7f39d',
 '8e491a ae6122 d5861f f5a325 ffb633 ffd451 ffeb86',
 '213153 275174 337f9e 39a9be 5cd4da 87f8ea d9fff3',
 '38275b 583779 844bad a35cca c879e6 e99af9 febcff f8e3ff',
 '57223e 8d3556 b6546a e9707c ff9890 ffb49d ffd0b7'
 ],
 plum:[
 '130f2d 281c40 423052 624060 905676 c27d8b e69e9b f9ba9d ffdeb2 fff2cf fffbea',
 '432140 71374a 98514c cd6a4c ec8a53 f9ab63 fbc579 ffea91 e98127 f59c39',
 '631d48 9a284a d43756 f4494f fc6654 ff855d ffa979',
 '151b38 222b4d 243c59 2e5362 387080 3f958b 5fc8a5 92ebad c8ffd2',
 '28415a 456659 719052 9fc65b c2df72 edf5ac',
 '2e2856 493981 6356b9 9075df b59aff e2c0fc',
 '47204e 77366c a94293 d465bb f485da fdb4f5 fedcfb',
 '272444 354375 536daa 688fc4 80bbdc b2e7e8'
 ]
}
function lut(name){
 const palette=colors[name].join(' ').split(' ').map(hex=>[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)))
 const N=40,data=new Uint8Array(N*N*N*4)
 for(let b=0,i=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++){
   const x=(r+.5)*255/N,y=(g+.5)*255/N,z=(b+.5)*255/N
   let best=Infinity,idx=0
   for(let k=0;k<palette.length;k++){
     const c=palette[k],dr=x-c[0],dg=y-c[1],db=z-c[2]
     const dl=.26*dr+.60*dg+.14*db
     const dist=.28*dr*dr+.44*dg*dg+.28*db*db+.43*dl*dl
     if(dist<best){best=dist;idx=k}
   }
   const rgb=palette[idx];data[i++]=rgb[0];data[i++]=rgb[1];data[i++]=rgb[2];data[i++]=255
 }
 const t=new Data3DTexture(data,N,N,N)
 t.format=RGBAFormat;t.type=UnsignedByteType
 t.magFilter=t.minFilter=NearestFilter;t.needsUpdate=true
 return t
}

const vs=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const grading=`
uniform highp sampler3D palette;
uniform float dither,theme;
float yOf(vec3 v){return dot(v,vec3(.26,.60,.14));}
float bayer(ivec2 cell){
 const float thresholds[16]=float[16](
  0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
 return (thresholds[(cell.x&3)+4*(cell.y&3)]+.5)/16.-.5;
}
vec3 pigment(vec3 c,float n){
 float l=yOf(c);
 if(theme<.5){
   float v=l*8.+n*dither;
   return clamp(c+(floor(v+.50)-l*8.)*.121,0.,1.);
 }
 float dark=1.-smoothstep(.06,.72,l);
 if(theme>1.5){
   c=c*vec3(1.06,.93,.88)+vec3(.018,-.012,.040);
   c+=vec3(.018,-.034,.096)*dark;
 }else{
   c=mix(vec3(l),c,1.07);
   c+=dark*vec3(.008,-.012,.042)+vec3(.024,.004,-.025)*(1.-dark);
 }
 // Fixed ordered dither in cell space. The pitch never depends on clock time.
 float middle=.35+.65*smoothstep(.06,.28,l)*(1.-smoothstep(.68,.93,l));
 return texture(palette,clamp(c+n*dither*.152*middle,.001,.999)).rgb;
}
`
const reduce=`${grading}
uniform sampler2D src,zMap;
uniform float sizePx,ink,strength,span;
uniform vec2 pitch;
void main(){
 vec2 stepUV=pitch*sizePx;
 vec2 uv=gl_FragCoord.xy*stepUV;
 vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
 vec2 a=(dx+dy)*.31,b=(dx-dy)*.31;
 vec3 center=texture2D(src,uv).rgb;
 vec3 taps=(texture2D(src,uv-a).rgb+texture2D(src,uv+a).rgb+
            texture2D(src,uv-b).rgb+texture2D(src,uv+b).rgb)*.25;
 vec3 c=mix(taps,center,.69);
 // Preserve small brass glints and do not average sharp key edges into grey.
 c=clamp(c+strength*.14*(center-taps),0.,1.);
 vec3 outColor=mix(c,pigment(c,bayer(ivec2(gl_FragCoord.xy))),strength);
 // Outline only the nearer surface on significant depth jumps. Suppress
 // first-order slope so the angled deck and keys don't acquire black stripes.
 float z=texture2D(zMap,uv).r;
 vec4 dz=(vec4(texture2D(zMap,uv-dx).r,texture2D(zMap,uv+dx).r,
               texture2D(zMap,uv-dy).r,texture2D(zMap,uv+dy).r)-z)*span;
 float edge=max(max(dz.x,dz.y)+min(0.,min(dz.x,dz.y)),max(dz.z,dz.w)+min(0.,min(dz.z,dz.w)));
 float weight=smoothstep(.028,.125,edge);
 vec3 line=theme>1.5?vec3(.114,.070,.192):vec3(.062,.101,.176);
 outColor=mix(outColor,min(outColor,line+.12*outColor),weight*ink*.93);
 gl_FragColor=vec4(outColor,1.);
}`

const combine=`${grading}
uniform sampler2D src,tiles;
uniform float sizePx,protect,cut,strength;
uniform vec2 pitch;
varying vec2 vUv;
void main(){
 vec4 full=texture2D(src,vUv);
 if(vUv.x<cut){gl_FragColor=vec4(full.rgb,1.);return;}
 ivec2 cell=ivec2(floor(gl_FragCoord.xy/sizePx));
 vec3 coarse=texelFetch(tiles,cell,0).rgb;
 if(full.a<.98&&protect>.001){
   // Score and printed labels have different minimum feature sizes.
   // Keep subcell coverage of thin strokes and of the moving playhead.
   float scale=full.a<.25?min(sizePx,2.):1.;
   vec2 xy=(floor(gl_FragCoord.xy/scale)+.5)*scale*pitch;
   vec3 fine=mix(texture2D(src,xy).rgb,full.rgb,full.a<.25?.29:.90);
   if(full.a<.25){
     // Quiet display glass gets a lightly banded tint. Keep the lit notes bright.
     vec3 tint=theme>1.5?vec3(.025,-.022,.048):vec3(-.010,-.006,.014);
     if(theme>.5)fine+=tint*strength;
     fine=mix(fine,floor(fine*20.+.5)/20.,.38*strength);
   }else{
     // Apply the SAME ramp and threshold as the housing. Native glyph edges,
     // but no telltale rectangle of ungraded paint behind the lettering.
     fine=mix(fine,pigment(fine,bayer(cell)),strength);
   }
   coarse=mix(coarse,fine,protect);
 }
 gl_FragColor=vec4(coarse,1.);
}`

// Draw the protection areas into the spare alpha channel in one draw call.
// Each rectangle is in its mesh's local XZ plane and follows all hinge movement.
// Test against live depth so a raised cartridge can occlude the LCD normally.
function makeMask(scene,depth,pitch){
 const labels=[]
 scene.traverse(o=>{
  if(!o.isMesh)return
  const label=o.userData.part||''
  const screen=o.userData.control==='Screen'
  if(!screen&&!/^(Print •|Backlit meter)/.test(label))return
  const geo=o.geometry
  if(!geo.boundingBox)geo.computeBoundingBox()
  const {min:a,max:b}=geo.boundingBox
  const corner=(x,z)=>screen?new Vector3(x,z,0):new Vector3(x,b.y,z)
  const margin=screen?-.025:.074
  const bottom=(screen?a.y:a.z)-margin,top=(screen?b.y:b.z)+margin
  const verts=[corner(a.x-margin,bottom),corner(b.x+margin,bottom),corner(b.x+margin,top),corner(a.x-margin,top)]
  labels.push({o,verts,screen})
 })
 const geo=new BufferGeometry()
 const pos=new Float32BufferAttribute(new Float32Array(labels.length*18),3)
 geo.setAttribute('position',pos)
 const codes=new Float32Array(labels.length*6)
 labels.forEach(({screen},i)=>codes.fill(screen?.05:.56,i*6,i*6+6))
 geo.setAttribute('code',new Float32BufferAttribute(codes,1))
 const mat=new ShaderMaterial({uniforms:{zMap:{value:depth},pitch:{value:pitch}},
  vertexShader:`attribute float code;varying float mask;
    void main(){mask=code;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D zMap;uniform vec2 pitch;varying float mask;
    void main(){
     float delta=texture2D(zMap,gl_FragCoord.xy*pitch).r-gl_FragCoord.z;
     if(delta<-.0016||delta>.0026)discard;
     gl_FragColor=vec4(0.,0.,0.,mask);
    }`,
  transparent:true,depthTest:false,depthWrite:false,toneMapped:false,side:DoubleSide,
  blending:CustomBlending,blendSrc:ZeroFactor,blendDst:OneFactor,blendSrcAlpha:OneFactor,blendDstAlpha:ZeroFactor})
 mat.forceSinglePass=true
 const mesh=new Mesh(geo,mat),overlay=new Scene(),pt=new Vector3()
 overlay.add(mesh);mesh.frustumCulled=false
 return {draw(renderer,camera){
   let k=0
   for(const {o,verts} of labels)for(const i of [0,1,2,0,2,3]){
     pt.copy(verts[i]).applyMatrix4(o.matrixWorld)
     pos.setXYZ(k++,pt.x,pt.y,pt.z)
   }
   pos.needsUpdate=true
   const auto=renderer.autoClear
   renderer.autoClear=false
   try{renderer.render(overlay,camera)}finally{renderer.autoClear=auto}
 },dispose(){geo.dispose();mat.dispose()}}
}

export function createPixels(renderer,scene,depth){
 const target=(nearest=false)=>new WebGLRenderTarget(1,1,{depthBuffer:false,type:UnsignedByteType,
  ...(nearest?{minFilter:NearestFilter,magFilter:NearestFilter}:{})})
 const full=target(),tiles=target(true),pitch=new Vector2(),cache=new Map()
 const uniforms=Object.fromEntries(Object.entries({
   src:full.texture,tiles:tiles.texture,zMap:depth,pitch,palette:null,sizePx:4,ink:0,strength:1,dither:0,span:61,protect:1,cut:0,theme:1
 }).map(([k,value])=>[k,{value}]))
 const shader=fragmentShader=>new ShaderMaterial({uniforms,fragmentShader,vertexShader:vs,toneMapped:false,depthWrite:false,depthTest:false})
 const blocks=shader(reduce),finish=shader(combine),mask=makeMask(scene,depth,pitch)
 const quad=new FullScreenQuad(blocks)
 return {
  prepare(source,camera,p,cut,w,h){
    const n=Math.round(p.pixelSize)
    pitch.set(1/w,1/h);full.setSize(w,h);tiles.setSize(Math.ceil(w/n),Math.ceil(h/n))
    const key=p.pixelPalette==='plum'?'plum':'coast'
    if(!cache.has(key))cache.set(key,lut(key))
    uniforms.palette.value=cache.get(key)
    uniforms.sizePx.value=n;uniforms.ink.value=p.pixelEdge;uniforms.strength.value=p.pixelGrade
    uniforms.dither.value=p.pixelDither;uniforms.span.value=camera.far-camera.near
    uniforms.protect.value=p.pixelProtect;uniforms.cut.value=cut??0
    uniforms.theme.value=p.pixelPalette==='native'?0:key==='plum'?2:1
    renderer.setRenderTarget(full)
    source.render(renderer)
    if(p.pixelProtect>0)mask.draw(renderer,camera)
    renderer.setRenderTarget(tiles)
    quad.material=blocks;quad.render(renderer);quad.material=finish
    return quad
  },
  dispose(){quad.dispose();mask.dispose();blocks.dispose();finish.dispose();full.dispose();tiles.dispose();cache.forEach(t=>t.dispose())}
 }
}
