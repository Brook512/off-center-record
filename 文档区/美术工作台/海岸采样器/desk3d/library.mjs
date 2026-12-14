import {
  MeshPhysicalMaterial,DataTexture,RedFormat,RGBAFormat,RepeatWrapping,
  LinearFilter,LinearMipmapLinearFilter
} from 'three'

// A recipe is pure data. No image resources or material instances are copied into saved recipes.
function recipe(id,name,group,color,roughness,metalness,clearcoat,clearcoatRoughness,finish={}){
 return {id,name,group,values:{
  color,roughness,metalness,clearcoat,clearcoatRoughness,emissive:'#000000',
  emissiveIntensity:0,opacity:1,envMapIntensity:1,transmission:0,ior:1.5,thickness:0,
  surface:'stock',density:1,relief:.45,...finish
 }}
}
export const library=[
 recipe('brass','抛光黄铜','金属','#ffbc4a',.18,1,.05,.17,{envMapIntensity:1.23}),
 recipe('chrome','镜面铬','金属','#e5ecf6',.14,1,0,.1,{envMapIntensity:1.16}),
 recipe('aluminium','拉丝铝','金属','#bed0df',.34,1,.04,.32,{surface:'brushed',density:1.14,relief:.19}),
 recipe('copper','玫瑰铜','金属','#ffa57c',.235,1,.09,.12,{envMapIntensity:1.06}),
 recipe('abs','奶油 ABS','塑料','#f1c997',.369,0,.14,.28,{surface:'grain',density:1.55,relief:.10}),
 recipe('toy','薄荷玩具','塑料','#70d7ac',.258,0,.4,.18),
 recipe('frost','磨砂塑料','塑料','#94b5fc',.56,0,.05,.52,{surface:'grain',density:1.34,relief:.29}),
 recipe('ivory','象牙白键','塑料','#fff1d4',.253,0,.49,.21),
 recipe('piano','紫晶烤漆','漆面','#af55e2',.165,0,.89,.093,{envMapIntensity:1.17}),
 recipe('enamel','橘红珐琅','漆面','#ec5127',.23,0,.79,.125),
 recipe('maple','清漆枫木','漆面','#e59a51',.36,0,.68,.21,{surface:'wood',density:1.6,relief:.145}),
 recipe('rubber','石墨橡胶','软材','#262b32',.798,0,0,.53,{surface:'grain',density:1.15,relief:.19}),
 recipe('skin','自然鼓皮','软材','#dfc198',.538,0,.04,.53,{surface:'linen',density:2.23,relief:.13}),
 recipe('paper','纤维纸','软材','#eee1c5',.721,0,.01,.56,{surface:'grain',density:1.2,relief:.23}),
 recipe('acrylic','海蓝亚克力','透光','#b7f9ee',.122,0,.3,.12,{transmission:.82,ior:1.49,thickness:.26}),
 recipe('glass','烟色玻璃','透光','#aac5d5',.06,0,.57,.07,{transmission:.965,ior:1.52,thickness:.1})
]

function heightTexture(key){
 const pigmentation=key==='wood-color',kind=pigmentation?'wood':key
 const size=256
 const pixels=new Uint8Array(size*size*(pigmentation?4:1)),noise=new Float32Array(size*size)
 let seed=90210
 for(let i=0;i<noise.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  noise[i]=seed/2147483648-1
 }
 function field(x,y,sx,sy=sx){
  x/=sx;y/=sy
  const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,nx=size/sx,ny=size/sy
  const a=j*size,b=((j+1)%ny)*size,next=(i+1)%nx
  return (noise[a+i]*(1-u)+noise[a+next]*u)*(1-v)+(noise[b+i]*(1-u)+noise[b+next]*u)*v
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const fine=noise[y*size+x]
  let z
  if(kind==='brushed'){
   z=.45*field(x,y,32,1)+.27*field(x,y,16,2)+.20*field(x,y,128,4)+.08*fine
  }else if(kind==='linen'){
   const a=Math.PI*x/4,b=Math.PI*y/4
   const warp=.5+.5*Math.sin(a*.5)*Math.sin(b*.5)
   z=-.78*(warp*Math.cos(a)+(1-warp)*Math.cos(b))+.12*fine+.1*field(x,y,4)
  }else if(kind==='wood'){
   // Axial grain, slow grain drift, earlywood and darker growth rings.
   const direction=(x+7*field(x,y,64,64)+1.5*field(x,y,16,64))/256
   const angle=Math.PI*2*direction
   const early=Math.sin(11*angle+.9*field(x,y,32,64))
   const late=Math.pow(Math.max(0,Math.sin(24*angle)),6)
   z=early*.27-late*.44+.17*field(x,y,2,32)+.07*fine
  }else z=.5*field(x,y,2)+.26*field(x,y,4)+.24*fine
  if(!pigmentation)pixels[y*size+x]=Math.round((z*.5+.5)*255)
  else{
    const t=Math.max(0,Math.min(1,.35-z*.94)),i=4*(y*size+x)
    pixels[i]=255-95*t;pixels[i+1]=255-151*t;pixels[i+2]=255-176*t;pixels[i+3]=255
  }
 }
 const texture=new DataTexture(pixels,size,size,pigmentation?RGBAFormat:RedFormat)
 texture.name='Coast / '+key
 texture.channel=1
 texture.wrapS=texture.wrapT=RepeatWrapping
 texture.generateMipmaps=true
 texture.magFilter=LinearFilter
 texture.minFilter=LinearMipmapLinearFilter
 texture.needsUpdate=true
 return texture
}

// One decoded image for each procedural material, shared across all submeshes.
// Studio balls always use their own spherical UV0, real parts use projected UV1.
const pool=new Map()
export function acquireSurface(kind){
 if(!pool.has(kind))pool.set(kind,{texture:heightTexture(kind),refs:0})
 const item=pool.get(kind)
 item.refs++
 return item.texture
}
export function releaseSurface(kind){
 const item=pool.get(kind)
 if(item&&--item.refs===0){item.texture.dispose();pool.delete(kind)}
}
export function forSwatch(values={}){
 const m=new MeshPhysicalMaterial()
 for(const key of ['color','emissive']){
  if(typeof values[key]==='string'&&/^#[a-f0-9]{6}$/i.test(values[key]))m[key].set(values[key])
 }
 for(const key of Object.keys(library[0].values)){
  if(typeof values[key]==='number'&&Number.isFinite(values[key])&&typeof m[key]==='number')m[key]=values[key]
 }
 m.transparent=m.opacity<1
 m.depthWrite=!m.transparent
 const {surface,density=1,relief=.45}=values
 if(['brushed','wood','grain','linen'].includes(surface)){
   const clones=[]
   function wrap(kind){
    const t=acquireSurface(kind).clone()
    t.channel=0;t.repeat.set(1.8*density,density);t.needsUpdate=true;clones.push([kind,t])
    return t
   }
   m.bumpMap=wrap(surface);m.bumpScale=relief
   if(surface==='wood')m.map=wrap('wood-color')
   m.addEventListener('dispose',()=>{for(const [kind,t] of clones.splice(0)){t.dispose();releaseSurface(kind)}})
 }
 return m
}
