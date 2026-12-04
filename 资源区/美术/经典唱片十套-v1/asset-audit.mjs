import {readFile,writeFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT=dirname(fileURLToPath(import.meta.url));
const SLUGS=['canon-in-d','fur-elise','turkish-march','sugar-plum','nocturne-op9-2','clair-de-lune','spring','the-swan','blue-danube','the-entertainer'];
const PNG_SIGNATURE=Buffer.from([137,80,78,71,13,10,26,10]);

function inspectPng(buffer) {
  if(buffer.length<33||!buffer.subarray(0,8).equals(PNG_SIGNATURE)||buffer.toString('ascii',12,16)!=='IHDR') throw new Error('File is not a PNG with an IHDR header');
  if(buffer.readUInt32BE(8)!==13) throw new Error('Invalid PNG IHDR length');
  const width=buffer.readUInt32BE(16),height=buffer.readUInt32BE(20),bitDepth=buffer[24],colorType=buffer[25];
  if(width===0||height===0) throw new Error('Invalid zero-sized PNG');
  let offset=8,hasTransparencyChunk=false,hasEnd=false;
  while(offset+12<=buffer.length){
    const length=buffer.readUInt32BE(offset),type=buffer.toString('ascii',offset+4,offset+8);
    if(offset+length+12>buffer.length) throw new Error(`Truncated PNG chunk ${type}`);
    if(type==='tRNS') hasTransparencyChunk=true;
    if(type==='IEND'){hasEnd=true;break;}
    offset+=length+12;
  }
  if(!hasEnd) throw new Error('PNG is missing its IEND chunk');
  return {width,height,bitDepth,colorType,alphaChannel:[4,6].includes(colorType),hasTransparencyChunk,transparencyCapable:[4,6].includes(colorType)||hasTransparencyChunk,alphaInspection:'PNG color type and tRNS metadata only; transparent pixels are not decoded or asserted'};
}

async function exists(path) {
  try {return (await stat(path)).isFile();} catch(error){if(error.code==='ENOENT')return false;throw error;}
}

async function auditAsset(slug,kind) {
  const expectedFilename=kind==='cover'?'cover.png':kind==='scene'?'scene.png':'cards.png';
  const preferred=join(ROOT,slug,expectedFilename);
  const draft=join(ROOT,slug,'scene-draft.png');
  const filename=await exists(preferred)?expectedFilename:kind==='scene'&&await exists(draft)?'scene-draft.png':expectedFilename;
  const path=join(ROOT,slug,filename);
  const result={kind,filename,expectedFilename,relativePath:`${slug}/${filename}`,exists:await exists(path),isDraft:filename==='scene-draft.png',warnings:[]};
  if(!result.exists){result.status='missing';return result;}
  try {
    const buffer=await readFile(path),meta=await stat(path);
    Object.assign(result,inspectPng(buffer),{bytes:buffer.length,sha256:createHash('sha256').update(buffer).digest('hex'),modifiedAt:meta.mtime.toISOString()});
    result.status=result.isDraft?'draft':'present';
    if(kind==='scene'){
      result.meetsMinimumNativeSize=result.width>=1920&&result.height>=1080;
      result.isSixteenByNine=result.width*9===result.height*16;
      if(!result.meetsMinimumNativeSize)result.warnings.push('Below the native 1920×1080 scene minimum; not upscaled.');
      if(!result.isSixteenByNine)result.warnings.push('Source aspect ratio is not 16:9; gallery uses contain.');
      if(result.isDraft)result.warnings.push('Composition draft selected because scene.png does not yet exist.');
    }
    if(kind==='cover'&&result.width!==result.height)result.warnings.push('Cover is not square.');
    if(kind==='cards'&&!result.transparencyCapable)result.warnings.push('Cards atlas has no PNG alpha channel or tRNS transparency metadata.');
  } catch(error){result.status='invalid';result.error=error.message;}
  return result;
}

let direction=null;
try{direction=JSON.parse(await readFile(join(ROOT,'art-direction.json'),'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
const themeInfo=new Map((direction?.themes||[]).map(theme=>[theme.slug,theme]));
const themes=await Promise.all(SLUGS.map(async slug=>{
  const info=themeInfo.get(slug);
  const assets=Object.fromEntries(await Promise.all(['cover','scene','cards'].map(async kind=>[kind,await auditAsset(slug,kind)])));
  return {slug,title:info?.title||slug,emotion:info?.emotion||[],palette:info?.palette||{},assets};
}));
const all=themes.flatMap(theme=>Object.values(theme.assets));
const missing=all.filter(asset=>asset.status==='missing').map(asset=>asset.relativePath);
const invalid=all.filter(asset=>asset.status==='invalid').map(asset=>({path:asset.relativePath,error:asset.error}));
const manifest={
  schema:'rainy-night/album-assets-audit/v1',auditedAt:new Date().toISOString(),
  sourceDirectory:ROOT,sourceModificationPolicy:'Source image files are read only; this script writes manifest.json only.',
  resolutionPolicy:'All sizes come directly from PNG IHDR; no image is resized, cropped, decoded or changed.',
  transparencyPolicy:'Alpha means presence of a PNG alpha channel or tRNS metadata, not proof of partially transparent pixels.',
  audioStatus:'planned; ten classical song stems are not part of this art preview',
  summary:{themes:themes.length,expectedAssets:30,presentAssets:all.filter(asset=>asset.exists&&asset.status!=='invalid').length,missingAssets:missing.length,invalidAssets:invalid.length,draftScenes:all.filter(asset=>asset.isDraft).length,warningAssets:all.filter(asset=>asset.warnings.length>0).length},
  missing,invalid,themes
};
const destination=resolve(ROOT,'manifest.json');
await writeFile(destination,JSON.stringify(manifest,null,2)+'\n','utf8');
console.log(JSON.stringify({manifest:destination,...manifest.summary,missing,invalid},null,2));
