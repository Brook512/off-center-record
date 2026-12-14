const {createCanvas,ImageData,loadImage}=require('@napi-rs/canvas')
const psd=require('ag-psd'),fs=require('fs'),path=require('path')
process.chdir(path.join(__dirname,'..'))
require('./paint.js')
const G=Coast
psd.initializeCanvas(createCanvas,(w,h)=>new ImageData(w,h))
async function run(){
 const A={},parts=[],width=1920,height=1080,s=G.initial(),mix=createCanvas(width,height),svg=[]
 for(const id of ['shell','coast','city','highway',...G.voices.map(v=>v.id)])A[id]=await loadImage('art/'+id+'.png')
 function add(name,key,n=0){
  const [x,y,w,h]=G.clip[key]
  const l=Math.round(x*width/G.W),t=Math.round(y*height/G.H),rw=Math.round((x+w)*width/G.W)-l,rh=Math.round((y+h)*height/G.H)-t
  const el=createCanvas(rw,rh)
  G.render(el,A,s,key,n)
  mix.getContext('2d').drawImage(el,l,t)
  const pixels=el.getContext('2d').getImageData(0,0,rw,rh)
  let x0=rw,y0=rh,x1=0,y1=0
  for(let j=0;j<rh;j++)for(let i=0;i<rw;i++)if(pixels.data[(j*rw+i)*4+3]){x0=Math.min(i,x0);x1=Math.max(i,x1);y0=Math.min(j,y0);y1=Math.max(j,y1)}
  if(x1<=x0||y1<=y0)throw Error(name)
  const imageData=el.getContext('2d').getImageData(x0,y0,x1-x0+1,y1-y0+1)
  parts.push({name,left:l+x0,top:t+y0,imageData})
  svg.push('<g id="layer-'+(parts.length)+'-'+key+'-'+n+'"><title>'+name+'</title><image x="'+l+'" y="'+t+'" width="'+rw+'" height="'+rh+'" xlink:href="data:image/png;base64,'+el.toBuffer('image/png').toString('base64')+'"/></g>')
 }
 add('底板 · 空卡槽','shell')
 G.stages.forEach((x,i)=>add('按键 · '+(i+1),'singleKey',i))
 for(const [k,t] of Object.entries({ticket:'委托插画与纸签',screen:'音轨 / 不含指针',pointer:'播放头',record:'录制键',transport:'试听与循环',vu:'音量表',knob:'音量旋钮',deck:'卡背',cassette:'磁带'}))add(t,k)
 for(let i of [0,1,3,4,2])add('卡匣 · '+G.voices[i].title,'singleCard',i)
 const buf=psd.writePsdBuffer({width,height,children:parts,imageData:mix.getContext('2d').getImageData(0,0,width,height)})
 fs.writeFileSync('guide/console.psd',buf)
 const back=psd.readPsd(buf,{useImageData:true})
 if(back.children.length!==parts.length||back.width!==1920||back.height!==1080)throw Error('invalid PSD')
 console.log('PSD verified', back.children.length,buf.length)
 fs.writeFileSync('guide/console-layers.svg','<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="1080" viewBox="0 0 1920 1080">'+svg.join('\n')+'</svg>')
}
run().catch(e=>{console.error(e);process.exitCode=1})

