import test from 'node:test';
import assert from 'node:assert/strict';
import { UiSound } from './dist/ui-sound.js';

class Param {
  constructor() { this.value = 0; }
  setValueAtTime(value) { this.value = value; }
  setTargetAtTime(value) { this.value = value; }
  cancelScheduledValues() {}
}
class AudioNode {
  constructor() { this.connections = new Set(); for (const name of ['gain', 'threshold', 'knee', 'ratio']) this[name] = new Param(); }
  connect(target) { this.connections.add(target); }
  disconnect() { this.connections.clear(); }
}
function harness({ suspended = false } = {}) {
  let now = 0;
  const context = { currentTime: 0, state: suspended ? 'suspended' : 'running', sampleRate: 8000, destination: new AudioNode(), sources: [],
    createGain: () => new AudioNode(), createDynamicsCompressor: () => new AudioNode(),
    createBuffer(channels, length) { const data = new Float32Array(length); return { getChannelData: () => data }; },
    createBufferSource() { const node = new AudioNode(); node.start = () => { node.started = true; }; node.stop = () => { node.stopped = true; }; this.sources.push(node); return node; },
    async resume() { this.state = 'running'; },
  };
  const musicAnalyser = new AudioNode(), musicMaster = new AudioNode();
  const audio = { context, volume: .55, analyser: musicAnalyser, master: musicMaster, starts: 0, initCalls: 0,
    async init() { this.initCalls++; }, start() { this.starts++; } };
  const sound = new UiSound(audio, { now: () => now });
  return { sound, audio, context, advance: milliseconds => { now += milliseconds; } };
}

test('UI sound only unlocks on trusted input and its bus bypasses the music analyser and wet bus', async () => {
  const { sound, audio, context } = harness();
  assert.equal(sound.play('tap'), false);
  await sound.unlock({ isTrusted: false }); assert.equal(audio.initCalls, 0);
  await sound.unlock({ isTrusted: true }); assert.equal(audio.starts, 0);
  assert.equal(sound.play('tap'), true);
  assert.ok(sound.gain.connections.has(sound.limiter)); assert.ok(sound.limiter.connections.has(context.destination));
  assert.equal(audio.analyser.connections.size, 0); assert.equal(audio.master.connections.size, 0);
  sound.dispose(); assert.equal(context.state, 'running');
});

test('mute immediately stops existing UI voices; unmute and settings never start music', async () => {
  const { sound, audio, context, advance } = harness(); await sound.unlock({ isTrusted: true }); sound.play('paper');
  sound.applySettings({ volume: 0 });
  assert.equal(sound.gain.gain.value, 0); assert.equal(sound.voices.size, 0); assert.ok(context.sources[0].stopped);
  advance(200); assert.equal(sound.play('record'), false);
  sound.applySettings({ volume: .4, feedbackSounds: false }); assert.equal(sound.play('tap'), false);
  sound.applySettings({ feedbackSounds: true }); assert.equal(sound.play('tap'), true);
  assert.ok(Math.abs(sound.gain.gain.value - .18) < 1e-9); assert.equal(audio.starts, 0);
  sound.setActive(false); assert.equal(sound.voices.size, 0); assert.equal(sound.play('connect'), false);
  sound.dispose();
});

test('sources are single-use, immutable sound buffers are reused, and rapid actions have a four-voice ceiling', async () => {
  const { sound, context, advance } = harness(); await sound.unlock({ isTrusted: true });
  for (let index = 0; index < 12; index++) { advance(100); sound.play('tap'); assert.ok(sound.voices.size <= 4); }
  assert.equal(context.sources.length, 12); assert.equal(sound.buffers.size, 1);
  assert.ok(context.sources.slice(0, 8).every(source => source.stopped && source.connections.size === 0));
  assert.equal(new Set(context.sources.map(source => source.buffer)).size, 1);
  assert.equal(sound.play('tap'), false);
  sound.dispose(); assert.ok(context.sources.every(source => source.connections.size === 0));
});

test('playing music ducks each new UI voice without connecting it to the musical output meter', async () => {
  const { sound, audio, advance } = harness(); await sound.unlock({ isTrusted: true });
  audio.playing = true; sound.play('paper');
  assert.equal([...sound.voices][0].gain.gain.value, .4);
  assert.equal(audio.analyser.connections.size, 0); assert.equal(audio.master.connections.size, 0);
  audio.playing = false; advance(200); sound.play('paper');
  assert.equal([...sound.voices].at(-1).gain.gain.value, 1); sound.dispose();
});

test('late browser unlock discards an expired cue instead of replaying an old click', async () => {
  const { sound, context, advance } = harness({ suspended: true });
  let resume; context.resume = () => new Promise(resolve => { resume = () => { context.state = 'running'; resolve(); }; });
  const unlock = sound.unlock({ isTrusted: true }); await Promise.resolve();
  sound.play('record'); advance(500); resume(); await unlock; await Promise.resolve();
  assert.equal(context.sources.length, 0); assert.equal(sound.pending, null); sound.dispose();
});

test('backgrounding during audio unlock cannot reconnect an obsolete sound bus', async () => {
  const { sound, context } = harness({ suspended: true });
  let resume; context.resume = () => new Promise(resolve => { resume = () => { context.state = 'running'; resolve(); }; });
  const unlock = sound.unlock({ isTrusted: true }); await Promise.resolve();
  sound.play('connect'); sound.setActive(false); resume(); await unlock; await Promise.resolve();
  assert.equal(context.sources.length, 0); assert.equal(sound.gain, undefined); sound.dispose();
});
