/** Independent art layer registry. No game state, sound or hit areas live here. */
export const SKIN_SCHEMA = 'rainy-workbench-skin/v1';
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_SKIN_BYTES = 32 * 1024 * 1024;
export const BUILTIN_ASSET_REVISION = 3;
const paperAssets = Object.freeze({
  room: 'scene-room', 'paper.foreground': 'scene-foreground', 'paper.rack': 'rack-frame', 'paper.recorder-stand': 'recorder-stand', 'paper.patchbay': 'patchbay-rail',
  'module-drums': 'module-drums', 'module-bass': 'module-bass', 'module-keys': 'module-keys',
  'module-guitar': 'module-guitar', 'module-synth': 'module-synth', 'module-percussion': 'module-percussion',
  monitor: 'monitor', recorder: 'recorder', 'pedal-delay': 'pedal-delay', 'pedal-reverb': 'pedal-reverb',
  'paper-label': 'paper-label', card: 'card-front', cardback: 'card-back', 'deck-stack': 'deck-stack',
  ...Object.fromEntries(['melody','drums','bass','keys','guitar','synth','percussion'].map(id => [`icon.${id}`, `icon-${id}`])),
});
const previousBuiltins = Object.freeze({
  room: './assets/workbench/rain-room.png', card: './assets/reference-v2/card-front-v2.png',
  cardback: './assets/card-back.png', 'deck-stack': './assets/reference-v2/deck-stack-v2.png',
  ...Object.fromEntries([['module-drums','drums-module-v2'],['module-bass','bass-module-v2'],['module-keys','keys-module-v2'],['monitor','monitor-v2'],['recorder','recorder-v2'],['pedal-delay','delay-pedal-v2'],['pedal-reverb','reverb-pedal-v2'],['paper-label','paper-label-v2']].map(([id,file]) => [id, `./assets/reference-v2/${file}.png`])),
  ...Object.fromEntries(['drums','bass','keys','guitar','synth','percussion'].map(id => [`icon.${id}`, id === 'percussion' ? './assets/workbench/percussion.png' : `./assets/${id}.png`])),
});
export const TEXTURE_LAYERS = Object.freeze([
  { id: 'room', label: '雨窗与室内环境', hint: '推荐横向 16:9 图片；不包含设备与文字。', src: './assets/workbench/rain-room.png', fit: 'cover', opacity: 1, tileSize: 512 },
  { id: 'metal', label: '通用金属表面', hint: '用于通用表面与兼容层；完整设备外观请更换下方的设备贴图。', src: './assets/workbench/dark-metal.png', fit: 'repeat', opacity: .48, tileSize: 256 },
  { id: 'wood', label: '桌面木纹', hint: '无物件的木纹可重复铺放。', src: './assets/workbench/walnut.png', fit: 'repeat', opacity: .8, tileSize: 512 },
  ...[
    ['module-drums', '鼓组设备', 'drums-module-v2', '完整图像生成设备贴图；名称、图标和操作按钮独立叠加。'],
    ['module-bass', '贝斯设备', 'bass-module-v2', '完整图像生成设备贴图；名称、图标和操作按钮独立叠加。'],
    ['module-keys', '电钢琴设备', 'keys-module-v2', '完整图像生成设备贴图；名称、图标和操作按钮独立叠加。'],
    ['monitor', '中央屏幕机身', 'monitor-v2', '完整图像生成屏幕贴图；谱线、文字和点击区域保持独立。'],
    ['recorder', '磁带录音机', 'recorder-v2', '完整图像生成录音机贴图；分数、灯光、转盘与按键由界面控制。'],
    ['pedal-delay', '延迟踏板', 'delay-pedal-v2', '完整图像生成踏板贴图；标签、状态灯与开关独立。'],
    ['pedal-reverb', '混响踏板', 'reverb-pedal-v2', '完整图像生成踏板贴图；标签、状态灯与开关独立。'],
    ['paper-label', '纸质贴签', 'paper-label-v2', '独立生成的纸张贴图；歌曲名称等文字由界面绘制。'],
  ].map(([id, label, file, hint]) => ({ id, label, hint, src: `./assets/reference-v2/${file}.png`, fit: 'stretch', opacity: 1, tileSize: 256 })),
  { id: 'card', label: '卡牌正面', hint: '独立生成的完整卡面贴图；名称、乐器和音型由界面绘制。', src: './assets/reference-v2/card-front-v2.png', fit: 'stretch', opacity: 1, tileSize: 256 },
  { id: 'cardback', label: '单张卡牌背面', hint: '替换单张卡牌翻面时的卡背；整叠牌堆使用下方独立贴图。', src: './assets/card-back.png', fit: 'stretch', opacity: 1, tileSize: 256 },
  { id: 'deck-stack', label: '完整牌堆', hint: '整体生成的牌堆贴图，包含纸层厚度；数量和操作区域由界面独立控制。', src: './assets/reference-v2/deck-stack-v2.png', fit: 'stretch', opacity: 1, tileSize: 256 },
  ...[
    ['turntable', '菜单唱机', 'turntable-menu-v1', '独立唱机外观贴图；菜单文字与操作按钮由界面控制。'],
    ['tray', '菜单托盘', 'menu-tray-v1', '菜单底托贴图；托盘上的选项和交互区域保持独立。'],
    ['album-rain', '雨夜唱片封面', 'album-rain-v1', '雨夜歌曲的独立封面；标题与选择状态由界面控制。'],
    ['album-dawn', '黎明唱片封面', 'album-dawn-v1', '黎明歌曲的独立封面；标题与选择状态由界面控制。'],
    ['album-neon', '霓虹唱片封面', 'album-neon-v1', '霓虹歌曲的独立封面；标题与选择状态由界面控制。'],
    ['vinyl-disc', '黑胶唱片', 'vinyl-disc-v1', '独立黑胶唱片贴图；旋转动画与操作区域由界面控制。'],
  ].map(([key, label, file, hint]) => ({ id: `menu.${key}`, label, hint, src: `./assets/menus-v1/${file}.png`, fit: 'stretch', opacity: 1, tileSize: 256 })),
  ...[
    ['home-far', '店外远景', 'home-far'], ['home-mid', '店外中景', 'home-mid'], ['home-near', '店外近景', 'home-near'],
    ['wall-far', '唱片墙远景', 'wall-far'], ['wall-mid', '唱片墙中景', 'wall-mid'], ['wall-near', '唱片墙近景', 'wall-near'],
  ].map(([key, label, file]) => ({ id: `shop.${key}`, label, hint: '全画幅 16:9 分层场景；远景不透明，中景和近景保留透明区域。三层使用相同构图坐标，不裁切透明留白；雨与灯光由独立设置和 shader 控制。', src: `./assets/shop-layers-v2/${file}.png`, fit: 'stretch', opacity: 1, tileSize: 256 })),
  ...[
    ['records', '唱片架菜单图标', 'icon-records'], ['headphones', '试听菜单图标', 'icon-headphones'],
    ['settings', '设置菜单图标', 'icon-settings'], ['help', '帮助菜单图标', 'icon-help'],
    ['album-sea', '海夜唱片封面', 'album-sea'], ['album-autumn', '秋日唱片封面', 'album-autumn'], ['album-snow', '雪山唱片封面', 'album-snow'],
    ['button', '圆形菜单按钮', 'button-round'],
  ].map(([key, label, file]) => ({ id: `shop.${key}`, label, hint: '独立图像贴图；保留素材透明边缘，文字、选中状态与点击区域由界面控制。', src: `./assets/shop-layers-v2/${file}.png`, fit: 'stretch', opacity: 1, tileSize: 256 })),
  ...[
    ['drums', '鼓组'], ['bass', '贝斯'], ['keys', '电钢琴'], ['guitar', '吉他'], ['synth', '合成器'], ['percussion', '打击乐'],
  ].map(([key, label]) => ({ id: `icon.${key}`, label: `${label}图标`, hint: '推荐透明 PNG / WebP，图形四周保留少量空白。', src: key === 'percussion' ? './assets/workbench/percussion.png' : `./assets/${key}.png`, fit: 'contain', opacity: 1, tileSize: 256 })),
  ...[['paper.foreground','纸艺前景植物'],['paper.rack','纸艺设备木架'],['paper.recorder-stand','录音机木支架'],['paper.patchbay','六孔接线条'],['module-guitar','吉他前级设备'],['module-synth','合成器设备'],['module-percussion','打击乐设备'],['icon.melody','固定主旋律图标']].map(([id,label]) => ({id,label,hint:'参考图 C 的独立生成素材；透明边缘请保留，文字、音型与交互由网页实现。',src:'',fit:'stretch',opacity:1,tileSize:256})),
].map(item => Object.freeze(paperAssets[item.id] ? {...item, src:`./assets/paper-c-v1/${paperAssets[item.id]}.png`, fit:item.id.startsWith('icon.')?'contain':'stretch', opacity:1} : item)));
const layerIds = new Set(TEXTURE_LAYERS.map(item => item.id));
const allowedFits = new Set(['cover', 'contain', 'repeat', 'stretch']);
const allowedMime = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']);
const clone = value => JSON.parse(JSON.stringify(value));
export const defaultSkin = () => ({ schema: SKIN_SCHEMA, name: '雨夜 · 纸艺工作台', layers: Object.fromEntries(TEXTURE_LAYERS.map(({ id, src, fit, opacity, tileSize }) => [id, { src, fit, opacity, tileSize }])) });

function assertPlainObject(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw new Error(`${label}必须是对象。`);
}
function decodeBase64(text) {
  if (typeof atob === 'function') return Uint8Array.from(atob(text), character => character.charCodeAt(0));
  throw new Error('当前浏览器无法解析内嵌图片。');
}
export function detectRasterType(bytes) {
  const starts = signature => signature.every((byte, index) => bytes[index] === byte);
  if (bytes.length < 12) return null;
  if (starts([137, 80, 78, 71, 13, 10, 26, 10])) return 'image/png';
  if (starts([255, 216, 255])) return 'image/jpeg';
  const ascii = (offset, length) => String.fromCharCode(...bytes.slice(offset, offset + length));
  if (['GIF87a', 'GIF89a'].includes(ascii(0, 6))) return 'image/gif';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') return 'image/webp';
  if (ascii(4, 4) === 'ftyp' && ['avif', 'avis'].includes(ascii(8, 4))) return 'image/avif';
  return null;
}
export function validateImageDataUrl(src) {
  const match = /^data:(image\/(?:png|jpeg|webp|gif|avif));base64,([A-Za-z0-9+/]+={0,2})$/.exec(src);
  if (!match || match[2].length % 4 !== 0) throw new Error('内嵌图片格式无效；仅支持 PNG、JPEG、WebP、GIF、AVIF。');
  const bytes = match[2].length * 3 / 4 - (match[2].endsWith('==') ? 2 : match[2].endsWith('=') ? 1 : 0);
  if (bytes > MAX_IMAGE_BYTES) throw new Error('每张贴图不能超过 8 MB。');
  const header = decodeBase64(match[2].slice(0, 48));
  if (detectRasterType(header) !== match[1]) throw new Error('图片内容与格式不一致，不能导入 SVG 或伪装的文件。');
  return bytes;
}
function validateSource(src, baseURL) {
  if (typeof src !== 'string' || !src || src.length > Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 128) throw new Error('贴图地址无效或图片超过 8 MB。');
  if (src.startsWith('data:')) return { src, bytes: validateImageDataUrl(src) };
  if (/[\u0000-\u001f\u007f\\]/.test(src)) throw new Error('贴图地址包含无效字符。');
  let url, origin;
  try { origin = new URL(baseURL); url = new URL(src, origin); } catch { throw new Error('贴图地址无效。'); }
  if (!['http:', 'https:'].includes(url.protocol) || url.origin !== origin.origin || url.username || url.password) throw new Error('配置仅支持本站图片路径或内嵌图片。外部图片请作为本地文件上传。');
  if (!/\.(png|jpe?g|webp|gif|avif)$/i.test(url.pathname)) throw new Error('贴图路径必须指向 PNG、JPEG、WebP、GIF 或 AVIF 图片。');
  return { src, bytes: 0 };
}
/** Validates imports and stored skins without touching browser state. */
export function validateSkin(input, { baseURL = 'https://rainy.local/' } = {}) {
  assertPlainObject(input, '配置');
  if (input.schema !== SKIN_SCHEMA) throw new Error('贴图配置版本不兼容。');
  if (input.name !== undefined && (typeof input.name !== 'string' || input.name.length > 80)) throw new Error('皮肤名称最多 80 个字符。');
  assertPlainObject(input.layers, 'layers');
  const result = defaultSkin();
  result.name = input.name?.trim() || '我的工作台';
  let total = 0;
  for (const [id, layer] of Object.entries(input.layers)) {
    if (!layerIds.has(id)) throw new Error(`未知贴图层：${id.slice(0, 50)}`);
    assertPlainObject(layer, `${id} 图层`);
    const source = validateSource(layer.src, baseURL); total += source.bytes;
    const fallback = result.layers[id];
    const fit = layer.fit ?? fallback.fit, opacity = layer.opacity ?? fallback.opacity, tileSize = layer.tileSize ?? fallback.tileSize;
    if (!allowedFits.has(fit)) throw new Error(`${id} 的铺放方式无效。`);
    if (typeof opacity !== 'number' || !Number.isFinite(opacity) || opacity < 0 || opacity > 1) throw new Error(`${id} 的强度必须在 0–1 之间。`);
    if (!Number.isInteger(tileSize) || tileSize < 64 || tileSize > 2048) throw new Error(`${id} 的平铺尺寸必须在 64–2048 之间。`);
    result.layers[id] = { src: source.src, fit, opacity, tileSize };
  }
  if (total > MAX_SKIN_BYTES) throw new Error('整套内嵌贴图不能超过 32 MB，请适当压缩图片。');
  return result;
}
/** Only old browser saves receive this built-in asset upgrade; explicit imports do not. */
export function migrateStoredSkin(input, options = {}) {
  const skin = validateSkin(input, options);
  const currentAssets = Number.isInteger(input.builtinAssetRevision) && input.builtinAssetRevision >= 2;
  if (!currentAssets && skin.layers.card.src === './assets/workbench/card-paper.png') skin.layers.card.src = defaultSkin().layers.card.src;
  if (!(input.builtinAssetRevision >= BUILTIN_ASSET_REVISION)) {
    const defaults = defaultSkin();
    for (const [id, oldSource] of Object.entries(previousBuiltins)) {
      if (skin.layers[id]?.src === oldSource) skin.layers[id].src = defaults.layers[id].src;
    }
    if (skin.name === '雨夜 · 铜木工作台') skin.name = defaults.name;
  }
  return skin;
}
export function layerProperties(layer) {
  return { image: `url(${JSON.stringify(layer.src)})`, size: layer.fit === 'repeat' ? `${layer.tileSize}px ${layer.tileSize}px` : layer.fit === 'stretch' ? '100% 100%' : layer.fit, repeat: layer.fit === 'repeat' ? 'repeat' : 'no-repeat', opacity: String(layer.opacity) };
}
// Registry and data-texture IDs keep their namespace dots; CSS custom properties use hyphens.
export const layerVariablePrefix = id => `--tex-${id.replaceAll('.', '-')}`;

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) { reject(new Error('浏览器没有开启本机贴图存储。')); return; }
    let settled = false;
    const fail = error => { if (!settled) { settled = true; clearTimeout(timeout); reject(error); } };
    const timeout = setTimeout(() => fail(new Error('本机贴图存储暂时没有响应。')), 5000);
    let request;
    try { request = indexedDB.open('rainy-workbench-skins', 1); }
    catch (error) { fail(error); return; }
    request.onupgradeneeded = () => { if (!request.result.objectStoreNames.contains('skins')) request.result.createObjectStore('skins'); };
    request.onsuccess = () => { const db = request.result; if (settled) { db.close(); return; } settled = true; clearTimeout(timeout); db.onversionchange = () => db.close(); resolve(db); };
    request.onerror = () => fail(request.error || new Error('无法打开本机贴图存储。'));
    request.onblocked = () => fail(new Error('另一个页面占用了贴图存储，请关闭它再试。'));
  });
}
function databaseOperation(db, mode, operation) {
  return new Promise((resolve, reject) => {
    let transaction;
    try {
      transaction = db.transaction('skins', mode);
      const request = operation(transaction.objectStore('skins'));
      let result;
      request.onsuccess = () => { result = request.result; };
      transaction.oncomplete = () => resolve(result);
      transaction.onerror = transaction.onabort = () => reject(transaction.error || request.error || new Error('本机贴图保存失败。'));
    } catch (error) { reject(error); }
  });
}
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const imageAsDataURL = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error('无法读取图片文件。'));
  reader.readAsDataURL(file);
});
async function verifyImage(src) {
  const img = new Image();
  img.src = src;
  await img.decode().catch(() => { throw new Error('图片无法解码，请换一张有效的图片。'); });
  if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > 32 * 1024 * 1024) throw new Error('图片尺寸过大，请控制在 3200 万像素内。');
}
async function readRaster(file) {
  if (!file || file.size > MAX_IMAGE_BYTES || file.size < 12) throw new Error('请选择不超过 8 MB 的有效图片。');
  if (!allowedMime.has(file.type)) throw new Error('仅支持 PNG、JPEG、WebP、GIF、AVIF；不接受 SVG。');
  const bytes = new Uint8Array(await file.slice(0, 48).arrayBuffer());
  if (detectRasterType(bytes) !== file.type) throw new Error('文件内容与图片格式不符。');
  const src = await imageAsDataURL(file);
  validateImageDataUrl(src); await verifyImage(src);
  return src;
}
async function readSiteRaster(src) {
  const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(src, { signal: controller.signal, credentials: 'same-origin' });
    if (!response.ok) throw new Error('配置中的图片无法读取，请检查本站图片路径。');
    if (new URL(response.url).origin !== new URL(src).origin) throw new Error('本站图片不能重定向到其他网站。');
    if (Number(response.headers.get('content-length')) > MAX_IMAGE_BYTES) throw new Error('配置中的图片超过 8 MB。');
    const reader = response.body?.getReader();
    const chunks = []; let count = 0;
    if (reader) {
      while (true) {
        const { done, value } = await reader.read(); if (done) break;
        count += value.byteLength;
        if (count > MAX_IMAGE_BYTES) { await reader.cancel(); throw new Error('配置中的图片超过 8 MB。'); }
        chunks.push(value);
      }
    } else {
      const bytes = await response.arrayBuffer(); if (bytes.byteLength > MAX_IMAGE_BYTES) throw new Error('配置中的图片超过 8 MB。'); chunks.push(bytes);
    }
    const blob = new Blob(chunks), mime = detectRasterType(new Uint8Array(await blob.slice(0, 48).arrayBuffer()));
    if (!mime) throw new Error('配置中的资源不是可用的位图，不能使用 SVG 或网页。');
    return await readRaster(new Blob(chunks, { type: mime }));
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('读取贴图超时，请检查图片路径。');
    throw error;
  } finally { clearTimeout(timeout); }
}

export async function initTextures({ stage, button, notify = () => {}, onVisibilityChange = () => {} } = {}) {
  if (!stage || !button) throw new Error('initTextures 需要 stage 与 button 元素。');
  const baseURL = new URL('./', import.meta.url).href;
  let defaults = defaultSkin(), skin, db = null, destroyed = false, visible = false;
  let saveTimer = 0, writeQueue = Promise.resolve(), lastFocus = null, stageInert = false, previousOverflow = '';
  let mutationVersion = 0, revision = 0, pendingJobs = 0, storageWarningShown = false;
  const timers = new Set(), imageJobs = new Map();
  const scheduled = (callback, delay) => { const timer = setTimeout(() => { timers.delete(timer); callback(); }, delay); timers.add(timer); return timer; };
  try {
    const response = await fetch(new URL('./skins/default.json', import.meta.url));
    if (response.ok) defaults = validateSkin(await response.json(), { baseURL });
  } catch { /* Built-in registry remains complete when a skin file is absent. */ }
  skin = clone(defaults);
  let startupWarning = '';
  try {
    db = await openDatabase();
    const stored = await databaseOperation(db, 'readonly', store => store.get('current'));
    if (stored) {
      try { skin = migrateStoredSkin(stored, { baseURL }); }
      catch { startupWarning = '上次的贴图配置不兼容，已使用默认皮肤。'; }
    }
  } catch { startupWarning = '本机贴图存储不可用；本次仍可换图，请导出配置留存。'; }

  const overlay = element('div', 'texture-editor'); overlay.hidden = true;
  const panel = element('section', 'texture-editor__panel');
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', 'texture-editor-title');
  const header = element('header', 'texture-editor__header');
  const titleGroup = element('div'); titleGroup.append(element('p', 'texture-editor__eyebrow', 'WORKBENCH / MATERIALS'));
  const title = element('h2', '', '工作台贴图'); title.id = 'texture-editor-title'; titleGroup.append(title);
  const closeButton = element('button', 'texture-editor__close', '×'); closeButton.type = 'button'; closeButton.setAttribute('aria-label', '关闭贴图编辑');
  header.append(titleGroup, closeButton);
  const lead = element('p', 'texture-editor__lead', '逐层更换场景、完整设备贴图、卡面与图标；文字、按钮和谱线保持独立。修改立即预览，并保存在当前浏览器。');
  const nameLabel = element('label', 'texture-editor__name', '皮肤名称');
  const nameInput = element('input'); nameInput.type = 'text'; nameInput.maxLength = 80; nameInput.value = skin.name; nameLabel.append(nameInput);
  const tools = element('div', 'texture-editor__toolbar');
  const importButton = element('button', '', '导入配置'), exportButton = element('button', '', '导出配置'), resetButton = element('button', 'texture-editor__reset', '恢复默认');
  for (const node of [importButton, exportButton, resetButton]) node.type = 'button';
  tools.append(importButton, exportButton, resetButton);
  const jsonInput = element('input'); jsonInput.type = 'file'; jsonInput.accept = '.json,application/json'; jsonInput.hidden = true;
  const status = element('p', 'texture-editor__status', db ? '本机保存已启用 · 不会上传你的图片' : '仅本次会话可用 · 请导出配置留存'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  const list = element('div', 'texture-editor__layers');
  const controls = new Map();
  for (const layer of TEXTURE_LAYERS) {
    const section = element('section', 'texture-layer'); section.dataset.layer = layer.id;
    const thumbnail = element('div', `texture-layer__thumbnail${layer.id.startsWith('icon.') ? ' is-icon' : ''}`), preview = element('img'); preview.alt = `${layer.label}当前贴图`; preview.loading = 'lazy'; thumbnail.append(preview);
    const details = element('div', 'texture-layer__details');
    details.append(element('h3', '', layer.label), element('p', 'texture-layer__hint', layer.hint));
    const origin = element('span', 'texture-layer__origin');
    const actions = element('div', 'texture-layer__actions');
    const upload = element('button', '', '选择图片'), restore = element('button', 'texture-layer__restore', '还原本层'); upload.type = restore.type = 'button';
    const input = element('input'); input.type = 'file'; input.accept = 'image/png,image/jpeg,image/webp,image/gif,image/avif'; input.hidden = true;
    actions.append(upload, restore, input);
    details.append(origin, actions);
    section.append(thumbnail, details);
    let fit, opacity, output, tileSize, tileOutput, settingsBox;
    if (!layer.id.startsWith('icon.')) {
      settingsBox = element('div', 'texture-layer__settings');
      const fitLabel = element('label', '', '铺放'); fit = element('select'); fit.setAttribute('aria-label', `${layer.label}铺放方式`);
      for (const [value, text] of [['cover', '覆盖'], ['contain', '完整显示'], ['repeat', '平铺'], ['stretch', '拉伸']]) { const option = element('option', '', text); option.value = value; fit.append(option); }
      fitLabel.append(fit);
      const opacityLabel = element('label', 'texture-layer__range', '贴图强度'); opacity = element('input'); opacity.type = 'range'; opacity.min = 0; opacity.max = 100; opacity.step = 1; opacity.setAttribute('aria-label', `${layer.label}贴图强度`); output = element('output'); opacityLabel.append(opacity, output);
      const tileLabel = element('label', 'texture-layer__range', '平铺尺寸'); tileSize = element('input'); tileSize.type = 'range'; tileSize.min = 64; tileSize.max = 2048; tileSize.step = 16; tileSize.setAttribute('aria-label', `${layer.label}平铺尺寸`); tileOutput = element('output'); tileLabel.append(tileSize, tileOutput);
      settingsBox.append(fitLabel, opacityLabel, tileLabel); section.append(settingsBox);
      fit.addEventListener('change', () => updateLayer(layer.id, { fit: fit.value }));
      opacity.addEventListener('input', () => updateLayer(layer.id, { opacity: Number(opacity.value) / 100 }));
      tileSize.addEventListener('input', () => updateLayer(layer.id, { tileSize: Number(tileSize.value) }));
    }
    controls.set(layer.id, { preview, origin, upload, input, restore, fit, opacity, output, tileSize, tileOutput, settingsBox });
    upload.addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
      const file = input.files?.[0]; input.value = ''; if (!file) return;
      const version = mutationVersion, job = (imageJobs.get(layer.id) || 0) + 1; imageJobs.set(layer.id, job); pendingJobs++; upload.disabled = true;
      status.textContent = `正在读取${layer.label}…`;
      try {
        const src = await readRaster(file);
        if (destroyed || version !== mutationVersion || imageJobs.get(layer.id) !== job) return;
        const next = clone(skin); next.layers[layer.id].src = src; skin = validateSkin(next, { baseURL }); apply(); refresh(layer.id); persist();
        notify(`${layer.label}已替换，操作区域保持不变。`);
      } catch (error) { if (!destroyed) report(error.message); }
      finally { pendingJobs--; if (!destroyed) upload.disabled = false; }
    });
    restore.addEventListener('click', () => { imageJobs.set(layer.id, (imageJobs.get(layer.id) || 0) + 1); skin.layers[layer.id] = clone(defaults.layers[layer.id]); apply(); refresh(layer.id); persist(); });
    list.append(section);
  }
  const note = element('p', 'texture-editor__footnote', '支持 PNG / JPEG / WebP / GIF / AVIF，每张最多 8 MB，整套最多 32 MB。透明图片适合图标。配置文件包含你上传的图片，可在其他浏览器导入。');
  panel.append(header, lead, nameLabel, tools, jsonInput, status, list, note); overlay.append(panel); document.body.append(overlay);

  function report(message) { status.textContent = message; status.classList.add('is-warning'); notify(message); }
  function applyImages(root = stage) {
    const images = [];
    if (root.matches?.('img[data-texture]')) images.push(root);
    images.push(...(root.querySelectorAll?.('img[data-texture]') || []));
    for (const img of images) {
      const layer = skin.layers[img.dataset.texture]; if (!layer) continue;
      const src = new URL(layer.src, baseURL).href;
      if (img.src !== src) img.src = src;
    }
  }
  function apply() {
    // Explicit workshop imports win over an album's built-in surfaces.
    for (const [id, flag] of Object.entries({room:'customRoom',card:'customCard',cardback:'customCardback','paper.foreground':'customForeground','deck-stack':'customDeck'})) {
      stage.dataset[flag] = String(JSON.stringify(skin.layers[id]) !== JSON.stringify(defaults.layers[id]));
    }
    for (const layer of TEXTURE_LAYERS) {
      if (layer.id.startsWith('icon.')) continue;
      const values = layerProperties({ ...skin.layers[layer.id], src: new URL(skin.layers[layer.id].src, baseURL).href });
      const prefix = layerVariablePrefix(layer.id);
      stage.style.setProperty(prefix, values.image);
      stage.style.setProperty(`${prefix}-size`, values.size);
      stage.style.setProperty(`${prefix}-repeat`, values.repeat);
      stage.style.setProperty(`${prefix}-opacity`, values.opacity);
    }
    stage.dataset.skinName = skin.name; applyImages();
    stage.dispatchEvent(new CustomEvent('textureschange', { detail: { name: skin.name } }));
  }
  function refresh(id) {
    const layer = skin.layers[id], ui = controls.get(id);
    ui.preview.src = new URL(layer.src, baseURL).href;
    ui.origin.textContent = layer.src.startsWith('data:') ? '已上传 · 随配置保存' : layer.src === defaults.layers[id].src ? '默认素材' : '本站图片';
    if (ui.fit) {
      ui.fit.value = layer.fit; ui.opacity.value = layer.opacity * 100; ui.output.value = `${Math.round(layer.opacity * 100)}%`;
      ui.tileSize.value = layer.tileSize; ui.tileSize.disabled = layer.fit !== 'repeat'; ui.tileOutput.value = `${layer.tileSize}px`;
      ui.preview.style.objectFit = layer.fit === 'stretch' ? 'fill' : layer.fit === 'repeat' ? 'cover' : layer.fit;
    }
  }
  function refreshAll() { nameInput.value = skin.name; for (const layer of TEXTURE_LAYERS) refresh(layer.id); }
  function updateLayer(id, patch) { Object.assign(skin.layers[id], patch); apply(); refresh(id); persist(); }
  function persist() {
    revision++;
    status.classList.remove('is-warning');
    clearTimeout(saveTimer); timers.delete(saveTimer);
    if (!db) {
      status.textContent = '已应用 · 本机存储不可用，请导出配置留存。';
      if (!storageWarningShown) { storageWarningShown = true; notify(status.textContent); }
      return;
    }
    status.textContent = '已应用 · 正在保存…';
    saveTimer = scheduled(() => { saveTimer = 0; queueWrite(); }, 400);
  }
  function queueWrite() {
    if (!db || destroyed) return writeQueue;
    // Internal storage marker preserves explicit imports of an older built-in card after reload.
    const snapshot = { ...clone(skin), builtinAssetRevision: BUILTIN_ASSET_REVISION }, writeRevision = revision;
    writeQueue = writeQueue.catch(() => {}).then(() => databaseOperation(db, 'readwrite', store => store.put(snapshot, 'current'))).then(() => {
      if (!destroyed && writeRevision === revision) { status.textContent = '已保存在当前浏览器 · 不会上传你的图片'; status.classList.remove('is-warning'); }
    }).catch(() => { if (!destroyed) report('贴图已应用，但本机保存失败。请导出配置，避免刷新后丢失。'); });
    return writeQueue;
  }
  function open() {
    if (destroyed || visible) return;
    visible = true; lastFocus = document.activeElement; stageInert = stage.inert; previousOverflow = document.body.style.overflow;
    stage.inert = true; document.body.style.overflow = 'hidden'; overlay.hidden = false;
    overlay.classList.toggle('is-reduced-motion', stage.classList.contains('reduced-motion'));
    closeButton.focus();
    onVisibilityChange(true);
  }
  function close() {
    if (!visible) return;
    visible = false; overlay.hidden = true; stage.inert = stageInert; document.body.style.overflow = previousOverflow;
    if (lastFocus?.isConnected) lastFocus.focus();
    if (saveTimer) { clearTimeout(saveTimer); timers.delete(saveTimer); saveTimer = 0; queueWrite(); }
    onVisibilityChange(false);
  }
  function reset() {
    mutationVersion++; skin = clone(defaults); apply(); refreshAll(); persist(); notify('已恢复默认工作台贴图。');
  }
  function keydown(event) {
    if (!visible) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close(); return; }
    event.stopPropagation();
    if (event.key !== 'Tab') return;
    const focusable = [...panel.querySelectorAll('button:not([disabled]),input:not([disabled]):not([hidden]),select:not([disabled]),[tabindex="0"]')].filter(node => node.getClientRects().length);
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
  }
  async function importConfig(raw) {
    const next = validateSkin(raw, { baseURL });
    const operation = ++mutationVersion;
    // Verify all new resources first. A .png filename alone must not permit HTML/SVG.
    const reads = new Map();
    await Promise.all(Object.entries(next.layers).map(async ([id, layer]) => {
      if (layer.src.startsWith('data:')) { await verifyImage(layer.src); return; }
      const url = new URL(layer.src, baseURL).href;
      if (url === new URL(defaults.layers[id].src, baseURL).href) return;
      if (!reads.has(url)) reads.set(url, readSiteRaster(url));
      layer.src = await reads.get(url);
    }));
    if (destroyed || operation !== mutationVersion) return;
    skin = validateSkin(next, { baseURL }); apply(); refreshAll(); persist(); notify('贴图配置已导入。');
  }
  function exportConfig() { return clone(skin); }
  function downloadConfig() {
    if (pendingJobs) { report('图片仍在读取，请稍后再导出。'); return; }
    const blob = new Blob([JSON.stringify(exportConfig(), null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob), link = element('a'); link.href = url; link.download = 'rainy-workbench-skin.json';
    document.body.append(link); link.click(); link.remove();
    // A short delay gives browsers time to consume the download before revoking it.
    scheduled(() => URL.revokeObjectURL(url), 1000); objectURLs.add(url);
    scheduled(() => objectURLs.delete(url), 1100);
  }
  const objectURLs = new Set();
  nameInput.addEventListener('input', () => { skin.name = nameInput.value.trim() || '我的工作台'; stage.dataset.skinName = skin.name; persist(); });
  button.addEventListener('click', open); closeButton.addEventListener('click', close);
  overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', keydown, true);
  importButton.addEventListener('click', () => jsonInput.click()); exportButton.addEventListener('click', downloadConfig); resetButton.addEventListener('click', reset);
  jsonInput.addEventListener('change', async () => {
    const file = jsonInput.files?.[0]; jsonInput.value = ''; if (!file) return;
    if (file.size > 48 * 1024 * 1024) { report('配置文件过大，请将整套图片压缩到 32 MB 以内。'); return; }
    importButton.disabled = true; pendingJobs++;
    try { await importConfig(JSON.parse(await file.text())); }
    catch (error) { if (!destroyed) report(error instanceof SyntaxError ? '配置文件不是有效 JSON。' : error.message); }
    finally { pendingJobs--; if (!destroyed) importButton.disabled = false; }
  });
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') applyImages(record.target);
      else for (const node of record.addedNodes) if (node.nodeType === 1) applyImages(node);
    }
  });
  observer.observe(stage, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-texture'] });
  apply(); refreshAll();
  if (startupWarning) scheduled(() => { if (!destroyed) notify(startupWarning); }, 800);
  function visibilityChange() { if (document.visibilityState === 'hidden' && saveTimer) { clearTimeout(saveTimer); timers.delete(saveTimer); saveTimer = 0; queueWrite(); } }
  document.addEventListener('visibilitychange', visibilityChange);
  return {
    open, close, reset, importConfig, exportConfig,
    async flush() { clearTimeout(saveTimer); timers.delete(saveTimer); saveTimer = 0; await queueWrite(); },
    async destroy() {
      if (destroyed) return;
      close(); const finalWrite = queueWrite(); destroyed = true; mutationVersion++;
      observer.disconnect(); button.removeEventListener('click', open); document.removeEventListener('keydown', keydown, true); document.removeEventListener('visibilitychange', visibilityChange);
      for (const timer of timers) clearTimeout(timer); timers.clear();
      for (const url of objectURLs) URL.revokeObjectURL(url); objectURLs.clear();
      overlay.remove(); await finalWrite; db?.close();
    },
  };
}
