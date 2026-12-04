const FALLBACK_THEMES = [
  ['canon-in-d','D大调卡农','帕赫贝尔',['安定','陪伴','逐层生长'],['#294A42','#91A283','#F1DDB0','#C69B53']],
  ['fur-elise','致爱丽丝','贝多芬',['亲密','怀念','欲言又止'],['#493548','#9A6F7D','#F0DDC2','#CB9367']],
  ['turkish-march','土耳其进行曲','莫扎特',['轻快','俏皮','行进'],['#234A53','#5E9A98','#F3DEAD','#D77B51']],
  ['sugar-plum','糖梅仙子之舞','柴可夫斯基',['神秘','轻盈','童话'],['#25264C','#7568A2','#EDDFD3','#C98FAF']],
  ['nocturne-op9-2','降E大调夜曲','肖邦',['柔情','惆怅','深夜独白'],['#372B46','#765567','#E9D5BD','#C88F5D']],
  ['clair-de-lune','月光','德彪西',['空灵','宁静','遥远'],['#29334D','#73849B','#E4E6DF','#B8B3D2']],
  ['spring','四季·春','维瓦尔第',['新生','明朗','雀跃'],['#284D48','#79A77B','#F2E8BB','#D9B95C']],
  ['the-swan','天鹅','圣桑',['优雅','温柔','脆弱'],['#354850','#92A4A2','#F1E8DD','#CCADAE']],
  ['blue-danube','蓝色多瑙河','小约翰·施特劳斯',['舒展','优雅','旋转'],['#193E5B','#467EA4','#ECDAB3','#C6A36C']],
  ['the-entertainer','娱乐者','乔普林',['幽默','松弛','机灵'],['#27434C','#668B87','#EED5A6','#CE7551']]
].map(([slug,title,composer,emotion,colors])=>({slug,title,composer,emotion,palette:Object.fromEntries(['dark','mid','light','accent'].map((key,i)=>[key,colors[i]]))}));

const LABELS = {all:'成套',cover:'唱片封面',scene:'空场景',cards:'卡牌正背面'};
const catalogue = document.querySelector('#catalogue');
const status = document.querySelector('#status');
const filters = document.querySelector('#filters');
let view = 'all';
let generation = 0;

const element = (tag,cls,text) => {
  const node=document.createElement(tag);
  if(cls) node.className=cls;
  if(text!==undefined) node.textContent=text;
  return node;
};

async function readJson(path) {
  try {
    const response=await fetch(path,{cache:'no-store'});
    if(!response.ok) return null;
    return await response.json();
  } catch { return null; }
}

function selectSection(section,selected) {
  section.dataset.view=selected;
  section.querySelector('.assets').classList.toggle('single',selected!=='all');
  section.querySelectorAll('.asset').forEach(node=>node.hidden=selected!=='all'&&node.dataset.kind!==selected);
  section.querySelectorAll('.song-tab').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.view===selected)));
}

function assetFigure(theme,kind,record,revision) {
  const figure=element('figure','asset'); figure.dataset.kind=kind;
  const link=element('a','preview'); link.dataset.kind=kind;
  link.target='_blank'; link.rel='noopener';
  link.setAttribute('aria-label',`${theme.title} · ${LABELS[kind]}，查看原图`);
  const image=element('img'); image.loading='lazy'; image.decoding='async';
  image.alt=`${theme.title} · ${LABELS[kind]}`;
  const caption=element('figcaption');
  const captionRow=element('span','asset-label'); captionRow.append(element('span','',LABELS[kind]));
  const dimensions=element('span','size','读取中'); captionRow.append(dimensions);
  const note=element('span','asset-note',kind==='scene'?'16:9 预览框 · 原图保持完整':kind==='cards'?'正面与背面独立内容区 · 棋盘格显示透明区':'方形封面 · 点击查看原图');
  caption.append(captionRow,note); link.append(image); figure.append(link,caption);
  const primary = kind==='cover'?'cover.png':kind==='scene'?'scene.png':'cards.png';
  // Try the final scene first even if manifest.json still lists an earlier draft.
  let file = kind==='scene' ? primary : record?.exists && record.filename ? record.filename : primary;
  let triedDraft = file==='scene-draft.png';
  const setPath=()=>{
    const path=`./${encodeURIComponent(theme.slug)}/${file}`;
    link.href=path;
    image.src=`${path}?preview=${revision}`;
  };
  image.addEventListener('load',()=>{
    dimensions.textContent=`${image.naturalWidth} × ${image.naturalHeight}`;
    const draft=file==='scene-draft.png';
    const tooSmall=kind==='scene'&&(image.naturalWidth<1920||image.naturalHeight<1080);
    note.textContent=draft?'构图草稿 · 待正式场景':tooSmall?'低于 1920 × 1080 场景验收要求':kind==='scene'?'原始尺寸 · 16:9 框内完整显示':kind==='cards'?'原始图集 · 透明度以原文件为准':'原始尺寸 · 点击查看原图';
    note.classList.toggle('warn',draft||tooSmall);
    figure.dataset.loaded='true';
  });
  image.addEventListener('error',()=>{
    if(kind==='scene'&&!triedDraft){file='scene-draft.png';triedDraft=true;setPath();return;}
    link.classList.add('is-missing'); link.removeAttribute('href'); link.removeAttribute('target');
    const empty=element('span','empty-state'); empty.append(element('strong','','＋'),document.createTextNode('素材尚未生成'));
    link.replaceChildren(empty); dimensions.textContent='缺失';
    note.textContent=`等待 ${primary}`; note.classList.add('warn'); figure.dataset.loaded='false';
  });
  setPath();
  return figure;
}

function makeSection(theme,index,entry,revision) {
  const section=element('section','song'); section.id=theme.slug;
  const header=element('header','song-head');
  const heading=element('div'); const titleRow=element('div','song-title');
  const title=element('h2','',theme.title); title.id=`${theme.slug}-title`;
  titleRow.append(element('span','song-index',String(index+1).padStart(2,'0')),title); heading.append(titleRow);
  section.setAttribute('aria-labelledby',title.id);
  const fallback=FALLBACK_THEMES.find(song=>song.slug===theme.slug);
  heading.append(element('p','composer',theme.composer||fallback?.composer||''));
  const emotions=element('div','emotion'); (theme.emotion||[]).forEach(word=>emotions.append(element('span','',word))); heading.append(emotions);
  const swatches=element('div','swatches'); swatches.setAttribute('aria-label','主题色板');
  Object.values(theme.palette||{}).forEach(color=>{const swatch=element('span','swatch');swatch.style.backgroundColor=color;swatch.title=color;swatches.append(swatch);});
  header.append(heading,swatches);section.append(header);
  if(theme.scene) section.append(element('p','scene-summary',theme.scene));
  const tabs=element('nav','song-tabs');tabs.setAttribute('aria-label',`${theme.title}素材视图`);
  ['all','cover','scene','cards'].forEach(kind=>{const button=element('button','song-tab',LABELS[kind]);button.type='button';button.dataset.view=kind;button.addEventListener('click',()=>selectSection(section,kind));tabs.append(button);});
  const assets=element('div','assets');
  ['cover','scene','cards'].forEach(kind=>assets.append(assetFigure(theme,kind,entry?.assets?.[kind],revision)));
  section.append(tabs,assets); selectSection(section,view);return section;
}

async function render() {
  const revision=++generation;
  status.textContent='正在读取素材目录…';
  const [direction,manifest]=await Promise.all([readJson('./art-direction.json'),readJson('./manifest.json')]);
  if(revision!==generation) return;
  const themes=Array.isArray(direction?.themes)&&direction.themes.length?direction.themes:FALLBACK_THEMES;
  const entries=new Map((manifest?.themes||[]).map(theme=>[theme.slug,theme]));
  catalogue.replaceChildren(...themes.map((theme,index)=>makeSection(theme,index,entries.get(theme.slug),`${Date.now()}-${revision}`)));
  const prefix=`${themes.length} 套美术 · `;
  if(manifest?.summary){
    const s=manifest.summary;
    status.textContent=`${prefix}最近扫描：${s.presentAssets}/${s.expectedAssets} 项有文件，${s.missingAssets} 项缺失，${s.draftScenes} 张场景仍为草稿。页面尺寸以实际载入图片为准。`;
  } else {
    status.textContent=`${prefix}未读取到扫描清单，逐项显示现有素材；缺失文件会标明。${direction?'':'当前使用内置主题索引；通过本地服务器打开可读取最新美术方向。'}`;
  }
}

filters.addEventListener('click',event=>{
  const button=event.target.closest('button[data-view]'); if(!button)return;
  view=button.dataset.view;
  filters.querySelectorAll('button').forEach(node=>node.setAttribute('aria-pressed',String(node===button)));
  catalogue.querySelectorAll('.song').forEach(section=>selectSection(section,view));
});
document.querySelector('#refresh').addEventListener('click',render);
render();
