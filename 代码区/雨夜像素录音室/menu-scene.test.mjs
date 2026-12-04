import test from 'node:test';
import assert from 'node:assert/strict';
import { MenuScene, menuRenderSize } from './dist/menu-scene.js';

class Events {
  constructor() { this.listeners = new Map(); }
  addEventListener(type, handler) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(handler);
  }
  removeEventListener(type, handler) { this.listeners.get(type)?.delete(handler); }
  dispatch(type, event = {}) { for (const listener of [...(this.listeners.get(type) || [])]) listener(event); }
  count(type) { return this.listeners.get(type)?.size || 0; }
}

function fakeGL({ compileOK = true } = {}) {
  let id = 0;
  const resources = new Set(), draws = [], values = {};
  const allocate = type => { const handle = { type, id: ++id }; resources.add(handle); return handle; };
  const release = handle => { assert.ok(resources.delete(handle), 'GPU handles must be deleted exactly once'); };
  return {
    VERTEX_SHADER: 1, FRAGMENT_SHADER: 2, COMPILE_STATUS: 3, LINK_STATUS: 4,
    ARRAY_BUFFER: 5, STATIC_DRAW: 6, FLOAT: 7, TRIANGLES: 8, COLOR_BUFFER_BIT: 9,
    resources, draws, values, lost: false, clears: 0, loses: 0,
    createShader: () => allocate('shader'), shaderSource() {}, compileShader() {},
    getShaderParameter: () => compileOK, deleteShader: release,
    createProgram: () => allocate('program'), attachShader() {}, linkProgram() {},
    getProgramParameter: () => true, deleteProgram: release,
    createBuffer: () => allocate('buffer'), bindBuffer() {}, bufferData() {}, deleteBuffer: release,
    getAttribLocation: () => 0, getUniformLocation: (_, name) => name,
    useProgram() {}, enableVertexAttribArray() {}, vertexAttribPointer() {},
    viewport(_, __, width, height) { this.viewportSize = { width, height }; },
    uniform2f(name, ...value) { values[name] = value; },
    uniform1f(name, value) { values[name] = value; },
    uniform4f(name, ...value) { values[name] = value; },
    uniform4fv(name, value) { values[name] = [...value]; },
    drawArrays() { draws.push({ flags: [...values.uFlags], time: values.uScene[2] }); },
    clearColor() {}, clear() { this.clears++; },
    isContextLost() { return this.lost; },
    getExtension(name) {
      return name === 'WEBGL_lose_context' ? { loseContext: () => { this.lost = true; this.loses++; } } : null;
    },
  };
}

function harness({ webgl = true, compileOK = true, coarse = false } = {}) {
  const doc = new Events(), view = new Events(), frames = new Map(), observers = [], allGL = [];
  let time = 0, frameId = 0;
  doc.hidden = false; doc.defaultView = view;
  Object.assign(view, {
    innerWidth: 1920, devicePixelRatio: 2, performance: { now: () => time },
    matchMedia: () => ({ matches: coarse }),
    requestAnimationFrame(fn) { const id = ++frameId; frames.set(id, fn); return id; },
    cancelAnimationFrame(id) { frames.delete(id); },
    ResizeObserver: class {
      constructor(callback) { this.callback = callback; this.connected = false; observers.push(this); }
      observe() { this.connected = true; }
      disconnect() { this.connected = false; }
    },
  });
  function canvas(className = '') {
    const node = new Events();
    let gl = null;
    const getContext = () => {
      if (webgl && !gl) { gl = fakeGL({ compileOK }); allGL.push(gl); }
      return gl;
    };
    Object.assign(node, {
      className, style: { visibility: '', pointerEvents: '', mixBlendMode: '' },
      width: 300, height: 150, ownerDocument: doc,
      getContext, setAttribute() {},
      remove() { this.parentNode?.removeChild(this); },
    });
    Object.defineProperty(node, 'gl', { get: getContext });
    return node;
  }
  doc.createElement = () => canvas();
  function root({ hasRain = true } = {}) {
    const children = [canvas('menu-atmosphere')];
    if (hasRain) children.unshift(canvas('menu-rain'));
    const node = {
      ownerDocument: doc, dataset: {}, children,
      get firstChild() { return this.children[0] || null; },
      getBoundingClientRect: () => ({ width: 1920, height: 1080 }),
      querySelector(selector) {
        const className = selector.replace(/^canvas\./, '').replace(/^\./, '');
        return this.children.find(child => child.className === className) || null;
      },
      appendChild(child) { child.parentNode = this; this.children.push(child); },
      insertBefore(child, next) {
        child.parentNode = this;
        const index = this.children.indexOf(next);
        this.children.splice(index < 0 ? this.children.length : index, 0, child);
      },
      removeChild(child) { this.children.splice(this.children.indexOf(child), 1); child.parentNode = null; },
    };
    children.forEach(child => { child.parentNode = node; });
    return node;
  }
  function step(at) {
    time = at;
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach(fn => fn(at));
  }
  function visibility(hidden) { doc.hidden = hidden; doc.dispatch('visibilitychange'); }
  return { doc, view, frames, observers, allGL, root, step, visibility };
}

test('render budgets fit desktop/mobile caps without distorting the scene', () => {
  for (const [width, height, dpr] of [[3840, 2160, 3], [1920, 1080, 2], [640, 360, 3], [1080, 1920, 2]]) {
    for (const coarse of [false, true]) {
      const size = menuRenderSize(width, height, { dpr, coarse });
      assert.ok(size.width <= (coarse ? 960 : 1920));
      assert.ok(size.height <= (coarse ? 540 : 1080));
      assert.ok(Math.abs(size.width / size.height - width / height) < .01);
    }
  }
});

test('30fps ceiling and background suspension avoid accumulating hidden time', () => {
  const h = harness(), root = h.root(), scene = new MenuScene(root);
  assert.equal(scene.mount(root, 'home'), true);
  const rain = root.querySelector('canvas.menu-rain').gl;
  for (let at = 5; at <= 1000; at += 5) h.step(at);
  assert.ok(rain.draws.length <= 31, 'initial frame plus no more than 30 animated frames per second');
  assert.ok(rain.draws.length >= 25);
  const timeBeforeHide = scene.elapsed, drawsBeforeHide = rain.draws.length;
  h.visibility(true);
  assert.equal(h.frames.size, 0);
  h.step(60000);
  assert.equal(rain.draws.length, drawsBeforeHide);
  h.visibility(false);
  assert.equal(h.frames.size, 1);
  h.step(60040);
  assert.ok(scene.elapsed - timeBeforeHide < .1, 'resume must not jump over hidden-tab time');
  scene.dispose();
  assert.equal(h.frames.size, 0);
  assert.equal(h.doc.count('visibilitychange'), 0);
  assert.equal(h.view.count('resize'), 0);
  assert.ok(h.observers.every(observer => !observer.connected));
  assert.ok(h.allGL.every(gl => gl.resources.size === 0));
});

test('reduced motion draws one static frame; rain and lights remain independent', () => {
  const h = harness(), root = h.root(), scene = new MenuScene(root);
  scene.mount(root, 'library', { reducedMotion: true });
  const rain = root.querySelector('canvas.menu-rain').gl;
  const atmosphere = root.querySelector('canvas.menu-atmosphere').gl;
  assert.equal(h.frames.size, 0);
  assert.equal(rain.draws.length, 1);
  assert.equal(atmosphere.draws.length, 1);
  assert.deepEqual(atmosphere.draws[0].flags, [1, 1, 0, 1]);
  scene.setSettings({ menuRain: false });
  assert.equal(rain.draws.length, 1);
  assert.ok(rain.clears > 0);
  assert.deepEqual(atmosphere.draws.at(-1).flags, [0, 1, 0, 1]);
  scene.setSettings({ menuLights: false });
  assert.equal(root.dataset.menuLights, 'false');
  assert.equal(h.frames.size, 0);
  scene.setSettings({ menuRain: true, reducedMotion: false });
  assert.equal(h.frames.size, 1);
  assert.equal(atmosphere.draws.length, 2, 'library rain must not require the foreground light pass');
  scene.dispose();
});

test('mount replacement moves the same two canvases and releases programs/listeners between menus', () => {
  const h = harness(), first = h.root({ hasRain: false }), second = h.root();
  const scene = new MenuScene(first);
  first.dataset.atmosphere = 'original';
  const provided = first.children[0];
  scene.mount(first, 'home');
  assert.equal(first.children.length, 2, 'missing rain layer is inserted automatically');
  assert.equal(provided.count('webglcontextlost'), 1);
  scene.mount(second, 'library');
  assert.equal(first.children.length, 0, 'context-owning canvases move out of old menu DOM');
  assert.equal(second.querySelector('canvas.menu-atmosphere'), provided);
  assert.equal(first.dataset.atmosphere, 'original');
  assert.equal(provided.gl.resources.size, 2, 'new menu owns one program and one buffer in the reused context');
  assert.equal(provided.count('webglcontextlost'), 1);
  assert.equal(h.doc.count('visibilitychange'), 1);
  assert.equal(h.frames.size, 1);
  scene.unmount();
  scene.unmount();
  assert.equal(second.children.length, 0);
  assert.equal(second.dataset.atmosphere, undefined);
  assert.ok(h.allGL.every(gl => gl.resources.size === 0));
  assert.equal(h.frames.size, 0);
  scene.dispose();
  assert.ok(h.allGL.every(gl => gl.loses === 1));
  assert.equal(scene.mount(first), false);
});

test('forty fresh menu trees keep two live contexts and never evict another renderer', () => {
  const h = harness(), scene = new MenuScene();
  const identities = [];
  for (let i = 0; i < 40; i++) {
    const root = h.root();
    scene.mount(root, i % 2 ? 'library' : 'home', { reducedMotion: true });
    identities.push(root.querySelector('canvas.menu-atmosphere'));
    assert.equal(h.allGL.length, 2, 'fresh placeholders must not acquire WebGL contexts');
    assert.equal(h.allGL.filter(gl => !gl.lost).length, 2);
    assert.equal(h.doc.count('visibilitychange'), 1);
    scene.unmount();
    assert.ok(h.allGL.every(gl => gl.resources.size === 0));
  }
  assert.equal(new Set(identities).size, 1);
  scene.dispose();
  assert.equal(h.allGL.filter(gl => !gl.lost).length, 0);
  assert.ok(h.allGL.every(gl => gl.loses === 1));
});

test('unavailable or failed WebGL falls back without blocking menu/settings and cleans partial compilation', () => {
  for (const options of [{ webgl: false }, { compileOK: false }]) {
    const h = harness(options), root = h.root(), scene = new MenuScene(root);
    assert.doesNotThrow(() => scene.mount(root, 'home'));
    assert.equal(root.dataset.atmosphere, 'fallback');
    assert.equal(h.frames.size, 0);
    scene.setSettings({ menuLights: false });
    assert.equal(root.dataset.menuLights, 'false', 'CSS fallback can obey the independent light preference');
    scene.dispose();
    assert.ok(h.allGL.every(gl => gl.resources.size === 0));
    assert.equal(h.doc.count('visibilitychange'), 0);
  }
});

test('context loss stops work and restoration rebuilds the two independent passes', () => {
  const h = harness(), root = h.root(), scene = new MenuScene(root);
  scene.mount(root, 'library');
  const canvas = root.querySelector('canvas.menu-rain');
  let prevented = false;
  canvas.gl.lost = true;
  canvas.dispatch('webglcontextlost', { preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(root.dataset.atmosphere, 'fallback');
  assert.equal(h.frames.size, 0);
  canvas.gl.lost = false;
  canvas.dispatch('webglcontextrestored');
  assert.equal(root.dataset.atmosphere, 'webgl');
  assert.equal(h.frames.size, 1);
  scene.dispose();
  assert.ok(h.allGL.every(gl => gl.resources.size === 0));
});

