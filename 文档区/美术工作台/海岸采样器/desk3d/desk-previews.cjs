// Run after building desk.js. Export raw in-app WebGL frames and existing swatch PNGs.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {pathToFileURL}=require('node:url')
process.chdir(__dirname)

;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio','--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({viewport:{width:1920,height:1080}})
  p.setDefaultTimeout(50000)
  const errors=[],files=new Map(),hashes=new Set()
  p.on('pageerror',error=>errors.push(String(error)))
  p.on('console',m=>{if(m.type()==='error'&&!(m.text().includes('ERR_FILE_NOT_FOUND')&&m.location().url.includes('/desk-thumbs/')))errors.push(m.text().slice(0,500))})
  const $=q=>p.locator(q)
  const settle=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  const goto=file=>p.goto(pathToFileURL(path.resolve(file)).href)
  function stage(name,url,type){
   assert.ok(/^[a-z]+$/.test(name))
   const prefix='data:image/'+type+';base64,'
   assert.ok(url.startsWith(prefix),name)
   const bytes=Buffer.from(url.slice(prefix.length),'base64')
   if(type==='png'){
    assert.equal(bytes.toString('ascii',1,4),'PNG')
    assert.equal(bytes.readUInt32BE(16),130)
    assert.equal(bytes.readUInt32BE(20),130)
    assert.equal(bytes[25],6)
   }else{
    assert.equal(bytes.toString('ascii',8,12),'WEBP')
   }
   const hash=crypto.createHash('sha256').update(bytes).digest('hex')
   assert.ok(!hashes.has(hash),'Duplicate preview '+name)
   hashes.add(hash)
   files.set('desk-thumbs/'+name+'.'+type,bytes)
  }
  await goto('index.html')
  await $('#loader').waitFor({state:'hidden'})
  await $('[data-view=desk]').click()
  // Regeneration can start in any tab, including the simplified artist view.
  await $('[data-tab=light]').evaluate(button=>button.click())
  await settle()
  for(const [id,label] of [['day','午后'],['sunset','日落'],['cloud','阴天'],['night','深夜']]){
   await $('#light .lightSets').getByRole('button',{name:label,exact:true,includeHidden:true}).evaluate(button=>button.click())
   await settle()
   const frame=await $('#frame canvas').evaluate(canvas=>{
    if(canvas.width!==1920||canvas.height!==1080)throw Error('Expected native 1920 × 1080')
    return canvas.toDataURL('image/webp',.84)
   })
   stage(id,frame,'webp')
  }
  await goto('icons.html')
  await $('#b-swatches [data-recipe]').first().waitFor()
  await settle()
  const items=await $('#b-swatches [data-recipe]').evaluateAll(buttons=>buttons.map(b=>[b.dataset.recipe,b.querySelector('img').src]))
  assert.equal(items.length,16)
  for(const [id,url] of items)stage(id,url,'png')
  assert.deepEqual(errors,[])
  assert.equal(files.size,20)
  fs.mkdirSync('desk-thumbs',{recursive:true})
  for(const [file,bytes] of files){fs.writeFileSync(file,bytes);console.log(file,bytes.length)}
  console.log('Verified 4 native 1920 × 1080 scenes and 16 transparent 130 × 130 swatches.')
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
