import test from 'node:test';
import assert from 'node:assert/strict';
import { MusicAudio } from './dist/audio.js';
import { PhraseAudition } from './dist/phrase-audition.js';
import { CARDS } from './dist/content.js';
import { createNotes, LOOP_SECONDS, STEP_SECONDS } from './dist/score.js';

class Parameter {
  constructor() { this.value = 0; this.events = []; }
  setValueAtTime(value, time) { this.value = value; this.events.push(['value', value, time]); }
  setTargetAtTime(value, time, constant) { this.events.push(['target', value, time, constant]); }
  exponentialRampToValueAtTime(value, time) { this.events.push(['exponential', value, time]); }
  linearRampToValueAtTime(value, time) { this.events.push(['linear', value, time]); }
  cancelScheduledValues(time) { this.events.push(['cancel', time]); }
}
class Node {
  constructor(kind) {
    this.kind = kind; this.connections = new Set(); this.stopCalls = [];
    for (const key of ['gain', 'frequency', 'Q', 'delayTime', 'threshold', 'knee', 'ratio']) this[key] = new Parameter();
  }
  connect(node) { this.connections.add(node); return node; }
  disconnect(node) { if (node) this.connections.delete(node); else this.connections.clear(); }
  start(time) { this.startTime = time; }
  stop(time) { this.stopCalls.push(time); }
}
class Context {
  constructor() { this.currentTime = 10; this.sampleRate = 64; this.state = 'running'; this.destination = new Node('destination'); }
  createGain() { return new Node('gain'); }
  createDynamicsCompressor() { return new Node('compressor'); }
  createBiquadFilter() { return new Node('filter'); }
  createOscillator() { return new Node('oscillator'); }
  createBufferSource() { return new Node('buffer'); }
  createConvolver() { return new Node('convolver'); }
  createDelay() { return new Node('delay'); }
  createWaveShaper() { return new Node('shaper'); }
  createBuffer(channels, length) { const data = Array.from({ length: channels }, () => new Float32Array(length)); return { getChannelData: index => data[index] }; }
  async resume() { this.state = 'running'; }
  async close() { this.state = 'closed'; }
}
class RecordingAudio extends MusicAudio {
  constructor() { super(); this.notes = []; }
  playNote(note, track, bus, when) {
    this.notes.push({ note, track, bus, when });
    return super.playNote(note, track, bus, when);
  }
}
class Timers {
  constructor() { this.callbacks = new Map(); this.sequence = 0; }
  setInterval(callback) { const id = ++this.sequence; this.callbacks.set(id, callback); return id; }
  clearInterval(id) { this.callbacks.delete(id); }
  tick() { for (const callback of [...this.callbacks.values()]) callback(); }
}
class Visibility extends EventTarget { hidden = false; }
const deferred = () => { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; };
const card = CARDS.find(item => item.role === 'bass' && item.pattern === 1);

async function fixture(run) {
  const previous = globalThis.AudioContext;
  globalThis.AudioContext = Context;
  const audio = new RecordingAudio(), timers = new Timers(), visibilityTarget = new Visibility(), states = [];
  const audition = new PhraseAudition({ audio, timers, visibilityTarget, onState: state => states.push(state) });
  try { await run({ audio, audition, timers, visibilityTarget, states }); }
  finally {
    audition.dispose(); audio.destroy();
    if (previous === undefined) delete globalThis.AudioContext; else globalThis.AudioContext = previous;
  }
}

test('every real card uses its exact current-segment score and the shared studio output', () => fixture(async ({ audio, audition }) => {
  for (const segment of [1, 3, 5]) for (const phrase of CARDS) {
    audio.notes = [];
    assert.equal(await audition.start(phrase, segment), true);
    assert.deepEqual(audio.notes.map(event => event.note), createNotes(phrase, segment));
    assert.ok(audio.notes.every(event => event.when === audition.origin + event.note.step * STEP_SECONDS));
    assert.ok(audio.notes.every(event => event.bus === audition.bank.buses[0]));
    assert.ok(audition.bank.output.connections.has(audio.master));
    assert.equal(audio.playing, false);
    assert.equal(audio.timer, null);
    audition.stop();
  }
}));

test('an audition ends once at eight audio seconds, including effect tails when UI ticks are delayed', () => fixture(async ({ audio, audition, timers, states }) => {
  await audition.start({ ...card, effects: ['delay', 'reverb', 'chorus'] }, 2);
  const bank = audition.bank, voices = [...audition.voices];
  assert.ok(Math.abs(audition.end - audition.origin - LOOP_SECONDS) < 1e-12);
  assert.deepEqual(bank.output.gain.events.at(-1), ['value', 0, audition.origin + 8]);
  audio.context.currentTime = audition.origin + 4;
  timers.tick(); assert.equal(audition.progress, .5);
  audio.context.currentTime = audition.origin + 8.5;
  timers.tick(); timers.tick();
  assert.equal(audition.playing, false); assert.equal(audition.key, null);
  assert.equal(states.filter(state => state.reason === 'ended').length, 1);
  assert.equal(timers.callbacks.size, 0); assert.equal(audio.voices.size, 0); assert.equal(audio.banks.size, 0);
  assert.ok(voices.every(voice => voice.source.stopCalls.at(-1) === audio.context.currentTime));
  assert.ok(bank.nodes.every(node => node.connections.size === 0));
  assert.ok(bank.lfos.every(node => node.stopCalls.length > 0));
}));

test('repeated clicks toggle the same card or replace it, with at most one bank and timer', () => fixture(async ({ audio, audition, timers }) => {
  await audition.start(card, 2);
  const firstBank = audition.bank, firstVoices = [...audition.voices];
  await audition.start(CARDS.find(item => item.key !== card.key), 2);
  assert.equal(audio.banks.size, 1); assert.equal(timers.callbacks.size, 1);
  assert.ok(!audio.banks.has(firstBank));
  assert.ok(firstVoices.every(voice => !audio.voices.has(voice) && voice.nodes.every(node => node.connections.size === 0)));
  assert.equal(await audition.start(CARDS.find(item => item.key !== card.key), 2), false);
  assert.equal(audio.banks.size, 0); assert.equal(audio.voices.size, 0); assert.equal(timers.callbacks.size, 0);
}));

test('audition cleanup preserves main arrangement, transport position, banks and voices', () => fixture(async ({ audio, audition }) => {
  await audio.init();
  audio.tracks = [{ role: 'melody', active: true, effects: [] }];
  audio.segment = 4; audio.offset = 3.5; audio.nextStep = 28;
  audio.pendingArrangement = { example: true }; audio.notifications = [{ example: true }];
  audio.bank = audio.createBank(audio.tracks, 4);
  audio.playNote(createNotes(audio.tracks[0], 4)[0], audio.tracks[0], audio.bank.buses[0], 10);
  const mainBank = audio.bank, mainVoice = [...audio.voices][0];
  const before = JSON.stringify({ tracks: audio.tracks, segment: audio.segment, offset: audio.offset, nextStep: audio.nextStep,
    pendingArrangement: audio.pendingArrangement, notifications: audio.notifications, transportVersion: audio.transportVersion });
  await audition.start(card, 2); audition.stop();
  assert.equal(JSON.stringify({ tracks: audio.tracks, segment: audio.segment, offset: audio.offset, nextStep: audio.nextStep,
    pendingArrangement: audio.pendingArrangement, notifications: audio.notifications, transportVersion: audio.transportVersion }), before);
  assert.equal(audio.bank, mainBank); assert.deepEqual([...audio.banks], [mainBank]);
  assert.deepEqual([...audio.voices], [mainVoice]); assert.equal(mainVoice.source.stopCalls.length, 1);
  assert.ok(mainBank.output.connections.has(audio.master));
}));

test('stop while init is pending cannot resume or produce late audio', () => fixture(async ({ audio, audition, states }) => {
  const pending = deferred(); audio.init = () => pending.promise;
  const start = audition.start(card, 1);
  assert.equal(audition.pending, true); audition.stop('menu-closed');
  const count = states.length;
  pending.resolve(); assert.equal(await start, false);
  assert.equal(audio.context, null); assert.equal(audio.notes.length, 0);
  assert.equal(states.length, count);
}));

test('toggle while resume is pending cancels the original promise', () => fixture(async ({ audio, audition }) => {
  await audio.init(); const pending = deferred(); audio.context.resume = () => pending.promise;
  const first = audition.start(card, 1); await Promise.resolve();
  assert.equal(await audition.start(card, 1), false);
  pending.resolve(); assert.equal(await first, false);
  assert.equal(audio.notes.length, 0); assert.equal(audio.banks.size, 0);
}));

test('new card wins even when an older browser resume resolves later', () => fixture(async ({ audio, audition }) => {
  await audio.init(); const firstResume = deferred(), secondResume = deferred(); let calls = 0;
  audio.context.resume = () => (++calls === 1 ? firstResume.promise : secondResume.promise);
  const first = audition.start(CARDS[0], 1); await Promise.resolve();
  const second = audition.start(CARDS[1], 3); await Promise.resolve();
  secondResume.resolve(); assert.equal(await second, true);
  const bank = audition.bank, count = audio.notes.length;
  firstResume.resolve(); assert.equal(await first, false);
  assert.equal(audition.bank, bank); assert.equal(audition.key, CARDS[1].key);
  assert.equal(audio.notes.length, count); assert.equal(audio.banks.size, 1);
}));

test('external transport changes invalidate pending and running auditions without stopping main audio', () => fixture(async ({ audio, audition, timers }) => {
  await audio.init(); const pending = deferred(); audio.context.resume = () => pending.promise;
  const start = audition.start(card, 1); await Promise.resolve();
  audio.stop(); pending.resolve(); assert.equal(await start, false);
  assert.equal(audio.notes.length, 0);
  await audition.start(card, 1);
  audio.transportVersion++; audio._playing = true;
  timers.tick(); assert.equal(audition.playing, false); assert.equal(audio.playing, true);
  assert.equal(audio.banks.size, 0);
  assert.equal(await audition.start(card, 1), false);
  audio._playing = false;
}));

test('document hiding stops scheduled voices and rejects hidden starts', () => fixture(async ({ audio, audition, visibilityTarget }) => {
  await audition.start(card, 1);
  visibilityTarget.hidden = true; visibilityTarget.dispatchEvent(new Event('visibilitychange'));
  assert.equal(audition.playing, false); assert.equal(audio.voices.size, 0);
  assert.equal(await audition.start(card, 1), false);
}));

test('clicked note events are copied before resume and remain independent of later edits', () => fixture(async ({ audio, audition }) => {
  await audio.init(); const pending = deferred(); audio.context.resume = () => pending.promise;
  const phrase = { ...card, effects: [], noteEvents: [{ step: 0, duration: 4, pitch: 60, velocity: .5 }] };
  const start = audition.start(phrase, 1); await Promise.resolve();
  phrase.noteEvents[0].pitch = 99; phrase.effects.push('delay');
  pending.resolve(); await start;
  assert.equal(audio.notes[0].note.pitch, 60); assert.deepEqual(audition.bank.tracks[0].effects, []);
}));

test('resume failures leave no resources and dispose suppresses all later callbacks', () => fixture(async ({ audio, audition, states, visibilityTarget }) => {
  await audio.init(); audio.context.resume = async () => { throw new Error('blocked'); };
  assert.equal(await audition.start(card, 1), false);
  assert.equal(states.at(-1).status, 'error'); assert.equal(states.at(-1).error.message, 'blocked');
  assert.equal(audio.banks.size, 0); assert.equal(audio.voices.size, 0);
  const pending = deferred(); audio.context.resume = () => pending.promise;
  const start = audition.start(card, 1); await Promise.resolve();
  audition.dispose(); const count = states.length;
  pending.resolve(); assert.equal(await start, false);
  visibilityTarget.hidden = true; visibilityTarget.dispatchEvent(new Event('visibilitychange'));
  assert.equal(await audition.start(card, 1), false); assert.equal(states.length, count);
}));
