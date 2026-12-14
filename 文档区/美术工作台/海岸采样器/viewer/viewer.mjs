import {
  MathUtils, PerspectiveCamera, Raycaster, Scene, Spherical, Vector2, Vector3, WebGLRenderer
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { models } from './catalog.mjs';
import { disposeModel, fitDepth, frame, indexModel, orbitFrame, roomPose } from './geometry.mjs';
import { paintBackdrop, setupLighting } from './lighting.mjs';
import { readModel } from './payload.mjs';

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const stage = $('#stage'), screen = $('#screen'), backdrop = $('#backdrop');
const list = $('#parts'), search = $('#search'), selectedBadge = $('#selected');
const query = new URLSearchParams(location.search).get('model');
const initialId = Object.hasOwn(models,query) ? query : 'sampler';
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const fmt = number => number.toLocaleString('zh-CN');
const scene = new Scene();
const camera = new PerspectiveCamera(28, 16/9, .01, 150);
const loader = new GLTFLoader();
const raycaster = new Raycaster();
const outputWidth = 1920, outputHeight = 1080;
const directions = { top:[0,1,.00001], front:[0,0,1], side:[1,0,0] };
let renderer, controls, lighting, model, id, bytes, selection, isolated;
let mode = 'group', background = 'sea', busy = false;
let tween, scheduled = false, previous = 0, view = 'default';
let highlight = [], highlights = new Map(), buttons = new Map(), toastTimer;

function press(selector, key, value) {
  for (const element of all(selector)) element.setAttribute('aria-pressed', String(element.dataset[key] === value));
}

function toast(text) {
  clearTimeout(toastTimer);
  $('#toast').textContent = text;
  $('#toast').hidden = false;
  toastTimer = setTimeout(() => { $('#toast').hidden = true; }, 2500);
}

function status(text, error = false) {
  $('#status').hidden = !text;
  stage.setAttribute('aria-busy', String(!!text && !error));
  $('.spinner').hidden = error;
  $('#message').textContent = text || '';
  $('#retry').hidden = !error;
}

function invalidate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(draw);
}

function draw(time) {
  scheduled = false;
  if (!model || !renderer || busy) return;
  if (tween) {
    const u = MathUtils.clamp((time - tween.start) / 380, 0, 1);
    const k = u*u*(3-2*u);
    const { a, b, from, target } = tween;
    controls.target.lerpVectors(from, target, k);
    camera.position.setFromSphericalCoords(
      MathUtils.lerp(a.radius, b.radius, k), MathUtils.lerp(a.phi, b.phi, k), MathUtils.lerp(a.theta, b.theta, k)
    ).add(controls.target);
    if (u === 1) tween = null;
  }
  controls.update(tween ? 0 : Math.min(.1, (time - previous) / 1000));
  previous = time;
  fitDepth(camera, isolated || model.whole, controls.target);
  lighting.update(camera, background === 'clear');
  renderer.render(scene, camera);
  if (tween || controls.autoRotate) invalidate();
}

function setView(name) {
  view = name;
  press('[data-view]', 'view', view);
}

function spin(enabled) {
  if (enabled) {
    tween = null;
    if (model && view && !busy) {
      const dir = camera.position.clone().sub(controls.target);
      const safeY = MathUtils.clamp(1 - 170 / stage.clientHeight, .65, .85);
      move(orbitFrame(isolated || model.whole, dir, camera.aspect, camera.fov, .91, safeY), true);
    }
    setView(null);
  }
  controls.autoRotate = enabled;
  $('#spin').setAttribute('aria-pressed', String(enabled));
  $('#spin use').setAttribute('href', enabled ? '#pause' : '#rotate');
  $('#spin span').textContent = enabled ? '暂停' : '旋转';
  $('#spin').title = enabled ? '暂停旋转 (R)' : '自动旋转 (R)';
  invalidate();
}

function move(pose, animate) {
  const { target, position } = pose;
  const from = controls.target.clone();
  const a = new Spherical().setFromVector3(camera.position.clone().sub(from));
  const b = new Spherical().setFromVector3(position.clone().sub(target));
  b.theta += Math.round((a.theta - b.theta) / (Math.PI * 2)) * Math.PI * 2;
  tween = null;
  if (animate && !motion.matches && a.radius > 0) {
    tween = { from, target, a, b, start:performance.now() };
  } else {
    controls.target.copy(target);
    camera.position.copy(position);
    controls.update();
  }
  invalidate();
}

function poseFor(part, name, aspect, fov, output = false) {
  const data = models[id];
  if (part === model.whole && name === 'default' && data.target) return roomPose(data, aspect);
  const direction = name ? new Vector3(...(directions[name] || data.view)) : camera.position.clone().sub(controls.target);
  const safeY = output ? .87 : MathUtils.clamp(1 - 2 * 85 / stage.clientHeight, .65, .85);
  return frame(part, direction, aspect, fov, .91, safeY);
}

function aim(name, part = isolated || model?.whole, animate = true) {
  if (!part || busy) return;
  spin(false);
  setView(name);
  move(poseFor(part, name, camera.aspect, camera.fov), animate);
}

function fit() {
  if (!model || busy) return;
  const part = selection || isolated || model.whole;
  if (part === model.whole && models[id].target) aim('default');
  else aim(null, part);
}

function resize() {
  if (!renderer || !lighting) return;
  const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight);
  const ratio = Math.min(2.5, Math.max(devicePixelRatio, Math.min(outputWidth/w, outputHeight/h)), 4096/Math.max(w,h));
  renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
  backdrop.width = screen.width;
  backdrop.height = screen.height;
  paintBackdrop(backdrop, background);
  camera.aspect = w/h;
  camera.fov = models[id]?.target ? roomPose(models[id],camera.aspect).fov : 28;
  camera.updateProjectionMatrix();
  if (model && view) aim(view, isolated || model.whole, false);
  invalidate();
}

function lightSettings() {
  const values = all('.light input').map(element => {
    const value = element.valueAsNumber;
    const text = element.id === 'exposure' ? (value > 0 ? '+' : '') + value.toFixed(1)
      : value + (element.id === 'ambient' ? '%' : '°');
    element.nextElementSibling.value = text;
    element.style.setProperty('--fill', 100 * (value-element.min)/(element.max-element.min) + '%');
    return value;
  });
  lighting.adjust(...values);
  invalidate();
}

function showHighlight(on) {
  for (const {object, material, tint} of highlight) object.material = on ? tint : material;
}

function clearHighlight() {
  showHighlight(false);
  for (const material of highlights.values()) material.dispose();
  highlight = [];
  highlights.clear();
}

function tintMaterial(material) {
  if (!highlights.has(material)) {
    const tinted = material.clone();
    if (tinted.emissive) {
      tinted.emissiveIntensity = Math.max(1, tinted.emissiveIntensity);
      tinted.emissive.r += .26 / tinted.emissiveIntensity;
      tinted.emissive.g += .11 / tinted.emissiveIntensity;
      tinted.emissive.b += .018 / tinted.emissiveIntensity;
    } else if (tinted.color) {
      tinted.color.offsetHSL(0,0,.16);
    }
    highlights.set(material,tinted);
  }
  return highlights.get(material);
}

function updateStats() {
  if (!model) return;
  const part = isolated || model.whole;
  $('#stats').textContent = fmt(part.meshes.length) + ' 个网格　/　' + fmt(part.triangles) + ' 个三角形';
}

function select(row, scroll = true) {
  clearHighlight();
  buttons.get(selection)?.setAttribute('aria-pressed','false');
  selection = row;
  if (selection && selection !== isolated) {
    for (const { object } of selection.meshes) {
      const material = object.material;
      const tint = Array.isArray(material) ? material.map(tintMaterial) : tintMaterial(material);
      highlight.push({object, material, tint});
    }
    showHighlight(true);
  }
  const button = buttons.get(selection);
  if (button) {
    button.setAttribute('aria-pressed','true');
    if (scroll) {
      const {top,bottom} = button.getBoundingClientRect();
      const box = list.getBoundingClientRect();
      if (top < box.top) list.scrollTop += top - box.top;
      if (bottom > box.bottom) list.scrollTop += bottom - box.bottom;
    }
  }
  const active = selection || isolated;
  selectedBadge.hidden = !active;
  if (active) {
    $('#selected span').textContent = (active === isolated ? '已隔离　' : '') + (mode === 'mesh' ? active.detail || active.label : active.label);
    $('#selected span').title = active.name;
    const action = active === isolated ? '显示全部' : '取消选择';
    $('#selected button').title = action;
    $('#selected button').setAttribute('aria-label',action);
  }
  $('#isolate').disabled = !selection || selection === isolated;
  $('#restore').disabled = !isolated && !selection;
  invalidate();
}

function refreshList() {
  buttons.clear();
  list.replaceChildren();
  if (!model) return;
  const filter = search.value.toLowerCase().trim();
  const entries = model[mode];
  const nodes = document.createDocumentFragment();
  for (const row of entries) {
    if (isolated && row.meshes.some(item => !item.object.visible)) continue;
    const description = mode === 'mesh' ? row.detail || row.label : row.label;
    if (filter && !(description + ' ' + row.name).toLowerCase().includes(filter)) continue;
    const button = document.createElement('button');
    button.innerHTML = '<svg aria-hidden="true"><use href="#cube"/></svg><span></span><small></small>';
    button.querySelector('span').textContent = description;
    button.querySelector('small').textContent = row.rank >= 0 && mode === 'group' ? row.name : fmt(row.triangles) + ' △';
    button.title = description + '　/　' + row.name + '　·　' + fmt(row.meshes.length) + ' 个网格　·　' + fmt(row.triangles) + ' 个三角形';
    button.setAttribute('aria-pressed',String(row === selection));
    button.onclick = () => select(row,false);
    button.ondblclick = fit;
    buttons.set(row,button);
    nodes.append(button);
  }
  if (!buttons.size) {
    const empty = document.createElement('p');
    empty.textContent = filter ? '未找到匹配的部件' : '切换到网格查看此部件';
    nodes.append(empty);
  }
  list.append(nodes);
  list.scrollTop = 0;
}

function setMode(next) {
  mode = next;
  press('[data-mode]','mode',mode);
  search.value = '';
  refreshList();
  if (selection && !buttons.has(selection)) select(null);
}

function limitTo(row) {
  if (busy || !model) return;
  isolated = row;
  const visible = new Set((isolated || model.whole).meshes);
  for (const item of model.mesh) item.object.visible = visible.has(item);
  lighting.frameShadow(isolated || model.whole, !isolated && !!models[id].target);
  search.value = '';
  refreshList();
  select(isolated);
  updateStats();
  aim(isolated ? null : 'default');
}

function pick(event) {
  if (!model || busy) return null;
  const rect = screen.getBoundingClientRect();
  const pointer = new Vector2(2 * (event.clientX-rect.left) / rect.width - 1, 1 - 2 * (event.clientY-rect.top) / rect.height);
  raycaster.setFromCamera(pointer,camera);
  const leaves = isolated || model.whole;
  const hit = raycaster.intersectObjects(leaves.meshes.map(item => item.object), false)[0];
  if (!hit) return null;
  const item = model.lookup.get(hit.object);
  if (mode === 'group' && (!isolated || item.group.meshes.every(row => row.object.visible))) return item.group;
  return item;
}

function release() {
  select(null);
  if (model) {
    scene.remove(model.root);
    disposeModel(model.root);
  }
  model = bytes = isolated = null;
  $('#restore').disabled = true;
  selectedBadge.hidden = true;
  $('#stats').textContent = '';
  setMode('group');
}

async function load(next) {
  if (busy || !Object.hasOwn(models,next)) return;
  busy = true;
  spin(false);
  tween = null;
  id = next;
  const label = models[id].label;
  $('#title').textContent = label;
  document.title = label + ' · 三维检视';
  press('[data-id]','id',id);
  for (const button of all('nav button, #save, #download')) button.disabled = true;
  status('正在载入' + label + '…');
  release();
  let root;
  try {
    bytes = await readModel(id, () => status('正在解压' + label + '…'));
    status('正在准备材质…');
    const gltf = await loader.parseAsync(bytes, '');
    root = gltf.scene;
    model = indexModel(root);
    for (const row of model.mesh) {
      row.object.castShadow = true;
      row.object.receiveShadow = true;
    }
    scene.add(root);
    const diagonal = model.whole.bounds.getSize(new Vector3()).length();
    controls.minDistance = diagonal * .001;
    controls.maxDistance = diagonal * 18;
    lighting.frameShadow(model.whole, !!models[id].target);
    updateStats();
    refreshList();
    $('#save').disabled = $('#download').disabled = false;
    busy = false;
    setView('default');
    resize();
    draw(performance.now());
    status('');
    try {
      const url = new URL(location.href);
      url.searchParams.set('model', id);
      history.replaceState(null, '', url);
    } catch { /* Some file:// origins restrict history manipulation. */ }
  } catch (error) {
    console.error(error);
    if (!model && root) disposeModel(root);
    busy = false;
    release();
    status(error.message || '模型无法载入。', true);
    $('#save').disabled = true;
    $('#download').disabled = false;
  }
  for (const button of all('nav button')) button.disabled = false;
}

function download(href, filename) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  download(url,filename);
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function saveModel() {
  const filename = id + '.glb';
  if (bytes) saveBlob(new Blob([bytes],{type:'model/gltf-binary'}),filename);
  else download(models[id].file, filename);
}

function exportImage() {
  if (!model || busy) return;
  const w = screen.width, h = screen.height;
  const filename = id + (isolated ? '-' + isolated.name.replace(/[^\w-]+/g,'_') : '') + '-1920x1080.png';
  try {
    const output = document.createElement('canvas');
    output.width = outputWidth;
    output.height = outputHeight;
    paintBackdrop(output, background);
    const exportCam = camera.clone();
    let exportTarget = controls.target;
    exportCam.aspect = outputWidth / outputHeight;
    if (view && !tween) {
      exportCam.fov = models[id].target ? roomPose(models[id], exportCam.aspect).fov : 28;
      const pose = poseFor(isolated || model.whole, view, exportCam.aspect, exportCam.fov, true);
      exportCam.position.copy(pose.position);
      exportCam.lookAt(pose.target);
      exportTarget = pose.target;
    } else if (camera.aspect > exportCam.aspect) {
      // Preserve the entire user-composed framing when exporting a wider viewport.
      exportCam.fov = MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.aspect / exportCam.aspect));
    }
    fitDepth(exportCam, isolated || model.whole, exportTarget);
    renderer.setSize(outputWidth, outputHeight, false);
    if (screen.width !== outputWidth || screen.height !== outputHeight) throw new Error('画布尺寸不正确');
    showHighlight(false);
    lighting.update(exportCam, background === 'clear');
    renderer.render(scene, exportCam);
    output.getContext('2d').drawImage(screen,0,0);
    output.toBlob(blob => {
      if (!blob) { toast('导出失败，请重试'); return; }
      saveBlob(blob,filename);
      toast('已导出 PNG　1920 × 1080');
    }, 'image/png');
  } catch (error) {
    console.error(error);
    toast('无法导出，请检查 WebGL 和下载权限');
  } finally {
    showHighlight(true);
    renderer.setSize(w,h,false);
    invalidate();
  }
}

function bind() {
  for (const button of all('nav button')) button.onclick = () => {
    if (button.dataset.id !== id || !model) load(button.dataset.id);
  };
  for (const button of all('[data-view]')) button.onclick = () => aim(button.dataset.view);
  for (const button of all('[data-mode]')) button.onclick = () => setMode(button.dataset.mode);
  for (const button of all('.palette button')) button.onclick = () => {
    background = button.dataset.bg;
    stage.dataset.bg = background;
    press('.palette button','bg',background);
    paintBackdrop(backdrop,background);
    invalidate();
  };
  for (const slider of all('.light input')) slider.oninput = lightSettings;
  $('#resetLight').onclick = () => {
    for (const slider of all('.light input')) slider.value = slider.defaultValue;
    lightSettings();
  };
  search.oninput = refreshList;
  $('#save').onclick = exportImage;
  $('#download').onclick = saveModel;
  $('#isolate').onclick = () => limitTo(selection);
  $('#restore').onclick = () => limitTo(null);
  $('#fit').onclick = fit;
  $('#spin').onclick = () => spin(!controls.autoRotate);
  $('#selected button').onclick = () => {
    if (isolated && (!selection || selection === isolated)) limitTo(null);
    else select(null);
  };
  $('#retry').onclick = () => load(id);
  if (document.fullscreenEnabled) {
    $('#fullscreen').onclick = async () => {
      try {
        if (!document.fullscreenElement) await stage.requestFullscreen();
        else await document.exitFullscreen();
      } catch { toast('浏览器没有允许全屏显示'); }
    };
    document.addEventListener('fullscreenchange', () => {
      const active = !!document.fullscreenElement;
      $('#fullscreen use').setAttribute('href',active ? '#shrink' : '#expand');
      $('#fullscreen').title = active ? '退出全屏' : '全屏预览';
      $('#fullscreen').setAttribute('aria-label',$('#fullscreen').title);
      resize();
    });
  } else $('#fullscreen').hidden = true;

  let down;
  screen.addEventListener('pointerdown', event => {
    down = event.isPrimary && event.button === 0 ? {x:event.clientX, y:event.clientY} : null;
  });
  screen.addEventListener('pointermove', event => {
    if (down && Math.hypot(event.clientX-down.x,event.clientY-down.y) > 5) down = null;
  });
  screen.addEventListener('pointercancel', () => { down = null; });
  screen.addEventListener('pointerup', event => {
    if (!down || event.button !== 0 || busy) return;
    down = null;
    const row = pick(event);
    if (row && search.value && !buttons.has(row)) { search.value = ''; refreshList(); }
    select(row);
  });
  screen.ondblclick = () => { if (selection) fit(); else aim('default'); };
  controls.addEventListener('change',invalidate);
  controls.addEventListener('start',() => {
    tween = null;
    spin(false);
  });
  screen.addEventListener('pointermove', event => { if (event.buttons && !down) setView(null); });
  screen.addEventListener('wheel', () => setView(null), {passive:true});
  screen.addEventListener('touchmove', () => setView(null), {passive:true});

  document.addEventListener('keydown',event => {
    if (!model || busy || event.target.tagName === 'INPUT' || event.altKey || event.metaKey || event.ctrlKey || event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'r') spin(!controls.autoRotate);
    if (key === 'f') fit();
    if (key === 'escape') {
      if (isolated) limitTo(null);
      else select(null);
    }
  });
  screen.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    status('图形上下文已丢失，请重新载入页面。',true);
    $('#retry').onclick = () => location.reload();
  });
  new ResizeObserver(resize).observe(stage);
}

function init() {
  id = initialId;
  if (!globalThis.DecompressionStream || !screen.getContext('webgl2',{antialias:true,alpha:true})) {
    throw new Error('需要支持 WebGL 2 和 gzip 的浏览器，请启用硬件加速后重试。');
  }
  renderer = new WebGLRenderer({canvas:screen, antialias:true, alpha:true});
  renderer.setClearColor(0,0);
  controls = new OrbitControls(camera,screen);
  controls.autoRotateSpeed = 1.05;
  controls.rotateSpeed = .72;
  controls.zoomSpeed = 1.1;
  controls.enableDamping = false;
  lighting = setupLighting(scene,renderer);
  bind();
  lightSettings();
  resize();
  load(initialId);
}

try { init(); }
catch (error) {
  console.error(error);
  status(error.message || '无法启动 WebGL。',true);
  $('#retry').onclick = () => location.reload();
  $('#download').disabled = false;
  $('#download').onclick = saveModel;
  for (const button of all('nav button')) button.onclick = () => {
    id = button.dataset.id;
    press('[data-id]','id',id);
    $('#title').textContent = models[id].label;
  };
  press('[data-id]','id',id);
}
