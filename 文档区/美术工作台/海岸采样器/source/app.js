(async()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],D=Coast,C=$('canvas'),A={}
let S=D.initial(),audio=null,master,analyse,fxChain,beatNum,time,start,preview=false,dirty=true,lastDraw=0
const msg=t=>$('#status').textContent=t
const voices=D.voices
async function load(){
 await Promise.all(Object.entries(CoastTextures).map(async([k,src])=>{const im=new Image();im.src=src;await im.decode();A[k]=im}))
 window.CoastTextures=null
 $('#busy').hidden=true
}
function recount(){
 msg('第 '+S.section+' 段 · '+D.presets[S.section-1]+'　/　伴奏 '+S.slots.length+'/3　'+(S.hover>=0&&!S.slots.includes(S.hover)&&S.slots.length<3?'预览「'+voices[S.hover].title+'」 · 点击装入':'点击卡匣装入或取下'))
}
function draw(){
 if(!preview)D.renderLive(C,A,S)
 $('#audio').textContent=S.playing?'Ⅱ 暂停':'▶ 试听'
 dirty=false
}
function tick(){
 if(!audio||!S.playing)return
 const beat=60/S.bpm
 const clock=audio.currentTime
 const passed=(clock-start)/beat
 if(passed>=16&&(S.recording||!S.loop)){
  const done=S.recording;stop();S.pos=0
  if(done){S.done=Math.max(S.done,S.section);page('result')}
  else msg('本段试听结束')
  return
 }
 S.pos=Math.max(0,passed)%16
 if(S.viz==='wave'){const data=new Float32Array(analyse.fftSize);analyse.getFloatTimeDomainData(data);S.wave=data.map(v=>Math.min(1,Math.max(-1,v*4)))}
 while(time<clock+.095){
  if(beatNum>=16&&(!S.loop||S.recording))break
  let j=beatNum%16,k=j%4,bar=Math.floor(j/4)
  if(D.tune[j]!=null)note(D.tune[j],time,beat*.79,.17,'sine',-1)
  let parts=S.slots.slice()
  if(!S.recording&&S.hover>=0&&!parts.includes(S.hover)&&parts.length<3)parts.push(S.hover)
  for(const v of parts){
   const def=voices[v],pitch=def.midi[k]
   if(pitch===null)continue
   let mid=pitch+([0,4].includes(v)?0:D.offset[bar])
   const len=def.dur[k]*beat
   note(mid,time,len,[.17,.19,.095,.039,.1][v],['triangle','triangle','sine','sawtooth','sine'][v],v)
   if(v===3){note(mid+4,time,len,.04,'triangle',v);note(mid+7,time,len,.04,'triangle',v)}
  }
  beatNum++;time=start+beatNum*beat
 }
 dirty=true
}
function note(m,t,len,vol,type,i){
 const osc=audio.createOscillator(),env=audio.createGain()
 osc.type=type
 osc.frequency.setValueAtTime(440*Math.pow(2,(m-69)/12),t)
 if(i===0||i===4)osc.frequency.exponentialRampToValueAtTime(i===0?42:130,t+.08)
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(vol,t+.012);env.gain.exponentialRampToValueAtTime(.0001,t+len)
 osc.connect(env);env.connect(fxChain);osc.start(t);osc.stop(t+len+.012)
 if(i===0){
  const s=audio.createBufferSource(),b=audio.createBuffer(1,Math.ceil(audio.sampleRate*.11),audio.sampleRate),r=b.getChannelData(0)
  for(let j=0;j<r.length;j++)r[j]=(Math.random()*2-1)*Math.pow(1-j/r.length,4)*.13
  s.buffer=b;s.connect(fxChain);s.start(t)
 }
}
function mix(){
 fxChain=audio.createGain()
 master=audio.createGain();master.gain.value=S.volume
 analyse=audio.createAnalyser();analyse.fftSize=512
 master.connect(analyse);analyse.connect(audio.destination)
 let chain=fxChain
 for(let i of S.selectedFx){
  const out=audio.createGain()
  if(i===0||i===1){
   chain.connect(out)
   for(let j=1;j<=(i?9:3);j++){
    const tap=audio.createDelay(3),wet=audio.createGain()
    tap.delayTime.value=(i?.042:.32)*j;wet.gain.value=(i?.09:.32)*Math.pow(.7,j-1);chain.connect(tap);tap.connect(wet);wet.connect(out)
   }
  }else{
   const proc=i===2?audio.createDynamicsCompressor():audio.createWaveShaper()
   if(i===3){proc.curve=Float32Array.from({length:256},(_,j)=>Math.tanh((j/127.5-1)*6)*.38)}
   chain.connect(proc);proc.connect(out)
  }
  chain=out
 }
 chain.connect(master)
}
async function play(rec=false){
 if(preview)compare()
 if(!audio)audio=new AudioContext()
 await audio.resume()
 if(S.playing)stop()
 mix()
 S.recording=rec
 if(rec){S.pos=0;S.hover=-1}
 S.playing=true
 const beat=60/S.bpm
 if(S.pos>15.96)S.pos=0
 beatNum=Math.floor(S.pos)
 start=audio.currentTime+.035-S.pos*beat;time=start+beatNum*beat
 if(time<audio.currentTime)time=audio.currentTime+.01
 tick();dirty=true
 msg(rec?'正在录制当前编配，点击方块取消。':'正在试听 · '+S.bpm+' BPM　/　空格暂停')
}
function stop(){
 if(master){const g=master;g.gain.setTargetAtTime(0,audio.currentTime,.008);setTimeout(()=>g.disconnect(),100)}
 S.playing=false;S.recording=false;S.wave=null;dirty=true
}
function loop(t){
 if(t-lastDraw>31){
   if(S.playing)tick()
   if(dirty)draw()
   lastDraw=t
 }
 requestAnimationFrame(loop)
}
function action(name,x,y,w,h,f,over,leave){
 const t=document.createElement('button');t.setAttribute('aria-label',name)
 Object.assign(t.style,{left:x*100/D.W+'%',top:y*100/D.H+'%',width:w*100/D.W+'%',height:h*100/D.H+'%'})
 t.onclick=e=>{f(e);dirty=true}
 if(over){t.onpointerenter=()=>{over();dirty=true};t.onfocus=t.onpointerenter}
 if(leave)t.onpointerleave=()=>{leave();dirty=true}
 $('#targets').append(t)
}
function select(i){
 if(S.recording)return
 if(S.slots.includes(i))S.slots=S.slots.filter(v=>v!==i)
 else if(S.slots.length===3){S.popup=true;bind();msg('伴奏轨已满');return}
 else S.slots.push(i)
 S.hover=-1;recount();dirty=true
}
function bind(){
 $('#targets').replaceChildren()
 if(S.popup){action('知道了',722,502,228,66,()=>{S.popup=false;bind();recount()});return}
 if(S.page==='desk'){
  D.tracks.forEach((x,i)=>action(voices[i].title,x-102,565,204,327,()=>select(i),()=>{if(!S.recording){S.hover=i;recount()}},()=>{if(!S.recording){S.hover=-1;recount()}}))
  D.stages.forEach((x,i)=>action('第'+(i+1)+'段',x-76,62,150,63,()=>{stop();S.section=i+1;S.done=i;S.pos=0;recount()}))
  action('播放或暂停',1361,287,114,78,()=>S.playing?stop():play())
  action('循环',1484,287,110,72,()=>{S.loop=!S.loop;msg(S.loop?'已开启单段循环':'本段结束后停止')})
  action('录制当前段',1380,362,202,190,()=>{if(S.recording){stop();msg('已取消录制')}else play(true)})
  action('调节音量',1464,59,128,129,e=>{let box=e.currentTarget.getBoundingClientRect();S.volume=e.detail?Math.max(0,Math.min(1,(e.clientX-box.left)/box.width)):(S.volume+.1)%1;if(master&&S.playing)master.gain.setTargetAtTime(S.volume,audio.currentTime,.015);msg('音量 '+Math.round(100*S.volume)+'%')})
  action('调整播放位置',512,192,810,314,e=>{if(S.recording)return;const b=e.currentTarget.getBoundingClientRect();S.pos=e.detail?Math.max(0,Math.min(15.99,(e.clientX-b.left)/b.width*16)):0;if(S.playing)play()})
  action('查看卡匣',58,625,211,240,()=>page('hand'))
  action('查看设备',1401,625,216,203,()=>page('rack'))
  action('切换委托插画',89,145,242,393,()=>{S.cover=S.cover==='highway'?'city':S.cover==='city'?'coast':'highway';$('#cover').value=S.cover})
 }else if(S.page==='menu'){
  action('开始编曲',100,545,328,97,()=>page('desk'))
  action('切换昼夜',102,669,330,97,()=>S.night=!S.night)
 }else if(S.page==='result')action('继续编曲',1020,646,462,105,()=>{if(S.section<5){S.section++;S.done=S.section-1}S.pos=0;page('desk')})
 else if(S.page==='hand')D.voices.forEach((v,i)=>action(v.title,90+i*305,143,270,397,()=>{S.hover=i;page('desk')}))
 else if(S.page==='rack'){
  for(let i=0;i<4;i++)action(['延迟','混响','压缩','失真'][i],100+i*388,260,305,410,()=>{
   S.selectedFx=S.selectedFx.includes(i)?S.selectedFx.filter(x=>x!==i):S.selectedFx.concat(i)
   if(S.playing)play()
   msg('已启用 '+S.selectedFx.length+' 个效果器，可试听对比。')
  })
  action('返回录音台',658,827,367,91,()=>page('desk'))
 }
}
function page(p){
 if(preview)compare()
 stop();S.page=p;S.popup=false;dirty=true
 all('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===p))
 bind();if(p==='desk')recount();else msg({menu:'切换窗外的晴昼与雨夜，或进入录音台。',hand:'上排可点选试听，下排展示卡匣状态。',rack:'按下踏板打开效果，试听使用当前编配。',result:'结算样片 · 进度随录制变化。'}[p])
}
function compare(){
 stop();preview=!preview;$('#ref').hidden=!preview;$('#targets').hidden=preview;$('#compare').textContent=preview?'返回实装':'原稿对照';$('#png').disabled=preview
 if(preview)msg('V2 参考原图 · 再按一次返回分层画面。')
 else page(S.page)
}
function save(href,name){const link=document.createElement('a');link.href=href;link.download=name;link.click()}
function exportFile(){
 if(preview)return
 draw();C.toBlob(b=>{const url=URL.createObjectURL(b);save(url,'coast-'+S.page+'-1920.png');setTimeout(()=>URL.revokeObjectURL(url),30000)})
}
function adjust(){
 for(let k of ['title','goal','cover','lift','glow','bpm','accent','viz','rare']){
  let el=$('#'+k);el.value=k==='rare'?S.rare[0]:S[k];const out=$('#'+k+'Val');if(out)out.value=S[k]
  el.oninput=()=>{
   if(k==='rare')S.rare.fill(+el.value)
   else S[k]=typeof S[k]==='number'?+el.value:el.value
   if(out)out.value=S[k];if(k==='bpm'&&S.playing)stop()
   dirty=true
  }
 }
 S.hide=S.hide||[]
 $('#layers').replaceChildren()
 for(let [k,t] of Object.entries({shell:'机壳',ticket:'委托',sections:'段落',screen:'谱面',pointer:'播放头',cards:'手牌',deck:'牌堆',controls:'控制器',cassette:'磁带'})){
  const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',!S.hide.includes(k))
  b.onclick=()=>{if(S.page!=='desk')page('desk');S.hide=S.hide.includes(k)?S.hide.filter(v=>v!==k):S.hide.concat(k);b.setAttribute('aria-pressed',!S.hide.includes(k));dirty=true}
  $('#layers').append(b)
 }
}

function gallery(){
 const labels={shell:'空机壳',screen:'动态谱面',pointer:'播放头',ticket:'委托单',knob:'音量旋钮',vu:'电平表',transport:'播放与循环',record:'录制',deck:'牌背与牌库',cassette:'磁带',cards:'五张手牌',controls:'控制区',sections:'五段按键',button:'单个段落键',check:'已加入',lamp:'指示灯',badge:'委托星级',note:'四拍乐句',wave:'波形',dialog:'满轨弹窗',tag:'轨道数',slider:'滑杆',progress:'进度条',hint:'提示框','pause':'暂停与循环','record-stop':'停止录制','empty-lanes':'空伴奏轨'}
 const nameMap=['录音台预览','三轨试听','晴昼主菜单','雨夜主菜单','卡匣总览','效果机架','唱片结算','满轨提示']
 const cats={'界面':[],'卡匣':[],'乐谱':[],'控件':[],'插画':[],'矢量图标':window.CoastIcons,'三维源件':[]}
 for(const it of CoastFiles){
  const id=it.file.split('/')[1].split('.')[0],k=it.key
  const cat=k==='card'?'卡匣':k==='note'||['wave','screen','pointer'].includes(k)?'乐谱':k==='fx'?'控件':it.file.startsWith('frames/')?'界面':'控件'
  const state={idle:'待选',picked:'抬起',live:'已加入',disabled:'禁用',rare:'稀有',special:'典藏',pattern:'节奏',pending:'预览'}
  const title=labels[id]||nameMap[parseInt(id)-1]||(['note','card'].includes(k)?D.voices[it.n].title+' · '+state[id.split('-')[1]]:k==='fx'?['延迟','混响','压缩','失真'][it.n]:labels[k])
  cats[cat].push([it.file,title,it.width+' × '+it.height])
 }
 for(const k of Object.keys(A))cats['插画'].push(['art/'+k+'.png',D.voices.find(v=>v.id===k)?.instrument||({city:'雨夜山城',coast:'海湾晴昼',highway:'海岸公路',shell:'空机壳原画'})[k],A[k].width+' × '+A[k].height])
 for(const [file,name,cover] of [['models/sampler','采样器','models/preview'],['studio/studio','录音室','studio/preview'],['studio/turntable','黑胶唱机','studio/detail'],['studio/pedals','效果器','studio/detail'],['instruments/band','乐器组','instruments/preview'],...['drums','bass','keys'].map((v,i)=>['instruments/'+v,['鼓机','贝斯模块','电钢琴'][i],'instruments/preview']),...D.voices.map((v,i)=>['models/cart_'+(i+1),v.title+'卡匣','slices/'+v.id+'-idle'])])cats['三维源件'].push([file+'.glb',name,'GLB',cover+'.png'])
 function show(k){
  $('#gallery').replaceChildren();all('.filters button').forEach(b=>b.classList.toggle('active',b.dataset.cat===k))
  for(const [url,title,dim,cover] of cats[k]){
    const a=document.createElement('a');a.href=url;a.download=''
    const img=document.createElement('img');img.src=cover||url;img.alt=title;img.loading='lazy'
    const t=document.createElement('b');t.textContent=title+' ↓'
    const sub=document.createElement('small');sub.textContent=dim
    a.append(img,t,sub);$('#gallery').append(a)
  }
 }
 for(const k in cats){const b=document.createElement('button');b.textContent=k+' '+cats[k].length;b.dataset.cat=k;b.onclick=()=>show(k);$('#types').append(b)}
 show('界面')
}
try{
 await load()
 all('[data-page]').forEach(b=>b.onclick=()=>page(b.dataset.page))
 $('#compare').onclick=compare;$('#audio').onclick=()=>{if(S.playing){stop();msg('试听暂停')}else play()}
 $('#png').onclick=exportFile
 $('#zoom').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#frame').requestFullscreen()
 $('#tune').onclick=()=>$('aside').hidden=!$('aside').hidden;$('#close').onclick=()=>$('aside').hidden=true
 $('#pieceExport').onclick=()=>{
  const k=$('#piece').value,[x,y,w,h]=D.clip[k],cv=document.createElement('canvas')
  cv.width=w*2;cv.height=h*2;D.render(cv,A,S,k,2)
  save(cv.toDataURL('image/png'),'coast-'+k+'.png')
 }
 $('#import').onclick=()=>$('#loadFile').click()
 $('#loadFile').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  try{
   if(f.size>200000)throw Error('size')
   const n=JSON.parse(await f.text())
   const state=D.initial()
   for(const [key,lo,hi] of [['section',1,5],['pos',0,16],['volume',0,1],['lift',25,64],['glow',0,2],['bpm',65,156],['done',0,5],['hover',-1,4]])if(Number.isFinite(n[key]))state[key]=Math.min(hi,Math.max(lo,n[key]))
   for(const k of ['done','section','hover'])state[k]=Math.floor(state[k])
   if(/^#[a-f0-9]{6}$/i.test(n.accent))state.accent=n.accent
   for(const k of ['night','loop'])if(typeof n[k]==='boolean')state[k]=n[k]
   for(const k of ['title','goal'])if(typeof n[k]==='string')state[k]=n[k].slice(0,k==='title'?6:9)
   if(['coast','highway','city'].includes(n.cover))state.cover=n.cover
   if(n.viz==='wave')state.viz='wave'
   const ids=(arr,m)=>Array.from(new Set(arr.filter(i=>Number.isInteger(i)&&i>=0&&i<m)))
   state.slots=ids(n.slots,5).slice(0,3)
   state.selectedFx=ids(n.selectedFx,4)
   if(Array.isArray(n.rare)&&n.rare.length===5)state.rare=n.rare.map(v=>[0,1,2].includes(v)?v:0)
   if(Array.isArray(n.hide))state.hide=n.hide.filter(v=>Object.keys(D.clip).includes(v))
   stop();S=state;adjust();page('desk');msg('已读取配置')
  }catch{msg('请选择从此工作台导出的配置文件。')}
  e.target.value=''
 }
 $('#reset').onclick=()=>{stop();S=D.initial();adjust();page('desk')}
 $('#config').onclick=()=>save('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({...S,wave:undefined,playing:false,recording:false},null,2)),'coast-style.json')
 window.addEventListener('keydown',e=>{if(['INPUT','SELECT','BUTTON'].includes(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();$('#audio').click()}if(e.key==='Escape'&&S.popup){S.popup=false;bind();dirty=true}})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.playing)stop()})
 if(!decodeURIComponent(location.pathname).includes('美术工作台/海岸采样器'))$('#parent').hidden=true
 adjust();page('desk');draw();gallery();requestAnimationFrame(loop)
}catch(error){$('#busy').hidden=false;$('#busy').textContent='加载失败 · '+error.message;console.error(error)}
})()
