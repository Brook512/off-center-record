// 场景评估台：固有层 + 数据图驱动的动态层，逐层开关、参数、确定性对照、截图导出。
// 渲染器与材料包读取器直接用网页端 dist 里的模块，不另写一份。
import { SceneRenderer } from '/scene-renderer.js';
import { loadMaterialPack } from '/material-pack.js';
import { CardHover } from '/card-hover.js';
import { Confetti } from '/confetti.js';

window.addEventListener('error', event => { window.__error = String(event.message || event.error || event); });
window.addEventListener('unhandledrejection', event => { window.__error = String(event.reason); });

const stage = document.getElementById('stage');
const panel = document.getElementById('panel');
const query = new URLSearchParams(location.search);
const LAYERS = ['material', 'light', 'rain', 'glass'];

function group(title) {
  const node = document.createElement('div');
  node.className = 'bench-group';
  const heading = document.createElement('h3');
  heading.textContent = title;
  node.append(heading);
  panel.append(node);
  return node;
}

function checkbox(parent, label, checked, onChange) {
  const row = document.createElement('label');
  row.className = 'bench-row';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = checked;
  const text = document.createElement('span');
  text.textContent = label;
  row.append(input, text);
  input.addEventListener('change', () => onChange(input.checked));
  parent.append(row);
  return input;
}

function slider(parent, label, min, max, step, value, onChange) {
  const row = document.createElement('div');
  row.className = 'bench-row';
  const text = document.createElement('label');
  text.textContent = label;
  const input = document.createElement('input');
  input.type = 'range';
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  const output = document.createElement('output');
  output.textContent = String(value);
  input.addEventListener('input', () => { output.textContent = input.value; onChange(Number(input.value)); });
  row.append(text, input, output);
  parent.append(row);
  return input;
}

function button(parent, label, onClick) {
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = label;
  node.addEventListener('click', onClick);
  parent.append(node);
  return node;
}

const status = document.createElement('div');
status.className = 'bench-status';

async function main() {
  const { pack, base } = await loadMaterialPack(query.get('pack') || '/material-pack/package.json');
  const renderer = new SceneRenderer(stage, {
    pack,
    base,
    sceneId: query.get('scene') || 'rain-night-walk',
    appBase: new URL('/', location.href),
  });
  await renderer.load();
  const room = stage.querySelector('.room-layer');
  const syncPlate = () => {
    const match = /url\("?([^")]+)"?\)/.exec(getComputedStyle(room).backgroundImage);
    renderer.setPlateUrl(match ? match[1] : null);
  };
  syncPlate();
  if (query.has('t')) renderer.setFrozenTime(Number(query.get('t')));
  if (query.has('seed')) renderer.setSeed(Number(query.get('seed')));

  const refresh = () => {
    status.textContent = [
      '场景匹配：' + (renderer.sceneMatched ? '是' : '否'),
      '画布：' + renderer.canvas.width + '×' + renderer.canvas.height,
      '设计尺寸：' + renderer.designWidth + '×' + renderer.designHeight,
      '档位：' + renderer.tier,
      '时间：' + (renderer.frozenTime === null ? '运行中' : 't=' + renderer.frozenTime),
      '种子：' + renderer.seed,
      '哈希：' + renderer.hash(),
    ].join('\n');
  };

  const title = document.createElement('h2');
  title.textContent = '场景评估台 · ' + (renderer.scene.label || renderer.sceneId);
  panel.append(title);

  const layerGroup = group('动态层');
  const layerInputs = {};
  for (const name of LAYERS) {
    layerInputs[name] = checkbox(layerGroup, name, renderer.layers[name], value => { renderer.setLayer(name, value); refresh(); });
  }
  let parallaxOn = false;
  checkbox(layerGroup, '视差（跟随指针）', false, value => { parallaxOn = value; renderer.setParallaxEnabled(value); refresh(); });

  const timeGroup = group('时间与确定性');
  const freeze = checkbox(timeGroup, '冻结时间', renderer.frozenTime !== null, value => {
    renderer.setFrozenTime(value ? Number(timeInput.value) : null);
    refresh();
  });
  const timeInput = slider(timeGroup, 't', 0, 8, 0.01, renderer.frozenTime ?? 0, value => {
    if (freeze.checked) { renderer.setFrozenTime(value); refresh(); }
  });
  slider(timeGroup, '种子', 0, 99, 1, renderer.seed, value => { renderer.setSeed(value); refresh(); });
  const tierRow = document.createElement('div');
  tierRow.className = 'bench-row';
  const tierLabel = document.createElement('label');
  tierLabel.textContent = '档位';
  const tier = document.createElement('select');
  for (const name of ['high', 'mid', 'low']) {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    tier.append(option);
  }
  tier.value = renderer.tier;
  tier.addEventListener('change', () => { renderer.setTier(tier.value); refresh(); });
  tierRow.append(tierLabel, tier);
  timeGroup.append(tierRow);

  const lampGroup = group('光照');
  slider(lampGroup, '主灯强度', 0, 2, 0.01, renderer.params.lampIntensity, value => { renderer.setParam('lampIntensity', value); refresh(); });
  slider(lampGroup, '锥角', 5, 90, 1, renderer.params.lampCone, value => { renderer.setParam('lampCone', value); refresh(); });
  slider(lampGroup, '闪烁', 0, 1, 0.01, renderer.params.lampFlicker, value => { renderer.setParam('lampFlicker', value); refresh(); });
  slider(lampGroup, '灯芯抖动', 0, 0.4, 0.01, renderer.params.wickAmp, value => { renderer.setParam('wickAmp', value); refresh(); });
  slider(lampGroup, '灯位图增益', 0, 2, 0.01, renderer.params.lampmapGain, value => { renderer.setParam('lampmapGain', value); refresh(); });

  const rainGroup = group('雨与玻璃');
  slider(rainGroup, '密度', 0, 1.5, 0.01, renderer.params.rainDensity, value => { renderer.setParam('rainDensity', value); refresh(); });
  slider(rainGroup, '速度', 0, 2, 0.01, renderer.params.rainSpeed, value => { renderer.setParam('rainSpeed', value); refresh(); });
  slider(rainGroup, '不透明度上限', 0, 1, 0.01, renderer.params.rainMaxOpacity, value => { renderer.setParam('rainMaxOpacity', value); refresh(); });
  slider(rainGroup, '视差幅度', 0, 40, 1, renderer.params.parallaxRange, value => { renderer.setParam('parallaxRange', value); renderer.applyParallax(); refresh(); });

  const actionGroup = group('测试');
  const actions = document.createElement('div');
  actions.className = 'bench-buttons';
  actionGroup.append(actions);
  const setAll = value => {
    for (const name of LAYERS) { renderer.setLayer(name, value); layerInputs[name].checked = value; }
    refresh();
  };
  button(actions, '静态底', () => setAll(false));
  button(actions, '全部开启', () => setAll(true));
  button(actions, '确定性对照', () => {
    const previous = renderer.frozenTime;
    renderer.setFrozenTime(Number(timeInput.value));
    renderer.draw(performance.now());
    const first = renderer.hash();
    renderer.draw(performance.now() + 5000);
    const second = renderer.hash();
    renderer.setFrozenTime(previous);
    status.textContent = '确定性对照（t=' + timeInput.value + '）\n第一次：' + first + '\n第二次：' + second + '\n结论：' + (first === second ? '逐像素一致' : '不一致');
  });
  button(actions, '导出 PNG', () => {
    renderer.draw(performance.now());
    const link = document.createElement('a');
    link.href = renderer.canvas.toDataURL('image/png');
    link.download = 'scene-bench.png';
    link.click();
  });

  panel.append(status);

  const effects = pack.fx;
  const cardRow = document.createElement('div');
  cardRow.className = 'bench-cards';
  stage.append(cardRow);
  const hover = new CardHover(stage, effects['card-hover']);
  for (let index = 0; index < 5; index++) {
    const card = document.createElement('div');
    card.className = 'bench-card';
    cardRow.append(card);
    hover.attach(card, index);
  }
  const confetti = new Confetti(stage, effects.confetti, {
    designWidth: renderer.designWidth,
    designHeight: renderer.designHeight,
    deskY: renderer.scene.geometry.deskTopY,
    lampPos: renderer.lamp ? renderer.lamp.pos : null,
    lampColor: renderer.lampColor,
  });
  button(actions, '纸屑爆开', () => {
    confetti.burst(renderer.designWidth * 0.5, renderer.scene.geometry.deskTopY - 140, 1);
  });
  let lastFrame = performance.now();
  const tick = now => {
    const delta = (now - lastFrame) / 1000;
    lastFrame = now;
    hover.update(delta);
    confetti.update(delta);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  stage.addEventListener('pointermove', event => {
    if (!parallaxOn) return;
    const rect = stage.getBoundingClientRect();
    renderer.setParallax(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
    refresh();
  });
  window.addEventListener('resize', () => { renderer.resize(); refresh(); });

  window.__bench = { renderer, pack, refresh, setAll, hover, confetti };
  refresh();
  window.__ready = true;
}

main().catch(error => {
  window.__error = String(error);
  status.textContent = '评估台启动失败：' + error;
  panel.append(status);
  console.error(error);
});
