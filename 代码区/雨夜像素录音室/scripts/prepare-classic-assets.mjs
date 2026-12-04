import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {inflateSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname,resolve,join} from 'node:path';

// Deterministic asset packaging only. Original generated pixels remain unchanged.
const project=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=resolve(project,'../../资源区/美术/经典唱片十套-v1');
const destination=join(project,'dist/assets/classic-albums-v1');
const direction=JSON.parse((await readFile(join(source,'art-direction.json'),'utf8')).replace(/^\uFEFF/,''));
const catalog=JSON.parse((await readFile(join(source,'music-catalog.json'),'utf8')).replace(/^\uFEFF/,''));
const hash=b=>createHash('sha256').update(b).digest('hex');

function decodeRgbaPng(bytes){
  if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw new Error('Not PNG');
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20),bitDepth=bytes[24],colorType=bytes[25],interlace=bytes[28];
  if(bitDepth!==8||colorType!==6||interlace!==0)throw new Error(`Expected noninterlaced 8-bit RGBA, got ${bitDepth}/${colorType}/${interlace}`);
  const compressed=[];let offset=8;
  while(offset<bytes.length){const length=bytes.readUInt32BE(offset),type=bytes.toString('ascii',offset+4,offset+8);if(type==='IDAT')compressed.push(bytes.subarray(offset+8,offset+8+length));offset+=12+length;}
  const scan=inflateSync(Buffer.concat(compressed)),stride=width*4,rgba=Buffer.alloc(width*height*4);
  const paeth=(a,b,c)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
  for(let y=0;y<height;y++){const row=y*(stride+1),filter=scan[row];for(let x=0;x<stride;x++){const a=x>=4?rgba[y*stride+x-4]:0,b=y?rgba[(y-1)*stride+x]:0,c=y&&x>=4?rgba[(y-1)*stride+x-4]:0;const prediction=filter===0?0:filter===1?a:filter===2?b:filter===3?Math.floor((a+b)/2):filter===4?paeth(a,b,c):NaN;if(!Number.isFinite(prediction))throw new Error('Bad PNG filter');rgba[y*stride+x]=(scan[row+1+x]+prediction)&255;}}
  return {width,height,rgba};
}

function frameFor(image,side){
  const {width,height,rgba}=image;const half=Math.floor(width/2),start=side==='front'?0:half,end=side==='front'?half:width;
  let left=end,top=height,right=-1,bottom=-1,pixels=0;
  for(let y=0;y<height;y++)for(let x=start;x<end;x++)if(rgba[(y*width+x)*4+3]>128){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);pixels++;}
  if(!pixels)throw new Error(`Empty ${side} card`);
  // Ignore isolated nearly-transparent generation residue; preserve eight pixels
  // around the visible paper silhouette for its irregular alpha edge.
  left=Math.max(start,left-8);top=Math.max(0,top-8);right=Math.min(end-1,right+8);bottom=Math.min(height-1,bottom+8);
  const w=right-left+1,h=bottom-top+1;
  const cssSize=`${width/w*100}% ${height/h*100}%`,cssPosition=`${left/(width-w)*100}% ${top/(height-h)*100}%`;
  return {bounds:[left,top,w,h],cssSize,cssPosition,backgroundSize:cssSize,backgroundPosition:cssPosition,aspectRatio:w/h,alphaPixels:pixels,boundsMethod:'alpha > 128 visible body + 8px edge padding; CSS view only'};
}

const albums=[],assets=[];let totalBytes=0;
for(const theme of direction.themes){
  const slug=theme.slug,song=catalog.songs.find(s=>s.slug===slug),out=join(destination,slug);
  await mkdir(out,{recursive:true});
  const files={cover:'cover.png',scene:'scene-draft.png',cards:'cards.png'};
  const records={};let cards;
  for(const [kind,file] of Object.entries(files)){
    const from=join(source,slug,file),to=join(out,file);await copyFile(from,to);const bytes=await readFile(to);
    const record={kind,path:`${slug}/${file}`,bytes:bytes.length,width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),sha256:hash(bytes),sourceFile:file,operation:'byte-for-byte copy; no resampling or image editing'};
    assets.push(record);records[kind]=record;totalBytes+=bytes.length;
    if(kind==='cards')cards=decodeRgbaPng(bytes);
  }
  const base=`./assets/classic-albums-v1/${slug}/`;
  albums.push({id:slug,title:theme.title,name:theme.title,composer:song.composerZh,emotion:theme.emotion.join(' · '),emotions:theme.emotion,cover:base+files.cover,scene:base+files.scene,cardFront:base+files.cards,cardBack:base+files.cards,cardFrontFrame:frameFor(cards,'front'),cardBackFrame:frameFor(cards,'back'),accent:theme.palette.accent,palette:theme.palette,sceneDescription:theme.scene,audioStatus:'planned',sourceResolution:{cover:[records.cover.width,records.cover.height],scene:[records.scene.width,records.scene.height],cards:[records.cards.width,records.cards.height]},sceneStatus:'composition-draft-below-native-1080p',rights:{art:'Original generated artwork produced with built-in image_gen for this project',compositionStatus:song.rightsStatus,scoreSources:song.scoreSources,recording:'No third-party recording included; music integration is tracked separately'}});
}

await writeFile(join(destination,'asset-manifest.json'),JSON.stringify({schema:'rainy-night/classic-runtime-art/v1',generatedOn:'2026-12-03',source:'资源区/美术/经典唱片十套-v1',packaging:'Copied original generated PNGs byte-for-byte. CSS atlas views do not alter source pixels.',totalBytes,assetCount:assets.length,assets},null,2)+'\n');
await copyFile(join(source,'music-catalog.json'),join(destination,'music-catalog.json'));
for(const album of albums) album.cardFrames = {front:album.cardFrontFrame,back:album.cardBackFrame};
const module=`// Generated by scripts/prepare-classic-assets.mjs. Original PNGs are unmodified.\nexport const CLASSIC_ASSET_REVISION = 'classic-albums-v1';\nexport const CLASSIC_ALBUMS = ${JSON.stringify(albums,null,2)};\nexport const classicAlbumById = id => CLASSIC_ALBUMS.find(album => album.id === id) || null;\n`;
await writeFile(join(project,'dist/classic-albums.js'),module + `export const getClassicAlbum = id => classicAlbumById(id) || CLASSIC_ALBUMS[0];\n`);
await writeFile(join(destination,'ASSET-NOTICE.txt'),'十首经典唱片美术运行时包\n\n30 张 PNG 均由项目此前的内置 image_gen 生成稿逐字节复制，没有重新绘制、放大或改变像素。\n卡牌正背面共用透明图集；classic-albums.js 提供每半边可见卡体（alpha 大于 128）的像素框和 CSS 背景定位，留八像素软边；不修改原图。\n背景原图均为 1672×941，属于低于原生 1920×1080 的构图稿，游戏展示尺寸不代表原图分辨率。\n原始提示词与生成记录见项目资源区/美术/经典唱片十套-v1。\n曲谱、改编、录音和音源的权利需分别核对；本包不含第三方音乐录音。具体候选谱源与许可记录见 music-catalog.json。\n');
console.log(JSON.stringify({themes:albums.length,assets:assets.length,totalBytes,megabytes:Math.round(totalBytes/1024/1024*10)/10,frames:albums.map(a=>({id:a.id,front:a.cardFrontFrame.bounds,back:a.cardBackFrame.bounds}))},null,2));
