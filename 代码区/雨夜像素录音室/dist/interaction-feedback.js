import { UiSound } from './ui-sound.js';

const cloneTracks = tracks => (tracks || []).map(track => ({ ...track,
  effects: [...(track.effects || [])], ...(Array.isArray(track.noteEvents) ? { noteEvents: track.noteEvents.map(note => ({ ...note })) } : {}) }));
const trackSignature = track => track ? JSON.stringify([track.active !== false, track.instrument, track.role, track.pattern, track.cardKey, track.effects || [], track.noteEvents || null]) : '';
export function changedRows(desired = [], audible = []) {
  return Array.from({ length: Math.max(desired.length, audible.length) }, (_, row) => row)
    .filter(row => row > 0 && trackSignature(desired[row]) !== trackSignature(audible[row]));
}

// Desired arrangement and audible arrangement deliberately have separate lives.
export class FeedbackState {
  constructor() { this.value = { revision: 0, tracks: [], audibleTracks: [], hand: [], playing: false, mode: 'game' }; this.pendingRevisions = new Map(); }
  sync(snapshot = {}) {
    this.value = { ...this.value, ...snapshot,
      tracks: cloneTracks(snapshot.tracks ?? this.value.tracks),
      audibleTracks: cloneTracks(snapshot.audibleTracks ?? this.value.audibleTracks),
      hand: (snapshot.hand ?? this.value.hand).map(card => ({ ...card })) };
    const rows = this.pendingRows;
    if (rows.length) this.pendingRevisions.set(this.value.revision, rows);
    if (this.pendingRevisions.size > 16) this.pendingRevisions.delete(this.pendingRevisions.keys().next().value);
    return this.value;
  }
  get pendingRows() { return this.value.playing && this.value.pending !== false ? changedRows(this.value.tracks, this.value.audibleTracks) : []; }
  applied({ tracks = [], revision = this.value.revision, playing = false } = {}) {
    const priorRows = changedRows(tracks, this.value.audibleTracks);
    // Even an earlier scheduled bank may actually have become audible.
    this.value.audibleTracks = cloneTracks(tracks);
    const current = revision === this.value.revision && changedRows(this.value.tracks, tracks).length === 0;
    const rows = this.pendingRevisions.get(revision) || priorRows;
    this.pendingRevisions.delete(revision);
    return { confirm: current && Boolean(playing) && this.value.playing && this.value.mode !== 'menu', rows };
  }
  clear() { this.pendingRevisions.clear(); }
}

export class FeedbackParticles {
  constructor(capacity = 48) { this.items = Array.from({ length: capacity }, () => ({ alive: false })); }
  emit(x, y, color, now) {
    const rings = this.items.filter(item => item.alive && item.kind === 'ring').length;
    const specs = [...(rings < 4 ? [{ kind: 'ring', vx: 0, vy: 0, duration: 220 }] : []),
      ...Array.from({ length: 4 }, (_, index) => ({ kind: 'fleck', vx: (index - 1.5) * 23, vy: -24 - (index % 2) * 12, duration: 260 }))];
    for (const spec of specs) {
      const item = this.items.find(candidate => !candidate.alive); if (!item) break;
      Object.assign(item, spec, { alive: true, x, y, color, start: now });
    }
  }
  update(now) { for (const item of this.items) if (item.alive && now - item.start >= item.duration) item.alive = false; return this.items.some(item => item.alive); }
  clear() { for (const item of this.items) item.alive = false; }
}

const CONTROL = 'button,input,select,summary,[role="button"]';
const SEMANTIC_CONTROL = '[data-card],[data-replace],[data-remove],[data-hold],[data-discard],[data-growth],#record-button,#paper-record-button,#hardware-play,#audio-button,#hardware-stop,#pedal-delay,#pedal-reverb';
const PRIORITY = { number: 1, arrive: 2, accepted: 3, unlock: 4, recorded: 4, applied: 5, error: 6 };
const quoted = value => String(value).replace(/[\\"\n\r]/g, character => '\\' + character);
const cardSelector = id => `[data-card="${quoted(id)}"]`;
export function tooltipPosition(anchor, tip, viewport, gap = 8) {
  const clamp = (value, maximum) => Math.max(gap, Math.min(Math.max(gap, maximum), value));
  const above = anchor.top - tip.height - gap;
  return { left: clamp(anchor.left + anchor.width / 2 - tip.width / 2, viewport.width - tip.width - gap),
    top: clamp(above >= gap ? above : anchor.top + anchor.height + gap, viewport.height - tip.height - gap) };
}

export class InteractionFeedback {
  constructor(stage, { audio, sound, now = () => performance.now() } = {}) {
    this.stage = stage; this.document = stage.ownerDocument || document; this.window = this.document.defaultView || globalThis;
    this.now = now; this.sound = sound || new UiSound(audio, { now }); this.model = new FeedbackState();
    this.settings = { reducedMotion: false, volume: audio?.volume ?? .55, uiSounds: true };
    this.active = true; this.effects = new Map(); this.managed = new Set(); this.affinity = new Set(); this.timers = new Set(); this.listeners = [];
    this.particles = new FeedbackParticles(); this.frame = null; this.lastFrame = -Infinity; this.scopeVersion = 0;
    this.layer = this.document.createElement('div'); this.layer.className = 'feedback-layer'; this.layer.setAttribute('aria-hidden', 'true');
    this.layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:84;overflow:hidden;'; stage.append(this.layer);
    this.canvas = this.document.createElement('canvas'); this.canvas.className = 'feedback-particles'; this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;'; this.layer.append(this.canvas);
    try { this.context = this.canvas.getContext('2d'); } catch { this.context = null; }
    this.resize();
    this.listen(this.document, 'pointerdown', event => this.press(event));
    this.listen(this.document, 'pointerup', () => this.clearPress());
    this.listen(this.document, 'pointercancel', () => { this.clearPress(); this.hideTip(); this.clearAffinity(); });
    this.listen(this.document, 'pointerover', event => this.enter(event));
    this.listen(this.document, 'pointerout', event => this.leave(event));
    this.listen(this.document, 'focusin', event => this.enter(event, true));
    this.listen(this.document, 'focusout', event => this.leave(event, true));
    this.listen(this.document, 'keydown', event => this.keyDown(event));
    this.listen(this.document, 'keyup', event => { if (['Enter', ' '].includes(event.key)) { this.repeating = false; this.clearPress(); } });
    this.listen(this.document, 'click', event => this.click(event));
    this.listen(this.window, 'blur', () => { this.focused = false; this.setActive(false); });
    this.listen(this.window, 'focus', () => { this.focused = true; this.setActive(!this.document.hidden); });
    this.listen(this.window, 'resize', () => { this.resize(); this.hideTip(); });
    this.listen(this.document, 'visibilitychange', () => this.setActive(!this.document.hidden && this.focused !== false));
  }
  listen(target, name, callback) { target.addEventListener(name, callback, true); this.listeners.push([target, name, callback]); }
  later(callback, delay) { const id = this.window.setTimeout(() => { this.timers.delete(id); if (!this.disposed) callback(); }, delay); this.timers.add(id); return id; }
  control(target) {
    const control = target?.closest?.(CONTROL);
    if (!control || (!this.stage.contains(control) && !control.closest('.texture-editor'))) return null;
    if (control.disabled || control.getAttribute('aria-disabled') === 'true' || control.closest('[inert]')) return null;
    return control;
  }
  material(control) {
    control.closest('.texture-editor')?.classList.toggle('is-reduced-motion', !!this.settings.reducedMotion);
    const material = control.closest('.phrase-card,.card-slot,.pile,.object-button,.wall-album,[data-album]') ? 'paper'
      : control.closest('.instrument,.effect-pedal,.transport-key,#record-button,#paper-record-button') ? 'metal' : 'wood';
    control.dataset.feedbackMaterial = material; return material;
  }
  press(event) {
    if (!this.active || (event.button !== undefined && event.button !== 0)) return;
    const control = this.control(event.target); if (!control) return;
    this.clearPress(); this.pressed = control; control.dataset.press = 'true'; this.material(control);
    this.hideTip(); this.repeating = false;
    // pointerdown may prepare audio; only a subsequent committed action sounds.
    void this.sound.unlock(event);
  }
  clearPress() { if (this.pressed) delete this.pressed.dataset.press; this.pressed = null; }
  keyDown(event) {
    if (!this.active || !['Enter', ' '].includes(event.key) || event.ctrlKey || event.metaKey || event.altKey) return;
    const control = this.control(event.target);
    if (!control || ['INPUT','SELECT','TEXTAREA'].includes(control.tagName) || event.target?.isContentEditable || event.target?.closest?.('[contenteditable="true"]')) return;
    if (event.repeat) { this.repeating = true; if (['BUTTON','SUMMARY'].includes(control.tagName)) event.preventDefault?.(); return; }
    this.clearPress(); this.pressed = control; control.dataset.press = 'true'; this.material(control); this.repeating = false;
    void this.sound.unlock(event);
  }
  click(event) {
    const control = this.control(event.target);
    // The top REC key forwards an untrusted .click(); only its real click counts.
    if (!control || !event.isTrusted || !this.active || this.repeating) return;
    void this.sound.unlock(event);
    if (control.matches(SEMANTIC_CONTROL) || control.matches('input[type="range"],input[type="number"],select')) return;
    const version = this.scopeVersion, started = this.now(), material = this.material(control);
    const commit = () => { if (!this.disposed && version === this.scopeVersion && this.now() - started < 120) this.sound.play(material === 'paper' ? 'paper' : 'tap'); };
    // Business handlers can issue a higher-value cue during the same click.
    queueMicrotask(commit);
  }
  enter(event, focus = false) {
    const control = this.control(event.target); if (!control || control === this.hovered && !focus) return;
    this.hovered = control; this.material(control); this.setAffinity(control.dataset.card);
    if (focus && this.now() < (this.suppressFocusTipsUntil || 0)) return;
    const label = control.getAttribute('title') || control.getAttribute('data-tip') || control.getAttribute('aria-label');
    if (!label) return;
    this.hideTip(); this.tipControl = control; this.tipTitle = control.getAttribute('title'); this.legacyTip = control.getAttribute('data-tip');
    if (this.tipTitle) control.removeAttribute('title');
    if (this.legacyTip) control.removeAttribute('data-tip');
    const version = this.scopeVersion;
    this.tipTimer = this.later(() => {
      if (version !== this.scopeVersion || !control.isConnected || control !== this.tipControl) return;
      const tip = this.document.createElement('div'); tip.className = 'feedback-tip'; tip.setAttribute('aria-hidden', 'true'); tip.textContent = label.slice(0, 180);
      tip.style.cssText = `position:fixed;z-index:10000;pointer-events:none;left:0;top:0;max-width:${Math.max(40, Math.min(280, this.window.innerWidth - 42))}px;`;
      this.document.body.append(tip);
      const position = tooltipPosition(control.getBoundingClientRect(), tip.getBoundingClientRect(), { width: this.window.innerWidth, height: this.window.innerHeight });
      tip.style.left = `${position.left}px`; tip.style.top = `${position.top}px`; this.tip = tip;
    }, focus ? 0 : 450);
  }
  leave(event, focus = false) {
    const control = event.target?.closest?.(CONTROL);
    if (!control || (!focus && control.contains(event.relatedTarget))) return;
    if (this.pressed === control) this.clearPress();
    if (control === this.hovered || control === this.tipControl) { this.hovered = null; this.hideTip(); this.clearAffinity(); }
  }
  hideTip() {
    if (this.tipTimer) { this.window.clearTimeout(this.tipTimer); this.timers.delete(this.tipTimer); this.tipTimer = null; }
    this.tip?.remove(); this.tip = null;
    if (this.tipControl && this.tipTitle) this.tipControl.setAttribute('title', this.tipTitle);
    if (this.tipControl && this.legacyTip) this.tipControl.setAttribute('data-tip', this.legacyTip);
    this.tipControl = null; this.tipTitle = null; this.legacyTip = null;
  }
  clearAffinity() { for (const element of this.affinity) delete element.dataset.cardAffinity; this.affinity.clear(); this.affinityCard = null; }
  setAffinity(cardId) {
    this.clearAffinity(); if (!cardId) return;
    const card = this.model.value.hand.find(item => item.id === cardId); if (!card) return;
    this.affinityCard = cardId;
    const tracks = this.model.value.tracks;
    let row = tracks.findIndex((track, index) => index > 0 && track.active && track.instrument === card.instrument);
    if (row < 1) row = tracks.findIndex((track, index) => index > 0 && !track.active);
    const selectors = [`.instrument[data-equipment="${quoted(card.instrument)}"]`, ...(row > 0 ? [`.track-label[data-row="${row}"]`] : [])];
    for (const selector of selectors) for (const element of this.stage.querySelectorAll(selector)) { element.dataset.cardAffinity = 'true'; this.affinity.add(element); }
  }
  resolve(target) {
    if (!target) return null; if (target.getBoundingClientRect) return target;
    const selector = typeof target === 'string' ? target : target.selector || (target.cardId ? cardSelector(target.cardId) : target.row !== undefined ? `.track-label[data-row="${target.row}"]` : target.instrument ? `.instrument[data-equipment="${quoted(target.instrument)}"]` : null);
    try { return selector ? this.stage.querySelector(selector) : null; } catch { return null; }
  }
  capture(target) {
    const element = this.resolve(target); if (!element) return null;
    const box = element.getBoundingClientRect(), stageBox = this.stage.getBoundingClientRect(), inStage = this.stage.contains(element), scale = stageBox.width / 1920 || 1;
    const anchor = { x: inStage ? (box.left - stageBox.left) / scale : box.left, y: inStage ? (box.top - stageBox.top) / scale : box.top,
      width: box.width / (inStage ? scale : 1), height: box.height / (inStage ? scale : 1), space: inStage ? 'stage' : 'viewport',
      cardId: element.dataset.card, row: element.dataset.row === undefined ? undefined : Number(element.dataset.row), instrument: element.dataset.equipment };
    anchor.selector = element.id ? `[id="${quoted(element.id)}"]` : anchor.cardId ? cardSelector(anchor.cardId)
      : anchor.row !== undefined ? `.track-label[data-row="${anchor.row}"]`
      : anchor.instrument ? `.instrument[data-equipment="${quoted(anchor.instrument)}"]`
      : element.dataset.action ? `[data-action="${quoted(element.dataset.action)}"]${element.dataset.album ? `[data-album="${quoted(element.dataset.album)}"]` : ''}` : undefined;
    if (element.matches('.phrase-card')) {
      anchor.clone = element.cloneNode(true); anchor.clone.removeAttribute('id'); anchor.clone.removeAttribute('data-card'); anchor.clone.removeAttribute('title');
      anchor.clone.removeAttribute('data-press'); anchor.clone.removeAttribute('data-feedback');
      anchor.ink = this.window.getComputedStyle?.(element).getPropertyValue('--card-ink') || '';
      for (const node of anchor.clone.querySelectorAll('[id]')) node.removeAttribute('id');
    }
    return anchor;
  }
  syncState(snapshot = {}) {
    if (this.disposed) return;
    this.model.sync(snapshot); this.project();
    if (this.tipControl && !this.tipControl.isConnected) this.hideTip();
    if (this.pressed && !this.pressed.isConnected) this.clearPress();
    if (this.affinityCard) this.setAffinity(this.affinityCard);
  }
  project() {
    for (const element of this.managed) delete element.dataset.feedback; this.managed.clear();
    const assign = (selector, state) => {
      for (const element of this.stage.querySelectorAll(selector)) { element.dataset.feedback = state; this.managed.add(element); }
    };
    for (const row of this.model.pendingRows) assign(`.track-label[data-row="${row}"],.track-target[data-row="${row}"]`, 'pending');
    for (const [selector, effect] of [...this.effects].sort((a, b) => PRIORITY[a[1].state] - PRIORITY[b[1].state])) assign(selector, effect.state);
  }
  flash(selector, state, duration) {
    const token = {}; this.effects.set(selector, { state, token }); this.project();
    this.later(() => { if (this.effects.get(selector)?.token === token) { this.effects.delete(selector); this.project(); } }, duration);
  }
  cue(type, payload = {}) {
    if (this.disposed) return false;
    if (type !== 'number:changed') { this.hideTip(); this.suppressFocusTipsUntil = this.now() + 220; }
    if (type === 'arrangement:applied') {
      const result = this.model.applied(payload); this.project();
      if (!result.confirm || !this.active) return false;
      for (const row of payload.rows || result.rows) {
        this.flash(`.track-label[data-row="${row}"],.track-target[data-row="${row}"]`, 'applied', 180);
        const port = this.capture({ selector: `.input-port[data-input="${row - 1}"]` }); this.burst(port);
      }
      if (result.rows.length && !this.repeating) this.sound.play('connect', { key: 'applied', minGap: 150 }); return true;
    }
    if (!this.active) return false;
    switch (type) {
      case 'card:accepted':
        this.cardGhost(payload.anchor); if (!this.repeating) this.sound.play('paper'); return true;
      case 'card:removed':
        if (payload.cardId) this.flash(cardSelector(payload.cardId), 'arrive', 180);
        if (!this.repeating) this.sound.play('paper'); return true;
      case 'card:held': case 'card:discarded':
        if (payload.cardId) this.flash(cardSelector(payload.cardId), 'accepted', 140);
        if (!this.repeating) this.sound.play('tap'); return true;
      case 'action:rejected': {
        const selector = payload.selector || payload.anchor?.selector || (payload.row !== undefined ? `.track-label[data-row="${payload.row}"]` : payload.cardId ? cardSelector(payload.cardId) : null);
        if (selector) this.flash(selector, 'error', 240);
        if (!this.repeating) this.sound.play('error', { minGap: 300 }); return true;
      }
      case 'segment:recorded':
        this.flash('#record-button,#paper-record-button', 'recorded', 240); this.sound.play('record', { minGap: 400 }); return true;
      case 'growth:chosen':
        if (payload.instrument) this.flash(`.instrument[data-equipment="${quoted(payload.instrument)}"]`, 'unlock', 260);
        if (payload.expanded) this.flash('.track-label.empty', 'unlock', 260);
        for (const id of payload.drawn || []) this.flash(cardSelector(id), 'arrive', 240);
        this.sound.play('unlock', { minGap: 300 }); return true;
      case 'transport:changed': case 'effect:toggled':
        if (!this.repeating) this.sound.play('tap'); return true;
      case 'menu:opened':
        if (!this.repeating) this.sound.play('paper'); return true;
      case 'number:changed':
        return this.number(payload);
      default: return false;
    }
  }
  number({ selector, from, to }) {
    const element = this.resolve(selector); if (!element || String(from) === String(to)) return false;
    if (this.settings.reducedMotion || element.children.length) return true;
    const finalText = String(element.textContent), prior = String(from).padStart(finalText.length, ' ');
    element.textContent = '';
    for (let index = 0; index < finalText.length; index++) {
      const digit = this.document.createElement('span'); digit.className = 'feedback-digit'; digit.textContent = finalText[index];
      if (finalText[index] !== prior[index]) digit.dataset.changed = 'true'; element.append(digit);
    }
    this.flash(selector, 'number', 180);
    this.later(() => { if (element.isConnected && element.textContent === finalText) element.textContent = finalText; }, 200);
    return true;
  }
  cardGhost(anchor) {
    this.ghost?.remove(); this.ghost = null;
    if (this.settings.reducedMotion || !anchor?.clone || anchor.space !== 'stage') return;
    const ghost = this.document.createElement('div'); ghost.className = 'feedback-card-ghost'; ghost.setAttribute('aria-hidden', 'true'); ghost.inert = true;
    anchor.clone.setAttribute('tabindex', '-1'); ghost.append(anchor.clone);
    // The source image/texture DOM is preserved; no replacement art is drawn.
    ghost.style.cssText = `position:absolute;left:${anchor.x}px;top:${anchor.y}px;width:${anchor.width}px;height:${anchor.height}px;margin:0;pointer-events:none;`;
    if (anchor.ink) ghost.style.setProperty('--card-ink', anchor.ink);
    this.layer.append(ghost); this.ghost = ghost;
    this.later(() => { ghost.remove(); if (this.ghost === ghost) this.ghost = null; }, 140);
  }
  burst(anchor) {
    if (!anchor || anchor.space !== 'stage' || this.settings.reducedMotion || !this.context) return;
    this.particles.emit(anchor.x + anchor.width / 2, anchor.y + anchor.height / 2, '#c1d9b0', this.now());
    if (!this.frame) this.frame = this.window.requestAnimationFrame(time => this.draw(time));
  }
  resize() {
    const width = this.window.innerWidth < 900 ? 960 : 1920;
    this.canvas.width = width; this.canvas.height = width * 9 / 16;
    this.exclusion = this.capture({ selector: '.shader-wrap' });
  }
  draw(time) {
    this.frame = null; if (this.disposed || !this.active || this.settings.reducedMotion || !this.context) return;
    const alive = this.particles.update(this.now());
    if (time - this.lastFrame >= 1000 / 30 || !alive) {
      const context = this.context, ratio = this.canvas.width / 1920;
      context.clearRect(0, 0, this.canvas.width, this.canvas.height); context.save(); context.scale(ratio, ratio);
      for (const item of this.particles.items) {
        if (!item.alive) continue;
        const age = (this.now() - item.start) / 1000, progress = age * 1000 / item.duration;
        const x = item.x + item.vx * age, y = item.y + item.vy * age + (item.kind === 'fleck' ? 30 * age * age : 0), radius = item.kind === 'ring' ? 3 + progress * 12 : 1.6;
        const screen = this.exclusion;
        if (screen && x + radius > screen.x && x - radius < screen.x + screen.width && y + radius > screen.y && y - radius < screen.y + screen.height) continue;
        context.globalAlpha = (1 - progress) * .6; context.strokeStyle = context.fillStyle = item.color; context.lineWidth = 1.4;
        if (item.kind === 'ring') { context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.stroke(); }
        else context.fillRect(x, y, 2.5, 2.5);
      }
      context.restore(); this.lastFrame = time;
    }
    if (alive) this.frame = this.window.requestAnimationFrame(next => this.draw(next));
  }
  applySettings(settings = {}) {
    this.settings = { ...this.settings, ...settings }; this.sound.applySettings(settings);
    for (const editor of this.document.querySelectorAll('.texture-editor')) editor.classList.toggle('is-reduced-motion', !!this.settings.reducedMotion);
    if (this.settings.reducedMotion) this.clearMotion();
  }
  clearMotion() {
    if (this.frame) this.window.cancelAnimationFrame(this.frame); this.frame = null; this.particles.clear();
    this.context?.clearRect(0, 0, this.canvas.width, this.canvas.height); this.ghost?.remove(); this.ghost = null;
  }
  cancelScope() {
    this.scopeVersion++; this.clearPress(); this.hideTip(); this.clearAffinity(); this.hovered = null; this.repeating = false;
    for (const timer of this.timers) this.window.clearTimeout(timer); this.timers.clear(); this.effects.clear(); this.clearMotion(); this.sound.stop(); this.project();
  }
  setActive(active) { this.active = Boolean(active); if (!this.active) this.cancelScope(); this.sound.setActive(this.active); }
  dispose() {
    if (this.disposed) return;
    this.cancelScope(); this.disposed = true;
    for (const [target, name, callback] of this.listeners) target.removeEventListener(name, callback, true);
    this.listeners.length = 0; this.model.clear();
    for (const element of this.managed) delete element.dataset.feedback; this.managed.clear();
    this.sound.dispose(); this.layer.remove();
  }
}
