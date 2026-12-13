/** 材料包读取器：只解析结构与解析路径，不含任何渲染逻辑。 */

export const PACK_SCHEMA = 'rainy-workbench-skin/v1';
export const PACK_ID = 'off-center-record/material-pack/v1';

/** 读取并做最小结构校验；失败时抛错，由调用方回退到旧氛围层。 */
export async function loadMaterialPack(url) {
  const response = await fetch(url, { credentials: 'same-origin' });
  if (!response.ok) throw new Error('材料包读取失败（HTTP ' + response.status + '）');
  const pack = await response.json();
  if (pack?.schema !== PACK_SCHEMA) throw new Error('材料包 schema 不兼容：' + pack?.schema);
  if (pack?.package !== PACK_ID) throw new Error('这不是材料包文件：' + pack?.package);
  return { pack, base: new URL('./', new URL(url, location.href)) };
}

/** 材料包内相对路径 -> 绝对 URL */
export function packUrl(base, relative) {
  return new URL(String(relative).replace(/^\.\//, ''), base).href;
}

/** 场景用到的全部资源地址；maps.base 是包内相对路径，maps.root 是仓库内路径（给工具用）。 */
export function sceneResources(base, pack, sceneId) {
  const scene = pack.scene?.[sceneId];
  if (!scene) throw new Error('材料包没有场景：' + sceneId);
  const dir = scene.maps.base ?? ('maps/' + sceneId);
  const maps = {};
  for (const key of ['control', 'depth', 'glass', 'flow', 'lampmap']) {
    if (scene.maps[key]) maps[key] = packUrl(base, dir + '/' + scene.maps[key]);
  }
  const noise = pack.fx?.sharedNoise?.src ? packUrl(base, pack.fx.sharedNoise.src) : null;
  return { scene, maps, noise };
}

/** 固有层贴图在网页端站点里的绝对地址；材料包按路径引用网页端现有素材。 */
export function plateUrl(appBase, scene, plateId) {
  const src = scene?.plates?.[plateId]?.src;
  return src ? new URL(src, appBase).href : null;
}

/** 十六进制颜色 -> 0..1 三元组 */
export function hexToRgb(hex) {
  const value = parseInt(String(hex).replace('#', ''), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}
