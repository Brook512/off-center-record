/** Record-shop scenes: replaceable art, accessible hit targets, no game mutation. */
import { SONG, SEGMENTS } from './content.js';
import { THEMES } from './album-theme.js';

export const SHOP_ALBUMS = Object.freeze(THEMES.map(album => Object.freeze({...album, playable:true})));
export const selectedShopAlbum = id => SHOP_ALBUMS.find(a=>a.id===id)||SHOP_ALBUMS.find(a=>a.id==='canon-in-d')||SHOP_ALBUMS[0];
/** 唱片架墙面：6 列 × 2 行；最后一行不满时整体居中。 */
const WALL_COLUMNS = 6;
const wallAlbum = (album, index, active) => {
  const row = Math.floor(index / WALL_COLUMNS), column = index % WALL_COLUMNS;
  const inRow = Math.min(WALL_COLUMNS, SHOP_ALBUMS.length - row * WALL_COLUMNS);
  const offset = (WALL_COLUMNS - inRow) / 2;
  return `<button class="wall-album ${album.id===active.id?'selected':''}" style="--column:${column + offset};--row:${row};--cover-accent:${album.accent}" data-action="select-album" data-album="${album.id}" aria-label="${album.title}，美术主题可试玩" aria-pressed="${album.id===active.id}" data-tip="${album.title} · ${album.emotion}"><img src="${album.cover}" alt="" draggable="false"><span class="album-edge" aria-hidden="true"></span><span class="album-caption">${album.title}</span></button>`;
};
const art = (key,file,cls='') => `<img class="${cls}" data-texture="${key}" src="./assets/${file}.png" alt="" draggable="false">`;
const layer = (scene,depth) => art(`shop.${scene}-${depth}`,`shop-layers-v2/${scene}-${depth}`,`shop-layer shop-${depth}`);
const sceneLayers = scene => `${layer(scene,'far')}<canvas class="menu-rain" aria-hidden="true"></canvas>${layer(scene,'mid')}${layer(scene,'near')}<canvas class="menu-atmosphere" aria-hidden="true"></canvas><div class="shop-static-light" aria-hidden="true"></div>`;
const roundButton = (icon,action,symbol,label,extra='',cls='') => `<button class="shop-round ${cls}" data-action="${action}" aria-label="${label}" data-tip="${label}" ${extra}>${art('shop.button','shop-layers-v2/button-round','round-material')}${icon(symbol)}</button>`;
const squareButton = (action,key,label) => `<button class="shop-square" data-action="${action}" aria-label="${label}" data-tip="${label}">${art(`shop.${key}`,`shop-layers-v2/icon-${key}`)}</button>`;
const lamps = (completed,current) => `<div class="shop-progress" role="img" aria-label="五段音乐，已录制${completed}段">${SEGMENTS.map(s=>`<i class="${s.id<=completed?'done':s.id===current?'current':''}" title="${s.title}"></i>`).join('')}</div>`;

export function shopHome({saved,ended},icon) {
  return `<div class="menu-layout shop-scene shop-home" data-scene="home">${sceneLayers('home')}<h2 id="modal-title" class="sr-only">雨夜录音室主界面</h2>
    <h1 class="shop-sign shop-title">雨夜录音室</h1>
    <button class="shop-entry" data-action="${saved?'begin':'library'}" aria-label="${saved?ended?'查看完成的唱片':'继续录音':'挑选唱片'}" data-tip="${saved?ended?'查看完成的唱片':'继续录音':'挑选唱片'}">${icon(ended?'record':'play')}<span>${saved?ended?'成品':'继续':'入店'}</span></button>
    <nav class="shop-navigation" aria-label="主菜单">${squareButton('library','records','唱片架：选择歌曲')}${squareButton('full-preview','headphones','满配试听展台')}${squareButton('settings','settings','声音与显示设置')}${squareButton('help','help','图解玩法')}</nav>
  </div>`;
}

export function shopLibrary({saved,ended,segment,completed,selectedAlbum='canon-in-d'},icon) {
  const active=selectedShopAlbum(selectedAlbum);
  return `<div class="menu-layout shop-scene shop-wall" data-scene="library">${sceneLayers('wall')}<h2 id="modal-title" class="shop-sign wall-title">唱片架</h2>
    <nav class="wall-corners" aria-label="唱片架菜单">${roundButton(icon,'home','back','返回主界面')}${squareButton('settings','settings','声音与显示设置')}</nav>
    <div class="wall-albums" role="group" aria-label="选择唱片主题">${SHOP_ALBUMS.map((album,i)=>wallAlbum(album,i,active)).join('')}</div>
    <section class="wall-transport" aria-label="当前唱片与开始录音"><div class="wall-selection" aria-live="polite"><strong>${active.title}</strong><small>${active.emotion}</small></div>
      <p class="album-audio-note">美术主题试玩 · 音乐：${SONG.title}（原创）<span>经典曲目编曲制作中 · 切换主题保留当前编曲</span></p>
      <div class="wall-controls">${roundButton(icon,'album-prev','back','上一张唱片')}${roundButton(icon,'begin',ended?'headphones':'play',saved?ended?'应用主题并查看已完成唱片':'应用主题并继续编曲':'开始主题试玩','','wall-start')}${roundButton(icon,'album-next','back','下一张唱片','','wall-next')}</div>
      ${active.playable?lamps(completed,saved&&!ended?segment:1):'<div class="shop-progress empty" aria-hidden="true"></div>'}
    </section>
    <nav class="wall-tools" aria-label="更多操作">${saved&&active.playable?roundButton(icon,'new','record','重新录制一张唱片'):''}${roundButton(icon,'help','help','图解玩法')}</nav>
  </div>`;
}
