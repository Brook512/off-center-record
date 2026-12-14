import {
 MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, BufferAttribute,
 DynamicDrawUsage, Vector3, TextureLoader, SRGBColorSpace, Color
} from 'three'
import {acquireSurface,releaseSurface} from './library.mjs'

// The original Blender names are stable save keys. Labels are for display and search only.
const titles = {
 'Backlit meter':'电平表背光','VU arc':'表盘弧线','VU dot':'表盘刻度点','VU scale':'表盘刻度线','VU pointer':'电平表指针','Meter trim':'电平表边框',
 'Bay':'海湾','Blacktop':'公路','Camper':'旅行车','Camper hub':'旅行车轮毂','Camper tire':'旅行车轮胎','Camper • body':'旅行车身','Camper • glass':'旅行车窗',
 'Card well':'牌堆凹槽','Card face':'牌背','Checker':'棋盘格','Jukebox motif':'音符徽标','Music beam':'符梁','Music note':'音符','Music stem':'符干',
 'Active':'选中标记','Active • trim':'选中标记边框','Cartridge • foot':'卡匣底座','Cartridge • shell':'卡匣外壳','Drum skin':'鼓皮','Drumstick':'鼓槌',
 'Hoop • brass':'黄铜鼓圈','Hoop • chrome':'镀铬鼓圈','Membrane':'鼓膜','Pattern':'节奏灯条','Printed legend':'标题底板','Rhythm':'节奏窗',
 'Snare • lacquer':'军鼓漆面','Subdivision':'节奏分隔线','Tension box':'鼓耳','Tick':'勾选图案','Tie rod':'拉杆','Wooden tip':'鼓槌尖',
 'Bass • bridge':'琴桥','Bass • ferrule':'弦扣','Bass • fret':'品丝','Bass • headstock':'琴头','Bass • machine head':'调弦钮','Bass • maple':'枫木琴颈',
 'Bass • peg':'弦轴','Bass • pickguard':'护板','Bass • pickup':'拾音器','Bass • pot':'音色旋钮','Bass • rosewood':'指板','Bass • sculpted body':'贝斯琴身','Bass • string':'琴弦',
 'Synth • accidental':'黑键','Synth • enclosure':'琴壳','Synth • keybed':'键床','Synth • lower case':'琴底座','Synth • pad':'按键','Synth • vents':'音孔',
 'Horn • stand':'支架','Rim':'边缘','Trumpet • bypass':'调音管','Trumpet • cup':'号嘴内杯','Trumpet • finger button':'指钮','Trumpet • flare':'喇叭口',
 'Trumpet • inner reflection':'内壁','Trumpet • leadpipe':'导管','Trumpet • mouthpiece':'吹嘴','Trumpet • rolled edge':'卷边','Trumpet • valve':'活塞',
 'Trumpet • valve cap':'活塞盖','Trumpet • valve stem':'活塞杆','Conga • maple staves':'康加鼓身','Stave seam':'木纹拼缝','Cassette well':'磁带槽',
 'Cliffs':'悬崖','Cloud':'云朵','Cloud tuft':'云团','Countersink':'螺丝座','Cross recess':'十字槽','Destination slip':'委托单','Diorama • sky':'天空',
 'Display gasket':'屏幕密封圈','Ear cup':'耳罩','Encoder tick':'旋钮刻度','Encoder • washer':'音量旋钮垫圈','Far hills':'远山','Fine rule':'细分隔线',
 'Headlamp':'车灯','Headphones':'耳机','Jack plug':'插头','Key surround':'按键围边','Preset':'段落按键','Preset lamp':'段落指示灯','Preset lamp bezel':'指示灯边框',
 'Encoder • flute':'旋钮防滑纹','Encoder • grip':'音量旋钮','Pointer inlay':'音量指示线','Lane stripe':'公路标线','LCD • removable':'屏幕玻璃',
 'Leaf spring':'金属触点','Longboard':'冲浪板','Cycle arrow':'循环箭头','Cycle arrowhead':'循环箭头尖','Transport button':'播放控制键',
 'Lower chassis':'下机壳','Lower deck • cartridge bay':'卡匣托盘','Palm frond':'棕榈叶','Palm trunk':'棕榈树干','Parting line':'机壳接缝',
 'Patch cable':'连接线','Patch cable • stereo':'立体声线','Phillips • silver':'十字螺丝','Pause bars':'暂停符号','Plug grip':'插头护套','Port sleeve':'插座套管',
 'Record • cap':'录制键帽','Record • gasket':'录制密封圈','Record • rim':'录制键外圈','Record • seat':'录制键底座','Road shoulder':'路肩','Rubber foot':'橡胶脚垫',
 'Rubber side grip':'橡胶侧握把','Seabird':'海鸥','Side guard':'侧护板','Speaker grille':'扬声器网罩','Speaker slot':'扬声器开孔','Star • edge':'星标轮廓',
 'Star • fill':'星标填充','Strain relief':'线缆护套','Sun':'太阳','Cassette shell':'磁带外壳','Cassette shell • lid':'磁带上盖','Cassette shell • lip':'磁带壳边',
 'Guide collar':'导向环','Guide hole':'导向孔','Head access':'磁头开口','Racing stripe':'磁带色带','Reel seat':'卷盘底座','Tape leader':'引带',
 'Tape window':'磁带窗','Tape • label':'磁带标签','Bobbins':'卷盘','Spindle teeth':'轴齿','Transport seat':'控制键底座','TRS':'耳机插孔',
 'TRS • band':'插孔环','TRS • bore':'插孔内壁','TRS • ferrule':'插孔套管','TRS • lip':'插孔外沿','TRS • nickel ring':'插孔镍圈','TRS • seat':'插孔底座',
 'Upper deck • beveled screen opening':'上机壳','Whitecaps':'白浪','Tabletop':'桌面'
}
const materialNames = {
 'Lagoon • woven cotton':'海湾织物','LCD • live score':'乐谱玻璃','Postcard • ink':'明信片油墨',
 'Bone • polished trim':'象牙包边','Vanilla • warm ABS':'奶油 ABS','Ceramic':'陶瓷','Sea glass':'海玻璃','Ivory lettering':'象牙印字',
 'Spiced orange':'焦橙','Tangerine':'橘色','Sand':'沙色','Print • blue black':'蓝黑油墨','LCD • idle':'深绿屏底','LCD • grid':'网格绿',
 'LCD • mango':'芒果橙灯','Pale gold':'浅金','Palm frond':'棕榈绿','Brushed silver':'拉丝银','Warm brass':'暖黄铜','Saffron':'金黄',
 'Maple':'枫木','Pistachio':'果绿色','LCD • mint':'薄荷绿灯','Rubber • black coffee':'橡胶','Satin graphite':'石墨黑','Blackberry':'桑葚紫',
 'Crocus':'兰紫','LCD • lilac':'丁香紫灯','Vintage brass':'旧黄铜','LCD • custard':'淡黄灯','Oxblood • surround':'深红围边','Coral':'珊瑚红',
 'Persimmon • keycap':'柿红键帽','Sea-salt green':'海盐绿','LCD • ivory':'象牙白灯','Biscuit • lower shell':'饼干色外壳',
 'Toffee • molded seams':'焦糖接缝','LCD • highlighted':'高亮屏底','Smoke acrylic':'烟灰亚克力','Clearwater':'浅天蓝','Turquoise bay':'海湾蓝',
 'Tabletop • deep teal':'深青桌面','Lemon':'柠檬黄'
}
export function localName(part){
 const [,name,suffix] = part.match(/^(.*?)(?:\.(\d+))?$/)
 if(/^Check \d+ · /.test(part))return '选中 · '+localName(part.split(' · ').at(-1))
 const word = titles[name] || name.replace(/^Print • /,'印字 ').replace(/^Card /,'卡片 ').replace(/^Dock /,'卡槽 ').replace(/^Synth • ivory /,'白键 ')
 return word+(suffix?' · '+suffix:'')
}
const sliders=[
 ['roughness','粗糙度',1],['metalness','金属度',1],['clearcoat','清漆强度',1],
 ['clearcoatRoughness','漆面粗糙度',1],['opacity','不透明度',1],
 ['emissiveIntensity','发光强度',5],['envMapIntensity','环境反射',3],
]
const extraSliders=[['transmission','透射率',1],['ior','折射率',2.33,1],['thickness','透光厚度',2]]
const imageSliders=[['tiling','贴图重复',8,.1],['normalDepth','法线强度',2]]
const channels={map:'底色',normalMap:'法线',roughnessMap:'粗糙度',metalnessMap:'金属度'}
const channelKeys=Object.keys(channels)
const colors = [['color','底色'],['emissive','发光色']]
const artistChannels={metal:'metalness',gloss:'roughness',soft:'clearcoatRoughness',toy:'clearcoat'}
const unit=n=>Math.max(0,Math.min(1,n))
const percent=n=>Math.round(unit(n)*100)
// Shared, seamless, linear height fields. UV channel 0 stays exclusively with
// the imported color / emissive textures, including the live display.
const surfaceNames={stock:'原始表面',grain:'磨砂颗粒',brushed:'金属拉丝',linen:'交织布纹',wood:'枫木纹理'}
const microSliders=[['density','纹理密度',4,.1],['relief','凹凸强度',2,0]]
const microKeys=new Set(['surface','density','relief','tiling','normalDepth',...channelKeys])
// Project once per triangle so a shared vertex at a sharp edge can have a
// different projection on each side. All positions remain in object space.
function projectedSurface(mesh){
 const original=mesh.geometry
 const geometry=original.index?original.toNonIndexed():original.clone()
 const p=geometry.getAttribute('position'),uv=new Float32Array(p.count*2)
 const a=new Vector3(),b=new Vector3(),c=new Vector3()
 for(let i=0;i<p.count;i+=3){
  a.fromBufferAttribute(p,i)
  b.fromBufferAttribute(p,i+1).sub(a)
  c.fromBufferAttribute(p,i+2).sub(a)
  const n=b.cross(c)
  const x=Math.abs(n.x),y=Math.abs(n.y),z=Math.abs(n.z)
  const side=x>y&&x>z,top=!side&&y>=z
  for(let k=i;k<i+3;k++){
   uv[k*2]=side?p.getZ(k):p.getX(k)
   uv[k*2+1]=top?p.getZ(k):p.getY(k)
  }
 }
 const coords=()=>new BufferAttribute(new Float32Array(uv.length),2).setUsage(DynamicDrawUsage)
 geometry.setAttribute('uv1',coords())
 geometry.setAttribute('uv2',coords())
 mesh.geometry=geometry
 return {original,geometry,uv,kind:null,density:0,tiling:0,bindings:{}}
}
// Imported images are identified by content. A save stores each PNG, JPEG or
// WebP once even if hundreds of parts have the same finish.
const maxBytes=4*1024*1024
function rasterInfo(data){
 if(typeof data!=='string'||data.length>Math.ceil(maxBytes/3)*4+32)return null
 const head=/^data:image\/(png|jpeg|webp);base64,/.exec(data)
 if(!head||data.length<=head[0].length)return null
 let raw
 try{raw=atob(data.slice(head[0].length))}catch{return null}
 if(raw.length>maxBytes)return null
 const b=i=>raw.charCodeAt(i)
 const u=i=>b(i)*256+b(i+1),le=i=>b(i)+256*b(i+1),v=i=>le(i)+65536*b(i+2)
 let width=0,height=0
 if(head[1]==='png'&&raw.startsWith('\x89PNG\r\n\x1a\n')&&raw.slice(12,16)==='IHDR'){
  width=u(16)*65536+u(18);height=u(20)*65536+u(22)
 }else if(head[1]==='webp'&&raw.slice(0,4)==='RIFF'&&raw.slice(8,12)==='WEBP'){
  const mode=raw.slice(12,16)
  if(mode==='VP8X'&&!(b(20)&2)){width=v(24)+1;height=v(27)+1}
  else if(mode==='VP8 '){width=le(26)&16383;height=le(28)&16383}
  else if(mode==='VP8L'&&b(20)===47){width=(le(21)&16383)+1;height=((v(22)>>6)&16383)+1}
 }else if(head[1]==='jpeg'&&u(0)===0xffd8){
  for(let i=2;i+8<raw.length&&b(i)===255;){
   const marker=b(i+1),len=u(i+2)
   if(marker===255){i++;continue}
   if(len<2||marker===218||marker===217)break
   if(marker===192||marker===193||marker===194){width=u(i+7);height=u(i+5);break}
   i+=len+2
  }
 }
 if(!(width>=1&&height>=1&&width<=2048&&height<=2048))return null
 let id=2166136261
 for(let i=0;i<raw.length;i++)id=Math.imul(id^b(i),16777619)
 return {id:'img_'+(id>>>0).toString(16)+'_'+raw.length,data,width,height,size:raw.length}
}
function localImages(change){
 const src=new Map(),live=new Map()
 let size=0,pixels=0
 function insert(record){
  if(!record)return false
  if(src.has(record.id))return src.get(record.id).data===record.data
  if(src.size>=48||size+record.size>maxBytes*8||pixels+record.width*record.height>24*1024*1024)return false
  src.set(record.id,record);size+=record.size;pixels+=record.width*record.height
  return true
 }
 function prune(keep){
  for(const [id,rec] of src)if(!keep.has(id)){
   src.delete(id);size-=rec.size;pixels-=rec.width*rec.height
  }
 }
 function acquire(id,key){
  const address=key+'_'+id
  if(!live.has(address)){
   const rec=src.get(id)
   const texture=new TextureLoader().load(rec.data,()=>change(),undefined,()=>change())
   texture.channel=2;texture.wrapS=texture.wrapT=RepeatWrapping
   texture.anisotropy=4
   if(key==='map')texture.colorSpace=SRGBColorSpace
   live.set(address,{refs:0,texture})
  }
  const asset=live.get(address)
  asset.refs++
  return asset.texture
 }
 function release(id,key){
  const address=key+'_'+id,asset=live.get(address)
  if(asset&&--asset.refs===0){asset.texture.dispose();live.delete(address)}
 }
 function read(map){
  if(!map||typeof map!=='object'||Array.isArray(map))return
  for(const [id,data] of Object.entries(map).slice(0,48)){
   const rec=rasterInfo(data)
   if(rec?.id===id)insert(rec)
  }
 }
 return {insert,prune,acquire,release,read,has:id=>src.has(id),get:id=>src.get(id)}
}
function setSurface(entry,delta){
 const {mesh,source,copy:m,images}=entry
 const {surface='stock',density=1,relief=.45,tiling=1,normalDepth=1}=delta
 const useProjection=surface!=='stock'||channelKeys.some(key=>delta[key])
 if(!entry.surface&&!useProjection)return
 const s=entry.surface ||= projectedSurface(mesh)
 function scaleUV(attrName,scale){
  const attr=s.geometry.getAttribute(attrName),arr=attr.array
  for(let j=0;j<arr.length;j++)arr[j]=s.uv[j]*scale
  attr.needsUpdate=true
 }
 if(s.kind!==surface){
  if(s.kind&&s.kind!=='stock')releaseSurface(s.kind)
  if(s.kind==='wood'&&s.wood){releaseSurface('wood-color');s.wood=null}
  if(surface==='wood'&&!source.map)s.wood=acquireSurface('wood-color')
  m.bumpMap=surface==='stock'?source.bumpMap:acquireSurface(surface)
  s.kind=surface
  m.needsUpdate=true
 }
 if(s.density!==density){scaleUV('uv1',.56*density);s.density=density}
 if(s.tiling!==tiling){scaleUV('uv2',tiling);s.tiling=tiling}
 m.bumpScale=surface==='stock'?source.bumpScale:relief
 for(const key of channelKeys){
  const before=s.bindings[key],after=delta[key]
  if(before===after)continue
  if(before)images.release(before,key)
  if(after)m[key]=images.acquire(after,key)
  else m[key]=source[key]
  s.bindings[key]=after
  m.needsUpdate=true
 }
 if(!source.map&&!delta.map)m.map=s.wood||null
 m.normalScale.setScalar(normalDepth)
 if(!useProjection){
  mesh.geometry=s.original
  s.geometry.dispose()
  entry.surface=null
 }
}
const keys = [...colors,...sliders,...microSliders,...extraSliders,...imageSliders,['surface'],...channelKeys.map(key=>[key])].map(d=>d[0])
const limit = Object.fromEntries([...sliders,...microSliders,...extraSliders,...imageSliders].map(([k,,v])=>[k,v]))
const lower = Object.fromEntries([...sliders,...microSliders,...extraSliders,...imageSliders].map(([k,,,v=0])=>[k,v]))
const isColor = k=>k==='color'||k==='emissive'
const hex = /^#[0-9a-f]{6}$/i
const finishes = {
 '磨砂塑料':[.58,0,.08,.45],'亮面 ABS':[.28,.01,.75,.13],'陶瓷釉':[.24,.02,.93,.08],
 '拉丝金属':[.36,.92,.11,.4],'镜面金属':[.12,.98,.2,.09],'橡胶':[.84,0,0,.7]
}

function editableCopy(source){
 let next
 if(source.isMeshStandardMaterial&&!source.isMeshPhysicalMaterial){
  next=new MeshPhysicalMaterial()
  MeshStandardMaterial.prototype.copy.call(next,source)
  next.defines={...source.defines,STANDARD:'',PHYSICAL:''}
 }else next=source.clone()
 next.onBeforeCompile=source.onBeforeCompile
 next.customProgramCacheKey=source.customProgramCacheKey
 return next
}
function initialValues(m){
 const values={}
 for(const key of keys) values[key]=isColor(key)?'#'+(m[key]?.getHexString()??'000000'):(m[key]??0)
 return {...values,surface:'stock',density:1,relief:.45,tiling:1,normalDepth:1,ior:m.ior??1.5}
}
function clean(values,entry){
 const defaults=entry.base
 const patch={}
 if(!values||typeof values!=='object'||Array.isArray(values))return patch
 for(const key of keys){
  let v=values[key]
  if(channelKeys.includes(key)){
   if(typeof v==='string'&&entry.images.has(v)&&!(key==='map'&&entry.source.map))patch[key]=v
   continue
  }
  if(key==='surface'){
   if(typeof v!=='string'||!Object.hasOwn(surfaceNames,v))continue
  }else if(isColor(key)){
   if(typeof v!=='string'||!hex.test(v))continue
   v=v.toLowerCase()
  }else if(!Number.isFinite(v)||v<lower[key]||v>limit[key])continue
  if(v!==defaults[key])patch[key]=v
 }
 if(!patch.surface){delete patch.density;delete patch.relief}
 if(!channelKeys.some(k=>patch[k]))delete patch.tiling
 if(!patch.normalMap)delete patch.normalDepth
 return patch
}

// A mesh borrows its original material until the first actual change.
// Returning to the exact factory settings drops that copy, preserving all maps.
function apply(entry,values){
 const {mesh,source,base,patch}=entry
 const delta=clean(values,entry)
 const changed=keys.filter(key=>patch[key]!==delta[key])
 if(!changed.length)return false
 if(!Object.keys(delta).length){
  setSurface(entry,delta)
  // The swappable postcard changes its map independently of the material panel.
  if(entry.copy&&source.map&&entry.copy.map!==source.map){
   source.map=entry.copy.map
   source.needsUpdate=true
  }
  mesh.material=source
  entry.copy?.dispose()
  entry.copy=null
 }else{
  const m=entry.copy ||= editableCopy(source)
  mesh.material=m
  if(changed.some(key=>microKeys.has(key)))setSurface(entry,delta)
  for(const key of changed){
   if(microKeys.has(key))continue
   const v=delta[key]
   if(isColor(key)){
    if(v===undefined&&source[key])m[key]?.copy(source[key])
    else m[key]?.set(v??base[key])
   }else m[key]=v??base[key]
  }
  if(changed.includes('transmission')||changed.includes('clearcoat'))m.needsUpdate=true
  const alpha=m.opacity<1
  const transparent=alpha||source.transparent
  if(m.transparent!==transparent){m.transparent=transparent;m.needsUpdate=true}
  m.depthWrite=alpha?false:source.depthWrite
 }
 entry.patch=delta
 return true
}

export function createMaterials({meshes,host,change,focus,select}){
 const images=localImages(change)
 const byMesh=new Map(),byFamily=new Map(),byFinish=new Map()
 const collect=(map,k,entry)=>{
  if(!map.has(k))map.set(k,[])
  map.get(k).push(entry)
 }
 const searchKey=s=>s.toLowerCase().replace(/[\s•.·_-]/g,'')
 const entries=meshes.map((mesh,id)=>{
  const {part=mesh.name,family='其它'}=mesh.userData
  const source=mesh.material
  const original=source.name||''
  const finish=original||source.uuid
  const name=localName(part),caption=materialNames[original]||original||'独立材质'
  const keywords=searchKey([family,name,part,caption,original].join(' '))
  const entry={id,images,part,family,mesh,source,name,finish,caption,keywords,base:initialValues(source),patch:{},copy:null}
  collect(byFamily,family,entry)
  collect(byFinish,finish,entry)
  byMesh.set(mesh,entry)
  return entry
 })
 if(!entries.length)throw Error('未找到可以调整材质的零件')
 let current=entries.find(v=>v.part==='Upper deck • beveled screen opening')||entries[0]

 host.innerHTML=`<style>
 .mat3{display:grid;gap:9px;min-width:0}
 .mat3 *{min-width:0}
 .mat3 .row{flex-wrap:nowrap}
 .mat3 button{white-space:nowrap}
 .mat3 select,.mat3 input[type=search]{width:100%;text-overflow:ellipsis}
 .mat3 .mat3-pick,.mat3 .mat3-scope{flex:1;min-width:0;width:100%}
 .mat3 input[type=range]{width:100%;grid-column:1/-1}
 .mat3 input[type=color]{cursor:pointer;padding:2px;width:100%;height:29px;max-width:100%;border-radius:6px}
 .mat3 .mat3-colors{display:grid;grid-template-columns:1fr 1fr;gap:12px}
 .mat3 .mat3-colors input{grid-column:1/-1}
 .mat3 .mat3-colors output{font-size:11px}
 .mat3 .mat3-badge{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
 .mat3 .mat3-meta{display:flex;gap:5px;align-items:center;justify-content:space-between}
 .mat3 .mat3-code{font-size:11px;line-height:1.45;opacity:.78}
 .mat3 .mat3-presets{width:100%}
 .mat3 .mat3-ranges{display:grid;gap:8px}
 .mat3 label.field{margin:0;line-height:1.4}
 .mat3 output{font-variant-numeric:tabular-nums}
 .mat3 .mat3-summary{display:flex;justify-content:space-between;align-items:center;gap:8px}
 .mat3 .mat3-summary button{font-size:12px;padding:4px 8px}
 .mat3 [hidden]{display:none!important}
 .mat3-extra{border-top:1px solid #a6e2db24;margin-top:3px;padding:9px 0 4px;font-size:13px}
 .mat3-extra summary{cursor:pointer;font-weight:600;color:var(--mint,#ace6ca)}
 .mat3-extra[open] summary{margin-bottom:11px}
 .mat3-images{display:grid;gap:6px;margin:7px 0 10px}
 .mat3-upload{display:grid;grid-template-columns:1fr 90px 52px;align-items:center;gap:5px;font-size:12px}
 .mat3-upload button{font-size:12px;padding:4px 5px;width:100%}
 .mat3-upload .mat3-image-label{display:flex;align-items:center;gap:6px}
 .mat3-upload img{width:24px;height:24px;object-fit:cover;border-radius:5px}
 .mat3-extra .mat3-extra-title{margin-top:13px;font-weight:600}
 .mat3-extra .mat3-message{color:var(--orange,#ffbb7c);font-size:12px}
 </style>
 <section class="block mat3">
  <div class="mat3-summary"><h3>场景零件</h3><span class="hint" data-total></span></div>
  <input type="search" aria-label="搜索零件或材质" placeholder="搜索零件、分区或原材质" autocomplete="off" spellcheck="false">
  <div class="row"><select class="mat3-pick" aria-label="选择零件"></select><button type="button" data-focus>聚焦</button></div>
  <div class="hint mat3-meta"><span class="mat3-badge" style="flex:1.6" data-current></span><span class="mat3-badge" style="text-align:right" data-original></span></div>
 </section>
 <section class="block mat3">
  <div class="mat3-summary"><h3>材质编辑</h3><span class="hint" data-count></span></div>
  <div class="row"><select class="mat3-scope" aria-label="编辑范围"><option value="one">单个零件</option><option value="finish">同款材质</option><option value="family">整个分区</option></select>
   <button type="button" data-revert>还原</button></div>
  <select class="mat3-presets" aria-label="表面预设"><option value="">表面预设 · 保留颜色</option></select>
  <select class="mat3-surface" data-material="surface" aria-label="微表面纹理">
   <option value="mixed" disabled hidden>微表面 · 多值</option>
  </select>
  <div class="mat3-micro mat3-ranges" hidden></div>
  <div class="mat3-colors"></div>
  <div class="mat3-ranges"></div>
  <details class="mat3-extra">
   <summary>透射与 PBR 贴图</summary>
   <div class="mat3-optics mat3-ranges"></div>
   <div class="mat3-extra-title">本地贴图</div>
   <div class="mat3-images"></div>
   <div class="mat3-map-scales mat3-ranges"></div>
   <div class="hint" data-images-help>支持 PNG、JPEG、WebP。单张最大 2048 × 2048，4 MiB。贴图与对应参数相乘，金属度或粗糙度为零时导入会设为 1。原有底图保留。法线采用 OpenGL 方向，会覆盖程序凹凸。</div>
   <div class="mat3-message" role="status" data-message></div>
  </details>
  <div class="hint mat3-code" data-help></div>
  <div class="mat3-summary"><span class="hint" data-changed></span><div class="row"><button type="button" data-undo>撤销</button><button type="button" data-redo>重做</button></div></div>
 </section>`
 const $=s=>host.querySelector(s)
 const field=$('input[type=search]'),combo=$('.mat3-pick'),scope=$('.mat3-scope'),finishesMenu=$('.mat3-presets')
 const undo=$('[data-undo]'),redo=$('[data-redo]'),revert=$('[data-revert]')
 const controls=new Map()
 const pattern=$('.mat3-surface')
 for(const [kind,name] of Object.entries(surfaceNames))pattern.add(new Option('微表面 · '+name,kind))
 pattern.onchange=()=>edit('',e=>({...e.patch,surface:pattern.value}))
 for(const [key,title,max,min=0] of [...colors,...sliders,...microSliders,...extraSliders,...imageSliders]){
  const label=document.createElement('label');label.className='field'
  label.append(title)
  const output=document.createElement('output')
  const input=document.createElement('input')
  input.type=max?'range':'color';input.setAttribute('aria-label',title)
  if(max){input.min=min;input.max=max;input.step='.01'}
  input.dataset.material=key
  input.addEventListener('input',()=>{
   const value=max?Number(input.value):input.value
   edit(key,e=>{
    const patch={...e.patch,[key]:value}
    if(key==='emissiveIntensity'&&value>0&&get(e,'emissive')==='#000000'){
     const color=get(e,'color')
     patch.emissive=color==='#000000'?'#ffffff':color
    }
    if(key==='emissive'&&value!=='#000000'&&!get(e,'emissiveIntensity'))patch.emissiveIntensity=1
    return patch
   })
  })
  input.addEventListener('change',commit)
  input.addEventListener('blur',commit)
  label.append(output,input)
  const section=extraSliders.some(([id])=>key===id)?'.mat3-optics':imageSliders.some(([id])=>key===id)?'.mat3-map-scales':
   microKeys.has(key)?'.mat3-micro':max?'.mat3-ranges:not(.mat3-micro)':'.mat3-colors'
  $(section).append(label)
  controls.set(key,{input,output})
 }
 for(const name in finishes)finishesMenu.add(new Option(name,name))
 finishesMenu.onchange=()=>{
  const p=finishes[finishesMenu.value]
  if(p)edit('',e=>({...e.patch,roughness:p[0],metalness:p[1],clearcoat:p[2],clearcoatRoughness:p[3]}))
  finishesMenu.value=''
 }
 let allowed=null
 const permitted=entry=>!allowed||allowed.has(entry.mesh)
 function active(list){return allowed?list.filter(permitted):list}
 const get=(entry,key)=>entry.patch[key]??entry.base[key]
 const display=(entry,key)=>{
  if(key==='emissiveIntensity'&&get(entry,'emissive')==='#000000')return 0
  return get(entry,key)
 }
 function targets(){
  if(scope.value==='finish')return active(byFinish.get(current.finish))
  if(scope.value==='family')return active(byFamily.get(current.family))
  return active([current])
 }
 let results=[]
 function list(){
  const terms=field.value.trim().split(/\s+/).map(searchKey)
  const frag=document.createDocumentFragment()
  results=[]
  for(const [name,items] of byFamily){
   const family=document.createElement('optgroup');family.label=name
   for(const item of items){
    if(!permitted(item))continue
    if(!terms.every(s=>item.keywords.includes(s)))continue
    const opt=new Option(item.name,String(item.id))
    opt.title=item.part
    family.append(opt)
    results.push(item)
   }
   if(family.children.length)frag.append(family)
  }
  combo.replaceChildren(frag)
  combo.disabled=!results.length
  if(results.includes(current))combo.value=String(current.id)
  else{
   const placeholder=new Option(results.length?'找到 '+results.length+' 件，选择零件':'没有匹配的零件','')
   placeholder.disabled=true;combo.prepend(placeholder);combo.value=''
  }
  const total=active(entries).length
  $('[data-total]').textContent=results.length===total?total+' 件':results.length+' / '+total+' 件'
 }
 const choose=e=>{if(e)select(e.mesh)}
 field.oninput=list
 field.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();choose(results[0])}
 }
 combo.onchange=()=>{if(combo.value!=='')choose(entries[+combo.value])}
 $('[data-focus]').onclick=()=>focus(current.mesh)
 scope.onchange=()=>{commit();refresh()}
 revert.onclick=()=>edit('',()=>({}))

 const past=[],future=[]
 const artistListeners=new Set()
 let pending=null,stage=null,generation=0
 function commit(){pending=null}
 function edit(key,compute,set=targets()){
  const changed=[]
  for(const e of set){
   const before=e.patch
   if(apply(e,compute(e)))changed.push([e,before,e.patch])
  }
  if(changed.length){
   if(!pending||pending.key!==key||!key){
    pending={key,changes:new Map()}
    past.push(pending)
    if(past.length>35)past.shift()
   }
   for(const [e,before,after] of changed){
    const start=pending.changes.get(e)?.[0]??before
    pending.changes.set(e,[start,after])
   }
   if(!key)commit()
   future.length=0
  }
  refresh()
  if(changed.length)change()
  return changed.length
 }
 function replay(from,to,index){
  commit()
  const record=from.pop()
  if(!record)return
  for(const [e,pair] of record.changes)apply(e,pair[index])
  to.push(record)
  refresh()
  change()
 }
 undo.onclick=()=>replay(past,future,0)
 redo.onclick=()=>replay(future,past,1)

 // Artist controls read the same physical material values as the advanced panel.
 // Saturation is measured in display space, keeping hue and lightness intact.
 const hueMemory=new WeakMap(), tint=new Color()
 function hsl(e,color){
  const value=tint.set(color).getHSL({},SRGBColorSpace)
  if(value.s>0)hueMemory.set(e,value.h)
  else value.h=hueMemory.get(e)??null
  return value
 }
 function artistState(){
  const color=get(current,'color'),set=targets()
  return {
   scope:scope.value,count:set.length,part:current.part,name:current.name,original:current.caption,
   changed:set.some(e=>e.copy),undo:!!past.length,redo:!!future.length,color,
   metal:percent(get(current,'metalness')),gloss:percent(1-get(current,'roughness')),
   soft:percent(get(current,'clearcoatRoughness')),toy:percent(get(current,'clearcoat')),
   vivid:percent(hsl(current,color).s)
  }
 }
 function onRefresh(fn){
  artistListeners.add(fn);fn(artistState())
  return ()=>artistListeners.delete(fn)
 }
 function artistEdit(key,value){
  const token='artist:'+key
  if(key==='color'){
   if(typeof value!=='string'||!hex.test(value))return 0
   return edit(token,e=>({...e.patch,color:value}))
  }
  const vivid=key==='vivid'
  if(!vivid&&!Object.hasOwn(artistChannels,key))return 0
  const n=Number(value)
  if(!Number.isFinite(n))return 0
  const prop=vivid?'color':artistChannels[key]
  // A drag is relative to each part's starting value. Reversing the drag
  // recovers the original differences even after a part has hit its limit.
  const before=e=>pending?.key===token?pending.changes.get(e)?.[0]??e.patch:e.patch
  const start=e=>before(e)[prop]??e.base[prop]
  const target=unit((key==='gloss'?100-n:n)/100)
  const delta=target-(vivid?hsl(current,start(current)).s:start(current))
  return edit(token,e=>{
   const source=start(e)
   if(Math.abs(delta)<1e-10)return before(e)
   if(vivid){
    const {h,s,l}=hsl(e,source)
    if(h===null||l===0||l===1)return before(e)
    const color='#'+tint.setHSL(h,unit(s+delta),l,SRGBColorSpace).getHexString()
    return {...e.patch,color}
   }
   return {...e.patch,[prop]:+unit(source+delta).toFixed(8)}
  })
 }

 const mapRows=new Map()
 const message=$('[data-message]')
 function editable(set,key){return key==='map'?set.filter(entry=>!entry.source.map):set}
 function collectImages(){
  const keep=new Set()
  function retain(patch){for(const key of channelKeys)if(patch[key])keep.add(patch[key])}
  for(const e of entries)retain(e.patch)
  if(stage)for(const patch of stage.values.values())retain(patch)
  const histories=stage?[past,future,stage.past,stage.future]:[past,future]
  for(const stack of histories)for(const record of stack)for(const pair of record.changes.values())pair.forEach(retain)
  images.prune(keep)
 }
 async function attach(file,key){
  const set=editable(targets(),key),epoch=generation
  if(!file||!set.length)return
  message.textContent=''
  try{
   if(file.size>maxBytes||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('请选择不超过 4 MiB 的 PNG、JPEG 或 WebP。')
   const data=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(Error('读取文件失败。'))
    reader.readAsDataURL(file)
   })
   const rec=rasterInfo(data)
   if(!rec)throw Error('请检查图像格式与尺寸，宽高均不能超过 2048 像素。')
   const image=new Image()
   image.src=data
   await image.decode().catch(()=>{throw Error('无法解码此图片。')})
   if(epoch!==generation)return
   const now=editable(targets(),key)
   if(now.length!==set.length||set.some((e,j)=>e!==now[j]))throw Error('编辑范围已更改，请重新选择贴图。')
   collectImages()
   if(!images.insert(rec))throw Error('贴图容量已满。含撤销记录最多 48 张、32 MiB、约 2500 万像素。保存后重新载入可清除历史。')
   edit('',e=>{
    const patch={...e.patch,[key]:rec.id}
    // Three multiplies texture samples by these scalars. A zero base hides the whole image.
    if(key==='metalnessMap'&&!get(e,'metalness'))patch.metalness=1
    if(key==='roughnessMap'&&!get(e,'roughness'))patch.roughness=1
    return patch
   },set)
   message.textContent=channels[key]+' · '+rec.width+' × '+rec.height+' · '+set.length+' 件'
  }catch(error){message.textContent=error.message}
 }
 for(const key of channelKeys){
  const line=document.createElement('div')
  line.className='mat3-upload'
  line.innerHTML='<span class="mat3-image-label"><img alt="" hidden>'+channels[key]+'</span><button type="button">导入</button><button type="button" disabled>移除</button><input hidden type="file" accept="image/png,image/jpeg,image/webp" data-map="'+key+'">'
  const [label,open,clear,input]=line.children
  const img=label.querySelector('img')
  input.setAttribute('aria-label','导入'+channels[key]+'贴图')
  clear.setAttribute('aria-label','移除'+channels[key]+'贴图')
  open.onclick=()=>input.click()
  clear.onclick=()=>edit('',e=>({...e.patch,[key]:undefined}),editable(targets(),key))
  input.onchange=()=>{attach(input.files[0],key);input.value=''}
  mapRows.set(key,{open,clear,img})
  $('.mat3-images').append(line)
 }
 function refreshMaps(set){
  message.textContent=''
  let hasImages=false
  for(const [key,{open,clear,img}] of mapRows){
   const entries=editable(set,key)
   const ids=new Set(entries.map(e=>e.patch[key]))
   const rec=ids.size===1&&images.get(ids.values().next().value)
   if(rec&&img.getAttribute('src')!==rec.data)img.src=rec.data
   if(!rec)img.removeAttribute('src')
   img.hidden=!rec
   open.disabled=!entries.length
   open.textContent=!entries.length?'保留原图':rec?'替换':ids.size>1?'多值 · 导入':'导入'
   open.title=entries.length<set.length?'保留已有底图，仅修改 '+entries.length+' 件':'导入'+channels[key]+'贴图'
   clear.disabled=!entries.some(e=>e.patch[key])
   hasImages||=!clear.disabled
  }
  $('.mat3-map-scales').hidden=!hasImages
  controls.get('normalDepth').input.parentElement.hidden=!set.some(e=>e.patch.normalMap)
 }
 function refresh(){
  const set=targets(),family=active(byFamily.get(current.family)),same=active(byFinish.get(current.finish))
  const picked=$('[data-current]'),caption=$('[data-original]')
  picked.textContent=current.family+' · '+current.name
  picked.title=current.part
  caption.textContent=current.caption
  caption.title=current.source.name
  $('[data-count]').textContent='将修改 '+set.length+' 件'
  scope.options[1].textContent='同款原材质 · '+same.length+' 件'
  scope.options[2].textContent='整个分区 · '+family.length+' 件'
  const surface=get(current,'surface')
  let mixed=set.some(e=>get(e,'surface')!==surface)
  pattern.value=mixed?'mixed':surface
  $('.mat3-micro').hidden=mixed||surface==='stock'
  for(const [key,{input,output}] of controls){
   const value=display(current,key)
   const differs=set.some(e=>display(e,key)!==value)
   mixed||=differs
   const text=isColor(key)?value.toUpperCase():value.toFixed(2)
   input.value=String(value)
   output.textContent=differs?'多值':text
   output.title=differs?'当前零件 '+text:''
  }
  refreshMaps(set)
  const help=$('[data-help]')
  help.textContent=mixed?'多值表示零件参数不同。统一纹理后可批调密度和凹凸。':surface==='wood'?'枫木纹理与底色混合。已有底图的零件只叠加凹凸。':surface==='stock'?'在画面点选零件，或按名称搜索。表面预设保留原贴图。':'微表面只改变凹凸光影，保留原色彩图案。放大后转动光源看反射变化。'
  revert.disabled=!set.some(e=>e.copy)
  revert.title='还原当前范围内的 '+set.length+' 个零件'
  $('[data-changed]').textContent='已调整 '+active(entries).reduce((n,e)=>n+Number(!!e.copy),0)+' 件'
  undo.disabled=!past.length;redo.disabled=!future.length
  if(artistListeners.size){
   const snapshot=artistState()
   for(const fn of artistListeners)fn(snapshot)
  }
 }
 function pick(mesh){
  const entry=byMesh.get(mesh)
  if(!entry||!permitted(entry))return
  commit();current=entry
  scope.value='one'
  if(!results.includes(entry)){field.value='';list()}
  combo.value=String(entry.id)
  refresh()
 }
 function currentValues(){
  const values={...current.base,...current.patch}
  for(const key of [...channelKeys,'tiling','normalDepth'])delete values[key]
  return values
 }
 function setScope(value){
  if(!['one','finish','family'].includes(value))return false
  commit();scope.value=value;refresh()
  return true
 }
 function filterParts(meshesOrNull){
  commit()
  allowed=meshesOrNull==null?null:new Set(meshesOrNull)
  field.value=''
  list()
  if(!permitted(current)&&results.length){
   current=results[0]
   if(combo.options[0]?.disabled)combo.options[0].remove()
  }
  if(permitted(current))combo.value=String(current.id)
  scope.value='one'
  refresh()
 }
 function setParts(map){
  if(!map||typeof map!=='object')return 0
  const has=e=>map instanceof Map?map.has(e.part):Object.hasOwn(map,e.part)
  const patch=e=>map instanceof Map?map.get(e.part):map[e.part]
  return edit('',e=>patch(e)===null?{}:{...e.patch,...patch(e)},active(entries).filter(has))
 }
 function applyPreset(values){
  if(!values||typeof values!=='object')return 0
  return edit('',e=>({...e.patch,...values}))
 }
 // The desk and studio edit the same real meshes. Patches are immutable,
 // so a stage only needs references to their original values and history.
 function beginStage(){
  if(stage)return false
  commit()
  generation++
  stage={values:new Map(entries.map(e=>[e,e.patch])),past:past.splice(0),future:future.splice(0)}
  refresh()
  return true
 }
 function endStage(accept){
  if(!stage)return false
  commit()
  generation++
  const changes=new Map()
  for(const [e,before] of stage.values){
   const after=e.patch
   if(!keys.some(k=>after[k]!==before[k]))continue
   if(accept)changes.set(e,[before,after])
   else apply(e,before)
  }
  past.splice(0,past.length,...stage.past)
  future.splice(0,future.length,...stage.future)
  stage=null
  if(changes.size){
   past.push({key:'',changes})
   if(past.length>35)past.shift()
   future.length=0
  }
  collectImages()
  refresh()
  change()
  return true
 }
 function restoreParts(meshArray){
  if(!stage)return 0
  const parts=new Set(meshArray)
  return edit('',e=>stage.values.get(e),active(entries).filter(e=>parts.has(e.mesh)))
 }
 function save(){
  const out={},assetMap={}
  for(const e of entries){
   if(!e.copy)continue
   out[e.part]={...e.patch}
   for(const key of channelKeys){
    const id=e.patch[key]
    if(id)assetMap[id]=images.get(id).data
   }
  }
  if(Object.keys(assetMap).length)out.$images=assetMap
  return out
 }
 function load(data){
  commit();generation++;past.length=0;future.length=0
  const valid=data&&typeof data==='object'&&!Array.isArray(data)
  for(const e of entries)apply(e,{})
  collectImages()
  images.read(valid?data.$images:null)
  if(valid)for(const e of entries)if(Object.hasOwn(data,e.part))apply(e,data[e.part])
  scope.value='one'
  refresh()
 }
 list()
 pick(current.mesh)
 // Render the source finish without mutating patches, history, UVs or selection.
 function withStock(render){
  const swapped=[]
  try{
   for(const e of entries){
    if(!e.copy)continue
    const m=e.mesh
    swapped.push([m,m.material,m.geometry]);m.material=e.source
    if(e.surface)m.geometry=e.surface.original
   }
   return render()
  }finally{
   for(const [m,material,geometry] of swapped){m.material=material;m.geometry=geometry}
  }
 }
 return {pick,save,load,withStock,reset:()=>load(null),selected:()=>current.mesh,currentValues,applyPreset,setParts,setScope,filterParts,beginStage,endStage,restoreParts,
  artistState,artistEdit,artistEnd:commit,onRefresh,undo:undo.onclick,redo:redo.onclick,revert:revert.onclick}
}
