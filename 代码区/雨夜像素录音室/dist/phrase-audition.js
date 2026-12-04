import { LOOP_SECONDS, STEP_SECONDS, normalizeSegment } from './score.js';

// A single phrase shares the studio's context, master volume and note voices,
// but owns its bank and never starts or edits the arrangement transport.
export class PhraseAudition {
  constructor({ audio, onState = () => {}, timers = globalThis, visibilityTarget = globalThis.document }) {
    this.audio = audio;
    this.onState = onState;
    this.timers = timers;
    this.visibilityTarget = visibilityTarget;
    this.version = 0;
    this.status = 'idle';
    this._key = null;
    this.bank = null;
    this.voices = new Set();
    this.timer = null;
    this.disposed = false;
    this.onVisibilityChange = () => {
      if (this.visibilityTarget?.hidden) this.stop('hidden');
    };
    visibilityTarget?.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  get playing() { return this.status === 'playing'; }
  get pending() { return this.status === 'loading'; }
  get key() { return this._key; }
  get progress() {
    return this.playing ? Math.max(0, Math.min(1, (this.audio.context.currentTime - this.origin) / LOOP_SECONDS)) : 0;
  }

  emit(reason, error) {
    if (this.disposed) return;
    const state = { status: this.status, playing: this.playing, pending: this.pending, key: this.key, progress: this.progress, reason };
    if (error) state.error = error;
    // A view update cannot leave a scheduled sound without cleanup ownership.
    try { this.onState(state); } catch (callbackError) { console.error('Phrase audition callback failed', callbackError); }
  }

  valid(version, transportVersion) {
    return !this.disposed && version === this.version && transportVersion === this.audio.transportVersion &&
      !this.audio.playing && !this.visibilityTarget?.hidden;
  }

  async start(track, segment = 1, key = track?.key ?? track?.cardKey ?? track?.id ?? `${track?.role ?? track?.instrument}:${track?.pattern ?? 0}`) {
    if (this.disposed || !track || typeof track !== 'object') return false;
    if ((this.playing || this.pending) && this.key === key) {
      this.stop('toggle');
      return false;
    }
    this.stop('replaced');
    if (this.audio.playing || this.visibilityTarget?.hidden) return false;
    const version = ++this.version, transportVersion = this.audio.transportVersion;
    // Clone before awaiting browser activation, so an in-flight UI update cannot
    // change the phrase that the user actually clicked.
    const phrase = { ...track, active: true, effects: [...(track.effects || [])] };
    if (Array.isArray(track.noteEvents)) phrase.noteEvents = track.noteEvents.map(note => ({ ...note }));
    this._key = key;
    this.status = 'loading';
    this.emit('start');
    const stillCurrent = () => {
      if (this.valid(version, transportVersion)) return true;
      if (!this.disposed && version === this.version) this.stop('interrupted');
      return false;
    };
    try {
      if (!stillCurrent()) return false;
      // Call from the click handler: init/resume retain the same activation path
      // as the main studio player, without asking it to start a transport.
      await this.audio.init();
      if (!stillCurrent()) return false;
      await this.audio.context.resume();
      if (!stillCurrent()) return false;
      const context = this.audio.context;
      this.origin = context.currentTime + .03;
      this.end = this.origin + LOOP_SECONDS;
      this.bank = this.audio.createBank([phrase], normalizeSegment(segment), this.origin);
      // This audio-clock gate ends sound at eight seconds even if the UI timer
      // is delayed. Track effect tails belong to this bank and are gated too.
      this.bank.output.gain.setValueAtTime(0, this.end);
      const existingVoices = new Set(this.audio.voices);
      try {
        this.bank.bins.forEach((notes, step) => notes.forEach(({ note, track: noteTrack, index }) => {
          this.audio.playNote(note, noteTrack, this.bank.buses[index], this.origin + step * STEP_SECONDS);
        }));
      } finally {
        // playNote is synchronous; transport voices cannot interleave here.
        for (const voice of this.audio.voices) if (!existingVoices.has(voice)) this.voices.add(voice);
      }
      this.status = 'playing';
      this.timer = this.timers.setInterval(() => {
        if (!stillCurrent()) return;
        if (context.currentTime >= this.end) this.stop('ended');
        else this.emit('progress');
      }, 100);
      this.emit('playing');
      return true;
    } catch (error) {
      if (!this.disposed && version === this.version) {
        this.release();
        this.version++;
        this.status = 'error';
        this._key = null;
        this.emit('error', error);
      }
      return false;
    }
  }

  release() {
    if (this.timer !== null) this.timers.clearInterval(this.timer);
    this.timer = null;
    const now = this.audio.context?.currentTime || 0;
    if (this.bank) {
      this.bank.output.gain.cancelScheduledValues?.(now);
      this.bank.output.gain.setValueAtTime(0, now);
    }
    for (const voice of this.voices) {
      try { voice.source.stop(now); } catch {}
      for (const node of voice.nodes) { try { node.disconnect(); } catch {} }
      this.audio.voices.delete(voice);
    }
    this.voices.clear();
    if (this.bank) this.audio.disposeBank(this.bank);
    this.bank = null;
  }

  stop(reason = 'stopped') {
    const hadSession = this.playing || this.pending;
    this.version++;
    this.release();
    this.status = 'idle';
    this._key = null;
    if (hadSession) this.emit(reason);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.stop('disposed');
    this.visibilityTarget?.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.onState = () => {};
  }
}
