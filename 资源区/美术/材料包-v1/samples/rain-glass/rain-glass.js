// 雨 + 玻璃样板（纸艺版）
// 只借机制：列哈希分布、噪声抖动、间歇下滑、可平铺噪声整数倍滚动。
// 不借风格：无量化调色板、无抖动 alpha、无像素化 discard，全部平滑着色。
// 参数来自 /package.json 的 scene.rain-night-walk，不写死在着色器里。
// URL 参数：?t=3 冻结时间；rain=0/1 glass=0/1 lamp=0/1 逐层开关。

window.addEventListener('error', (e) => { window.__error = String(e.message || e.error || e); });
window.addEventListener('unhandledrejection', (e) => { window.__error = String(e.reason); });

const canvas = document.getElementById('c');
const gl = canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true });
if (!gl) throw new Error('WebGL2 unavailable');

const q = new URLSearchParams(location.search);
const frozenT = q.has('t') ? parseFloat(q.get('t')) : null;
const enable = {
  rain: q.get('rain') !== '0',
  glass: q.get('glass') !== '0',
  lamp: q.get('lamp') !== '0',
};

const VS = `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FS = `#version 300 es
precision highp float;
uniform sampler2D u_room, u_fg, u_control, u_depth, u_glass, u_flow, u_noise;
uniform vec2 u_canvas;
uniform float u_time;
uniform vec2 u_rainDir;
uniform float u_rainDensity, u_rainMaxOpacity;
uniform vec3 u_lampPos;      // x, y, intensity
uniform vec3 u_lampColor;
uniform float u_lampCone, u_lampFlicker;
uniform float u_enableRain, u_enableGlass, u_enableLamp;
out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// 一层雨丝：列哈希决定哪一列有雨、落多快；沿雨方向的循环决定条纹位置
float rainLayer(vec2 p, vec2 dir, float cell, float len, float speed, float seed, float t) {
  vec2 nrm = vec2(-dir.y, dir.x);
  float across = dot(p, nrm);
  float along = dot(p, dir);
  float id = floor(across / cell);
  float h = hash21(vec2(id, seed));
  float h2 = hash21(vec2(id, seed + 7.0));
  float fall = along - t * speed * (0.75 + 0.5 * h2);
  float cyc = fract(fall / len + h);
  float fx = fract(across / cell);
  float width = smoothstep(0.30, 0.50, fx) * (1.0 - smoothstep(0.50, 0.70, fx));
  float body = smoothstep(0.0, 0.08, cyc) * (1.0 - smoothstep(0.55, 0.95, cyc));
  float presence = step(0.45, h);
  return body * width * presence;
}

// 玻璃水痕：加速—停顿—再加速的间歇模型，路径用噪声扰动
float trail(vec2 p, float t, float seed) {
  float cell = 46.0;
  float id = floor(p.x / cell);
  float h = hash21(vec2(id, seed));
  float h2 = hash21(vec2(id, seed + 3.0));
  float cx = (id + 0.5) * cell + (h - 0.5) * cell * 0.6;
  float cyc = fract(t * (0.08 + 0.07 * h2) + h * 5.0);
  float slide = smoothstep(0.0, 0.3, cyc) * 0.55 + smoothstep(0.5, 0.9, cyc) * 0.45;
  float headY = mix(-40.0, u_canvas.y + 40.0, slide);
  float warp = (texture(u_noise, vec2(p.x / 512.0, (p.y + t * 20.0) / 512.0)).r - 0.5) * 14.0;
  float dx = abs(p.x - cx - warp);
  float body = (1.0 - smoothstep(1.2, 3.2, dx)) * step(p.y, headY) * exp(-(headY - p.y) / 90.0);
  float drop = 1.0 - smoothstep(2.0, 4.5, length(vec2(p.x - cx - warp, p.y - headY)));
  return clamp(body * 0.55 + drop, 0.0, 1.0);
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x / u_canvas.x, 1.0 - gl_FragCoord.y / u_canvas.y);
  vec2 p = uv * u_canvas;
  vec3 col = texture(u_room, uv).rgb;

  float zone = floor(texture(u_control, uv).r * 255.0 + 0.5);
  float depth = texture(u_depth, uv).r;
  float glassMask = texture(u_glass, uv).r;
  vec3 flow = texture(u_flow, uv).rgb;

  // 雨：只在控制图 0 区（窗外玻璃）；方向来自流场；浓度来自深度图（远淡近浓）
  if (u_enableRain > 0.5 && zone < 0.5) {
    vec2 dir = normalize(mix(u_rainDir, flow.rg * 2.0 - 1.0, 0.5));
    float a = 0.0;
    a += rainLayer(p, dir, 9.0, 90.0, 900.0, 11.0, u_time) * 0.55;
    a += rainLayer(p, dir, 14.0, 140.0, 700.0, 23.0, u_time) * 0.45;
    a += rainLayer(p, dir, 22.0, 210.0, 520.0, 37.0, u_time) * 0.35;
    float jitter = texture(u_noise, vec2(p.x / 512.0, p.y / 512.0 + u_time * 0.6)).b;
    a *= mix(0.55, 1.0, jitter);
    a *= mix(0.35, 1.0, depth) * u_rainDensity;
    col = mix(col, vec3(0.78, 0.86, 0.98), clamp(a, 0.0, 1.0) * u_rainMaxOpacity);
  }

  // 水痕：只在玻璃遮罩内
  if (u_enableGlass > 0.5 && glassMask > 0.5) {
    float tr = trail(p, u_time, 41.0) + trail(p * 1.7 + 13.0, u_time, 53.0) * 0.6;
    col += vec3(0.10, 0.13, 0.18) * clamp(tr, 0.0, 1.0);
  }

  // 主灯：位置与锥角来自 package.json，闪烁来自共享噪声
  if (u_enableLamp > 0.5) {
    vec2 d = p - u_lampPos.xy;
    float dist = length(d);
    float ang = atan(d.x, d.y);
    float halfCone = radians(u_lampCone) * 0.5;
    float cone = 1.0 - smoothstep(halfCone, halfCone + 0.35, abs(ang));
    float fall = 1.0 / (1.0 + dist * dist / 90000.0);
    float flick = 1.0 + (texture(u_noise, vec2(u_time * 0.05, 0.37)).r - 0.5) * u_lampFlicker;
    col += u_lampColor * u_lampPos.z * cone * fall * flick;
  }

  vec4 fg = texture(u_fg, uv);
  col = mix(col, fg.rgb, fg.a);
  fragColor = vec4(col, 1.0);
}
`;

function compile(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

const prog = gl.createProgram();
gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);

const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const loc = gl.getAttribLocation(prog, 'a_pos');
gl.enableVertexAttribArray(loc);
gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

function loadTex(url, nearest) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      const f = nearest ? gl.NEAREST : gl.LINEAR;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, nearest ? gl.NEAREST : gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      resolve(t);
    };
    img.onerror = () => reject(new Error('load failed: ' + url));
    img.src = url;
  });
}

function hexToRgb(h) {
  const v = parseInt(h.replace('#', ''), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

(async () => {
  const pkg = await (await fetch('/package.json')).json();
  const sc = pkg.scene['rain-night-walk'];
  const lamp = sc.lamps.find((l) => l.role === 'lamp');
  const [W, H] = sc.canvas;
  canvas.width = W;
  canvas.height = H;
  gl.viewport(0, 0, W, H);

  const names = ['u_room', 'u_fg', 'u_control', 'u_depth', 'u_glass', 'u_flow', 'u_noise'];
  const urls = ['/room.png', '/fg.png', '/control.png', '/depth.png', '/glass.png', '/flow.png', '/noise.png'];
  const nearest = [false, false, true, false, false, true, false];
  const tex = await Promise.all(urls.map((u, i) => loadTex(u, nearest[i])));
  names.forEach((n, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, tex[i]);
    gl.uniform1i(gl.getUniformLocation(prog, n), i);
  });

  const U = (n) => gl.getUniformLocation(prog, n);
  gl.uniform2f(U('u_canvas'), W, H);
  gl.uniform2f(U('u_rainDir'), sc.rain.direction[0], sc.rain.direction[1]);
  gl.uniform1f(U('u_rainDensity'), sc.rain.density);
  gl.uniform1f(U('u_rainMaxOpacity'), sc.rain.maxOpacity);
  gl.uniform3f(U('u_lampPos'), lamp.pos[0], lamp.pos[1], lamp.intensity);
  gl.uniform3fv(U('u_lampColor'), hexToRgb(lamp.color));
  gl.uniform1f(U('u_lampCone'), lamp.cone);
  gl.uniform1f(U('u_lampFlicker'), lamp.flicker);
  gl.uniform1f(U('u_enableRain'), enable.rain ? 1 : 0);
  gl.uniform1f(U('u_enableGlass'), enable.glass ? 1 : 0);
  gl.uniform1f(U('u_enableLamp'), enable.lamp ? 1 : 0);

  const t0 = performance.now();
  function frame() {
    const t = frozenT !== null ? frozenT : (performance.now() - t0) / 1000;
    gl.uniform1f(U('u_time'), t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    window.__rendered = true;
    if (frozenT === null) requestAnimationFrame(frame);
  }
  frame();
})().catch((e) => {
  window.__error = String(e);
  console.error(e);
});
