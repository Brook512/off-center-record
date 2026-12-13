/** 场景氛围层入口：优先用材料包驱动的 SceneRenderer，读取失败时回退到旧的 PaperAtmosphere。
 *  对外接口与 PaperAtmosphere 一致（resize / setSettings / setActive / dispose），
 *  所以 app.js 不需要知道当前跑的是哪一套。 */
import { PaperAtmosphere } from './paper-atmosphere.js';
import { SceneRenderer } from './scene-renderer.js';
import { loadMaterialPack } from './material-pack.js';

const DEFAULT_PACK_URL = new URL('./material-pack/package.json', import.meta.url).href;

export function createSceneAtmosphere(stage, options = {}) {
  const query = new URLSearchParams(location.search);
  const url = query.get('pack') || options.packUrl || DEFAULT_PACK_URL;
  let settings = {}, active = true, renderer = null, pack = null;
  let current = new PaperAtmosphere(stage);
  const handle = {
    get renderer() { return renderer; },
    get pack() { return pack; },
    get legacy() { return renderer === null; },
    ready: null,
    resize() { current.resize(); },
    setSettings(next) { settings = { ...settings, ...next }; current.setSettings(settings); },
    setActive(value) { active = Boolean(value); current.setActive(active); },
    dispose() { current.dispose(); },
  };
  const syncPlate = () => {
    const room = stage.querySelector('.room-layer');
    const match = room ? /url\("?([^")]+)"?\)/.exec(getComputedStyle(room).backgroundImage) : null;
    if (renderer) renderer.setPlateUrl(match ? match[1] : null);
  };
  handle.ready = loadMaterialPack(url).then(loaded => {
    pack = loaded.pack;
    const next = new SceneRenderer(stage, {
      pack: loaded.pack,
      base: loaded.base,
      sceneId: options.sceneId,
      appBase: new URL('./', import.meta.url),
    });
    return next.load().then(() => {
      current.dispose();
      renderer = next;
      current = next;
      current.setSettings(settings);
      current.setActive(active);
      syncPlate();
      const observer = new MutationObserver(syncPlate);
      observer.observe(stage, { attributes: true, attributeFilter: ['data-album-theme', 'data-custom-room', 'style'] });
      stage.addEventListener('textureschange', syncPlate);
      next.detachWatch = () => { observer.disconnect(); stage.removeEventListener('textureschange', syncPlate); };
      return next;
    });
  }).catch(error => {
    console.warn('材料包不可用，沿用旧氛围层：', error);
    return null;
  });
  return handle;
}
