// Build the complete WebGL desk for a single offline file. Run node build.mjs first.
const fs=require('node:fs'),path=require('node:path')
const destination=process.argv[2]
if(!destination)throw Error('Usage: node pixel-offline.cjs <output.html>')
const read=file=>fs.readFileSync(path.resolve(__dirname,file),'utf8')
function data(file){
 const type=path.extname(file).slice(1)
 return 'data:image/'+type+';base64,'+fs.readFileSync(path.resolve(__dirname,file)).toString('base64')
}
const offline={}
for(const dir of ['lights','desk-thumbs']){
 for(const f of fs.readdirSync(path.join(__dirname,dir))){
   if(!/\.(png|webp)$/.test(f))continue
   const key=dir+'/'+f;offline[key]=data(key)
 }
}
const model=read('data/sampler.js').trim()
if(!model.startsWith('globalThis.coastModel('))throw Error('Model payload format')
const init='globalThis.coastOffline='+JSON.stringify(offline)+';\n'+model.replace('globalThis.coastModel(', 'globalThis.coastOffline.model=Array(')
function script(code){return '<script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>'}
const html=read('index.html')
 .replace('<title>海岸采样器 · 3D 录音台</title>', '<title>海岸采样器 · 2.5D 像素录音台</title>')
 .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,file)=>'<style>'+read(file)+'</style>')
 .replace(/<a class="brand"[^>]+>(.*?)<\/a>/,'<div class="brand">$1</div>')
 .replace(/<footer>(.*?)<div>.*?<\/div><\/footer>/,'<footer>$1<span>像素着色 · 离线版</span></footer>')
 .replace('src="../guide/reference-v2.png"',()=> 'src="'+data('../guide/reference-v2.png')+'"')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>script((file==='desk.js'?init+'\n':'')+read(file)))
 .replace('</body>',()=>'<template id="three-license">'+read('../viewer/THREE-LICENSE.txt').replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template>\n</body>')
fs.writeFileSync(destination,html)
console.log(destination,fs.statSync(destination).size)
