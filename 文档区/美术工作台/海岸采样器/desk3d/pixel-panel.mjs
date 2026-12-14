import {pixelFields,pixelPresets} from './pixel.mjs'

export function pixelPanel({lights,block,control,btn,syncFields,invalidate,changeTab}){
 const $=id=>document.getElementById(id),p=lights.params
 const area=block($('look'),'像素着色','选一档画风，再点「左右对比」拖动分界线。')
 area.id='px-panel'
 const row=document.createElement('div')
 row.id='px-picks'
 const divider=document.createElement('div')
 divider.id='px-divider';divider.hidden=true
 divider.innerHTML='<span>原画</span><span>像素</span><b></b><input id="px-cut" type="range" min="0" max="100" value="50" aria-label="拖动分界线比较像素效果">'
 $('frame').append(divider)
 const detail=document.createElement('div')
 detail.id='px-detail'
 const line=document.createElement('div')
 line.className='bar';line.id='px-result'
 area.append(row,line,detail)
 const format=document.createElement('span')
 line.append(format)
 const compare=btn(line,'左右对比',()=>split(divider.hidden))
 compare.id='px-compare'
 const slider=$('px-cut')
 function split(on){
   divider.hidden=!on
   divider.style.setProperty('--split',slider.value+'%')
   lights.pixelSplit=on?+slider.value/100:null
   compare.setAttribute('aria-pressed',String(on))
   compare.textContent=on?'退出对比':'左右对比'
   invalidate(false)
 }
 slider.oninput=()=>split(true)
 function choose(name){
   Object.assign(p,pixelPresets[name])
   syncFields()
   invalidate(false)
 }
 const options=Object.entries({off:'原画',soft:'细腻',arcade:'街机',retro:'复古'})
 for(const [id,label] of options){
   const b=btn(row,label,()=>choose(id))
   b.dataset.px=id
   const sample=document.createElement('i')
   sample.setAttribute('aria-hidden','true')
   b.prepend(sample)
 }
 const jump=btn($('da-grade'),'像素风 · 去调节',()=>{
   changeTab('look')
   if(p.pixelSize===1)choose('arcade')
 })
 jump.id='px-open';jump.className='wide'
 function refresh(){
   const n=p.pixelSize
   const on=n>1
   detail.hidden=compare.disabled=!on
   if(!on&&!divider.hidden)split(false)
   for(const b of row.children){
     const recipe=pixelPresets[b.dataset.px]
     b.setAttribute('aria-pressed',String(Object.keys(recipe).every(k=>p[k]===recipe[k])))
   }
   format.textContent=on?n+' px  ·  '+Math.ceil(1920/n)+' × '+Math.ceil(1080/n)+' 色块':'原画  ·  1920 × 1080'
   jump.textContent=on?'调节像素风 · '+n+' px':'试试像素风'
 }
 for(const f of pixelFields)control(detail,p,f,()=>{refresh();invalidate(false)})
 refresh()
 return {choose,refresh,close:()=>{if(!divider.hidden)split(false)}}
}
