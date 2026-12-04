const BLOCK_REASONS = new Set(['menu', 'preview', 'background']);

/**
 * Monotonic decision time, measured from construction in milliseconds.
 * Any blocked reason freezes the clock; overlapping reasons count only once.
 * This clock does not decide which screen is open or control audio/telemetry.
 */
export class ActivityClock {
  constructor(nowFn = () => performance.now()) {
    if (typeof nowFn !== 'function') throw new TypeError('nowFn must be a function.');
    this._nowFn = nowFn;
    this._blocked = new Set();
    this._elapsed = 0;
    const initial = nowFn();
    this._last = Number.isFinite(initial) ? initial : null;
  }

  get active() { return this._blocked.size === 0; }

  /** Set one reason idempotently and return the resulting active state. */
  set(reason, blocked) {
    if (!BLOCK_REASONS.has(reason)) throw new RangeError(`Unknown activity block reason: ${reason}`);
    if (typeof blocked !== 'boolean') throw new TypeError('blocked must be a boolean.');
    this._advance();
    if (blocked) this._blocked.add(reason);
    else this._blocked.delete(reason);
    return this.active;
  }

  now() {
    this._advance();
    return this._elapsed;
  }

  _advance() {
    const current = this._nowFn();
    // A bad sample must not poison later decisions. A backwards sample neither
    // subtracts time nor moves the baseline back, so recovery cannot double count.
    if (!Number.isFinite(current)) return;
    if (this._last === null) { this._last = current; return; }
    if (current <= this._last) return;
    if (this.active) this._elapsed += current - this._last;
    this._last = current;
  }
}
