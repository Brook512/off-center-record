import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SKIN_SCHEMA, MAX_IMAGE_BYTES, MAX_SKIN_BYTES, TEXTURE_LAYERS, defaultSkin, validateSkin, migrateStoredSkin, validateImageDataUrl, detectRasterType, layerProperties, layerVariablePrefix } from './dist/textures.js';

const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==';
const paperAddedIds = new Set(['paper.foreground','paper.rack','paper.recorder-stand','paper.patchbay','module-guitar','module-synth','module-percussion','icon.melody']);
const origin = { baseURL: 'https://studio.example/game/' };
const withLayer = (src, extra = {}) => ({ schema: SKIN_SCHEMA, name: '测试', layers: { room: { src, ...extra } } });

test('default configuration covers every surface and icon and matches the shipped file', async () => {
  const onDisk = JSON.parse(await readFile(new URL('./dist/skins/default.json', import.meta.url), 'utf8'));
  const normalized = validateSkin(onDisk, origin);
  assert.deepEqual(normalized, defaultSkin());
  assert.equal(Object.keys(normalized.layers).length, 48);
  assert.deepEqual(TEXTURE_LAYERS.map(layer => layer.id), Object.keys(normalized.layers));
});

test('partial skin import preserves defaults, normalizes settings, and does not mutate the input', () => {
  const input = withLayer(png, { fit: 'contain', opacity: .35, tileSize: 640 });
  const result = validateSkin(input, origin);
  assert.equal(result.layers.room.src, png);
  assert.equal(result.layers.room.opacity, .35);
  assert.equal(result.layers['icon.keys'].src, './assets/paper-c-v1/icon-keys.png');
  result.layers.room.opacity = .1;
  assert.equal(input.layers.room.opacity, .35);
  assert.equal(defaultSkin().layers.room.opacity, 1);
});

test('paper migration upgrades only previous built-ins and preserves imported or custom assets', () => {
  const old = { schema: SKIN_SCHEMA, builtinAssetRevision: 2, name: '雨夜 · 铜木工作台', layers: {
    room: {src:'./assets/workbench/rain-room.png',opacity:.7,fit:'stretch',tileSize:512},
    card: {src:'./assets/reference-v2/card-front-v2.png'},
    recorder: {src:png,opacity:.6},
    'icon.bass': {src:'./assets/custom-bass.png'},
  }};
  const before=JSON.stringify(old), migrated=migrateStoredSkin(old,origin);
  assert.equal(migrated.layers.room.src,'./assets/paper-c-v1/scene-room.png');
  assert.equal(migrated.layers.room.opacity,.7);
  assert.equal(migrated.layers.card.src,'./assets/paper-c-v1/card-front.png');
  assert.equal(migrated.layers.recorder.src,png);
  assert.equal(migrated.layers['icon.bass'].src,'./assets/custom-bass.png');
  assert.equal(migrated.name,'雨夜 · 纸艺工作台');
  assert.equal(JSON.stringify(old),before);
  assert.equal(validateSkin(old,origin).layers.card.src,old.layers.card.src);
  assert.equal(migrateStoredSkin({...old,builtinAssetRevision:3},origin).layers.card.src,old.layers.card.src);
  for(const id of paperAddedIds)assert.deepEqual(migrated.layers[id],defaultSkin().layers[id]);
});

test('legacy v1 skin fills the new generated-device layers without losing existing choices', () => {
  const oldIds = ['room', 'metal', 'wood', 'card', 'cardback', 'icon.drums', 'icon.bass', 'icon.keys', 'icon.guitar', 'icon.synth', 'icon.percussion'];
  const defaults = defaultSkin();
  const legacy = { schema: SKIN_SCHEMA, name: '原有皮肤', layers: Object.fromEntries(oldIds.map(id => [id, { ...defaults.layers[id] }])) };
  legacy.layers.card.src = './assets/workbench/card-paper.png';
  legacy.layers['icon.keys'].src = png;
  legacy.layers.metal.opacity = .23;
  const result = validateSkin(legacy, origin);
  assert.equal(result.layers.card.src, './assets/workbench/card-paper.png');
  assert.equal(result.layers['icon.keys'].src, png);
  assert.equal(result.layers.metal.opacity, .23);
  assert.equal(Object.keys(result.layers).length, 48);
  for (const id of ['module-drums', 'module-bass', 'module-keys', 'monitor', 'recorder', 'pedal-delay', 'pedal-reverb', 'paper-label', 'deck-stack']) assert.deepEqual(result.layers[id], defaults.layers[id]);
  assert.equal(defaults.layers.card.src, './assets/paper-c-v1/card-front.png');
  assert.equal(Object.keys(legacy.layers).length, 11);
});

test('new equipment layers independently accept image overrides and keep the reference defaults', () => {
  const files = {
    'module-drums': 'module-drums', 'module-bass': 'module-bass', 'module-keys': 'module-keys',
    monitor: 'monitor', recorder: 'recorder', 'pedal-delay': 'pedal-delay', 'pedal-reverb': 'pedal-reverb', 'paper-label': 'paper-label',
  };
  const defaults = defaultSkin();
  for (const [id, file] of Object.entries(files)) {
    assert.equal(defaults.layers[id].src, `./assets/paper-c-v1/${file}.png`);
    assert.equal(defaults.layers[id].fit, 'stretch');
    assert.equal(defaults.layers[id].opacity, 1);
    const result = validateSkin({ schema: SKIN_SCHEMA, layers: { [id]: { src: png, fit: 'contain', opacity: .65 } } }, origin);
    assert.equal(result.layers[id].src, png);
    assert.equal(layerProperties(result.layers[id]).size, 'contain');
    assert.equal(result.layers.room.src, defaults.layers.room.src);
    assert.equal(result.layers.wood.src, defaults.layers.wood.src);
    assert.equal(result.layers['icon.drums'].src, defaults.layers['icon.drums'].src);
  }
});

test('old browser saves upgrade only the exact built-in card path while manual imports remain explicit', () => {
  const oldSave = defaultSkin(); oldSave.layers.card.src = './assets/workbench/card-paper.png'; oldSave.layers.card.opacity = .75;
  const loaded = migrateStoredSkin(oldSave, origin);
  assert.equal(loaded.layers.card.src, './assets/paper-c-v1/card-front.png');
  assert.equal(loaded.layers.card.opacity, .75);
  assert.equal(oldSave.layers.card.src, './assets/workbench/card-paper.png');
  assert.equal(validateSkin(oldSave, origin).layers.card.src, './assets/workbench/card-paper.png');
  // Current saves carry the marker even if a deliberate import selects the legacy built-in image.
  assert.equal(migrateStoredSkin({ ...oldSave, builtinAssetRevision: 2 }, origin).layers.card.src, './assets/workbench/card-paper.png');
  for (const src of [png, './assets/my-card.png', 'assets/workbench/card-paper.png']) {
    const customSave = defaultSkin(); customSave.layers.card.src = src;
    assert.equal(migrateStoredSkin(customSave, origin).layers.card.src, src);
  }
});

test('generated deck stack is independent of single card backs and fills missing legacy layers', () => {
  const defaults = defaultSkin();
  assert.deepEqual(defaults.layers['deck-stack'], { src: './assets/paper-c-v1/deck-stack.png', fit: 'stretch', opacity: 1, tileSize: 256 });
  const olderSkin = defaultSkin(); delete olderSkin.layers['deck-stack']; olderSkin.layers.cardback.src = png;
  for (const id of Object.keys(olderSkin.layers)) if (id.startsWith('menu.') || id.startsWith('shop.') || paperAddedIds.has(id)) delete olderSkin.layers[id];
  const upgraded = migrateStoredSkin(olderSkin, origin);
  assert.deepEqual(upgraded.layers['deck-stack'], defaults.layers['deck-stack']);
  assert.equal(upgraded.layers.cardback.src, png);
  assert.equal(Object.keys(olderSkin.layers).length, 19);
  const custom = validateSkin({ schema: SKIN_SCHEMA, layers: { 'deck-stack': { src: png, fit: 'contain', opacity: .8 } } }, origin);
  assert.equal(custom.layers['deck-stack'].src, png);
  assert.equal(custom.layers.cardback.src, './assets/paper-c-v1/card-back.png');
  assert.equal(layerProperties(custom.layers['deck-stack']).opacity, '0.8');
  assert.deepEqual(validateSkin(custom, origin), custom);
});

test('menu layers fill old themes while retaining custom menu and existing surface overrides', () => {
  const files = { 'menu.turntable': 'turntable-menu-v1', 'menu.tray': 'menu-tray-v1', 'menu.album-rain': 'album-rain-v1', 'menu.album-dawn': 'album-dawn-v1', 'menu.album-neon': 'album-neon-v1', 'menu.vinyl-disc': 'vinyl-disc-v1' };
  const defaults = defaultSkin(), oldTheme = defaultSkin();
  for (const id of Object.keys(files)) delete oldTheme.layers[id];
  for (const id of Object.keys(oldTheme.layers)) if (id.startsWith('shop.') || paperAddedIds.has(id)) delete oldTheme.layers[id];
  oldTheme.layers.card.src = png; oldTheme.layers.wood.opacity = .42;
  assert.equal(Object.keys(oldTheme.layers).length, 20);
  const filled = migrateStoredSkin(oldTheme, origin);
  assert.equal(filled.layers.card.src, png);
  assert.equal(filled.layers.wood.opacity, .42);
  for (const [id, file] of Object.entries(files)) {
    assert.deepEqual(filled.layers[id], { src: `./assets/menus-v1/${file}.png`, fit: 'stretch', opacity: 1, tileSize: 256 });
    const overridden = validateSkin({ schema: SKIN_SCHEMA, layers: { [id]: { src: png, fit: 'contain', opacity: .8 } } }, origin);
    assert.equal(overridden.layers[id].src, png);
    assert.equal(overridden.layers[id].fit, 'contain');
    assert.equal(overridden.layers[id].opacity, .8);
    assert.deepEqual(migrateStoredSkin(overridden, origin).layers[id], overridden.layers[id]);
    assert.equal(defaults.layers[id].src, `./assets/menus-v1/${file}.png`);
  }
});

test('legacy 26-layer saves gain all 14 shop layers without replacing custom materials or mutating input', () => {
  const defaults = defaultSkin();
  const oldSave = { schema: SKIN_SCHEMA, name: '原有自选素材', builtinAssetRevision: 2, layers: Object.fromEntries(Object.entries(defaults.layers).filter(([id]) => !id.startsWith('shop.') && !paperAddedIds.has(id))) };
  oldSave.layers.room = { src: png, fit: 'contain', opacity: .63, tileSize: 384 };
  oldSave.layers['menu.album-rain'] = { src: './assets/my-rain.png', fit: 'cover', opacity: .8, tileSize: 512 };
  oldSave.layers.card = { src: './assets/workbench/card-paper.png', fit: 'stretch', opacity: .75, tileSize: 256 };
  const before = JSON.stringify(oldSave);
  assert.equal(Object.keys(oldSave.layers).length, 26);
  for (const normalize of [migrateStoredSkin, validateSkin]) {
    const result = normalize(oldSave, origin);
    assert.equal(Object.keys(result.layers).length, 48);
    for (const [id, layer] of Object.entries(oldSave.layers)) assert.deepEqual(result.layers[id], layer, id);
    for (const layer of TEXTURE_LAYERS.filter(item => item.id.startsWith('shop.'))) assert.deepEqual(result.layers[layer.id], defaults.layers[layer.id]);
    assert.deepEqual(validateSkin(JSON.parse(JSON.stringify(result)), origin), result);
  }
  assert.equal(JSON.stringify(oldSave), before);
});

test('shop imports override one image independently and retain every other default across migration and round-trip', () => {
  const files = {
    'home-far': 'home-far', 'home-mid': 'home-mid', 'home-near': 'home-near',
    'wall-far': 'wall-far', 'wall-mid': 'wall-mid', 'wall-near': 'wall-near',
    records: 'icon-records', headphones: 'icon-headphones', settings: 'icon-settings', help: 'icon-help',
    'album-sea': 'album-sea', 'album-autumn': 'album-autumn', 'album-snow': 'album-snow', button: 'button-round',
  };
  const defaults = defaultSkin();
  assert.equal(TEXTURE_LAYERS.filter(layer => layer.id.startsWith('shop.')).length, 14);
  for (const [key, file] of Object.entries(files)) {
    const id = `shop.${key}`;
    assert.deepEqual(defaults.layers[id], { src: `./assets/shop-layers-v2/${file}.png`, fit: 'stretch', opacity: 1, tileSize: 256 });
    const input = { schema: SKIN_SCHEMA, layers: { [id]: { src: png, fit: 'contain', opacity: .7, tileSize: 320 } } };
    const imported = validateSkin(input, origin);
    assert.deepEqual(imported.layers[id], input.layers[id]);
    for (const otherId of Object.keys(defaults.layers).filter(other => other !== id)) assert.deepEqual(imported.layers[otherId], defaults.layers[otherId], otherId);
    const restored = migrateStoredSkin(JSON.parse(JSON.stringify(imported)), origin);
    assert.deepEqual(restored, imported);
    restored.layers[id].opacity = .2;
    assert.equal(imported.layers[id].opacity, .7);
    assert.equal(input.layers[id].opacity, .7);
    assert.equal(defaults.layers[id].opacity, 1);
  }
});

test('skin normalization never carries application rain or light settings into the exported material configuration', () => {
  const input = { ...defaultSkin(), settings: { rain: false, lights: false } };
  const expected = defaultSkin();
  assert.deepEqual(validateSkin(input, origin), expected);
  assert.deepEqual(migrateStoredSkin(input, origin), expected);
  assert.deepEqual(input.settings, { rain: false, lights: false });
  assert.throws(() => validateSkin({ schema: SKIN_SCHEMA, layers: { 'shop.rain': { src: png } } }, origin), /未知/);
});

test('CSS variable mapping replaces namespace dots while preserving registry and image binding IDs', () => {
  const variables = TEXTURE_LAYERS.filter(layer => !layer.id.startsWith('icon.')).map(layer => layerVariablePrefix(layer.id));
  assert.equal(layerVariablePrefix('menu.tray'), '--tex-menu-tray');
  assert.equal(layerVariablePrefix('menu.album-neon'), '--tex-menu-album-neon');
  assert.equal(layerVariablePrefix('menu.vinyl-disc'), '--tex-menu-vinyl-disc');
  assert.equal(layerVariablePrefix('module-drums'), '--tex-module-drums');
  assert.equal(layerVariablePrefix('shop.home-mid'), '--tex-shop-home-mid');
  assert.equal(layerVariablePrefix('shop.album-autumn'), '--tex-shop-album-autumn');
  assert.equal(layerVariablePrefix('shop.settings'), '--tex-shop-settings');
  assert.equal(new Set(variables).size, variables.length);
  assert.ok(variables.every(value => /^--tex-[a-z0-9-]+$/.test(value)));
  assert.ok(TEXTURE_LAYERS.some(layer => layer.id === 'menu.tray'));
  assert.equal(defaultSkin().layers['menu-tray'], undefined);
});

test('rejects incompatible, polluted, unknown and malformed configuration fields', () => {
  assert.throws(() => validateSkin({ ...defaultSkin(), schema: 'other' }), /版本/);
  assert.throws(() => validateSkin(JSON.parse('{"schema":"rainy-workbench-skin/v1","layers":{"__proto__":{"src":"x.png"}}}')), /未知/);
  assert.throws(() => validateSkin({ schema: SKIN_SCHEMA, layers: [] }), /对象/);
  assert.throws(() => validateSkin(withLayer('./a.png', { fit: 'url(javascript:1)' })), /铺放/);
  for (const opacity of [-1, 2, NaN, Infinity, '.5']) assert.throws(() => validateSkin(withLayer('./a.png', { opacity })), /强度/);
  for (const tileSize of [0, 4096, 128.5, '256']) assert.throws(() => validateSkin(withLayer('./a.png', { tileSize })), /尺寸/);
  assert.throws(() => validateSkin({ ...defaultSkin(), name: 'x'.repeat(81) }), /80/);
});

test('rejects active URLs, SVG, cross-origin URLs and credentials', () => {
  for (const src of ['javascript:alert(1)', 'file:///a.png', 'blob:https://studio.example/a.png', './a.svg', './a.SVG', '//evil.example/a.png', 'https://user:pass@studio.example/a.png', 'https://other.example/a.png', './a.png\n']) {
    assert.throws(() => validateSkin(withLayer(src), origin), undefined, src);
  }
  assert.equal(validateSkin(withLayer('../textures/new.png?version=2'), origin).layers.room.src, '../textures/new.png?version=2');
  assert.equal(validateSkin(withLayer('https://studio.example/art/sheet.webp'), origin).layers.room.src, 'https://studio.example/art/sheet.webp');
});

test('embedded images require an allowed MIME and matching actual raster header', () => {
  assert.ok(validateImageDataUrl(png) > 12);
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>').toString('base64');
  assert.throws(() => validateImageDataUrl(`data:image/svg+xml;base64,${svg}`), /格式/);
  assert.throws(() => validateImageDataUrl(`data:image/png;base64,${svg}`), /不一致/);
  assert.throws(() => validateImageDataUrl(png.replace('image/png', 'image/jpeg')), /不一致/);
  assert.throws(() => validateImageDataUrl('data:image/png;base64,!bad!'), /格式/);
  assert.equal(detectRasterType(new TextEncoder().encode('<!doctype html>')), null);
});

test('per-image and whole-skin size caps reject oversized embedded data', () => {
  const header = Buffer.from(png.split(',')[1], 'base64').subarray(0, 12);
  const tooLarge = Buffer.alloc(MAX_IMAGE_BYTES + 1); header.copy(tooLarge);
  assert.throws(() => validateImageDataUrl(`data:image/png;base64,${tooLarge.toString('base64')}`), /8 MB/);
  const bytes = Buffer.alloc(Math.ceil(MAX_SKIN_BYTES / 5) + 1); header.copy(bytes);
  const src = `data:image/png;base64,${bytes.toString('base64')}`;
  const skin = defaultSkin();
  for (const id of ['room', 'metal', 'wood', 'card', 'cardback']) skin.layers[id].src = src;
  assert.throws(() => validateSkin(skin, origin), /32 MB/);
});

test('texture property mapping changes presentation without creating layout or game fields', () => {
  const repeated = layerProperties({ src: './metal.png', fit: 'repeat', opacity: .6, tileSize: 320 });
  assert.deepEqual(repeated, { image: 'url("./metal.png")', size: '320px 320px', repeat: 'repeat', opacity: '0.6' });
  assert.equal(layerProperties({ src: './card.png', fit: 'stretch', opacity: 1 }).size, '100% 100%');
  assert.equal(layerProperties({ src: './room.png', fit: 'contain', opacity: 1 }).repeat, 'no-repeat');
});
