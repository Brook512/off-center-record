const {chromium}=require('playwright-core'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('url')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio','--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:1640,height:960},acceptDownloads:true})
 p.on('pageerror',e=>console.log('pageerror',String(e)))
 p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log(m.type(),m.text().slice(0,450))})
 await p.goto(pathToFileURL(path.resolve('index.html')).href)
 await p.locator('#loader').waitFor({state:'hidden',timeout:20000})
 const save=async n=>{await p.screenshot({path:'../checks/3d-'+n+'.png',timeout:35000})}
 await save('lab')
 const download=p.waitForEvent('download',{timeout:40000})
 await p.click('#export');await (await download).saveAs('preview.png')
 console.log('exported')
 await p.click('button[data-tab=material]')
 await p.click('[data-view=desk]')
 await save('materials')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
