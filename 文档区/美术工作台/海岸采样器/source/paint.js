// Shared texture compositor. All coords reference the measured apertures of the empty shell.
(function(global){
'use strict';
const W=1672,H=941,tracks=[407,625,843,1058,1272],stages=[483,673,860,1046,1234];
const voices=[
 {id:'snare',title:'碎拍',instrument:'小军鼓',color:'#ff9c30',light:'#ffcf68',ink:'#632700',line:'#ff8532',pitch:[0,null,0,0],midi:[38,null,38,38],dur:[.58,0,.5,.5]},
 {id:'bass',title:'放克',instrument:'电贝斯',color:'#85d89f',light:'#c6efab',ink:'#154928',line:'#53f6ac',pitch:[0,null,1,0],midi:[36,null,43,36],dur:[1.7,0,.68,.7]},
 {id:'keys',title:'分解',instrument:'电钢琴',color:'#be7aeb',light:'#f4bcfa',ink:'#401650',line:'#e796ff',pitch:[0,1,2,1],midi:[60,64,67,64],dur:[.8,.8,.8,.8]},
 {id:'horn',title:'齐奏',instrument:'小号',color:'#ffbd21',light:'#ffe387',ink:'#5b3404',line:'#ffd447',pitch:[2,2,2,2],midi:[67,67,67,67],dur:[.6,.6,.6,.6]},
 {id:'congas',title:'切分',instrument:'康加鼓',color:'#fa8463',light:'#ffbc8a',ink:'#582214',line:'#ff806f',pitch:[null,0,1,null],midi:[null,61,63,null],dur:[0,.55,.75,0]}
];
const tune=[72,74,76,79,76,74,72,null,69,72,74,76,79,81,79,76],offset=[0,-3,-5,-7];
const presets=['前奏','主歌','副歌','间奏','尾声'];
function initial(){return {page:'desk',section:3,slots:[0,1],hover:2,playing:false,pos:3.8,volume:.64,loop:true,selectedFx:[],time:0,night:false,recording:false,stars:2,glow:1,accent:'#e796ff',lift:55,bpm:112,done:2,tone:0,viz:'note',rare:[0,0,0,0,0],title:'海岸公路',goal:'让副歌更轻快',cover:'highway'}}
// Seeded microtexture stays still while the transport is running.
let materialTile
function paint(c,art,S,part='full',id=0){
 const P=Math.PI,T=P*2,ink='#153932';
 function group(x,y,fn,rot=0,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);fn();c.restore()}
 function fill(p){c.fillStyle=p;c.fill()}
 function stroke(col,w=1){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function rect(x,y,w,h,r,p,b,t=1){c.beginPath();c.roundRect(x,y,w,h,r);if(p)fill(p);if(b)stroke(b,t)}
 function dot(x,y,r,p,b,t=1){c.beginPath();c.arc(x,y,r,0,T);if(p)fill(p);if(b)stroke(b,t)}
 function line(pts,col,w=1){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);stroke(col,w)}
 function poly(pts,col){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();fill(col)}
 function grad(x,y,X,Y,...colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
 function v(y,h,...cols){return grad(0,y,0,y+h,...cols)}
 function shadow(color,blur,dx=0,dy=0){c.shadowColor=color;c.shadowBlur=blur;c.shadowOffsetX=dx;c.shadowOffsetY=dy}
 function off(){shadow('transparent',0)}
 function grain(x,y,w,h,alpha=.05){
  if(!materialTile){
   const tile=typeof document==='undefined'?new c.canvas.constructor(180,180):document.createElement('canvas')
   tile.width=tile.height=180
   const ctx=tile.getContext('2d'), tex=ctx.createImageData(180,180)
   let seed=52369
   for(let j=0;j<tex.data.length;j+=4){
    seed=(1664525*seed+1013904223)>>>0
    tex.data[j]=tex.data[j+1]=tex.data[j+2]=(seed&256)?255:0
    tex.data[j+3]=(seed>>>25)+(seed>>>26)
   }
   ctx.putImageData(tex,0,0);materialTile=tile
  }
  c.save();c.translate(x,y);c.scale(.65,.65);c.globalAlpha*=alpha
  c.fillStyle=c.createPattern(materialTile,'repeat');c.fillRect(0,0,w/.65,h/.65);c.restore()
 }
 function radial(x,y,r,...cols){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g
 }
 function label(t,x,y,size,col=ink,align='center',weight=800){c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px "Microsoft YaHei","Noto Sans CJK SC","PingFang SC",sans-serif';c.fillStyle=col;c.fillText(String(t),x,y)}
 function texture(name,x,y,w,h,mode='fit',radius=0){
  const a=art[name];if(!a)return;
  const ratio=(mode==='cover'?Math.max:Math.min)(w/a.width,h/a.height)
  const dw=a.width*ratio,dh=a.height*ratio;
  c.save();if(mode==='cover'){rect(x,y,w,h,radius);c.clip()}
  c.drawImage(a,x+(w-dw)/2,y+(h-dh)/2,dw,dh);c.restore()
 }
 function star(x,y,r,col){const t=[];for(let i=0;i<10;i++){const a=i*P/5-P/2,z=i%2?r*.48:r;t.push(x+z*Math.cos(a),y+z*Math.sin(a))}poly(t,col)}
 function plastic(x,y,w,h,r,top,mid,bottom,down=false){
  const d=down?2:6;
  shadow('#55250272',down?3:7,1,down?2:5);
  rect(x,y+d,w,h,r,v(y,h,mid,bottom,bottom),'#753808a0',1.5);off()
  rect(x,y,w,h,r,grad(x,y,x+w*.42,y+h,top,mid,mid),'#7c481632',1)
  rect(x+1.4,y+1.1,w-3,h-3,r-1,null,v(y,h,'#fffffffa','#fff7c579','#fff6dd42'),1.8)
  rect(x+4,y+3,w-8,h-7,r-4,null,v(y,h,'#ffffff4d','#fff4c900','#50200829'),2)
 }
 function led(x,y,r,on,clr='#6bff4c'){
  dot(x,y,r+2,'#8d623f','#fff9c992',1)
  if(on)shadow(clr,12*S.glow)
  dot(x,y,r,on?clr:'#9e997c');off()
  dot(x-r*.28,y-r*.31,r*.4,on?'#ffffe7':'#e1debe')
 }
 function mark(x,y){
  shadow('#3815089c',5,2,4);dot(x,y+2,19,v(y-18,38,'#fff1a9','#d98d12','#874409'),'#713009',1);off()
  dot(x,y,18.6,grad(x-7,y-18,x+8,y+17,'#fffcd4','#f8be1e','#a95806'),'#fff9c9',1.5)
  dot(x,y,15,grad(x-7,y-16,x+8,y+14,'#83d51f','#48a609','#237807'),'#33600a',1.5)
  line([x-8,y,x-2,y+6,x+9,y-6],'#286d0a',5)
  line([x-8,y-1,x-2,y+5,x+9,y-7],'#fffbc5',4.5)
 }
 // Injection-moulded cartridge. The thumb cut-out is part of the silhouette.
 function contour(inset=0,dy=0){
   const l=-101+inset,r=-l,t=-146+inset+dy,b=128-inset+dy,R=34-inset,g=31+inset*.45
   c.beginPath();c.moveTo(l+R,t);c.lineTo(r-R,t)
   c.arcTo(r,t,r,t+R,R);c.lineTo(r,b-R);c.arcTo(r,b,r-R,b,R)
   c.lineTo(g+3,b);c.quadraticCurveTo(g,b,g-1,b-3)
   c.bezierCurveTo(g-11,b-22,-g+11,b-22,-g+1,b-3)
   c.quadraticCurveTo(-g,b,-g-3,b);c.lineTo(l+R,b)
   c.arcTo(l,b,l,b-R,R);c.lineTo(l,t+R);c.arcTo(l,t,l+R,t,R);c.closePath()
 }
 function socket(i,x,y,raised){
   group(x,y,()=>{
     rect(-105,-144,210,290,32,v(-144,290,'#7c441c','#49220d','#8e582b','#fff3d9'))
     rect(-102,-140,204,283,28,v(-140,283,'#0b0908','#110d0e','#30201c','#473022'),'#653516',2)
     rect(-96,-124,192,262,22,v(-124,262,'#30211a','#120f0f','#060a0b','#182322'),'#865238',1.3)
     if(!raised){
      const shade=['#a2440c','#41632d','#77236f','#a55500','#a7351d'][i]
      rect(-93,63,186,81,29,v(105,43,'#411903',shade,shade,'#492311'))
      return
     }
     for(let j=-1.5;j<=1.5;j++){
      const a=j*22
      rect(a-6,114,12,23,2,'#060708')
      rect(a-5,115,10,20,2,grad(a-5,0,a+5,0,'#89420b','#fdc550','#e18705','#804300'))
      rect(a-4,115,8,19,1.5,v(115,19,'#7b3603','#ffcf2c','#fffadd','#f09c0c','#63310d','#ffce4f','#753b07'))
     }
   })
 }
 function instrument(i,x,y,w,h){
   if(art.liveIcons?.[i]){
     const size=Math.max(w,h)*1.105
     c.drawImage(art.liveIcons[i],x-size*.5,y-size*.5,size,size)
     return
   }
   // Visible bounds within the padded 300 unit transparent art.
   const [l,t,r,b]=[[25,42,266,260],[16,30,285,270],[13,57,287,249],[10,49,290,235],[22,48,278,257]][i]
   const sx=w/(r-l),sy=h/(b-t)
   c.drawImage(art[voices[i].id],x-(l+r)*.5*sx,y-(t+b)*.5*sy,300*sx,300*sy)
 }
 function card(i,x,y,state='idle',rare=0){
  const a=voices[i],up=state==='picked',active=state==='live',gl=i===2?S.accent:a.line
  const [light,body,shade,dark,edge,tint]=[
   ['#ffdf87','#ffab35','#f8870e','#a13c06','#ffbf49','#ffedbc'],
   ['#e3f7af','#b4da8c','#85bc68','#3a6735','#b7df81','#fff3bf'],
   ['#ffe9fe','#e99dec','#bf62cf','#70256f','#feaeff','#fee1e4'],
   ['#fff290','#ffcc30','#fca506','#9d4b02','#ffdd53','#ffedb0'],
   ['#ffc59d','#ff906e','#fb6e50','#a82f1c','#ffad8f','#ffe0bc']
  ][i]
  c.save()
  if(state==='disabled')c.globalAlpha*=.54
  group(x,y,()=>{
   const depth=up?21:15
   shadow('#341504a1',up?18:4,up?6:2,up?13:4)
   contour(0,depth);fill(dark);stroke('#42190185',1.6);off()
   const side=grad(-101,0,101,0,dark,shade,dark,dark,shade,dark,dark,dark,shade,dark,dark,shade,dark)
   for(let j=depth-2;j>0;j-=2){contour(0,j);fill(side)}
   contour(0,depth-1);stroke('#44120260',1.6)
   contour(0,3);stroke('#75230d65',3)
   contour();fill(grad(-95,-139,87,124,light,body,body,shade));stroke(dark,1.2)
   c.save();contour();c.clip()
   rect(-101,-146,202,274,0,grad(-100,-119,101,-112,'#fff9e2a6','#ffffff00','#ffffff00','#ffffff00','#ffffff00','#ffffff00','#ffffff00','#ffffff00','#6c190535'))
   rect(-101,-146,202,274,0,radial(-28,-10,160,'#fffce445','#fff8e200','#69130012'))
   grain(-102,-148,205,280,.065)
   c.restore()
   contour(2);stroke(grad(-76,-128,74,122,'#ffffee','#fff8d997','#ffe6a751','#752e1139'),3.5)
   contour(7);stroke(grad(-66,-138,48,130,'#fff7eaa1','#ffedd351','#fff1cbcb'),1.1)
   contour(9);stroke('#8a401725',1)
   if(up){
    const halo=i===2&&gl==='#e796ff'?'#ff39ff':gl
    shadow(halo,17*S.glow);contour(1);stroke(halo+'c0',7);off()
    shadow(halo,11*S.glow);contour(4);stroke(gl,6.5);off()
    shadow(gl,7*S.glow);contour(3);stroke('#fffaff',3.1);off()
    contour(8);stroke('#fff5ffac',1.5)
   }
   if(rare>0){contour(7);stroke(rare===2?'#fff9a4':'#d5ffff',3)}
   rect(-81,-134,162,48,23,grad(-76,-142,68,-76,tint,'#fff3dac5',tint),'#7c320879',1.6)
   rect(-80,-133,160,46,22,null,v(-133,46,'#ffffef','#fff5de77'),1.6)
   label(a.title,0,-109,30,'#fff8d4');label(a.title,0,-110.5,30,['#3b1e06','#112d1c','#321730','#3d1b00','#442312'][i])
   const [ww,hh,dy]=[[146,119,-24],[169,128,-26],[182,121,-24],[169,106,-24],[148,116,-24]][i]
   shadow('#47220fa6',up?10:7,4,up?10:7)
   instrument(i,0,dy,ww,hh);off()
   if(rare>0){star(-78,-126,15,'#83542c');star(-78,-127,13,rare===2?'#ffed51':'#96ecff')}
   if(active)mark(73,-129)
   rect(-85,45,170,61,12,'#613a21','#fff5c7c9',2.2)
   rect(-83.5,46.5,167,58,10,v(46.5,58,'#071b1b','#0c312f','#163634'),'#221416',1.3)
   for(let j=1;j<4;j++)line([-82+j*41,50,-82+j*41,101],'#95c9b992',1)
   blocks(i,-82,52,164,47,false,true)
   rect(-81,48,162,53,9,null,v(48,53,'#000c09a5','#c5eee516'),1.5)
  },up?-.072:0,up?1.048:1)
  c.restore()
 }
 function blocks(i,x,y,w,h,preview,mini=false){
  const a=voices[i],cc=i===2?S.accent:a.line,step=w/(mini?4:16)
  const rim=['#ffcf5f','#a2ffbd','#ffe1ff','#ffefaa','#ffceb5'][i]
  for(let k=0;k<(mini?4:16);k++){
   const j=k%4,p=a.pitch[j];if(p==null)continue
   const length=a.dur[j]
   const ww=Math.min(step*length+step*.14,step*Math.ceil(length)-6, (mini?step-7:step-8)*Math.ceil(length))
   const xx=x+k*step+Math.max(3,(step*Math.ceil(length)-ww)*.5)
   const yy=y+h*.5+(i===2?1-p:i===1?.5-p:i===4?.5-p:0)*(mini?10:16)
   const thick=mini?[23,14,13,7.3,16][i]:[31,18,17,10,21][i]
   const r=mini?3.8:5.8
   for(const q of (i===3?[-1,0,1]:[0])){
    const top=yy+q*(mini?11:15)-thick/2
    if(S.glow>0)shadow(cc,(mini?4:preview?12:10)*S.glow)
    rect(xx,top,ww,thick,r,cc)
    off()
    rect(xx,top,ww,thick,r,v(top,thick,'#ffffff31','#ffffff00','#36100316'),preview?'#57296666':rim,1.3)
    if(!mini){
     rect(xx+1,top+1,ww-2,thick-2,r-1,null,v(top,thick,'#ffffff8f','#ffffff00'),1.2)
     if(preview){
      c.setLineDash([3.5,3.5]);rect(xx,top,ww,thick,r,null,'#fffaff',1.7);c.setLineDash([])
     }
    }
   }
  }
 }
 function segment(i,x,y,lit,done){
  group(x,y-3,()=>{
   const w=lit?154:146, l=-w/2
   shadow('#44190084',6,4,6)
   rect(l,-22,w,47,13,lit?'#b24409':'#3f4228','#512309',1.4);off()
   rect(l,-22,w,45,12,grad(l,0,-l,0,...(lit?['#f18710','#ffc324','#e77f02','#fe900f','#a33d00']:['#61774f','#94a86b','#6c7f51','#697747','#3b4e36'])))
   if(lit)shadow('#ff9100',20*S.glow,0,4)
   rect(l-1,-25,w+2,44,13,lit?v(-25,44,'#ff5e00','#ff9107','#ffbf09'):grad(-40,-26,30,23,done?'#8ecb92':'#b3d2ac',done?'#88c89b':'#9bbea2',done?'#7cb984':'#8db69a'),lit?'#ff5800':'#415b3c91',1.3);off()
   c.save();rect(l,-25,w,44,12);c.clip();grain(l,-25,w,45,.05);c.restore()
   rect(l+1,-24,w-2,41,12,null,grad(l,-22,-l,16,'#fffdeb','#fffcd6af','#e4eac34d'),2)
   rect(l+3,-23,w-6,38,10,null,v(-23,38,'#fffdda6e','#ffffff0a','#5d331218'),1)
   if(lit){
    shadow('#ffdd00',9*S.glow,0,4)
    rect(l+3,-22,w-6,38,11,null,v(-22,38,'#ffffce','#ffb226','#ffef39'),2);off()
   }
   label(i+1,0,-1,31,lit?'#b9580a':'#fff5cd98')
   label(i+1,0,-2.5,31,lit?'#fffbe7':'#092e29')
   if(done){
    dot(48,-2,8,'#509744')
    if(S.glow)shadow('#65ff00',9*S.glow)
    dot(48,-2,6.8,'#6cff00');off()
    dot(47,-3,4.8,radial(45,-5,6,'#fcfff0','#d6ff9b'))
   }
  })
 }
 // Paper, lacquered card stock and smoked cassette plastic are separate props.
 function propBolt(x,y,r,angle){
  group(x,y,()=>{
    shadow('#4620067d',r*.55,1,r*.33)
    dot(0,.7,r,grad(-r,-r,r,r,'#fff9de','#9e6735','#562606','#f7cf87'),'#693410',.75);off()
    dot(-.3,-.7,r*.88,grad(-r*.7,-r*.7,r*.7,r*.7,'#ffefda','#fffff6','#edb874','#803605','#9e562a','#fff4d1'),'#fcdbc8',.7)
    dot(-.3,-.7,r*.67,grad(-r*.6,0,r*.6,-1,'#ad602b','#fff3dd','#d09559','#88562c'),'#75371888',.6)
    group(-.3,-.6,()=>{
      for(let i=0;i<2;i++){
        c.rotate(P/2)
        line([-r*.43,.65,r*.43,.65],'#fff0b6',r*.27)
        line([-r*.43,0,r*.43,0],'#57301b',r*.27)
      }
    },angle)
    dot(-.3,-.6,r*.2,'#371f16')
    dot(-r*.44,-r*.67,r*.14,'#ffffff')
  })
 }
 function propPrint(text,x,y,maxWidth,size,tracking){
   const chars=Array.from(text),step=Math.min(size+tracking,maxWidth/Math.max(1,chars.length))
   const h=Math.min(step,size)
   for(let i=0;i<chars.length;i++){
     const xx=x+(i-(chars.length-1)/2)*step
     label(chars[i],xx+.3,y+1.15,h,'#fffdf1')
     label(chars[i],xx,y,h,'#123933')
     c.lineWidth=.48;c.strokeStyle='#123933';c.strokeText(chars[i],xx,y)
   }
 }
 function ticket(){
   c.save()
   // Tapered seat, scalloped die-cut paper and a narrow shadow beneath it.
   c.transform(1,0,-.0165,1,2.6,0)
   rect(90,138,250,416,19,v(138,416,'#b3773a','#b26623','#92501d'),'#ffdcaf',1)
   c.beginPath();c.moveTo(109,142)
   for(let i=0;i<16;i++)c.quadraticCurveTo(115.6+13.2*i,145,122.2+13.2*i,142)
   c.quadraticCurveTo(338,142,338,158)
   for(let i=0;i<29;i++)c.quadraticCurveTo(335.2,164.5+13*i,338,171+13*i)
   c.quadraticCurveTo(338,550,322,550)
   for(let i=0;i<16;i++)c.quadraticCurveTo(315.35-13.30*i,546.6,308.7-13.30*i,550)
   c.quadraticCurveTo(93,550,93,535)
   for(let i=0;i<29;i++)c.quadraticCurveTo(96,528.5-13*i,93,522-13*i)
   c.quadraticCurveTo(93,142,109,142);c.closePath()
   shadow('#592900ab',3,1,2.5)
   fill(grad(95,149,337,546,'#fff6df','#f6dfc7','#ffeed4','#fae2ca','#fff1db'));off()
   stroke(v(142,408,'#fffff4','#ffe9c8','#f2cca193'),1.45)
   c.save();c.clip()
   grain(91,141,249,410,.067)
   c.restore()
   for(const y of [159,466]){
     const x=y===159?133:110
     line([x,y+1.25,430-x,y+1.25],'#fff9dd',1.5)
     line([x,y,430-x,y],'#827357',1.1)
   }
   propPrint(S.title,216,191,219,36,4)
   shadow('#fff9ec',2,0,1.2)
   rect(104,220,222,194,5,'#f4e3be','#fff4da',1.6);off()
   texture(S.cover,104,220,222,194,'cover',5)
   rect(104,220,222,194,5,grad(105,221,325,413,'#fff4c215','#fff7df00','#f68d2821'),'#63423042',.85)
   for(let i=0;i<3;i++){
     const x=176+i*39,live=i<S.stars
     group(x,440,()=>{
       c.beginPath()
       const p=Array.from({length:10},(_,k)=>{
          const a=k*P/5-P/2,r=k%2?8.25:16
          return [Math.cos(a)*r,Math.sin(a)*r]
       })
       const mid=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5]
       c.moveTo(...mid(p[9],p[0]))
       for(let k=0;k<10;k++)c.arcTo(...p[k],...mid(p[k],p[(k+1)%10]),k%2?1.35:1.75)
       c.closePath()
       shadow('#fff7db',2,0,1.4)
       stroke(live?'#854300':'#80705c',2.2);off()
       fill(live?grad(-10,-11,7,12,'#ffe578','#ffbd18','#ee9002','#d16800'):grad(-10,-11,7,12,'#cbbdab','#978774','#a99b88'))
       stroke(v(-14,28,'#fff7af','#ffffff28','#73371077'),.86)
     })
   }
   propPrint(S.goal,215,498,218,30,2.5)
   for(const [x,y,a] of [[111,158,.39],[322,158,-.3],[108,532,.35],[320,532,-.45]])propBolt(x,y,8.35,a)
   c.restore()
 }
 function deck(){
   // Stepped paper edges, with a slight shear toward the front of the case.
   group(164,736,()=>{
     shadow('#48280985',5,1,2)
     rect(-101,-111,211,245,28,v(-111,245,'#432716','#193a2b','#173d2f','#371a0d'),'#dca970',2);off()
     c.transform(1,.008,-.096,1,0,0)
     shadow('#1d1103e5',5.7,2,4)
     rect(-76,-77,173,211,21,'#5d3012');off()
     for(let j=7;j>=0;j--){
       const x=-86+j*1.36,y=-104+4.28*j,w=171+j*1.65,h=204+j*.75
       rect(x,y+2.2,w,h+2,19,grad(x,y,x+w,y+20,'#dfaf77','#9a5229','#bc8554','#71381a'),'#63350fc2',.8)
       rect(x,y,w,h+1,19,grad(x,y,x+w,y+h,'#fffbcf','#daa764','#fbddac','#9b633c','#e9b778'),'#ffe4c4b0',1.15)
     }
     rect(-86,-104,171,204,18,grad(-86,-104,84,99,'#fff7e3','#f8dbb3','#fff1d1'),'#fff6da',1.8)
     rect(-75,-93,149,182,10,'#5cbfa3')
     c.save();c.clip()
     rect(-75,-93,149,182,0,grad(-75,-93,78,89,'#8fdabd','#55b396','#82ceb0'))
     for(let j=0;j<11;j++)for(let i=0;i<9;i++){
        if(i>=2&&i<=6&&j>=2&&j<=8)continue
        if((i+j)%2===0)rect(i*16.56-75,j*16.55-93,16.56,16.55,0,'#fff0d4')
     }
     grain(-75,-93,149,182,.085)
     c.restore()
     rect(-75,-93,149,182,10,null,v(-93,182,'#a2745294','#fff9db','#ffffed'),1.05)
     group(0,-6,()=>{
       shadow('#0c492f99',3,1.5,2.4)
       music(0,1.6,1.85,'#99613c');off()
       music(0,0,1.85,grad(-28,-30,20,33,'#fffcf0','#fff0d3','#ffe5b6'))
     })
   })
 }
 function music(x,y,s,col){
   group(x,y,()=>{
     c.beginPath()
     c.moveTo(-7,11);c.lineTo(-7,-9);c.lineTo(13,-14);c.lineTo(13,6)
     c.moveTo(-7,-13);c.lineTo(13,-18)
     stroke(col,5.1)
     for(const [xx,yy] of [[-12,12],[8,7]]){
       c.beginPath();c.ellipse(xx,yy,8.2,5.9,-.47,0,T);fill(col)
     }
   },0,s)
 }
 function cassette(){
   group(1513,733,()=>{
    shadow('#4b21076e',6,2,3)
    rect(-104,-72,207,150,22,v(-72,150,'#75421e','#bb8553','#4f331b','#654422'),'#f1c183',1.5);off()
    c.transform(1,.001,.045,1,0,0)
    shadow('#281709b8',5,1,3)
    rect(-99,-66,198,143,16,grad(-99,-67,94,74,'#8b7971','#34292b','#100f11','#44352d'),'#160d09',1.2);off()
    for(let n=-77;n<=77;n+=5)line([n,66,n,76],'#eca97066',1)
    const shell=grad(-95,0,98,0,'#634a44','#fff1c6','#392e3c','#625357','#f6c994','#312b32','#9e8775')
    rect(-98,-68,196,142,15,null,shell,1.7)
    rect(-98,-68,196,138,15,v(-68,138,'#3a333a','#685c62','#312a30','#63504b'),'#c49c8b',1)
    for(const side of [-1,1]){
      const x=42*side
      dot(x,0,44,'#362f33','#231d23',1.2)
      for(const r of [43,40,35,25,20])dot(x,0,r,null,'#90837c55',.75)
      dot(x,0,19,'#c9b9a9','#271709',1.2)
      dot(x,0,17,'#514449','#fdf4d9',1.4)
      for(let j=0;j<6;j++)group(x,0,()=>line([0,19,0,39],'#2c2022',2),j*P/3+(side===1?1:-1)*.13+S.pos*.42)
      line([x-39*side,-65,x-39*side,-50],'#1f1615',1)
      line([x+16*side,-65,x+16*side,66],'#d9b19588',1.2)
      for(let i=0;i<3;i++)line([side*(90-i*1.65),-43,side*(90-i*1.65),34],'#f1d8cc41',.9)
    }
    rect(-96,-66,192,134,14,grad(-92,-62,89,68,'#d5cbd84a','#bcb1c13d','#6550501c','#ffe3cd40'),'#ffe8d180',2)
    rect(-93,-63,186,128,12,null,'#e3d6d973',1.1)
    rect(-82,-49,164,86,6,'#332a30bd','#f4d8c2ab',1.2)
    shadow('#130e10bd',3,1,2)
    rect(-79,-46,158,78,4,v(-46,78,'#e9c695','#ffe5b9','#f1cd9f'),'#947051',1.2);off()
    rect(-79,-24,158,36,0,v(-24,36,'#ed7414','#de5811','#f57910'))
    for(const y of [-24,-13,-3,12])line([-79,y,79,y],'#fff4cb88',.85)
    for(const y of [-38,-31])line([-59,y,60,y],'#8e664538',.85)
    for(const x of [-69,69])dot(x,-38,2.1,'#8d6044','#f6ddbf',.65)
    rect(-79,-46,158,78,4,null,'#fdeac5b3',1.1)
    rect(-56,-15,112,28,14,'#3e2621','#ffe5ca',1.35)
    rect(-33,-11,66,22,10,v(-11,22,'#131718','#263136','#171717'))
    for(const side of [-1,1]){
      const x=42*side
      c.save()
      rect(-55,-12,110,24,12);c.clip()
      dot(x,0,31+Math.sin(S.pos*.1)*side*2,'#392b23','#0d0f14',1)
      dot(x,0,22,'#bca7a9','#ffe4d1',1)
      c.restore()
      c.save()
      rect(-57,-15,114,30,15);c.clip()
      dot(x,0,14.4,v(-13,27,'#beb0ad','#fbdfc0','#fffbef'),'#764634',.8)
      dot(x,0,11.1,'#171415','#5e4e4f',1.2)
      group(x,0,()=>{
        for(let i=0;i<6;i++){
          c.rotate(P/3)
          rect(-1.65,8.3,3.3,3.7,.85,'#eddbc1')
        }
      },S.pos*1.25+side*.13)
      c.restore()
    }
    // Head-access shield, guide holes, warm reflections and metal fixings.
    const shield=[-63,68,-54,38,54,38,63,68]
    poly(shield,v(38,30,'#b8917e44','#322c2c7a','#dcc9bd50'))
    line(shield,'#392f2d',3.6);line(shield,'#f5dfcebf',1.55)
    for(const sgn of [-1,1]){
      line([sgn*57,39,sgn*89,39,sgn*89,45],'#493735',2.25)
      line([sgn*56,38,sgn*88,38,sgn*88,45],'#fff1d7b5',.9)
      for(const x of [26,44]){
       let yy=x===26?55:59
       dot(sgn*x,yy,6,'#403535','#dbb69b',.7)
       dot(sgn*x,yy-.35,4.7,'#191718','#e9d0be',1.15)
      }
      for(const y of [-55,57]){
       const x=80*sgn
       dot(x,y,10.9,'#6b5658','#fae4cc',1)
       dot(x,y,8.5,'#3a2b26','#ceb2a7',1.2)
       propBolt(x,y,6,.22*sgn+y*.1)
      }
    }
    rect(-96,-66,192,134,14,grad(-98,-70,79,63,'#fff4e631','#fae1fc0e','#fee4c100','#fff3ca1b'),'#ffead591',1.25)
    line([-91,-59,-84,-64,63,-64],'#fff8e5aa',1.25)
    line([-95,-46,-95,33],'#fff7dfb3',1.3)
    rect(-98,-68,196,138,15,null,grad(-90,-67,95,65,'#fffce9','#beada6','#5e515c','#fde3bc'),1.4)
   })
 }

 // Hardware faces share a high left window light and warm bounce from the shell.
 function ctlOval(x,y,rx,ry,p,b,t=1){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);if(p)fill(p);if(b)stroke(b,t)
 }
 function ctlRad(x,y,r,...cols){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s))
  return g
 }
 function knob(){
  // Printed headphone symbol and volume scale.
  shadow('#fff6d6',1,0,1)
  c.beginPath();c.arc(1386,133,12,P,T);stroke('#132925',3.6)
  for(const side of [-1,1])rect(1381.5+12*side,135.5,9,14.5,3,ink,'#151b17')
  off()
  const angle=(S.volume-.5)*P*1.5
  for(let k=-6;k<=6;k++)group(1520,130,()=>{
   const major=k%2===0
   rect(major?-1.5:-1,-47,major?3:2,major?6.5:4.8,.7,'#1a201a')
  },k*P/8)
  // A sloping rim exposes the flutes along the lower left edge.
  ctlOval(1541,151,40,33,ctlRad(1532,143,47,'#61331485','#743e2261','#75411f3b','#63381d00'))
  shadow('#5d331669',8,16,16)
  ctlOval(1521,132,37,34,'#714222');off()
  shadow('#3e1d10b5',4,1,3)
  ctlOval(1520,131,37.6,35.8,'#28371c','#2c2d19',1.3);off()
  ctlOval(1520,130,37.2,35.3,grad(1484,116,1551,143,'#d0f4b1','#afce6d','#748847','#415c33'))
  c.save();c.clip()
  for(let k=0;k<31;k++){
   const a=k*T/31+angle,cs=Math.cos(a),sn=Math.sin(a)
   if(sn<-.15&&cs>0||sn<-.82)continue
   const x=1526+30*cs,y=119+28*sn,u=1520+39*cs,w=130+37*sn
   line([x,y,u,w],'#26391797',2.5)
   line([x-1.9*sn,y+1.9*cs,u-1.9*sn,w+1.9*cs],'#faffb650',1.5)
  }
  c.restore()
  ctlOval(1525,120,31.6,30,grad(1501,100,1543,144,'#f9ffd6','#a4d389','#4a7d46','#425431'))
  ctlOval(1525.5,119,30,28.6,ctlRad(1514,130,39,'#91cd8e','#81bf89','#69a677','#558863'),grad(1501,103,1547,139,'#ffffea','#c5eeaa','#3c6d40'),1.7)
  c.save();c.clip();grain(1493,89,65,61,.04);c.restore()
  c.beginPath();c.ellipse(1525.5,119,28.6,27.4,0,-3.02,-1.55);stroke(grad(1496,120,1521,90,'#faffde18','#ffffe8a3','#e6ffd916'),1.4)
  group(1525.5,119,()=>{
   shadow('#32341faf',2,1,1)
   rect(-2.6,-27,5.2,25,2.6,'#fff3ca','#747654',.7);off()
   line([-1,-25,-1,-5],'#fffeed',2.2)
  },angle)
 }
 function vu(){
  // Recessed amber meter. Marks and needle rotate about the same off-panel pivot.
  rect(1367,184,222,96,16,grad(1443,188,1459,276,'#a76629','#d9a368','#fff8dc'),'#fff7de9f',1.5)
  rect(1371,190,214,88,13,v(190,88,'#63370e','#ac6023','#884719'))
  rect(1374,194,208,82,12,ctlRad(1478,253,117,'#fffcbd','#ffe796','#ffcf77','#e19437'),'#e8a65d',1.1)
  c.save();c.clip()
  rect(1374,194,208,82,0,v(194,82,'#aa4a0990','#ffe88a00','#fff7c200','#e16d113a'))
  grain(1374,194,208,82,.035)
  const x=1478,y=382,da=.124
  for(let j=-4;j<=4;j++)group(x,y,()=>{
   const col=j>1?'#de2a09':'#38210a'
   line([0,-171,0,-159],col,1.6)
   rect(-1.8,-176,3.6,3.6,.45,'#fff5bf',col,1.25)
   if(j!==4)group(0,0,()=>line([0,-164,0,-159],col,1),da/2)
  },da*j)
  c.beginPath();c.arc(x,y,159,-P/2-da*4,-P/2+da*4);stroke('#45290a',1.8)
  c.beginPath();c.arc(x,y,157,-P/2+.25,-P/2+da*4);stroke('#e6330a',5.5)
  label('VU',1478,255,21,'#fff7c3')
  label('VU',1478,253.5,21,'#713b09')
  const move=Math.sin(S.pos*5.1)*.18+Math.cos(S.pos*9.5)*.074
  const t=S.playing?-.435+Math.min(.91,S.volume*(.92+move)):-.435
  group(x,y,()=>{
   shadow('#a45713bc',3,3,3)
   poly([-1,-173,1,-173,3.5,-93,-3.5,-93],'#362110');off()
   line([-.7,-169,-1.7,-95],'#b97632',.85)
  },t)
  rect(1377,198,201,44,12,grad(1472,198,1478,236,'#fffbd826','#fffcdf00'))
  c.restore()
  rect(1375,194,207,81,11,null,v(194,81,'#693100a8','#ffeed500','#fff6c484'),1.4)
 }
 function ctlKey(x,w,green,pressed,icon){
  const dx=pressed?3:0,y=293+dx
  shadow('#65351675',pressed?3:6,pressed?2:5,pressed?2:5)
  rect(x,294,w,63,15,'#351c08','#ffdeb6',1.5);off()
  rect(x+1,294,w-2,61,14,green?grad(x,318,x+w,318,'#888146','#aba35c','#615b30'):grad(x,315,x+w,315,'#b57230','#dba261','#764422'),'#4e321b',1.5)
  rect(x+1,y,w-2,56,14,green?grad(x,y,x+w,y+60,'#d7ce72','#d8e3a6','#869354'):grad(x,y,x+w,y+60,'#ffda99','#ffeed1','#b98045'))
  rect(x+4,y+2,w-8,52,12,green?grad(x+14,y+2,x+35,y+54,'#e0ecb0','#cbdca4','#b8ce90'):grad(x+10,y+1,x+53,y+50,'#ffe5c3','#ffedda','#f4d9bd'),grad(x+8,y+4,x+w-22,y+51,'#ffffff','#ffffee9e','#ffd8a713'),2)
  c.save();c.clip();grain(x,y,w,55,.038);c.restore()
  rect(x+5,y+3,w-10,50,11,null,grad(x+9,y,x+w*.33,y+23,'#fffdeb','#fffeee00'),2)
  group(x+w/2,y+28,()=>{
   shadow('#fffae2',1.2,0,1.4);icon();off()
  })
 }
 function transport(){
  ctlKey(1372,92,true,S.playing,()=>{
   const col=grad(-9,-8,10,13,'#19351d','#29452d')
   if(S.playing){for(const i of [-11,4])rect(i,-12,7,24,2,col,'#122e18',.8)}
   else{c.beginPath();c.moveTo(-8,-12);c.lineTo(12,0);c.lineTo(-8,12);c.closePath();fill(col);off();stroke('#173421',1.6)}
  })
  ctlKey(1492,97,false,S.loop,()=>{
   const color=S.loop?'#1e3529':'#a77c54'
   for(let k=0;k<2;k++)group(0,0,()=>{
    c.beginPath();c.moveTo(-18,0);c.bezierCurveTo(-18,-9,-12,-11,-5,-11);c.lineTo(10.5,-11);stroke(color,4.5);off()
    poly([8.5,-18,19,-11,8.5,-4],color)
   },k*P)
  })
 }
 function record(){
  // Molded outer boss, recessed seat, and a separate moving cap.
  const x=1480,d=S.recording?6:0,y=454+d
  ctlOval(x+11,474,100,97,grad(1424,540,1574,490,'#6e331909','#7138165a','#733c1e49'))
  shadow('#63321576',9,7,7)
  ctlOval(x+1,467,100,99,'#955f32');off()
  ctlOval(x,466,100.4,100.3,grad(1381,453,1577,509,'#ffdaac','#e8af76','#c79059','#986333'),'#ba8957',1.1)
  ctlOval(x-3,457,97,95,grad(1401,392,1529,551,'#ffedcf','#f5c394','#ffe3bd','#e0af7f'),grad(1396,407,1562,506,'#fff9df','#ffebd4','#f8ce9d'),1.8)
  ctlOval(x,461,90.5,86.8,grad(1441,383,1527,540,'#c98d52','#ffc98c','#fff5d8'))
  ctlOval(x,459,85,83,grad(1429,397,1530,524,'#8c471b','#aa622d','#ffe7c3'))
  if(S.recording)shadow('#ff532c',13*S.glow)
  ctlOval(x,459,80,81,'#46170b','#773017',1.4);off()
  ctlOval(x,459,78,79,grad(1406,455,1555,455,'#b94419','#b64120','#90240c','#75230b'))
  ctlOval(x-1,y+1,77,75,grad(1413,y-60,1540,y+60,'#fff1b3','#f88a4e','#c8401e','#942812'))
  const face=ctlRad(x-28,y-24,105,'#e86b41','#e45d32','#d04e27','#bc3a17')
  ctlOval(x,y,75.6,73.6,face,grad(1431,y-58,1536,y+50,'#ffc287','#eb6734','#ae3416'),1.65)
  c.save();c.clip()
  grain(1403,y-75,154,150,.095)
  ctlOval(x,y,75,73,ctlRad(1484,y+5,85,'#c8370e00','#ff9b4800','#ffab6700','#ffddb132'))
  c.restore()
  c.beginPath();c.ellipse(x,y,74,72,0,-2.86,-1.2);stroke(grad(1418,y-32,1511,y-74,'#ffe0ae05','#fff1c7c7','#ffc38d00'),2.5)
  c.beginPath();c.ellipse(x,y,74.5,72.3,0,-2.95,-1.91);stroke(grad(1407,y-15,1451,y-64,'#fffcc100','#fff7c9b8','#ffdbb400'),1.55)
  shadow('#7220059c',2,1.4,2)
  if(S.recording){
   rect(x-19,y-19,38,38,5,'#fff3da','#912b10',.8)
  }else{
   label('录制',x+.4,y+1.4,43,'#a23113');off()
   label('录制',x,y-.5,43,'#ffe1b1')
   label('录制',x,y-1.25,43,v(y-23,44,'#fff3ce','#ffe4bb'))
  }
  off()
 }

 function pointer(){
   const x=511+S.pos*51
   rect(x-12,192,24,310,1,grad(x-12,0,x+12,0,'#fff0','#f9ffff4d','#fff0'))
   shadow('#f7ffffe0',10*S.glow)
   rect(x-1.7,191,3.4,312,1,'#fffdf5');rect(x-9,187.5,18,5,1,'#fffdf5');off()
 }
 function clef(){
  group(471,231,()=>{
   shadow('#000e0b',3,1,2)
   c.beginPath();c.moveTo(0,13);c.bezierCurveTo(-17,11,-16,-1,-7,-8)
   c.bezierCurveTo(0,-14,13,-22,5,-29)
   c.bezierCurveTo(2,-32,-3,-26,-3,-21)
   c.bezierCurveTo(-4,-9,7,12,4,22)
   c.bezierCurveTo(2,29,-9,27,-9,21)
   stroke('#fefaf2',2.2);off()
   c.beginPath();c.moveTo(-2,8)
   c.bezierCurveTo(-11,2,0,-7,7,-1);c.bezierCurveTo(16,8,3,18,-8,11)
   c.bezierCurveTo(-16,6,-14,-4,-4,-11);c.bezierCurveTo(2,-16,8,-21,5,-27)
   stroke('#fff8ed',3.2);dot(-8,21,3.3,'#f6eee2')
  },-.03,.96)
 }
 function screen(){
  const x=511,y=195,h=77,w=816
  rect(370,141,961,380,26,v(141,380,'#194445','#0b302f','#0b332e','#0b2b29','#0d2e2c'),'#083433',2)
  c.save();rect(370,141,961,380,26);c.clip()
  rect(370,141,961,380,0,grad(370,0,1331,0,'#000d133b','#00000000','#18363008','#00000000','#0016164d'))
  rect(370,141,961,56,0,v(141,56,'#00131169','#123c3b37','#14353322'))
  rect(370,141,961,380,0,grad(443,141,1054,525,'#80e9d906','#00000000','#ffffff04','#00000000'))
  grain(370,141,961,380,.036)
  c.restore()
  rect(387,152,114,31,16,'#031619','#9db5ab',1.1)
  label('伴奏 '+S.slots.length+'/3',444,169,19,'#fff0d9')
  rect(376,195,953,308,9,null,'#699791a1',1.3)
  for(let k=0;k<16;k++){
   const xx=x+k*51
   line([xx,y,xx,y+h*4],k%4?'#010e0eaf':'#060f13e6',k%4?1.5:4)
   if(k%4)line([xx+1,y,xx+1,y+h*4],'#70b6b41a',1)
   if(S.viz!=='wave'&&!(k%4)){
    label(k+1,xx+26,179.5,21,'#000f10')
    label(k+1,xx+26,178,21,'#f8fbf2')
   }
  }
  for(let row=1;row<4;row++){
   let yy=y+h*row
   line([377,yy-1,1328,yy-1],'#020e12',1.7)
   line([377,yy,1328,yy],'#73b3a88f',1.25)
  }
  clef()
  shadow('#000d0c',4,1,3)
  c.beginPath();c.arc(417,222,9,Math.PI,2*Math.PI)
  stroke('#b9a297',4);off()
  c.beginPath();c.arc(416.5,221.5,9,Math.PI,2*Math.PI)
  stroke('#fff1e6',2.2)
  rect(406,221,3,8,1,'#e6c6c3');rect(425,221,3,8,1,'#e6c6c3')
  shadow('#000808',4,0,3);rect(403,225,28,21,4,v(225,21,'#fff7f1','#d0b4b7','#ae908c'),'#342327',1.3);off()
  rect(404,226,26,18,3,null,'#fff3e4ba',1)
  dot(417,232,3.2,'#0b181a');rect(415.2,233,3.6,7,1,'#071014')
  for(let j=0;j<16;j++)if(tune[j]!=null){
    const b=y+56-(tune[j]-69)*3.25
    if(S.glow)shadow('#fffaedbb',9*S.glow)
    rect(x+5+51*j,b,42,8.5,3.4,'#fffbed','#fffffa',.7);off()
  }
  const valid=S.hover>=0&&!S.slots.includes(S.hover)&&S.slots.length<3
  for(let row=0;row<3;row++){
   const cy=y+(row+1)*h,preview=row===S.slots.length&&valid,idx=preview?S.hover:S.slots[row]
   if(idx===undefined){
    label('+',445,cy+38,32,'#92b9b2')
    c.setLineDash([8,8]);rect(x+12,cy+12,w-24,h-24,8,null,'#76a4989c',1.4);c.setLineDash([]);continue
   }
   const color=idx===2?S.accent:voices[idx].line
   if(preview){
    const top=cy+1, height=h-2
    rect(379,top,948,height,16,'#0b0615bb')
    rect(379,top,948,height,16,v(top,height,color+'48',color+'15',color+'26'))
    if(S.glow)shadow(color,9*S.glow)
    rect(379,top,948,height,16,null,color,3.1);off()
    rect(380,top+1,946,height-2,15,null,'#ffedffab',1)
   }
   const [iw,ih]=[[61,51],[87,62],[88,55],[87,54],[67,57]][idx]
   shadow('#000b12',4,2,4);instrument(idx,444,cy+38,iw,ih);off()
   blocks(idx,x,cy,w,h,preview)
  }
  for(let j=0;j<4;j++){
   const xx=x+j*204
   line([xx,196,xx,501],j?'#e8fff6b8':'#eafff5df',j?1.8:2.3)
  }
  c.save();rect(370,141,961,380,26);c.clip()
  poly([844,140,1128,140,1300,314,1016,314],v(140,174,'#e9ffff16','#e9ffff04','#e9ffff00'))
  rect(381,140,937,4,1,grad(381,0,1318,0,'#ffffff00','#ffffff21','#cefdfd39','#fff6eb11','#ffffff00'))
  group(969,142,()=>{c.scale(1,.112);dot(0,0,116,radial(0,0,116,'#ffffff7f','#dcfbff2b','#acffff00'))})
  rect(891,141,170,2,1,grad(891,0,1061,0,'#dffeff00','#ffffffcf','#dffeff00'))
  c.restore()
  if(part!=='deskBase')meterStrip()
 }
 function meterStrip(){
  if(S.viz==='wave')wave()
  if(S.recording){rect(889,155,175,26,10,'#b82c1d');label('录制中',977,169,17,'white')}
 }
 function cards(only=-1){
  const sel=S.hover>=0&&!S.slots.includes(S.hover)&&S.slots.length<3?S.hover:-1
  for(let i=0;i<5;i++)if(only<0||only===i)socket(i,tracks[i],745,i===sel)
  for(let i=0;i<5;i++)if(i!==sel&&(only<0||only===i))card(i,tracks[i],745,S.slots.includes(i)?'live':'idle',S.rare[i])
  if(sel>=0&&(only<0||sel===only)){
    const x=tracks[sel],y=745-S.lift,cc=sel===2?S.accent:voices[sel].line
    card(sel,x,y,'picked',S.rare[sel])
    if(S.glow)shadow(cc,14*S.glow)
    const top=Math.max(504,y-184)
    poly([x-22,top+21,x-5,top,x+12,top+21],v(top,21,'#fff7ff',cc));stroke('#fff7ff',1.6);off()
  }
 }
 function hand(){
  rect(0,0,W,H,v(0,H,'#073f3e','#176f67'))
  label('乐句卡匣',80,74,42,'#fff3d4','left')
  label('普通  /  稀有  /  典藏',1585,76,23,'#d4f7da','right')
  for(let i=0;i<5;i++){
    const x=225+i*305
    group(x,321,()=>card(i,0,0,i<2?'live':'idle',i===2?2:i===3?1:0),0,1.23)
    label(voices[i].instrument,x,547,23,'#fff5d9')
  }
  line([85,598,1587,598],'#89ded079',2)
  const texts=['未使用','准备接入','已加入','不可选','卡背']
  for(let i=0;i<5;i++){
    const x=225+i*305
    group(x,746,()=>i===4?group(-163,-747,deck):card(2,0,0,['idle','picked','live','disabled'][i]),0,.75)
    label(texts[i],x,892,20,'#fff6e4')
  }
 }
 function summary(menu){
  texture(S.night?'city':'coast',0,0,W,H,'cover')
  rect(0,0,W,H,0,grad(0,200,1190,600,'#002a35e6','#092f395a','#00181804'))
  if(menu){
    label('SIDE A     /     COASTLINE',100,190,24,'#ffedbb','left')
    label('海岸录音室',91,303,94,'#fffcea','left')
    label('给一段旅程，录一张唱片。',102,405,31,'#ffedce','left')
    plastic(103,549,322,87,23,'#ffcf74','#ff9552','#ac4a2b')
    label('开始编曲',264,593,35,'#572509')
    plastic(103,676,322,76,22,'#ffffec','#fbe8c9','#cb926a')
    label(S.night?'切换晴昼':'切换雨夜',264,715,28)
  }else{
   shadow('#10312c88',32,10,20);dot(619,461,302,'#101519');off()
   for(let r=117;r<295;r+=4)dot(619,461,r,null,r%5?'#ffffff14':'#ffffff44',1)
   dot(619,461,113,'#ff7941');dot(619,461,15,'#262322')
   group(384,460,()=>{shadow('#001310c9',23,8,15);rect(-278,-278,556,556,3,'#fff3d9');off()
    texture(S.cover,-266,-266,532,532,'cover');rect(-266,155,532,111,0,'#fff3d9');label(S.title,-237,212,47,ink,'left');label('SIDE A',230,215,21,ink,'right')},-.07)
   rect(948,129,607,680,33,'#fff3db','#fffbe9',5)
   label('录制完成',1251,227,57)
   label(S.title+'    /    '+presets[S.section-1],1251,304,28)
   for(let i=0;i<5;i++){rect(1010+i*99,375,86,16,8,i<S.done?'#eb7a36':'#dbc7ae')}
   label('第 '+S.section+' 段    ·    '+S.slots.length+' 条伴奏轨',1251,452,26)
   S.slots.forEach((i,k)=>texture(voices[i].id,1058+k*140,495,117,95))
   plastic(1036,655,430,82,21,'#d0f5bb','#87cea5','#4e9372')
   label(S.section===5?'返回录音台':'继续编曲',1251,696,31)
  }
 }
 function fx(i,x,y){
  let color=['#67ceb7','#a797ef','#ffb34a','#fd815f'][i]
  group(x,y,()=>{
   plastic(-145,-192,290,378,32,'#fff5d1',color,'#583925',S.selectedFx.includes(i))
   label(['延迟','混响','压缩','失真'][i],0,-137,38,'#1f3030')
   for(const u of [-74,0,74]){
    dot(u,-62,29,'#28292c','#ffe2c5',2);dot(u,-66,25,'#48504d')
    group(u,-66,()=>line([0,-11,0,-21],'#fff3cf',4),u*.015+i*.4)
   }
   rect(-114,-10,228,61,9,'#112d36')
   const a=[]
   for(let k=0;k<210;k++)a.push(k-105,20+Math.sin(k*.14)*[19*(1-(k%70)/70),16*Math.cos(k*.04),10,19*Math.sign(Math.sin(k*.14))][i])
   line(a,color,3)
   led(0,80,8,S.selectedFx.includes(i))
   dot(0,132,32,'#676963','#fffde7',3);dot(0,128,25,v(105,44,'#fffde4','#969893','#eeebe7'))
  })
 }
 function rack(){
  rect(0,0,W,H,0,v(0,H,'#f9e7c1','#e9bc8e'))
  label('效果器机架',88,99,49,ink,'left')
  label('点选踏板切换指示灯',1585,101,23,ink,'right')
  rect(56,222,1560,489,55,'#194542','#fff0d3',6)
  for(let i=0;i<4;i++){
    const x=252+i*388
    line([x-174,464,x+177,464],'#0e2527',16)
    fx(i,x,463)
    label(S.selectedFx.includes(i)?'已启用':'旁通',x,780,25)
  }
  plastic(665,839,342,65,17,'#d7f3bf','#9fd7b1','#196450');label('返回录音台',836,872,24)
 }
 function wave(){
  const z=S.wave||Array.from({length:640},(_,i)=>Math.sin(i*.29)*Math.cos(i*.054)*.8)
  const q=[]
  for(let i=0;i<z.length;i++)q.push(530+788*i/z.length,170+z[i]*15)
  line(q,'#8af8c9',2)
 }
 function dialog(){
  rect(535,265,602,363,30,'#fff0ce','#e3a96a',4);label('伴奏轨已满',836,354,37)
  label('先取下一张已勾选的卡匣，再加入新乐句。',836,426,23)
  plastic(722,502,228,67,19,'#c9edbe','#8ccc9e','#478264');label('知道了',836,536,26)
 }
 const parts={singleCard:()=>cards(id),singleKey:()=>segment(id,stages[id],96,id+1===S.section,id<S.done&&id+1!==S.section),shell:()=>c.drawImage(art.shell,0,0,W,H),screen,pointer,ticket,knob,vu,transport,record,deck,cassette,cards,hand,rack,
  menu:()=>summary(true),result:()=>summary(false),fx:()=>fx(id,180,220),dialog,
  controls:()=>{knob();vu();transport();record()},sections:()=>stages.forEach((x,i)=>segment(i,x,96,i+1===S.section,i<S.done&&i+1!==S.section)),
  button:()=>segment(id,100,50,id===2,id<2),check:()=>mark(30,30),lamp:()=>led(18,18,10,true),badge:()=>{star(36,36,32,'#934e00');star(36,35,29,'#ffc12f')},
  card:()=>card(id,145,186,S.variant||'idle',S.rare[id]),wave,tag:()=>{rect(7,7,210,52,19,'#153932');label('伴奏 2/3',112,33,22,'#fff2d2')},
  progress:()=>{for(let i=0;i<5;i++)rect(10+103*i,10,91,20,8,i<3?'#ff9145':'#cab79e')},
  note:()=>blocks(id,10,10,816,72,!!S.pending),hint:()=>{rect(8,6,346,67,16,'#153932');label('点击卡匣加入伴奏',181,40,24,'#fff7db');poly([168,71,181,85,194,71],'#153932')},
  slider:()=>{rect(10,20,350,12,6,'#9b7449');rect(10,20,220,12,6,'#8bcca7');dot(230,26,21,'#fff4cf','#705534',2)}
 }
 c.save();c.lineJoin='round';c.lineCap='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 if(part==='deskBase'){
  for(const key of ['shell','sections','ticket','screen','controls','deck','cards']){
   if(S.hide?.includes(key))continue
   if(key==='controls'){knob();transport();record()}
   else parts[key]()
  }
 }else if(part==='deskMotion'){
  if(!S.hide?.includes('screen'))meterStrip()
  if(!S.hide?.includes('pointer'))pointer()
  if(!S.hide?.includes('controls'))vu()
  if(!S.hide?.includes('cassette'))cassette()
  if(S.popup){rect(0,0,W,H,0,'#05282085');dialog()}
 }else if(part==='full'){
  if(S.page==='desk'){
    for(const key of ['shell','sections','ticket','screen','pointer','controls','deck','cassette','cards'])if(!S.hide?.includes(key))parts[key]()
    if(S.popup){rect(0,0,W,H,0,'#05282085');dialog()}
  }else parts[S.page]()
 }else parts[part]()
 c.restore()
}
const clip={singleCard:[0,0,W,H],singleKey:[0,0,W,H],full:[0,0,W,H],menu:[0,0,W,H],rack:[0,0,W,H],hand:[0,0,W,H],result:[0,0,W,H],shell:[0,0,W,H],ticket:[78,137,271,420],screen:[358,129,987,405],pointer:[486,170,866,356],sections:[385,46,945,94],controls:[1348,42,271,540],knob:[1354,36,264,165],record:[1367,350,228,226],vu:[1359,180,250,111],transport:[1359,281,251,94],cassette:[1393,631,233,191],deck:[44,605,239,288],cards:[265,481,1148,450],card:[0,0,290,372],fx:[0,0,360,440],button:[0,0,200,100],check:[0,0,60,60],lamp:[0,0,36,36],badge:[0,0,72,72],note:[0,0,840,96],dialog:[520,250,632,400],tag:[0,0,225,66],slider:[0,0,370,52],progress:[0,0,528,40],hint:[0,0,362,90],wave:[510,140,820,60]}
function render(canvas,art,state,part='full',id=0){
 const [x,y,w,h]=clip[part],c=canvas.getContext('2d')
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
 c.scale(canvas.width/w,canvas.height/h);c.translate(-x,-y);paint(c,art,state,part,id)
}
// Only the glass, tape and moving needle need refreshing with each audio tick.
const layers=new WeakMap()
function renderLive(canvas,art,state){
 if(state.page!=='desk'||!state.playing){render(canvas,art,state);return}
 const {pos,time,wave,...fixed}=state
 const key=JSON.stringify(fixed)
 let base=layers.get(canvas)
 if(!base||base.key!==key){
  const plate=document.createElement('canvas')
  plate.width=canvas.width;plate.height=canvas.height
  const brush=plate.getContext('2d')
  brush.scale(plate.width/W,plate.height/H)
  paint(brush,art,state,'deskBase')
  base={key,plate}
  layers.set(canvas,base)
 }
 const ctx=canvas.getContext('2d')
 ctx.setTransform(1,0,0,1,0,0)
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.drawImage(base.plate,0,0)
 ctx.scale(canvas.width/W,canvas.height/H)
 paint(ctx,art,state,'deskMotion')
}
global.Coast={W,H,clip,tracks,stages,voices,presets,tune,offset,initial,render,renderLive}
})(globalThis);
