// Run after building desk.js. Each WebP is a native, unmodified WebGL frame.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const path=require('node:path'),fs=require('node:fs'),crypto=require('node:crypto')
const {pathToFileURL}=require('node:url')
process.chdir(__dirname)

;(async()=>{
 const {looks}=await import('./light-presets.mjs')
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless:true,args:['--mute-audio','--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:1920,height:1080}})
  const errors=[],unique=new Set()
  page.on('pageerror',e=>errors.push(String(e)))
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,600))})
  page.setDefaultTimeout(50000)
  const $=q=>page.locator(q)
  const click=async q=>$(q).click()
  const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  fs.mkdirSync('lights',{recursive:true})
  await page.goto(pathToFileURL(path.resolve('icons.html')).href)
  await $('#b-instruments img').first().waitFor()
  await settle()
  if(await $('#a-pro').isVisible()&&await $('#a-pro').getAttribute('aria-pressed')!=='true')await click('#a-pro')
  await click('[data-pane=form]')
  await click('#b-every')
  await click('[data-obj=solo]')
  await click('[data-pane=rig]')
  for(const {id,params,back,contact} of looks){
   // Set every control before asking the renderer for one final light capture.
   await page.evaluate(values=>{
    for(const [key,value] of Object.entries(values)){
     const el=document.querySelector('#b-rig [data-rig="'+key+'"]')
     if(!el)throw Error('Missing control '+key)
     el.value=String(value)
     el.dispatchEvent(new Event('input',{bubbles:true}))
     if(el.value!==String(value))throw Error('Invalid value '+key+' '+el.value+' / '+value)
    }
    document.querySelector('#b-rig [data-rig=preset]').dispatchEvent(new Event('change',{bubbles:true}))
   },{...params,back,contact})
   await settle()
   for(let i=0;i<5;i++){
    const target='#b-instruments [data-id="'+i+'"]'
    await click(target)
    await click('[data-eye=angled]')
    await settle()
    assert.equal(await $(target).getAttribute('aria-pressed'),'true')
    assert.equal(await $('#b-rig [data-rig=preset]').inputValue(),id)
    assert.equal(await $('#b-pass').inputValue(),'pbr')
    assert.equal(await $('[data-rig=weight]').inputValue(),'1')
    const src=await $('#b-canvas').evaluate(canvas=>{
      if(canvas.width!==1920||canvas.height!==1080)throw Error('Wrong render size')
      return canvas.toDataURL('image/webp',.76)
    })
    assert.match(src,/^data:image\/webp;base64,/)
    const buffer=Buffer.from(src.split(',')[1],'base64')
    assert.equal(buffer.toString('ascii',8,12),'WEBP')
    const hash=crypto.createHash('sha256').update(buffer).digest('hex')
    assert.ok(!unique.has(hash),'Duplicate frame')
    unique.add(hash)
    const asset='lights/'+i+'-'+id+'.webp'
    fs.writeFileSync(asset,buffer)
    console.log(asset,buffer.length)
   }
  }
  assert.equal(unique.size,20)
  assert.deepEqual(errors,[])
  console.log('Verified 20 unique 1920 x 1080 WebGL frames')
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
