// Four bars at 120 BPM. One shared score drives both the synthesizer and GLSL view.
export const LOOP_SECONDS = 8;
export const STEP_SECONDS = LOOP_SECONDS / 64;
const melody = [72, 75, 79, 77, 75, 72, 70, 67, 68, 72, 75, 72, 70, 67, 65, 67];
const roots = [48, 44, 51, 46]; // Cm, Ab, Eb, Bb
const chords = [[60,63,67],[56,60,63],[63,67,70],[58,62,65]];
const frequency = midi => 440 * Math.pow(2, (midi - 69) / 12);
export function createNotes(track = {}, segment = 1) {
  if (track.active === false) return [];
  const role = track.role || 'keys';
  const variant = Math.abs(Number(track.pattern) || 0) % 3;
  const notes = [];
  const push = (step, duration, pitch, velocity = .7, drum) => notes.push({ step, duration, pitch, velocity, drum });
  if (role === 'melody') {
    melody.forEach((note, i) => push(i * 4, i % 4 === 3 ? 3.5 : 3, note + (segment === 4 ? 12 : 0), .5));
  } else if (role === 'drums') {
    for (let i = 0; i < 64; i += 2) push(i, .6, 75, i % 4 === 0 ? .34 : .19, 'hat');
    for (let i = 0; i < 64; i += 8) { push(i, 1.8, 40, .85, 'kick'); push(i + 4, 1.3, 56, .52, 'snare'); }
    if (variant) [14, 30, 46, 62].forEach(i => push(i, 1.4, 40, .45, 'kick'));
  } else if (role === 'bass') {
    roots.forEach((root, bar) => {
      (variant === 1 ? [0, 6, 10, 14] : [0, 8]).forEach((offset, i) => push(bar * 16 + offset, variant === 1 ? 3 : 6.5, root - 12 + (i === 2 ? 7 : 0), .65));
    });
  } else if (role === 'chords') {
    chords.forEach((chord, bar) => (variant === 2 ? [0, 6, 12] : [0, 8]).forEach(offset => chord.forEach(pitch => push(bar * 16 + offset, variant === 2 ? 3 : 6.5, pitch, .3))));
  } else {
    chords.forEach((chord, bar) => {
      const positions = variant === 1 ? [0, 6, 10] : [0, 2, 4];
      positions.forEach((offset, i) => push(bar * 16 + offset, 1.7, chord[i % 3] + 12, role === 'synth' ? .35 : .43));
    });
  }
  return notes.sort((a, b) => a.step - b.step);
}

function effectNames(track) {
  return (track.effects || []).map(effect => typeof effect === 'string' ? effect.toLowerCase() : String(effect.id || effect.name || '').toLowerCase());
}
export class MusicAudio {
  constructor() {
    this.context = null;
    this.tracks = Array.from({ length: 7 }, (_, i) => ({ active: i === 0, role: i === 0 ? 'melody' : 'keys', effects: [] }));
    this.segment = 1; this.volume = .55; this._playing = false; this.offset = 0;
    this.voices = new Set(); this.buses = []; this.timer = null;
  }
  get playing() { return this._playing; }
  get currentTime() { return this._playing && this.context ? (this.context.currentTime - this.origin) % LOOP_SECONDS : this.offset; }
  async init() {
    if (this.context) return;
    const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioContextClass) throw new Error('当前浏览器不支持 Web Audio，请使用新版浏览器。');
    this.context = new AudioContextClass();
    this.master = this.context.createGain(); this.master.gain.value = this.volume * .45;
    const limiter = this.context.createDynamicsCompressor();
    limiter.threshold.value = -12; limiter.knee.value = 12; limiter.ratio.value = 5;
    this.master.connect(limiter); limiter.connect(this.context.destination);
    this.noise = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate);
    // Fixed pseudo-random noise: preview does not advance gameplay random state.
    const data = this.noise.getChannelData(0); let seed = 1951;
    for (let i = 0; i < data.length; i++) { seed = (seed * 16807) % 2147483647; data[i] = seed / 1073741823 - 1; }
    this.impulse = this.context.createBuffer(2, this.context.sampleRate * 1.6, this.context.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const channel = this.impulse.getChannelData(ch); for (let i = 0; i < channel.length; i++) channel[i] = data[(i * 7 + ch * 13) % data.length] * Math.pow(1 - i / channel.length, 3); }
    this.rebuildBuses();
  }
  rebuildBuses() {
    if (!this.context) return;
    this.buses.forEach(bus => bus.nodes.forEach(node => { try { node.disconnect(); } catch {} }));
    this.buses = this.tracks.map(track => {
      const context = this.context, nodes = [], input = context.createGain(); nodes.push(input);
      input.gain.value = track.active === false ? 0 : 1;
      let last = input;
      const names = effectNames(track), has = (...ids) => ids.some(id => names.includes(id));
      if (has('filter', '滤波')) { const filter = context.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 1250; filter.Q.value = 1.8; last.connect(filter); last = filter; nodes.push(filter); }
      if (has('drive', 'distortion', '失真', 'saturation', '饱和')) {
        const shaper = context.createWaveShaper(); shaper.curve = Float32Array.from({ length: 256 }, (_, i) => Math.tanh((i / 127.5 - 1) * 2)); last.connect(shaper); last = shaper; nodes.push(shaper);
      }
      if (has('compressor', 'compression', 'compress', '压缩')) { const comp = context.createDynamicsCompressor(); comp.threshold.value = -25; comp.ratio.value = 7; last.connect(comp); last = comp; nodes.push(comp); }
      if (has('chorus', '合唱')) {
        const wet = context.createGain(), delay = context.createDelay(.1), lfo = context.createOscillator(), depth = context.createGain();
        wet.gain.value = .35; delay.delayTime.value = .018; lfo.frequency.value = .7; depth.gain.value = .005;
        lfo.connect(depth); depth.connect(delay.delayTime); last.connect(delay); delay.connect(wet); wet.connect(this.master); lfo.start();
        nodes.push(delay, wet, lfo, depth); // Stop replaced LFOs as well as disconnecting.
        lfo._stop = true;
      }
      if (has('sparkle', 'shimmer', 'harmonics', '泛音')) { const bright = context.createBiquadFilter(); bright.type = 'highshelf'; bright.frequency.value = 1500; bright.gain.value = 8; last.connect(bright); last = bright; nodes.push(bright); }
      last.connect(this.master);
      if (has('delay', 'echo', '延迟', '回声')) {
        const delay = context.createDelay(2), feedback = context.createGain(), wet = context.createGain();
        delay.delayTime.value = .375; feedback.gain.value = .33; wet.gain.value = .43;
        last.connect(delay); delay.connect(feedback); feedback.connect(delay); delay.connect(wet); wet.connect(this.master); nodes.push(delay, feedback, wet);
      }
      if (has('reverb', '混响')) { const reverb = context.createConvolver(), wet = context.createGain(); reverb.buffer = this.impulse; wet.gain.value = .3; last.connect(reverb); reverb.connect(wet); wet.connect(this.master); nodes.push(reverb, wet); }
      return { input, nodes };
    });
  }
  setTracks(tracks) {
    this.tracks = tracks.map(track => ({ ...track, effects: [...(track.effects || [])] }));
    if (!this.context) return;
    this.stopVoices();
    this.buses.forEach(bus => bus.nodes.forEach(node => { if (node._stop) { try { node.stop(); } catch {} } }));
    this.rebuildBuses();
    if (this._playing) this.nextStep = Math.ceil((this.context.currentTime - this.origin) / STEP_SECONDS);
  }
  setSegment(segment) { this.segment = Number(segment) || 1; }
  async resetPosition(seconds = 0) {
    const resume = this._playing;
    this.stop();
    this.offset = Math.max(0, Number(seconds) || 0) % LOOP_SECONDS;
    if (resume) await this.start();
  }
  async restart() { this.stop(); this.offset = 0; await this.start(); }
  setVolume(value) { this.volume = Math.max(0, Math.min(1, Number(value) || 0)); if (this.master) this.master.gain.setTargetAtTime(this.volume * .45, this.context.currentTime, .03); }
  async start() {
    await this.init(); await this.context.resume();
    if (this._playing) return;
    this._playing = true; this.origin = this.context.currentTime - this.offset + .03;
    this.nextStep = Math.ceil(this.offset / STEP_SECONDS);
    this.schedule(); this.timer = setInterval(() => this.schedule(), 25);
  }
  stop() {
    this.offset = Math.max(0, this.currentTime); this._playing = false;
    clearInterval(this.timer); this.timer = null; this.stopVoices();
    // Disconnect effect tails so pause means silence; rebuild clean effect state.
    if (this.context) { this.buses.forEach(bus => bus.nodes.forEach(node => { if (node._stop) { try { node.stop(); } catch {} } })); this.rebuildBuses(); }
  }
  stopVoices() { this.voices.forEach(voice => { try { voice.stop(); } catch {} }); this.voices.clear(); }
  schedule() {
    const context = this.context;
    while (this.origin + this.nextStep * STEP_SECONDS < context.currentTime + .12) {
      const step = this.nextStep % 64, when = Math.max(context.currentTime, this.origin + this.nextStep * STEP_SECONDS);
      this.tracks.forEach((track, row) => { if (track.active !== false) createNotes(track, this.segment).filter(note => note.step === step).forEach(note => this.playNote(note, track, row, when)); });
      this.nextStep++;
    }
  }
  playNote(note, track, row, when) {
    const context = this.context, bus = this.buses[row]; if (!bus) return;
    const envelope = context.createGain(); envelope.connect(bus.input);
    const instrument = typeof track.instrument === 'string' ? track.instrument : track.instrument?.id;
    const duration = Math.max(.05, note.duration * STEP_SECONDS) * (instrument === 'guitar' ? .72 : 1), volume = note.velocity * (track.role === 'bass' ? .5 : .27);
    envelope.gain.setValueAtTime(.0001, when); envelope.gain.exponentialRampToValueAtTime(Math.max(.001, volume), when + .008);
    envelope.gain.exponentialRampToValueAtTime(.0001, when + duration + .08);
    let source;
    if (note.drum === 'hat' || note.drum === 'snare') {
      source = context.createBufferSource(); source.buffer = this.noise;
      const filter = context.createBiquadFilter(); filter.type = 'highpass'; filter.frequency.value = note.drum === 'hat' ? 6500 : 1400;
      source.connect(filter); filter.connect(envelope);
    } else {
      source = context.createOscillator(); source.type = note.drum === 'kick' || track.role === 'bass' ? 'sine' : instrument === 'synth' || track.role === 'synth' ? 'sawtooth' : instrument === 'guitar' ? 'sine' : 'triangle';
      source.frequency.setValueAtTime(note.drum === 'kick' ? 140 : frequency(note.pitch), when);
      if (note.drum === 'kick') source.frequency.exponentialRampToValueAtTime(38, when + .15);
      const filter = context.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = instrument === 'synth' || track.role === 'synth' ? 1600 : instrument === 'guitar' ? 2700 : 4200;
      source.connect(filter); filter.connect(envelope);
    }
    this.voices.add(source); source.onended = () => { this.voices.delete(source); source.disconnect(); envelope.disconnect(); };
    source.start(when); source.stop(when + duration + .12);
  }
  destroy() { this.stop(); if (this.context) { this.buses.forEach(bus => bus.nodes.forEach(node => { if (node._stop) { try { node.stop(); } catch {} } })); this.context.close(); } }
}
