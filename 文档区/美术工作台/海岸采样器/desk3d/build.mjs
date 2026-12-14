import {build} from '../viewer/build.mjs'
import {pack} from '../viewer/pack.mjs'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
if(process.argv.includes('--pack')){
 const base=new URL('./data/',import.meta.url)
 mkdirSync(base,{recursive:true})
 let text=''
 pack('sampler',readFileSync(new URL('./parts.glb',import.meta.url)),t=>text+=t)
 writeFileSync(new URL('sampler.js',base),text)
}
if(!process.argv.includes('--data-only'))await build('../desk3d/main.mjs','../desk3d/desk.js',{banner:{js:'/*! Three.js r180 • MIT • see ../viewer/THREE-LICENSE.txt */'}})
