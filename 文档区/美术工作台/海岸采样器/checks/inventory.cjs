// Node.js 22. Verify this pack without consulting the parent project.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict'),crypto=require('node:crypto')
process.chdir(path.join(__dirname,'..'))
const all=fs.readdirSync('.',{recursive:true}).map(f=>f.replaceAll('\\','/')).filter(f=>!f.split('/').some(p=>p==='node_modules'||p.startsWith('.'))&&fs.statSync(f).isFile()).sort()
const read=f=>fs.readFileSync(f,'utf8')
let links=0
for(const f of all.filter(f=>f.endsWith('.html')||f.endsWith('.md'))){
 const re=f.endsWith('.html')?/(?:href|src)="([^"]+)"/g:/\]\(([^)]+)\)/g
 for(const [,v] of read(f).matchAll(re)){
  if(/^(?:https?:|data:|#)/.test(v)||v==='../游戏流程与参考图.html')continue
  const file=path.join(path.dirname(f),decodeURI(v.split(/[?#]/)[0]))
  assert(fs.existsSync(file),f+' → '+file)
  links++
 }
}
const layout=JSON.parse(read('guide/layout.json'))
function dims(f){
 const b=fs.readFileSync(f)
 assert.equal(b.toString('ascii',1,4),'PNG',f)
 return [b.readUInt32BE(16),b.readUInt32BE(20)]
}
assert.equal(new Set(layout.components.map(x=>x.file)).size,78)
for(const c of layout.components){
 assert.deepEqual(dims(c.file),[c.width,c.height],c.file)
 if(c.file.startsWith('frames/'))assert.deepEqual([c.width,c.height],[1920,1080])
}
for(const f of ['guide/console-v1.png','studio/preview.png','studio/detail.png','instruments/preview.png','models/preview.png','checks/top.png'])assert.deepEqual(dims(f),[1920,1080],f)
for(const v of layout.voice) assert.equal(fs.readFileSync('art/'+v.id+'.png')[25],6)
const psd=fs.readFileSync('guide/console.psd')
assert.equal(psd.toString('ascii',0,4),'8BPS')
assert.deepEqual([psd.readUInt32BE(18),psd.readUInt32BE(14)],[1920,1080])
assert.equal(read('guide/console-layers.svg').match(/<g id="layer-/g).length,20)
assert.equal(read('guide/compare.html').match(/data-src="/g).length,2)
assert.deepEqual(dims('guide/reference-v2.png'),[1672,941])
assert(!fs.readFileSync('guide/console-v1.png').equals(fs.readFileSync('frames/01-console.png')))
assert.equal(read('guide/index.html').match(/class="item"/g).length,15)
assert.equal(all.filter(f=>f.startsWith('guide/icons/')&&f.endsWith('.svg')).length,12)
assert.equal(all.filter(f=>f.endsWith('.blend')).length,3)
const models=all.filter(f=>f.endsWith('.glb'))
assert.equal(models.length,14)
assert.deepEqual(dims('desk3d/preview.png'),[1920,1080])
for(const file of ['desk3d/trumpet.png','desk3d/keys.png','desk3d/studio-desk.png','checks/booth.png'])assert.deepEqual(dims(file),[1920,1080])
assert.deepEqual(dims('desk3d/icons-512.png'),[2560,512])
assert.equal(fs.readFileSync('desk3d/icons-512.png')[25],6)
const demo=JSON.parse(read('desk3d/studio.json'))
assert.equal(demo.icons.pics.length,5)
assert.equal(Object.keys(demo.materials).length,191)
assert.deepEqual(JSON.parse(read('checks/booth-report.json')).errors,[])
assert.deepEqual(JSON.parse(read('checks/artist-report.json')).errors,[])
assert.deepEqual(JSON.parse(read('checks/desk-artist-report.json')).errors,[])
for(const label of ['desk','split','custom'])assert.deepEqual(dims('checks/3d-artist-'+label+'.png'),[1920,1080])
assert.deepEqual(dims('desk3d/desk-finish.png'),[1920,1080])
assert.equal(Object.keys(JSON.parse(read('desk3d/desk-finish.json')).materials).length,3)
const photos=all.filter(f=>f.startsWith('desk3d/desk-thumbs/'))
assert.equal(photos.filter(f=>f.endsWith('.webp')).length,4)
assert.equal(photos.filter(f=>f.endsWith('.png')).length,16)
for(const f of photos.filter(f=>f.endsWith('.png')))assert.deepEqual(dims(f),[130,130])
for(const label of ['artist','artist-compare','artist-keys'])assert.deepEqual(dims('checks/'+label+'.png'),[1920,1080])
const lights=all.filter(f=>/^desk3d\/lights\/[0-4]-(soft|strip|sunset|neon)\.webp$/.test(f))
assert.equal(lights.length,20)
assert.equal(new Set(lights.map(f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'))).size,20)
assert.deepEqual(JSON.parse(read('checks/3d-report.json')).errors,[])
for(const f of models){
 const b=fs.readFileSync(f)
 assert.equal(b.toString('ascii',0,4),'glTF')
 assert.equal(b.readUInt32LE(4),2)
 assert.equal(b.readUInt32LE(8),b.length)
 const json=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 assert(json.meshes.length>0)
 if(f==='desk3d/parts.glb'){
   assert.equal(json.meshes.length,649)
   assert.equal(new Set(json.nodes.filter(n=>n.mesh!==undefined).map(n=>n.extras?.part)).size,649)
   const left=json.nodes.find(n=>n.name==='Tape_L');assert(!left.children.some(i=>json.nodes[i].name.startsWith('Reel seat')))
 }
 assert(!(json.images||[]).some(img=>img.uri&&!img.uri.startsWith('data:')),f)
}
assert.deepEqual(JSON.parse(read('checks/report.json')).errors,[])
const list=all.filter(f=>f!=='guide/manifest.json').map(file=>{
 const buf=fs.readFileSync(file)
 return {file,bytes:buf.length,sha256:crypto.createHash('sha256').update(buf).digest('hex')}
})
fs.writeFileSync('guide/manifest.json',JSON.stringify(list,null,2)+'\n')
console.log({links,models:models.length,components:layout.components.length,hashed:list.length})
