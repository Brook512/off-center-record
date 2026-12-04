/** Independent WebGL atmosphere for image-layer menus. No game or texture state. */
export const MENU_LIGHTS = {
  home: [
    { name: 'street', x: .092, y: .200, power: 1.25, radius: .17, coneWidth: .14, coneHeight: .47, reflection: .58, reflectY: .915 },
    { name: 'sign-left', x: .424, y: .132, power: .98, radius: .16, coneWidth: .14, coneHeight: .19, reflection: .38, reflectY: .94 },
    { name: 'sign-middle', x: .565, y: .113, power: .98, radius: .16, coneWidth: .14, coneHeight: .21, reflection: .38, reflectY: .94 },
    { name: 'sign-right', x: .712, y: .098, power: .98, radius: .16, coneWidth: .14, coneHeight: .22, reflection: .42, reflectY: .94 },
    { name: 'door-pendant', x: .733, y: .349, power: 1.10, radius: .18, coneWidth: .14, coneHeight: .40, reflection: .55, reflectY: .925 },
    { name: 'window-pendant', x: .425, y: .409, power: .98, radius: .18, coneWidth: .14, coneHeight: .24, reflection: .16, reflectY: .94 },
    { name: 'table-lamp', type: 'shade', x: .491, y: .510, power: .92, radius: .14, coneWidth: .09, coneHeight: .13, reflection: .12, reflectY: .94 },
  ],
  library: [
    { name: 'wall-left', x: .308, y: .211, power: 1.10, radius: .20, coneWidth: .19, coneHeight: .65, reflection: 0, reflectY: .94 },
    { name: 'wall-middle', x: .500, y: .211, power: 1.10, radius: .20, coneWidth: .19, coneHeight: .65, reflection: 0, reflectY: .94 },
    { name: 'wall-right', x: .692, y: .211, power: 1.10, radius: .20, coneWidth: .19, coneHeight: .65, reflection: 0, reflectY: .94 },
  ],
};

// Coordinates are normalized against the entire scene, with y increasing down.
// The mutable light table permits calibration followed by scene.resize() for a
// static/reduced-motion scene. Animated scenes read it on their next frame.
export const MENU_FRAME_INTERVAL = 1000 / 30;
export const MENU_MAX_LIGHTS = 7;

export function menuRenderSize(width, height, { dpr = 1, coarse = false } = {}) {
  const w = Number.isFinite(width) && width > 0 ? width : 1920;
  const h = Number.isFinite(height) && height > 0 ? height : 1080;
  const pixelRatio = Math.max(1, Math.min(Number.isFinite(dpr) ? dpr : 1, coarse ? 1 : 1.5));
  const capW = coarse ? 960 : 1920, capH = coarse ? 540 : 1080;
  const scale = Math.min(pixelRatio, capW / w, capH / h);
  return { width: Math.max(1, Math.floor(w * scale)), height: Math.max(1, Math.floor(h * scale)) };
}

const vertexSource = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = (aPosition + 1.0) * .5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const fragmentSource = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
// Packing scene data leaves exactly 16 uniform vectors for seven lights on
// the minimum WebGL 1 fragment-uniform budget (7 + 7 + 1 + 1).
uniform vec4 uScene;
#define uResolution uScene.xy
#define uTime uScene.z
#define uPass uScene.w
// rain enabled, lights enabled, motion enabled, library (1) / home (0)
uniform vec4 uFlags;
uniform vec4 uLight[7]; // x, y, strength, signed halo radius (negative: cloth shade)
uniform vec4 uShape[7]; // cone width, height, wet reflection strength, reflect y

float hash21(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float rainLayer(vec2 uv, float density, float speed, float seed) {
  vec2 field = vec2((uv.x * 1.77778 + uv.y * .105) * density,
    uv.y * density * .46 - uTime * speed);
  vec2 cell = floor(field);
  vec2 local = fract(field);
  float center = .12 + hash21(cell + seed) * .76;
  float line = 1.0 - smoothstep(.014, .037, abs(local.x - center));
  float lengthMask = smoothstep(.08, .14, local.y) * (1.0 - smoothstep(.35, .60, local.y));
  return line * lengthMask * step(.48, hash21(cell + seed + 9.7));
}
float rainMask(vec2 uv) {
  if (uFlags.w > .5) {
    // Never rain over library shelves: window edges and y limits feather inward.
    float windows = (1.0 - smoothstep(.16, .18, uv.x)) + smoothstep(.82, .84, uv.x);
    return clamp(windows, 0.0, 1.0) * smoothstep(.10, .12, uv.y)
      * (1.0 - smoothstep(.73, .75, uv.y));
  }
  return (1.0 - smoothstep(.255, .30, uv.x)) * smoothstep(.015, .04, uv.y)
    * (1.0 - smoothstep(.94, .985, uv.y));
}
float groundMask(vec2 uv) {
  // Exterior pavement only; the shop doorway and indoor floor stay dry.
  return smoothstep(.865, .915, uv.y) * (1.0 - smoothstep(.985, 1.0, uv.y));
}
float ripple(vec2 uv) {
  vec2 field = uv * vec2(18.0, 19.0);
  vec2 cell = floor(field);
  vec2 q = fract(field) - .5;
  float phase = fract(uTime * .55 + hash21(cell + 11.2));
  float radius = .035 + phase * .38;
  float ring = 1.0 - smoothstep(.018, .045, abs(length(q * vec2(1.0, 3.0)) - radius));
  return ring * (1.0 - phase) * step(.60, hash21(cell + 5.6));
}
void main() {
  // Small stepped highlights sit naturally beside the hand-painted pixel layers.
  vec2 uv = (floor(vec2(vUv.x, 1.0 - vUv.y) * uResolution / 2.0) + .5) * 2.0 / uResolution;
  vec3 emission = vec3(0.0);
  if (uPass < .5) {
    if (uFlags.x > .5) {
      float rain = rainLayer(uv, 54.0, 3.2, 1.7) * .18
        + rainLayer(uv, 83.0, 4.8, 8.1) * .10
        + rainLayer(uv, 36.0, 2.1, 19.3) * .13;
      emission += vec3(.46, .65, .95) * rain * rainMask(uv);
    }
  } else {
    if (uFlags.y > .5) {
      for (int i = 0; i < 7; i++) {
        vec4 light = uLight[i];
        vec4 shape = uShape[i];
        vec2 delta = uv - light.xy;
        float radius = abs(light.w);
        vec2 halo = delta * vec2(1.77778, 1.15) / max(.01, radius);
        float glow = exp(-dot(halo, halo) * 1.8) * .55;
        // Wide ellipse fits the open wall lamps. Small bulbs and the table
        // lamp's translucent fabric use different cores, not floating dots.
        vec2 coreSize = uFlags.w > .5 ? vec2(.031, .008) : vec2(.009, .010);
        if (light.w < 0.0) coreSize = vec2(.020, .024);
        vec2 core = delta / coreSize;
        float hotCore = exp(-dot(core, core) * 1.7) * (light.w < 0.0 ? .38 : 1.20);
        float down = max(0.0, delta.y);
        float width = max(.003, shape.x * down / max(.01, shape.y));
        float cone = (1.0 - smoothstep(width * .30, width, abs(delta.x)))
          * step(0.0, delta.y) * (1.0 - smoothstep(shape.y * .55, max(.01, shape.y), down));
        glow += cone * .23;
        // A soft contact pool lights the sign/shelf/counter plane below each
        // fixture. This is separate from the airborne halo and beam.
        vec2 pool = (delta - vec2(0.0, shape.y * .84))
          / vec2(max(.015, shape.x), uFlags.w > .5 ? .075 : .040);
        float poolLight = exp(-dot(pool, pool) * 1.7) * .28;
        glow += poolLight;
        float flicker = 1.0 + uFlags.z * (.018 * sin(uTime * 2.7 + float(i) * 4.1)
          + .009 * sin(uTime * 6.3 + float(i) * 1.7));
        emission += (vec3(1.0, .56, .17) * glow
          + vec3(1.0, .84, .42) * hotCore) * light.z * flicker;
        if (uFlags.w < .5 && shape.z > 0.0) {
          float wave = uFlags.z * .006 * sin(uTime * 1.1 + uv.y * 105.0 + float(i));
          vec2 reflection = (uv - vec2(light.x + wave, shape.w)) / vec2(.032 + radius * .24, .14);
          float stripes = .20 + .80 * step(.35, hash21(vec2(floor(uv.y * 330.0), floor(uv.x * 85.0))));
          float shimmer = 1.0 + uFlags.z * .13 * sin(uTime * 1.6 + uv.y * 230.0 + float(i));
          float wet = exp(-dot(reflection, reflection) * 1.5) * groundMask(uv) * stripes;
          emission += vec3(1.0, .62, .24) * wet * light.z * shape.z * shimmer;
        }
      }
    }
    if (uFlags.x > .5 && uFlags.w < .5) {
      float ground = groundMask(uv);
      float splashes = ripple(uv) * .12 + rainLayer(uv, 70.0, 4.4, 5.5) * .10;
      emission += vec3(.46, .60, .86) * splashes * ground;
    }
  }
  emission = clamp(emission, vec3(0.0), vec3(.98));
  // Premultiplied output + CSS screen blending adds light without dark rectangles.
  float alpha = max(emission.r, max(emission.g, emission.b));
  gl_FragColor = vec4(emission, alpha);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to allocate menu shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    throw new Error('Menu shader compilation failed.');
  }
  return shader;
}

function createSurface(canvas, pass, onContext) {
  const gl = canvas.getContext('webgl', {
    alpha: true, premultipliedAlpha: true, antialias: false,
    depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power',
  }) || canvas.getContext('experimental-webgl');
  if (gl) onContext(gl);
  if (!gl || gl.isContextLost?.()) throw new Error('Menu WebGL unavailable.');
  let vertex, fragment, program, buffer;
  try {
    vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    program = gl.createProgram();
    if (!program) throw new Error('Unable to allocate menu program.');
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Menu shader link failed.');
    buffer = gl.createBuffer();
    if (!buffer) throw new Error('Unable to allocate menu geometry.');
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, 'aPosition');
    const uniforms = Object.fromEntries(['uScene', 'uFlags', 'uLight[0]', 'uShape[0]']
      .map(name => [name, gl.getUniformLocation(program, name)]));
    return { canvas, pass, gl, program, buffer, attribute, uniforms, clear: false };
  } catch (error) {
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
    throw error;
  } finally {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
  }
}

function releaseSurface(surface) {
  const { gl, program, buffer } = surface;
  if (!gl.isContextLost?.()) {
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  }
  gl.deleteBuffer(buffer);
  gl.deleteProgram(program);
}

export class MenuScene {
  constructor(stage) {
    this.stage = stage;
    this.settings = { menuRain: true, menuLights: true, reducedMotion: false };
    this.root = null; this.surfaces = []; this.canvases = [];
    // Keep only two context-owning canvases across rebuilt menu DOM. Deleting
    // programs alone would otherwise leave each old context waiting for GC and
    // eventually cause the browser to evict the gameplay TrackShader context.
    this.canvasPool = new Map(); this.contexts = new Map();
    this.frame = null; this.observer = null; this.ready = false; this.disposed = false;
    this.elapsed = 0; this.lastTick = null; this.lastDraw = -Infinity;
    this._tick = this._tick.bind(this);
    this._onVisibility = () => {
      this._stop();
      if (!this.document?.hidden) this._refresh();
    };
    this._onResize = () => this.resize();
    this._onContextLost = event => {
      event.preventDefault();
      this.ready = false; this._stop();
      if (this.root) this.root.dataset.atmosphere = 'fallback';
      for (const canvas of this.canvases) canvas.style.visibility = 'hidden';
    };
    this._onContextRestored = () => {
      if (this.root && !this.disposed) { this._build(); this.resize(); }
    };
  }

  mount(root, kind = 'home', settings = {}) {
    if (this.disposed || !root?.querySelector) return false;
    this.unmount();
    this.root = root;
    this.kind = kind === 'library' ? 'library' : 'home';
    this.document = root.ownerDocument || this.stage?.ownerDocument || globalThis.document;
    this.view = this.document?.defaultView || globalThis;
    this.previousData = Object.fromEntries(['atmosphere', 'menuRain', 'menuLights', 'reducedMotion']
      .map(key => [key, root.dataset[key]]));
    this._mergeSettings(settings);
    this.elapsed = 0; this.lastTick = null; this.lastDraw = -Infinity;
    this.canvasStyles = new Map();
    const rain = this._canvas('menu-rain', true);
    const atmosphere = this._canvas('menu-atmosphere', false);
    this.canvases = [rain, atmosphere].filter(Boolean);
    for (const canvas of this.canvases) {
      this.canvasStyles.set(canvas, { visibility: canvas.style.visibility, mixBlendMode: canvas.style.mixBlendMode, pointerEvents: canvas.style.pointerEvents });
      canvas.style.pointerEvents = 'none'; canvas.style.mixBlendMode = 'screen';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.addEventListener('webglcontextlost', this._onContextLost);
      canvas.addEventListener('webglcontextrestored', this._onContextRestored);
    }
    this.document?.addEventListener('visibilitychange', this._onVisibility);
    this.view.addEventListener?.('resize', this._onResize);
    const Observer = this.view.ResizeObserver || globalThis.ResizeObserver;
    if (Observer) { this.observer = new Observer(this._onResize); this.observer.observe(root); }
    this._syncData();
    this._build();
    this.resize();
    return this.ready;
  }

  _canvas(className, behindMid) {
    let canvas = this.root.querySelector('canvas.' + className);
    const pooled = this.canvasPool.get(className);
    if (pooled) {
      this.canvasPool.delete(className);
      if (canvas && canvas !== pooled) {
        // A freshly rendered menu supplies placeholders. They have never
        // acquired contexts, so replacing them does not allocate more GL state.
        pooled.className = canvas.className;
        if (typeof canvas.style.cssText === 'string') pooled.style.cssText = canvas.style.cssText;
        canvas.parentNode.insertBefore(pooled, canvas);
        canvas.remove();
      } else if (!canvas) {
        const mid = behindMid && this.root.querySelector('.shop-mid');
        if (mid?.parentNode === this.root) this.root.insertBefore(pooled, mid);
        else if (behindMid) this.root.insertBefore(pooled, this.root.firstChild);
        else this.root.appendChild(pooled);
      }
      return pooled;
    }
    if (canvas || !this.document?.createElement) return canvas;
    canvas = this.document.createElement('canvas');
    canvas.className = className;
    Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', zIndex: behindMid ? '1' : '4' });
    const mid = behindMid && this.root.querySelector('.shop-mid');
    if (mid?.parentNode === this.root) this.root.insertBefore(canvas, mid);
    else if (behindMid) this.root.insertBefore(canvas, this.root.firstChild);
    else this.root.appendChild(canvas);
    return canvas;
  }

  _mergeSettings(settings) {
    if (!settings || typeof settings !== 'object') return;
    for (const name of ['menuRain', 'menuLights']) if (name in settings) this.settings[name] = settings[name] !== false;
    if ('reducedMotion' in settings) this.settings.reducedMotion = settings.reducedMotion === true;
  }

  _syncData() {
    if (!this.root) return;
    for (const name of ['menuRain', 'menuLights', 'reducedMotion']) this.root.dataset[name] = String(this.settings[name]);
  }

  _build() {
    this._stop(); this.ready = false;
    for (const surface of this.surfaces) releaseSurface(surface);
    this.surfaces = [];
    try {
      const rain = this.root.querySelector('canvas.menu-rain');
      const atmosphere = this.root.querySelector('canvas.menu-atmosphere');
      if (!rain || !atmosphere) throw new Error('Menu scene canvases are unavailable.');
      this.surfaces.push(createSurface(rain, 0, gl => this.contexts.set(rain, gl)));
      this.surfaces.push(createSurface(atmosphere, 1, gl => this.contexts.set(atmosphere, gl)));
      this.ready = true;
      this.root.dataset.atmosphere = 'webgl';
      for (const canvas of this.canvases) canvas.style.visibility = 'visible';
    } catch {
      for (const surface of this.surfaces) releaseSurface(surface);
      this.surfaces = [];
      this.root.dataset.atmosphere = 'fallback';
      for (const canvas of this.canvases) canvas.style.visibility = 'hidden';
    }
  }

  setSettings(settings) {
    if (this.disposed) return;
    this._mergeSettings(settings); this._syncData(); this._refresh();
  }

  resize() {
    if (!this.root || this.disposed) return;
    const rect = this.root.getBoundingClientRect();
    const coarse = !!this.view.matchMedia?.('(pointer: coarse)').matches || (this.view.innerWidth > 0 && this.view.innerWidth <= 820);
    const size = menuRenderSize(rect.width, rect.height, { dpr: this.view.devicePixelRatio || 1, coarse });
    for (const canvas of this.canvases) {
      if (canvas.width !== size.width) canvas.width = size.width;
      if (canvas.height !== size.height) canvas.height = size.height;
    }
    for (const surface of this.surfaces) surface.clear = false;
    this._refresh();
  }

  _now() { return this.view?.performance?.now?.() ?? globalThis.performance?.now?.() ?? Date.now(); }

  _stop() {
    if (this.frame !== null) this.view?.cancelAnimationFrame?.(this.frame);
    this.frame = null; this.lastTick = null;
  }

  _animated() {
    return !this.settings.reducedMotion && (this.settings.menuRain || this.settings.menuLights);
  }

  _refresh() {
    this._stop();
    if (!this.root || !this.ready || this.document?.hidden) return;
    this._draw();
    this.lastDraw = this._now(); this.lastTick = this.lastDraw;
    if (this._animated() && this.view.requestAnimationFrame) this.frame = this.view.requestAnimationFrame(this._tick);
  }

  _tick(timestamp) {
    this.frame = null;
    if (!this.root || !this.ready || this.disposed || this.document?.hidden) return;
    if (!Number.isFinite(timestamp)) timestamp = this._now();
    if (this.lastTick !== null) this.elapsed += Math.max(0, Math.min(.1, (timestamp - this.lastTick) / 1000));
    this.lastTick = timestamp;
    if (timestamp - this.lastDraw >= MENU_FRAME_INTERVAL) {
      this._draw(); this.lastDraw = timestamp;
    }
    if (this._animated()) this.frame = this.view.requestAnimationFrame(this._tick);
  }

  _draw() {
    const lights = new Float32Array(MENU_MAX_LIGHTS * 4), shapes = new Float32Array(MENU_MAX_LIGHTS * 4);
    (MENU_LIGHTS[this.kind] || []).slice(0, MENU_MAX_LIGHTS).forEach((light, index) => {
      lights.set([light.x, light.y, light.power, light.type === 'shade' ? -light.radius : light.radius], index * 4);
      shapes.set([light.coneWidth, light.coneHeight, light.reflection, light.reflectY], index * 4);
    });
    for (const surface of this.surfaces) {
      const { gl, canvas, uniforms: u } = surface;
      const needed = surface.pass === 0 ? this.settings.menuRain
        : this.settings.menuLights || (this.kind === 'home' && this.settings.menuRain);
      if (!needed) {
        if (!surface.clear) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); surface.clear = true; }
        continue;
      }
      surface.clear = false;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(surface.program); gl.bindBuffer(gl.ARRAY_BUFFER, surface.buffer);
      gl.enableVertexAttribArray(surface.attribute); gl.vertexAttribPointer(surface.attribute, 2, gl.FLOAT, false, 0, 0);
      gl.uniform4f(u.uScene, canvas.width, canvas.height, this.elapsed, surface.pass);
      gl.uniform4f(u.uFlags, this.settings.menuRain ? 1 : 0, this.settings.menuLights ? 1 : 0,
        this.settings.reducedMotion ? 0 : 1, this.kind === 'library' ? 1 : 0);
      gl.uniform4fv(u['uLight[0]'], lights); gl.uniform4fv(u['uShape[0]'], shapes);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
  }

  unmount() {
    this._stop();
    this.observer?.disconnect(); this.observer = null;
    this.document?.removeEventListener('visibilitychange', this._onVisibility);
    this.view?.removeEventListener?.('resize', this._onResize);
    for (const canvas of this.canvases) {
      canvas.removeEventListener('webglcontextlost', this._onContextLost);
      canvas.removeEventListener('webglcontextrestored', this._onContextRestored);
    }
    for (const surface of this.surfaces) releaseSurface(surface);
    for (const canvas of this.canvases) Object.assign(canvas.style, this.canvasStyles?.get(canvas) || {});
    for (const canvas of this.canvases) {
      const key = canvas.className.includes('menu-rain') ? 'menu-rain' : 'menu-atmosphere';
      canvas.remove();
      this.canvasPool.set(key, canvas);
    }
    if (this.root) for (const [key, value] of Object.entries(this.previousData || {})) {
      if (value === undefined) delete this.root.dataset[key]; else this.root.dataset[key] = value;
    }
    this.root = null; this.surfaces = []; this.canvases = [];
    this.ready = false; this.canvasStyles = null;
  }

  dispose() {
    if (this.disposed) return;
    this.unmount();
    // These canvases are never reused after dispose; ordinary menu switches
    // reuse them without losing/restoring a context or risking async races.
    for (const gl of new Set(this.contexts.values())) {
      try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* The browser may already have reclaimed it. */ }
    }
    this.contexts.clear(); this.canvasPool.clear();
    this.disposed = true; this.stage = null; this.document = null; this.view = null;
  }
}

