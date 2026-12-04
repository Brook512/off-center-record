// UI sounds share the music clock, but never enter its analyser or effects.
const PROFILES = Object.freeze({
  tap: { duration: .048, body: 210, noise: .18 },
  paper: { duration: .095, body: 125, noise: .32 },
  connect: { duration: .072, body: 310, noise: .16 },
  error: { duration: .105, body: 105, noise: .1 },
  record: { duration: .125, body: 165, noise: .23 },
  unlock: { duration: .145, body: 245, noise: .25 },
});
const clamp = value => Math.max(0, Math.min(1, Number(value) || 0));

export class UiSound {
  constructor(audio, { now = () => performance.now() } = {}) {
    this.audio = audio; this.now = now;
    this.settings = { volume: audio?.volume ?? .55, uiSounds: true };
    this.active = true; this.authorized = false; this.generation = 0;
    this.voices = new Set(); this.buffers = new Map(); this.lastCue = new Map();
    this.lastPlayed = -Infinity; this.pending = null;
  }
  get enabled() { return !this.disposed && this.active && this.settings.uiSounds !== false && this.settings.volume > 0; }
  unlock(event) {
    if (!event?.isTrusted || !this.enabled) return Promise.resolve(false);
    this.authorized = true;
    if (this.unlocking) return this.unlocking;
    const generation = this.generation;
    // init creates the existing MusicAudio context; it never starts transport.
    const attempt = (async () => {
      try {
        await this.audio.init();
        const context = this.audio.context;
        if (this.disposed || !this.enabled || generation !== this.generation || !context || context.state === 'closed') return false;
        if (context.state === 'suspended') await context.resume();
        if (generation !== this.generation || !this.enabled || context.state !== 'running') return false;
        this.connect(context);
        return true;
      } catch { return false; }
    })();
    this.unlocking = attempt;
    attempt.then(ready => {
      if (this.unlocking !== attempt) return;
      this.unlocking = null;
      const pending = this.pending; this.pending = null;
      if (ready && pending && pending.generation === this.generation && this.now() <= pending.expires) this.play(pending.kind, pending.options);
    });
    return attempt;
  }
  connect(context) {
    if (this.context === context && this.gain) return;
    for (const voice of [...this.voices]) this.stopVoice(voice);
    this.gain?.disconnect(); this.limiter?.disconnect(); this.buffers.clear();
    this.context = context;
    this.gain = context.createGain(); this.gain.gain.value = this.settings.volume * .45;
    this.limiter = context.createDynamicsCompressor();
    this.limiter.threshold.value = -18; this.limiter.knee.value = 6; this.limiter.ratio.value = 8;
    this.gain.connect(this.limiter); this.limiter.connect(context.destination);
  }
  applySettings(settings = {}) {
    if (Number.isFinite(settings.volume)) this.settings.volume = clamp(settings.volume);
    if (typeof settings.uiSounds === 'boolean') this.settings.uiSounds = settings.uiSounds;
    // Accept the product setting name without confusing it with reduced motion.
    if (typeof settings.feedbackSounds === 'boolean') this.settings.uiSounds = settings.feedbackSounds;
    if (typeof settings.feedback === 'boolean') this.settings.uiSounds = settings.feedback;
    const now = this.context?.currentTime || 0;
    if (this.gain) {
      const gain = this.gain.gain; gain.cancelScheduledValues?.(now);
      if (!this.enabled) gain.setValueAtTime(0, now);
      else gain.setTargetAtTime(this.settings.volume * .45, now, .015);
    }
    if (!this.enabled) { this.generation++; this.pending = null; this.stop(); }
  }
  setActive(active) {
    this.active = Boolean(active);
    if (!this.active) { this.generation++; this.pending = null; this.stop(); }
    this.applySettings();
  }
  buffer(kind) {
    if (this.buffers.has(kind)) return this.buffers.get(kind);
    const profile = PROFILES[kind] || PROFILES.tap, context = this.context;
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * profile.duration), context.sampleRate);
    const samples = buffer.getChannelData(0); let seed = 71891, low = 0;
    for (let i = 0; i < samples.length; i++) {
      const time = i / context.sampleRate, position = i / samples.length;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1; low += (noise - low) * .22;
      const envelope = Math.min(1, time / .003) * Math.pow(1 - position, 3.4);
      const body = Math.sin(time * profile.body * Math.PI * 2) * Math.exp(-time * 80) * .12;
      const second = kind === 'record' && time > .038 ? Math.exp(-(time - .038) * 100) * low * .14 : 0;
      samples[i] = (body + low * profile.noise + second) * envelope;
    }
    this.buffers.set(kind, buffer); return buffer;
  }
  play(kind = 'tap', options = {}) {
    if (!this.enabled || !this.authorized) return false;
    const context = this.audio.context;
    if (!context || context.state !== 'running') {
      // Only the most recent gesture may wait briefly for browser audio unlock.
      if (this.unlocking) this.pending = { kind, options, generation: this.generation, expires: this.now() + 120 };
      return false;
    }
    this.connect(context);
    const now = this.now(), key = options.key || kind, gap = options.minGap ?? 90;
    if (now - (this.lastCue.get(key) ?? -Infinity) < gap || now - this.lastPlayed < 35) return false;
    this.lastCue.set(key, now); this.lastPlayed = now;
    if (this.lastCue.size > 128) this.lastCue.delete(this.lastCue.keys().next().value);
    while (this.voices.size >= 4) this.stopVoice(this.voices.values().next().value);
    try {
      // Source nodes are single-use; only immutable buffers are cached.
      const source = context.createBufferSource(), voiceGain = context.createGain(); source.buffer = this.buffer(kind);
      voiceGain.gain.value = this.audio.playing ? .4 : 1;
      source.connect(voiceGain); voiceGain.connect(this.gain);
      const voice = { source, gain: voiceGain }; this.voices.add(voice);
      source.onended = () => { source.disconnect(); voiceGain.disconnect(); this.voices.delete(voice); };
      source.start(context.currentTime); return true;
    } catch { return false; }
  }
  stopVoice(voice) {
    if (!voice) return;
    voice.source.onended = null;
    try { voice.source.stop(); } catch {}
    try { voice.source.disconnect(); } catch {}
    try { voice.gain?.disconnect(); } catch {}
    this.voices.delete(voice);
  }
  stop() { for (const voice of [...this.voices]) this.stopVoice(voice); this.pending = null; }
  dispose() {
    if (this.disposed) return;
    this.disposed = true; this.generation++; this.unlocking = null; this.stop();
    this.gain?.disconnect(); this.limiter?.disconnect(); this.buffers.clear(); this.lastCue.clear();
    this.gain = this.limiter = this.context = null;
    // The owner remains responsible for closing the shared music context.
  }
}
