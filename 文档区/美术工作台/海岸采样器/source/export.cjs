const fs=require('fs'),path=require('path'),{createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'..'));
require('./paint.js');
const D=global.Coast, A={},group=[],paths=['shell','highway','coast','city',...D.voices.map(v=>v.id)];
async function build(){
 const preload={};
 for(let k of paths){
  const data=fs.readFileSync('art/'+k+'.png')
  preload[k]='data:image/png;base64,'+data.toString('base64');A[k]=await loadImage(data)
 }
 fs.writeFileSync('source/textures.js','window.CoastTextures='+JSON.stringify(preload)+';');
 fs.mkdirSync('slices',{recursive:true});fs.mkdirSync('frames',{recursive:true})
 function take(name,key='full',changes={},n=0){
  const [x,y,w,h]=D.clip[key],big=w===D.W
  const canvas=createCanvas(big?1920:Math.round(w*2),big?1080:Math.round(h*2));
  D.render(canvas,A,{...D.initial(),...changes},key,n);
  const file=(big?'frames/':'slices/')+name+'.png',png=canvas.toBuffer('image/png');
  fs.writeFileSync(file,png)
  group.push({file,width:canvas.width,height:canvas.height,key,n,designRect:[x,y,w,h]})
 }
 take('01-console');take('02-playing','full',{playing:true,hover:-1,slots:[0,1,2],pos:8.38})
 take('03-menu','menu');take('04-menu-night','menu',{night:true});take('05-cartridges','hand');take('06-pedals','rack',{selectedFx:[0,1]});take('07-album','result',{slots:[0,1,2],section:5,done:5});take('08-limit','full',{slots:[0,1,2],hover:-1,popup:true})
 for(let k of ['shell','sections','ticket','screen','pointer','controls','deck','cassette','cards'])take(k,k)
 for(let k of ['knob','record','vu','transport','button','lamp','check','badge','dialog','slider','tag','progress','hint','wave'])take(k,k)
 take('record-stop','record',{recording:true});take('pause','transport',{playing:true});take('empty-lanes','screen',{slots:[],hover:-1})
 for(let i=0;i<5;i++){
   const id=D.voices[i].id
   for(let variant of ['idle','picked','live','disabled','rare','special']){
    const rare=[0,0,0,0,0];rare[i]=variant==='special'?2:variant==='rare'?1:0
    take(id+'-'+variant,'card',{variant,rare},i)
   }
   take(id+'-pattern','note',{},i);take(id+'-pending','note',{pending:true},i)
 }
 ;['delay','reverb','compression','distortion'].forEach((v,i)=>take(v,'fx',{selectedFx:[i]},i))
 fs.writeFileSync('guide/layout.json',JSON.stringify({viewport:[1920,1080],design:[D.W,D.H],tracks:D.tracks,stages:D.stages,voice:D.voices,melody:D.tune,components:group},null,2))
 fs.writeFileSync('source/catalog.js','window.CoastFiles='+JSON.stringify(group))
 console.log('exports',group.length)
}
build().catch(e=>{console.error(e);process.exitCode=1})
