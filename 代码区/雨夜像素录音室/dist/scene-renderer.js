/** 数据图驱动的场景动态层渲染器（WebGL2）。
 *  固有层由 DOM 的 .room-layer 提供；这里只画动态 pass：材质受光 / 光照 / 雨 / 玻璃。
 *  灯位、雨方向、分区、材质参数全部来自材料包，不在着色器里写死。
 *  采样预算：材质 4、光照 3、雨 4、玻璃 3（低档再减）。 */
import { sceneResources, hexToRgb, plateUrl } from './material-pack.js';

const VERTEX = [
  '#version 300 es',
  'in vec2 a_pos;',
  'out vec2 v_uv;',
  'void main() {',
  '  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);',
  '  gl_Position = vec4(a_pos, 0.0, 1.0);',
  '}',
].join('\n');

const PRELUDE = [
  '#version 300 es',
  'precision highp float;',
  'in vec2 v_uv;',
  'out vec4 fragColor;',
  'uniform vec2 u_canvas;',
  'uniform float u_time;',
  'uniform float u_seed;',
  'uniform float u_quality;',
  'float hash21(vec2 p) {',
  '  p = fract(p * vec2(123.34, 456.21));',
  '  p += dot(p, p + 45.32);',
  '  return fract(p.x * p.y);',
  '}',
].join('\n');

const MATERIAL_BODY = [
  'uniform sampler2D u_control;',
  'uniform sampler2D u_noise;',
  'uniform vec4 u_material[5];',
  'uniform vec3 u_lampPos;',
  'uniform vec3 u_lampColor;',
  'uniform float u_lampOn;',
  'uniform vec2 u_view;',
  'void main() {',
  '  vec2 p = v_uv * u_canvas;',
  '  float zone = floor(texture(u_control, v_uv).r * 255.0 + 0.5);',
  '  if (zone < 0.5) { fragColor = vec4(0.0); return; }',
  '  vec4 m = u_material[int(clamp(zone, 0.0, 4.0))];',
  '  vec2 nuv = p / 512.0;',
  '  float e = 1.0 / 512.0;',
  '  float n0 = texture(u_noise, nuv).g;',
  '  float nx = texture(u_noise, nuv + vec2(e, 0.0)).g;',
  '  float ny = texture(u_noise, nuv + vec2(0.0, e)).g;',
  '  vec3 n = normalize(vec3((n0 - nx) * m.z * 12.0, (n0 - ny) * m.z * 12.0, 1.0));',
  '  vec3 L = normalize(vec3(u_lampPos.xy - p, 320.0));',
  '  vec3 V = normalize(vec3(u_view, 1.0));',
  '  vec3 H = normalize(L + V);',
  '  float shininess = mix(120.0, 6.0, m.x);',
  '  float spec = pow(max(dot(n, H), 0.0), shininess) * m.y;',
  '  float fresnel = m.w * pow(1.0 - max(dot(n, V), 0.0), 5.0);',
  '  float fall = 1.0 / (1.0 + dot(p - u_lampPos.xy, p - u_lampPos.xy) / 140000.0);',
  '  vec3 color = u_lampColor * (spec * 1.3 + fresnel * 0.8) * fall * u_lampPos.z * u_lampOn;',
  '  fragColor = vec4(color, 0.0);',
  '}',
].join('\n');

const LIGHT_BODY = [
  'uniform sampler2D u_lampmap;',
  'uniform sampler2D u_noise;',
  'uniform vec3 u_lampPos;',
  'uniform vec3 u_lampColor;',
  'uniform float u_lampCone;',
  'uniform float u_lampFlicker;',
  'uniform float u_wickAmp;',
  'uniform float u_wickSpike;',
  'uniform float u_lampmapGain;',
  'uniform float u_coneGain;',
  'uniform float u_haloGain;',
  'uniform float u_haloFalloff;',
  'void main() {',
  '  vec2 p = v_uv * u_canvas;',
  '  vec3 color = texture(u_lampmap, v_uv).rgb * u_lampmapGain;',
  '  vec2 d = p - u_lampPos.xy;',
  '  float dist = length(d);',
  '  float halfCone = radians(u_lampCone) * 0.5;',
  '  float cone = 1.0 - smoothstep(halfCone, halfCone + 0.35, abs(atan(d.x, d.y)));',
  '  float fall = 1.0 / (1.0 + dist * dist / 90000.0);',
  '  float halo = exp(-dist / u_haloFalloff) * u_haloGain;',
  '  float slow = texture(u_noise, vec2(u_time * 0.031 + u_seed * 0.13, 0.37)).r;',
  '  float fast = texture(u_noise, vec2(u_time * 0.117 + u_seed * 0.29, 0.71)).g;',
  '  float flicker = 1.0 + (slow - 0.5) * 2.0 * u_lampFlicker + (fast - 0.5) * 2.0 * u_wickAmp;',
  '  flicker -= smoothstep(u_wickSpike, 1.0, fast) * 0.35;',
  '  color += u_lampColor * u_lampPos.z * (cone * fall * u_coneGain + halo) * max(flicker, 0.0);',
  '  fragColor = vec4(color, 0.0);',
  '}',
].join('\n');

const RAIN_BODY = [
  'uniform sampler2D u_control;',
  'uniform sampler2D u_depth;',
  'uniform sampler2D u_flow;',
  'uniform sampler2D u_noise;',
  'uniform vec2 u_rainDir;',
  'uniform float u_rainDensity;',
  'uniform float u_rainSpeed;',
  'uniform float u_rainMaxOpacity;',
  'uniform vec3 u_lampPos;',
  'uniform vec3 u_lampColor;',
  'float rainLayer(vec2 p, vec2 dir, float cell, float len, float speed, float seed, float t) {',
  '  vec2 nrm = vec2(-dir.y, dir.x);',
  '  float across = dot(p, nrm);',
  '  float along = dot(p, dir);',
  '  float id = floor(across / cell);',
  '  float h = hash21(vec2(id, seed + u_seed));',
  '  float h2 = hash21(vec2(id, seed + 7.0 + u_seed));',
  '  float fall = along - t * speed * (0.75 + 0.5 * h2);',
  '  float cyc = fract(fall / len + h);',
  '  float fx = fract(across / cell);',
  '  float width = smoothstep(0.30, 0.50, fx) * (1.0 - smoothstep(0.50, 0.70, fx));',
  '  float body = smoothstep(0.0, 0.08, cyc) * (1.0 - smoothstep(0.55, 0.95, cyc));',
  '  return body * width * step(0.45, h);',
  '}',
  'void main() {',
  '  vec2 p = v_uv * u_canvas;',
  '  float zone = floor(texture(u_control, v_uv).r * 255.0 + 0.5);',
  '  if (zone > 0.5) { fragColor = vec4(0.0); return; }',
  '  float depth = texture(u_depth, v_uv).r;',
  '  vec3 flow = texture(u_flow, v_uv).rgb;',
  '  vec2 dir = normalize(mix(u_rainDir, flow.rg * 2.0 - 1.0, 0.5));',
  '  float t = u_time * u_rainSpeed;',
  '  float a = rainLayer(p, dir, 9.0, 90.0, 900.0, 11.0, t) * 0.55;',
  '  if (u_quality < 1.5) a += rainLayer(p, dir, 14.0, 140.0, 700.0, 23.0, t) * 0.45;',
  '  if (u_quality < 0.5) a += rainLayer(p, dir, 22.0, 210.0, 520.0, 37.0, t) * 0.35;',
  '  if (u_quality < 1.5) {',
  '    float jitter = texture(u_noise, vec2(p.x / 512.0, p.y / 512.0 + u_time * 0.6)).b;',
  '    a *= mix(0.55, 1.0, jitter);',
  '  }',
  '  a *= mix(0.35, 1.0, depth) * u_rainDensity;',
  '  float warm = 1.0 / (1.0 + dot(p - u_lampPos.xy, p - u_lampPos.xy) / 120000.0);',
  '  vec3 tint = mix(vec3(0.78, 0.86, 0.98), u_lampColor, warm * 0.35);',
  '  fragColor = vec4(tint * clamp(a, 0.0, 1.0) * u_rainMaxOpacity, 0.0);',
  '}',
].join('\n');

const GLASS_BODY = [
  'uniform sampler2D u_glass;',
  'uniform sampler2D u_noise;',
  'float trail(vec2 p, float t, float seed) {',
  '  float cell = 46.0;',
  '  float id = floor(p.x / cell);',
  '  float h = hash21(vec2(id, seed + u_seed));',
  '  float h2 = hash21(vec2(id, seed + 3.0 + u_seed));',
  '  float cx = (id + 0.5) * cell + (h - 0.5) * cell * 0.6;',
  '  float cyc = fract(t * (0.08 + 0.07 * h2) + h * 5.0);',
  '  float slide = smoothstep(0.0, 0.3, cyc) * 0.55 + smoothstep(0.5, 0.9, cyc) * 0.45;',
  '  float headY = mix(-40.0, u_canvas.y + 40.0, slide);',
  '  float warp = (texture(u_noise, vec2(p.x / 512.0, (p.y + t * 20.0) / 512.0)).r - 0.5) * 14.0;',
  '  float dx = abs(p.x - cx - warp);',
  '  float body = (1.0 - smoothstep(1.2, 3.2, dx)) * step(p.y, headY) * exp(-(headY - p.y) / 90.0);',
  '  float drop = 1.0 - smoothstep(2.0, 4.5, length(vec2(p.x - cx - warp, p.y - headY)));',
  '  return clamp(body * 0.55 + drop, 0.0, 1.0);',
  '}',
  'void main() {',
  '  vec2 p = v_uv * u_canvas;',
  '  float mask = texture(u_glass, v_uv).r;',
  '  if (mask < 0.5) { fragColor = vec4(0.0); return; }',
  '  float tr = trail(p, u_time, 41.0);',
  '  if (u_quality < 1.5) tr += trail(p * 1.7 + 13.0, u_time, 53.0) * 0.6;',
  '  fragColor = vec4(vec3(0.10, 0.13, 0.18) * clamp(tr, 0.0, 1.0), 0.0);',
  '}',
].join('\n');

export const SCENE_LAYERS = Object.freeze(['material', 'light', 'rain', 'glass']);
const TIER_QUALITY = Object.freeze({ high: 0, mid: 1, low: 2 });

export class SceneRenderer {
  constructor(stage, { pack, base, sceneId = 'rain-night-walk', appBase = null }) {
    this.stage = stage;
    this.pack = pack;
    this.sceneId = sceneId;
    const { scene, maps, noise } = sceneResources(base, pack, sceneId);
    this.scene = scene;
    this.mapUrls = maps;
    this.noiseUrl = noise;
    this.designWidth = scene.canvas[0];
    this.designHeight = scene.canvas[1];
    this.plateUrl = appBase ? plateUrl(appBase, scene, 'far') : null;
    this.sceneMatched = false;
    this.lamp = scene.lamps.find(item => item.role === 'lamp') ?? null;
    this.lampColor = hexToRgb(this.lamp?.color ?? '#ffffff');
    const wick = pack.fx?.['lamp-wick']?.noise ?? {};
    this.params = {
      lampIntensity: this.lamp?.intensity ?? 1,
      lampCone: this.lamp?.cone ?? 35,
      lampFlicker: this.lamp?.flicker ?? 0,
      wickAmp: wick.amp ?? 0.08,
      wickSpike: wick.spikeThreshold ?? 0.92,
      lampmapGain: scene.light?.lampmapGain ?? 1,
      coneGain: scene.light?.coneGain ?? 0.85,
      haloGain: scene.light?.haloGain ?? 0.30,
      haloFalloff: scene.light?.haloFalloff ?? 130,
      rainDensity: scene.rain.density,
      rainSpeed: scene.rain.fallSpeed,
      rainMaxOpacity: scene.rain.maxOpacity,
      parallaxRange: 16,
    };
    this.materialData = new Float32Array(20);
    for (let zone = 0; zone < 5; zone++) {
      const material = pack.material?.[scene.zoneMaterial?.[zone]] ?? pack.material?.paper;
      this.materialData.set([material.roughness, material.specular, material.normalStrength, material.fresnel], zone * 4);
    }
    this.layers = { material: true, light: true, rain: true, glass: true };
    this.followSettings = true;
    this.settings = { menuRain: true, menuLights: true, reducedMotion: false };
    this.tier = 'high';
    this.seed = 0;
    this.frozenTime = null;
    this.active = true;
    this.parallaxEnabled = false;
    this.parallax = { x: 0, y: 0 };
    this.view = [0, 0];
    this.last = -Infinity;
    this.ready = false;
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'scene-renderer';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;';
    stage.prepend(this.canvas);
    this.roomElement = stage.querySelector('.room-layer');
    this.nearElement = stage.querySelector('.paper-foreground');
    this.visibility = () => this.schedule();
    document.addEventListener('visibilitychange', this.visibility);
    this.lost = event => { event.preventDefault(); this.lostContext = true; this.cancel(); };
    this.restored = () => { this.lostContext = false; this.init(); this.resize(); this.schedule(); };
    this.canvas.addEventListener('webglcontextlost', this.lost);
    this.canvas.addEventListener('webglcontextrestored', this.restored);
  }

  async load() {
    this.init();
    if (!this.gl) throw new Error('WebGL2 不可用');
    const order = ['control', 'depth', 'glass', 'flow', 'lampmap'];
    const textures = await Promise.all(order.map(key => this.loadTexture(this.mapUrls[key], {
      nearest: key === 'control' || key === 'glass',
      fallback: key === 'lampmap' ? [0, 0, 0, 255] : [0, 0, 0, 0],
    })));
    this.textures = Object.fromEntries(order.map((key, index) => [key, textures[index]]));
    this.textures.noise = await this.loadTexture(this.noiseUrl, { repeat: true, fallback: [128, 128, 128, 255] });
    this.ready = true;
    this.resize();
    this.schedule();
    return this;
  }

  init() {
    const gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    this.gl = gl;
    this.programs = {
      material: this.compile(PRELUDE + MATERIAL_BODY),
      light: this.compile(PRELUDE + LIGHT_BODY),
      rain: this.compile(PRELUDE + RAIN_BODY),
      glass: this.compile(PRELUDE + GLASS_BODY),
    };
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  }

  compile(source) {
    const gl = this.gl;
    const shader = (type, text) => {
      const node = gl.createShader(type);
      gl.shaderSource(node, text);
      gl.compileShader(node);
      if (!gl.getShaderParameter(node, gl.COMPILE_STATUS)) throw new Error('场景着色器编译失败：' + gl.getShaderInfoLog(node));
      return node;
    };
    const vertex = shader(gl.VERTEX_SHADER, VERTEX), fragment = shader(gl.FRAGMENT_SHADER, source);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('场景着色器链接失败：' + gl.getProgramInfoLog(program));
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let index = 0; index < count; index++) {
      const info = gl.getActiveUniform(program, index);
      uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);
    }
    return { program, uniforms, attrib: gl.getAttribLocation(program, 'a_pos') };
  }

  loadTexture(url, { nearest = false, repeat = false, fallback = null } = {}) {
    const gl = this.gl;
    if (!url) return Promise.resolve(this.solidTexture(fallback));
    return new Promise(resolve => {
      const image = new Image();
      image.onload = () => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        if (!nearest) gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, nearest ? gl.NEAREST : gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, nearest ? gl.NEAREST : gl.LINEAR);
        const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
        resolve(texture);
      };
      image.onerror = () => resolve(this.solidTexture(fallback));
      image.src = url;
    });
  }

  solidTexture(color) {
    const gl = this.gl;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(color ?? [0, 0, 0, 0]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    return texture;
  }

  resize() {
    if (!this.gl) return;
    const rect = this.stage.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(2, Math.round(rect.width * ratio));
    const height = Math.max(2, Math.round(rect.height * ratio));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.schedule();
  }

  setSettings(settings) { this.settings = { ...this.settings, ...settings }; this.schedule(); }
  setActive(active) { this.active = Boolean(active); this.canvas.hidden = !this.active; this.schedule(); }
  /** 数据图只对当前底图有效：底图换掉后必须整层停用，否则雨会落在错误位置。 */
  setPlateUrl(url) {
    const matched = Boolean(this.plateUrl) && url === this.plateUrl;
    if (matched === this.sceneMatched) return;
    this.sceneMatched = matched;
    if (!matched) this.setParallaxEnabled(false);
    this.schedule();
  }

  setLayer(name, enabled) { this.layers[name] = Boolean(enabled); this.schedule(); }
  setParam(name, value) { this.params[name] = value; this.schedule(); }
  setTier(tier) { if (tier in TIER_QUALITY) { this.tier = tier; this.schedule(); } }
  setSeed(seed) { this.seed = Number(seed) || 0; this.schedule(); }
  setFrozenTime(time) { this.frozenTime = time === null || time === undefined ? null : Number(time); this.schedule(); }

  setParallax(x, y) {
    this.parallax = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
    this.applyParallax();
  }

  setParallaxEnabled(enabled) {
    this.parallaxEnabled = Boolean(enabled);
    if (!this.parallaxEnabled) this.parallax = { x: 0, y: 0 };
    this.applyParallax();
  }

  applyParallax() {
    const far = this.scene.plates?.far?.parallax ?? 0.15;
    const near = this.scene.plates?.near?.parallax ?? 1;
    const range = this.params.parallaxRange;
    const farX = -this.parallax.x * range * far, farY = -this.parallax.y * range * far;
    const nearX = -this.parallax.x * range * near, nearY = -this.parallax.y * range * near;
    const farTransform = 'translate(' + farX.toFixed(2) + 'px,' + farY.toFixed(2) + 'px)';
    this.canvas.style.transform = farTransform;
    if (this.roomElement) this.roomElement.style.transform = farTransform;
    if (this.nearElement) {
      this.nearElement.style.transform = this.parallaxEnabled
        ? 'translate(' + nearX.toFixed(2) + 'px,' + nearY.toFixed(2) + 'px) scale(1.02)'
        : '';
    }
    this.view = [farX, farY];
    this.schedule();
  }

  cancel() { if (this.frame) cancelAnimationFrame(this.frame); this.frame = null; }

  schedule() {
    this.cancel();
    if (!this.gl || !this.ready || this.lostContext || !this.active || document.hidden || this.destroyed) return;
    this.last = -Infinity;
    this.draw(performance.now());
  }

  layerEnabled(name) {
    if (!this.sceneMatched || !this.layers[name]) return false;
    if (!this.followSettings) return true;
    if (name === 'rain') return this.settings.menuRain !== false;
    if (name === 'light' || name === 'material') return this.settings.menuLights !== false;
    return true;
  }

  draw(now) {
    if (!this.gl || !this.ready || this.lostContext || !this.active || document.hidden || this.destroyed) return;
    const gl = this.gl;
    const time = this.frozenTime !== null ? this.frozenTime : now / 1000;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    for (const name of SCENE_LAYERS) {
      if (this.layerEnabled(name)) this.drawPass(name, time);
    }
    if (this.frozenTime === null && !this.settings.reducedMotion) {
      if (now - this.last >= 32) this.last = now;
      this.frame = requestAnimationFrame(timestamp => this.draw(timestamp));
    }
  }

  drawPass(name, time) {
    const gl = this.gl;
    const pass = this.programs[name];
    gl.useProgram(pass.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.enableVertexAttribArray(pass.attrib);
    gl.vertexAttribPointer(pass.attrib, 2, gl.FLOAT, false, 0, 0);
    const u = pass.uniforms;
    let unit = 0;
    const bind = (uniform, texture) => {
      if (!u[uniform]) return;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(u[uniform], unit);
      unit++;
    };
    const set = (uniform, value) => { if (u[uniform]) gl.uniform1f(u[uniform], value); };
    gl.uniform2f(u.u_canvas, this.designWidth, this.designHeight);
    set('u_time', time);
    set('u_seed', this.seed);
    set('u_quality', TIER_QUALITY[this.tier]);
    set('u_lampOn', this.params.lampIntensity > 0 ? 1 : 0);
    if (u.u_lampPos) gl.uniform3f(u.u_lampPos, this.lamp?.pos[0] ?? 0, this.lamp?.pos[1] ?? 0, this.params.lampIntensity);
    if (u.u_lampColor) gl.uniform3fv(u.u_lampColor, this.lampColor);
    if (u.u_view) gl.uniform2f(u.u_view, this.view[0], this.view[1]);
    if (name === 'material') {
      bind('u_control', this.textures.control);
      bind('u_noise', this.textures.noise);
      if (u.u_material) gl.uniform4fv(u.u_material, this.materialData);
    } else if (name === 'light') {
      bind('u_lampmap', this.textures.lampmap);
      bind('u_noise', this.textures.noise);
      set('u_lampCone', this.params.lampCone);
      set('u_lampFlicker', this.params.lampFlicker);
      set('u_wickAmp', this.params.wickAmp);
      set('u_wickSpike', this.params.wickSpike);
      set('u_lampmapGain', this.params.lampmapGain);
      set('u_coneGain', this.params.coneGain);
      set('u_haloGain', this.params.haloGain);
      set('u_haloFalloff', this.params.haloFalloff);
    } else if (name === 'rain') {
      bind('u_control', this.textures.control);
      bind('u_depth', this.textures.depth);
      bind('u_flow', this.textures.flow);
      bind('u_noise', this.textures.noise);
      if (u.u_rainDir) gl.uniform2f(u.u_rainDir, this.scene.rain.direction[0], this.scene.rain.direction[1]);
      set('u_rainDensity', this.params.rainDensity);
      set('u_rainSpeed', this.params.rainSpeed);
      set('u_rainMaxOpacity', this.params.rainMaxOpacity);
    } else if (name === 'glass') {
      bind('u_glass', this.textures.glass);
      bind('u_noise', this.textures.noise);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** 读回当前画布并做 FNV-1a 哈希，用于确定性对照。 */
  hash() {
    const gl = this.gl;
    const pixels = new Uint8Array(this.canvas.width * this.canvas.height * 4);
    gl.readPixels(0, 0, this.canvas.width, this.canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    let value = 0x811c9dc5;
    for (let index = 0; index < pixels.length; index++) {
      value ^= pixels[index];
      value = Math.imul(value, 0x01000193) >>> 0;
    }
    return value.toString(16).padStart(8, '0');
  }

  dispose() {
    this.destroyed = true;
    this.cancel();
    document.removeEventListener('visibilitychange', this.visibility);
    this.canvas.removeEventListener('webglcontextlost', this.lost);
    this.canvas.removeEventListener('webglcontextrestored', this.restored);
    if (this.gl) {
      for (const pass of Object.values(this.programs ?? {})) this.gl.deleteProgram(pass.program);
      for (const texture of Object.values(this.textures ?? {})) this.gl.deleteTexture(texture);
      this.gl.deleteBuffer(this.buffer);
    }
    if (this.roomElement) this.roomElement.style.transform = '';
    if (this.nearElement) this.nearElement.style.transform = '';
    this.canvas.remove();
  }
}
