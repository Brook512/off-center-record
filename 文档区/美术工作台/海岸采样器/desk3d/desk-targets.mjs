import {localName} from './materials.mjs'
import {isInstrument} from './samples.mjs'

const instruments=['小军鼓','电贝斯','电钢琴','小号','康加鼓']
const heroes=['Snare • lacquer','Bass • sculpted body','Synth • enclosure','Trumpet • flare','Conga • maple staves']
const partOf=m=>m.userData.part.replace(/\.\d+$/,'')
const visible=m=>{
 if(m.material?.visible===false)return false
 for(let node=m;node;node=node.parent)if(node.visible===false)return false
 return true
}

// Group by physical attachment, never by the material shared across the desk.
// Only these surfaces can be repainted together outside the five instruments.
const surfaceGroups=new Map([
 ['机壳面板',['Upper deck • beveled screen opening','Lower deck • cartridge bay']],
 ['音量旋钮',['Encoder • grip','Encoder • flute']],
 ['磁带外壳',['Cassette shell','Cassette shell • lid']],
 ['左右侧护板',['Side guard']],
 ['左右握把',['Rubber side grip']],
 ['扬声器网罩',['Speaker grille']],
 ['牌背格纹',['Checker']],
 ['牌背音符',['Music stem','Music note','Music beam']],
 ['循环图案',['Cycle arrow','Cycle arrowhead']],
 ['暂停图案',['Pause bars']]
].flatMap(([label,parts])=>parts.map(p=>[p,label])))

// Resolve decals to their owner only if that surface is hit by this ray.
// Fine picking and direct hits on the instruments bypass this entirely.
function owner(mesh,part){
 const {control}=mesh.userData
 if(part.startsWith('Print • ')||part==='Printed legend'){
   if(control==='Record')return 'Record • cap'
   if(control.startsWith('Cart_'))return 'Cartridge • shell'
   if(control.startsWith('Key_'))return 'Preset'
   if(control==='Tape')return 'Tape • label'
   if(control==='Cover')return 'Destination slip'
   if(part==='Print • VU')return 'Backlit meter'
 }
 if(/^(播放三角|Pause bars|Cycle arrow)/.test(part))return 'Transport button'
 if(part==='Pointer inlay')return 'Encoder • grip'
 if(/^VU (scale|arc|dot)/.test(part))return 'Backlit meter'
}

export function createTargets(device){
 const {meshes}=device
 const slots=new Map(device.slots.map(({joint},i)=>[joint,i]))
 const items=new Map(),groups=new Map()
 const chips=['碎拍','放克','分解','齐奏','切分']
 for(const mesh of meshes){
   const part=partOf(mesh),{control,family}=mesh.userData,i=slots.get(mesh.parent)
   let title=localName(part),group=surfaceGroups.get(part)
   if(i!==undefined){
     if(isInstrument(mesh)){
       group=instruments[i]
       title=group+' · '+title
     }else{
       if(/^Cartridge • (shell|foot)$/.test(part))group=chips[i]+'卡匣'
       if(part==='Rhythm'){title='节奏灯';group=chips[i]+'节奏灯'}
       if(part==='Pattern')title='节奏窗'
       if(part==='Subdivision')group=chips[i]+'分隔线'
       title=chips[i]+' · '+title
     }
   }else if(control==='Play'&&part==='Transport button')title='播放键'
   else if(control==='Loop'&&part==='Transport button')title='循环键'
   else if(control.startsWith('Key_')&&part==='Preset')title='段落键 '+control.slice(4)
   else if(part.startsWith('Print • A '))title='磁带印字'
   else if(part==='LCD • removable')title='屏幕底板'
   else if(mesh===device.table)title='桌面织物'
   else if(mesh===device.score.screen)title='乐谱屏幕'
   let set
   if(group){
     const key=family+' / '+group
     if(!groups.has(key))groups.set(key,[])
     set=groups.get(key);set.push(mesh)
   }
   items.set(mesh,{part,title,group:group||title,set:set||[mesh]})
 }
 function pick(hits,precise=false){
   const first=hits.find(h=>items.has(h.object)&&visible(h.object))
   if(!first||precise)return first
   const obj=first.object,base=owner(obj,items.get(obj).part)
   if(!base)return first
   return hits.find(h=>items.get(h.object)?.part===base&&h.object.parent===obj.parent&&visible(h.object))||first
 }
 const members=mesh=>items.get(mesh)?.set.filter(visible)||[]
 const label=mesh=>items.get(mesh)?.title||'未选择'
 const groupLabel=mesh=>items.get(mesh)?.group||'未选择'
 const find=(part,parent)=>meshes.find(m=>items.get(m).part===part&&(!parent||m.parent===parent))
 const shortcuts=[
   ['机壳',device.body],['桌面',device.table],['音量钮',find('Encoder • grip')],
   ['录制键',find('Record • cap')],['屏幕',device.score.screen],['卡匣',device.slots[0].shell],
   ...heroes.map((stem,i)=>[instruments[i],find(stem,device.slots[i].joint)]),
   ['磁带',find('Cassette shell • lid')],['牌堆',find('Card face')],
   ['播放键',find('Transport button',device.groups.Play)],['循环键',find('Transport button',device.groups.Loop)],
   ['委托单',find('Destination slip')],['电平表',find('Backlit meter')]
 ].filter(([,mesh])=>mesh).map(([name,mesh])=>({name,mesh}))
 return {pick,members,label,groupLabel,shortcuts}
}
