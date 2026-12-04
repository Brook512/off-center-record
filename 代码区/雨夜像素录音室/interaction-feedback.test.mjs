import test from 'node:test';
import assert from 'node:assert/strict';
import { FeedbackState, FeedbackParticles, InteractionFeedback, tooltipPosition } from './dist/interaction-feedback.js';

const melody = { active: true, role: 'melody', instrument: 'keys' };
const phrase = id => ({ active: true, instrument: 'bass', role: 'bass', pattern: id, cardId: `bass-${id}` });
const empty = { active: false };

test('an earlier audible bank preserves the latest pending choice, and only its matching revision confirms', () => {
  const state = new FeedbackState();
  state.sync({ revision: 1, tracks: [melody, phrase(1)], audibleTracks: [melody, empty], playing: true });
  state.sync({ revision: 2, tracks: [melody, phrase(2)], pending: true });
  assert.deepEqual(state.pendingRows, [1]); // presentation pending, independent of scheduler lookahead
  const older = state.applied({ revision: 1, tracks: [melody, phrase(1)], playing: true });
  assert.equal(older.confirm, false); assert.equal(state.value.audibleTracks[1].pattern, 1); assert.deepEqual(state.pendingRows, [1]);
  const current = state.applied({ revision: 2, tracks: [melody, phrase(2)], playing: true });
  assert.equal(current.confirm, true); assert.deepEqual(current.rows, [1]); assert.deepEqual(state.pendingRows, []);
});

test('identical musical phrases with different physical card ids do not remain pending, and owner cancellation wins', () => {
  const state = new FeedbackState();
  state.sync({ tracks: [melody, { ...phrase(1), cardId: 'copy-a' }], audibleTracks: [melody, { ...phrase(1), cardId: 'copy-b' }], playing: true, pending: true });
  assert.deepEqual(state.pendingRows, []);
  state.sync({ tracks: [melody, phrase(2)], pending: false }); assert.deepEqual(state.pendingRows, []);
});

test('paused configurations and menu interruption never imply audible confirmation; input snapshots remain isolated', () => {
  const tracks = [melody, phrase(1)], state = new FeedbackState();
  state.sync({ revision: 1, tracks, audibleTracks: [melody, empty], playing: true }); tracks[1].pattern = 99;
  assert.equal(state.value.tracks[1].pattern, 1);
  assert.equal(state.applied({ revision: 1, tracks: [melody, phrase(1)], playing: false }).confirm, false);
  state.sync({ revision: 2, tracks: [melody, phrase(2)], mode: 'menu' });
  assert.equal(state.applied({ revision: 2, tracks: [melody, phrase(2)], playing: true }).confirm, false);
  state.sync({ playing: false }); assert.deepEqual(state.pendingRows, []);
});

test('procedural feedback has a fixed particle budget, four-ring ceiling, and complete cancellation', () => {
  const pool = new FeedbackParticles();
  for (let index = 0; index < 100; index++) pool.emit(100, 100, '#fff', 0);
  assert.equal(pool.items.length, 48); assert.ok(pool.items.filter(item => item.alive && item.kind === 'ring').length <= 4);
  assert.equal(pool.update(500), false);
  pool.emit(1, 2, '#fff', 501); assert.equal(pool.update(502), true);
  pool.clear(); assert.equal(pool.update(502), false);
});

test('tooltip uses its measured height, chooses the free side and remains inside the viewport', () => {
  const viewport = { width: 1280, height: 720 }, tip = { width: 280, height: 94 };
  assert.deepEqual(tooltipPosition({ left: 500, top: 500, width: 160, height: 140 }, tip, viewport), { left: 440, top: 398 });
  assert.deepEqual(tooltipPosition({ left: 0, top: 20, width: 60, height: 30 }, tip, viewport), { left: 8, top: 58 });
  assert.deepEqual(tooltipPosition({ left: 1260, top: 680, width: 20, height: 30 }, tip, viewport), { left: 992, top: 578 });
});

class Events {
  constructor() { this.listeners = new Map(); }
  addEventListener(name, callback) { const listeners = this.listeners.get(name) || new Set(); listeners.add(callback); this.listeners.set(name, listeners); }
  removeEventListener(name, callback) { this.listeners.get(name)?.delete(callback); }
  emit(name, event = {}) { for (const callback of this.listeners.get(name) || []) callback(event); }
}
class Element extends Events {
  constructor(tagName, document) { super(); this.tagName = tagName.toUpperCase(); this.ownerDocument = document; this.dataset = {}; this.attributes = {}; this.children = []; this.style = { setProperty() {} }; this.className = ''; this.isConnected = true;
    this.classList = { add: name => { this.className += ` ${name}`; }, toggle: (name, value) => { this.className = value ? `${this.className} ${name}` : this.className.replace(name, ''); } }; }
  append(child) { child.parent = this; this.children.push(child); }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); this.isConnected = false; }
  setAttribute(name, value) { this.attributes[name] = value; if (name.startsWith('data-')) this.dataset[name.slice(5).replace(/-([a-z])/g, (_, char) => char.toUpperCase())] = value; }
  getAttribute(name) { return this.attributes[name] ?? null; }
  removeAttribute(name) { delete this.attributes[name]; }
  matches(selector) { return selector.split(',').some(part => { part = part.trim(); if (part.startsWith('.')) return this.className.split(' ').includes(part.slice(1)); if (part.startsWith('#')) return this.attributes.id === part.slice(1); if (part === '[inert]') return !!this.inert; if (part === '[role="button"]') return this.attributes.role === 'button'; if (/^\[data-[\w-]+\]$/.test(part)) return this.getAttribute(part.slice(1, -1)) !== null; return this.tagName.toLowerCase() === part; }); }
  closest(selector) { for (let element = this; element; element = element.parent) if (element.matches(selector)) return element; return null; }
  contains(element) { for (; element; element = element.parent) if (element === this) return true; return false; }
  querySelectorAll(selector) { return this.children.flatMap(child => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]); }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  getBoundingClientRect() { return { left: 0, top: 0, width: this.tagName === 'MAIN' ? 1920 : 20, height: 20 }; }
  getContext() { return null; }
}
function fixture() {
  const document = new Events(), window = new Events(), timers = new Map(); let next = 0;
  window.innerWidth = 1920; window.innerHeight = 1080; window.setTimeout = callback => { timers.set(++next, callback); return next; }; window.clearTimeout = id => timers.delete(id);
  window.requestAnimationFrame = callback => window.setTimeout(callback); window.cancelAnimationFrame = window.clearTimeout;
  document.defaultView = window; document.createElement = tag => new Element(tag, document); document.body = document.createElement('body'); document.querySelectorAll = selector => document.body.querySelectorAll(selector);
  const stage = document.createElement('main'); document.body.append(stage);
  const button = document.createElement('button'); stage.append(button);
  const editor = document.createElement('div'); editor.className = 'texture-editor'; document.body.append(editor); const external = document.createElement('button'); editor.append(external);
  const unrelated = document.createElement('button'); document.body.append(unrelated);
  const sound = { calls: [], unlock(event) { this.calls.push(['unlock', event.isTrusted]); return Promise.resolve(); }, play(kind) { this.calls.push(['play', kind]); }, stop() {}, setActive() {}, applySettings() {}, dispose() { this.disposed = true; } };
  const feedback = new InteractionFeedback(stage, { sound });
  return { document, window, timers, stage, button, external, unrelated, feedback, sound };
}

test('press cancels on pointer exit, cancel, blur and hidden page; keyboard repeat cannot add cues', async () => {
  const f = fixture(), pointer = { target: f.button, isTrusted: true, button: 0 };
  f.document.emit('pointerdown', pointer); assert.equal(f.button.dataset.press, 'true');
  f.document.emit('pointerout', { target: f.button, relatedTarget: null }); assert.equal(f.button.dataset.press, undefined);
  f.document.emit('pointerdown', pointer); f.document.emit('pointercancel'); assert.equal(f.button.dataset.press, undefined);
  f.document.emit('keydown', { target: f.button, key: 'Enter', isTrusted: true }); assert.equal(f.button.dataset.press, 'true');
  let prevented = false;
  f.document.emit('keydown', { target: f.button, key: 'Enter', repeat: true, preventDefault: () => { prevented = true; } });
  assert.equal(prevented, true); f.document.emit('click', { target: f.button, isTrusted: true }); await Promise.resolve();
  assert.equal(f.sound.calls.filter(call => call[0] === 'play').length, 0);
  f.document.emit('keyup', { key: 'Enter' }); assert.equal(f.button.dataset.press, undefined);
  f.document.emit('pointerdown', pointer); f.window.emit('blur'); assert.equal(f.button.dataset.press, undefined); assert.equal(f.feedback.active, false);
  f.window.emit('focus'); assert.equal(f.feedback.active, true);
  f.document.emit('pointerdown', pointer); f.document.hidden = true; f.document.emit('visibilitychange'); assert.equal(f.button.dataset.press, undefined); assert.equal(f.feedback.active, false);
  f.feedback.dispose(); assert.ok([...f.document.listeners.values()].every(set => set.size === 0)); assert.equal(f.timers.size, 0);
});

test('document delegation includes only stage and texture editor; proxy clicks, hover and focus stay silent', async () => {
  const f = fixture();
  f.document.emit('pointerdown', { target: f.external, isTrusted: true, button: 0 }); assert.equal(f.external.dataset.press, 'true');
  f.document.emit('pointerup'); f.document.emit('pointerdown', { target: f.unrelated, isTrusted: true, button: 0 }); assert.equal(f.unrelated.dataset.press, undefined);
  f.document.emit('click', { target: f.external, isTrusted: true }); await Promise.resolve(); assert.equal(f.sound.calls.filter(call => call[0] === 'play').length, 1);
  f.document.emit('click', { target: f.button, isTrusted: false }); f.document.emit('click', { target: f.unrelated, isTrusted: true });
  f.document.emit('pointerover', { target: f.button }); f.document.emit('focusin', { target: f.button }); await Promise.resolve();
  assert.equal(f.sound.calls.filter(call => call[0] === 'play').length, 1);
  f.feedback.dispose();
});

test('menu cancellation removes queued tips and never lets a stale click play on the next screen', async () => {
  const f = fixture(); f.button.setAttribute('title', '原始提示'); f.button.setAttribute('data-tip', '旧提示');
  f.document.emit('pointerover', { target: f.button }); assert.equal(f.button.getAttribute('title'), null); assert.equal(f.button.getAttribute('data-tip'), null);
  f.document.emit('click', { target: f.button, isTrusted: true }); f.feedback.cancelScope('menu'); await Promise.resolve();
  assert.equal(f.sound.calls.filter(call => call[0] === 'play').length, 0); assert.equal(f.timers.size, 0); assert.equal(f.button.getAttribute('title'), '原始提示');
  f.feedback.dispose(); assert.equal(f.sound.disposed, true);
});

test('committed card feedback clears a queued tooltip and suppresses immediate programmatic focus tips', () => {
  const f = fixture(); f.button.setAttribute('title', '完整卡牌说明');
  f.document.emit('focusin', { target: f.button }); assert.equal(f.timers.size, 1);
  f.feedback.cue('card:accepted'); assert.equal(f.timers.size, 0); assert.equal(f.feedback.tip, null);
  f.document.emit('focusin', { target: f.button }); assert.equal(f.timers.size, 0);
  f.feedback.dispose();
});
