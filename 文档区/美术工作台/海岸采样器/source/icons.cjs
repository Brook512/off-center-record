// Pure SVG button art, independent of canvas and platform fonts.
const fs=require('node:fs'),path=require('node:path')
process.chdir(path.resolve(__dirname,'..'))
const marks=[
 ['delay','延迟','7cdcb1','<circle cx="29" cy="38" r="8" fill="#173f3c"/><path d="M44 28Q54 38 44 48M53 22Q69 38 53 54"/>'],
 ['reverb','混响','dcb0ff','<path d="M20 29Q29 20 40 29T60 29M20 39Q29 30 40 39T60 39M20 49Q29 40 40 49T60 49"/>'],
 ['compression','压缩','ffc961','<path d="M40 17v11M33 22l7 7 7-7M40 60V49M33 55l7-7 7 7M20 38h7l4-5 5 10 8-10 5 10 4-5h7"/>'],
 ['distortion','失真','ff936f','<path d="M17 39h7l4-15h9l6 29h9l4-14h7"/>'],
 ['play','试听','aada90','<path d="M32 23L56 38 32 53Z" fill="#173f3c"/>'],
 ['pause','暂停','aada90','<path d="M32 25v26M48 25v26" stroke-width="9"/>'],
 ['loop','循环','ffe2a9','<path d="M19 38v-3q0-9 9-9h28l-6-6M56 26l-6 6M61 38v3q0 9-9 9H24l6 6M24 50l6-6"/>'],
 ['record','录制','ff8956','<circle cx="40" cy="38" r="15" stroke="#fff4d6" fill="#dc4125"/>'],
 ['lock','锁定','ffe2a9','<rect x="25" y="34" width="30" height="21" rx="5"/><path d="M31 34v-6a9 9 0 0 1 18 0v6M40 42v5"/>'],
 ['check','装入','7cdcb1','<path d="M22 38l12 12 24-25" stroke-width="7"/>'],
 ['star','典藏','ffc961','<path d="M40 17l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2Z" fill="#fff1ad" stroke="#a46719" stroke-width="3"/>'],
 ['add','空轨','c5e5dc','<path d="M40 21v34M23 38h34" stroke-width="7"/>']
]
const svg=(w,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>'
fs.mkdirSync('guide/icons',{recursive:true})
let board=[]
for(const [i,[id,name,color,mark]] of marks.entries()){
 const inner='<title>'+name+'</title><rect x="4" y="6" width="72" height="71" rx="21" fill="#24463f"/><rect x="5" y="3" width="70" height="69" rx="20" fill="#'+color+'" stroke="#705439" stroke-width="2"/><rect x="8" y="6" width="64" height="62" rx="17" stroke="#fffaea" stroke-width="2" opacity=".78" fill="none"/><g fill="none" stroke="#173f3c" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">'+mark+'</g>'
 fs.writeFileSync('guide/icons/'+id+'.svg',svg(80,80,inner))
 board.push('<g id="'+id+'" transform="translate('+(i%4*88+4)+' '+(Math.floor(i/4)*88+4)+')">'+inner+'</g>')
}
fs.writeFileSync('guide/icons.svg',svg(352,264,board.join('\n')))
fs.writeFileSync('source/icon-catalog.js','window.CoastIcons='+JSON.stringify(marks.map(([id,name])=>['guide/icons/'+id+'.svg',name,'SVG · 矢量']))+';')

