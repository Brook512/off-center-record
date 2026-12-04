/**
 * Browser-local playtest journal. No network calls, identity, UA, IP or fingerprint.
 * Use one choice event per action: card_played OR card_replaced. card_offered
 * should contain the actual visible/eligible cards, not the complete catalogue.
 * Active/listen durations exclude hidden pages and time between page loads.
 */
export const TELEMETRY_SCHEMA_VERSION = 1;
export const TELEMETRY_STORAGE_KEY = 'rainy-night-playtest:v1';

const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const finite = value => typeof value === 'number' && Number.isFinite(value);
const boundedCount = (value, fallback) => Number.isFinite(Number(value)) && Number(value) > 0 ? Math.max(1, Math.floor(Number(value))) : fallback;
const clone = value => JSON.parse(JSON.stringify(value));
const iso = value => new Date(value).toISOString();
const segmentNumber = value => Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 5 ? Number(value) : null;
const metric = () => ({
  eventCount: 0, cardOffers: 0, cardChoices: 0, replacements: 0, removals: 0,
  holdChanges: 0, discardChanges: 0, firstCardLatencyMs: null, firstSubmitLatencyMs: null,
  activeMs: 0, listenMs: 0, replayListenMs: 0, audioStarts: 0, audioPauses: 0,
  replayStarts: 0, resumes: 0, totalScore: 0, offersByCard: {}, choicesByCard: {},
  growthChoices: [], submissions: [],
});

function defaultStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

function anonymousId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function snapshot(value) {
  if (value === undefined || value === null) return null;
  try { return clone(value); } catch { return { unavailable: 'not_json_serializable' }; }
}

function validDocument(data) {
  if (!object(data) || data.schemaVersion !== TELEMETRY_SCHEMA_VERSION || typeof data.recorderId !== 'string' ||
      !Array.isArray(data.runs) || !Number.isSafeInteger(data.lastSeq) || data.lastSeq < 0 ||
      !Number.isSafeInteger(data.runCounter) || data.runCounter < 0 || !object(data.retention) ||
      !Number.isSafeInteger(data.retention.removedRuns) || data.retention.removedRuns < 0 ||
      !Number.isSafeInteger(data.retention.removedEvents) || data.retention.removedEvents < 0) return false;
  const ids = new Set();
  const sequences = new Set();
  let largestSeq = 0;
  for (const run of data.runs) {
    if (!object(run) || typeof run.id !== 'string' || ids.has(run.id) || !Number.isSafeInteger(run.runIndex) ||
        !finite(run.startedAtMs) || !finite(run.lastEventAtMs) || !segmentNumber(run.segment) ||
        !['active', 'completed', 'abandoned'].includes(run.status) || !Array.isArray(run.events) ||
        !Array.isArray(run.offerKeys) || !object(run.metrics) || !object(run.timing) ||
        !Array.isArray(run.metrics.submissions) || !Array.isArray(run.metrics.growthChoices) ||
        !object(run.metrics.offersByCard) || !object(run.metrics.choicesByCard)) return false;
    ids.add(run.id);
    for (const [key, value] of Object.entries(metric())) {
      if (typeof value === 'number' && (!finite(run.metrics[key]) || run.metrics[key] < 0)) return false;
      if (value === null && run.metrics[key] !== null && (!finite(run.metrics[key]) || run.metrics[key] < 0)) return false;
    }
    if (!Number.isSafeInteger(run.eventsTruncated) || run.eventsTruncated < 0 ||
        !['arrange', 'replay'].includes(run.timing.mode) ||
        typeof run.timing.present !== 'boolean' || typeof run.timing.playing !== 'boolean' ||
        !['lastTickMs', 'segmentActiveStart', 'segmentListenStart'].every(key => finite(run.timing[key]) && run.timing[key] >= 0)) return false;
    let previous = 0;
    for (const event of run.events) {
      if (!object(event) || !Number.isSafeInteger(event.seq) || event.seq <= previous || event.runId !== run.id ||
          sequences.has(event.seq) || typeof event.type !== 'string' || typeof event.timestamp !== 'string' || !finite(event.timeMs)) return false;
      sequences.add(event.seq);
      previous = event.seq;
      largestSeq = Math.max(largestSeq, event.seq);
    }
  }
  return largestSeq <= data.lastSeq && (data.activeRunId === null || ids.has(data.activeRunId));
}

function safeCell(value) {
  let text = value === null || value === undefined ? '' : String(value);
  // Spreadsheet programs may interpret formula-like strings even inside quotes.
  if (/^[\s\uFEFF]*[=+@-]/.test(text) || /^[\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}

export class PlaytestRecorder {
  constructor(options = {}) {
    this.storage = own(options, 'storage') ? options.storage : defaultStorage();
    this.now = options.now || (() => Date.now());
    this.buildVersion = String(options.buildVersion || 'validation-unversioned');
    this.songId = String(options.songId || 'before-rain-five');
    this.storageKey = String(options.storageKey || TELEMETRY_STORAGE_KEY);
    this.maxRuns = boundedCount(options.maxRuns, 20);
    this.maxEvents = boundedCount(options.maxEvents, 5000);
    this.storageError = null;
    this.loadWarning = null;
    this.persisted = false;
    this._blocked = false;
    this._lastClock = 0;
    this._doc = this._fresh();
    this._load();
  }

  _clock() {
    const value = Number(this.now());
    this._lastClock = Math.max(this._lastClock, Number.isFinite(value) ? Math.min(8640000000000000, Math.max(0, value)) : Date.now());
    return this._lastClock;
  }

  _fresh() {
    return {
      schemaVersion: TELEMETRY_SCHEMA_VERSION, recorderId: anonymousId(),
      createdAt: iso(this._clock()), lastSeq: 0, runCounter: 0, activeRunId: null,
      retention: { removedRuns: 0, removedEvents: 0 }, runs: [],
    };
  }

  _load() {
    if (!this.storage) { this.storageError = 'storage_unavailable'; return; }
    try {
      const raw = this.storage.getItem(this.storageKey);
      if (!raw) return;
      let data;
      try { data = JSON.parse(raw); } catch { this._loadFailed('invalid_json'); return; }
      if (data?.schemaVersion !== TELEMETRY_SCHEMA_VERSION) { this._loadFailed('unsupported_schema'); return; }
      if (!validDocument(data)) { this._loadFailed('invalid_data'); return; }
      this._doc = data;
      this._lastClock = Math.max(this._lastClock, ...data.runs.map(run => Math.min(8640000000000000, run.lastEventAtMs)));
      const now = this._clock();
      this._doc.runs.forEach(run => {
        // A stored timestamp is not evidence that the player kept listening offline.
        run.timing.present = false;
        run.timing.playing = false;
        run.timing.lastTickMs = now;
      });
      this.persisted = true;
    } catch { this.storageError = 'storage_unavailable'; }
  }

  _loadFailed(code) {
    this.loadWarning = code;
    this.storageError = code;
    this._blocked = true; // Preserve unknown/corrupt data until an explicit clear.
  }

  get activeRunId() { return this._doc.activeRunId; }
  get retention() { return clone(this._doc.retention); }
  _active() { return this._doc.runs.find(run => run.id === this.activeRunId) || null; }

  _tick(run, now) {
    if (!run) return;
    const elapsed = Math.max(0, now - run.timing.lastTickMs);
    if (run.timing.present) {
      run.metrics.activeMs += elapsed;
      if (run.timing.playing) {
        if (run.timing.mode === 'replay') run.metrics.replayListenMs += elapsed;
        else run.metrics.listenMs += elapsed;
      }
    }
    run.timing.lastTickMs = now;
  }

  startRun({ seed, initialState = null, reason = 'first_start' } = {}) {
    const previous = this._active();
    if (previous) {
      if (previous.status === 'active') this.record('run_abandon', { reason: 'new_run', nextRunReason: reason });
      else { this._tick(previous, this._clock()); previous.timing.present = false; previous.timing.playing = false; }
    }
    const now = this._clock();
    const runIndex = ++this._doc.runCounter;
    const run = {
      id: `${this._doc.recorderId}:${runIndex}`, runIndex, seed: snapshot(seed),
      buildVersion: this.buildVersion, songId: this.songId, reason: String(reason), status: 'active',
      startedAt: iso(now), startedAtMs: now, lastEventAtMs: now, endedAt: null, endedAtMs: null,
      segment: segmentNumber(initialState?.segment) || 1, initialState: snapshot(initialState),
      finalState: null, events: [], offerKeys: [], eventsTruncated: 0, metrics: metric(),
      timing: { present: true, playing: false, mode: 'arrange', lastTickMs: now, segmentActiveStart: 0, segmentListenStart: 0 },
    };
    this._doc.runs.push(run);
    this._doc.activeRunId = run.id;
    this.record('run_start', { reason, initialState: run.initialState });
    return run.id;
  }

  resumeRun(runId, state = null) {
    const run = this._doc.runs.find(item => item.id === runId);
    if (!run || run.status === 'abandoned') return false;
    const previous = this._active();
    if (previous && previous !== run) {
      this._tick(previous, this._clock()); previous.timing.present = false; previous.timing.playing = false;
    }
    this._tick(run, this._clock());
    this._doc.activeRunId = run.id;
    run.timing.present = true;
    run.timing.playing = false;
    run.timing.lastTickMs = this._clock();
    this.setSegment(segmentNumber(state?.segment) || run.segment);
    this.record('resume', { state: snapshot(state) });
    // The game and journal use separate storage keys. A successful game save can
    // outlive a failed journal write; reconcile only the fact backed by the save.
    if (run.status === 'active' && state?.ended === true && state.segment === 5 &&
        Array.isArray(state.history) && state.history.length === 5 &&
        state.history.every((part, index) => part.segment === index + 1)) {
      this.record('run_complete', { segment: 5, total: state.score, state, recovered: true });
    }
    return true;
  }

  setSegment(value) {
    const run = this._active(), segment = segmentNumber(value);
    if (!run || !segment) return false;
    this._tick(run, this._clock());
    if (segment !== run.segment) {
      run.segment = segment;
      run.timing.segmentActiveStart = run.metrics.activeMs;
      run.timing.segmentListenStart = run.metrics.listenMs;
    }
    return true;
  }

  record(type, payload = {}) {
    const run = this._active();
    if (!run) return null;
    const now = this._clock();
    this._tick(run, now);
    const data = object(payload) ? snapshot(payload) : { value: snapshot(payload) };
    const eventSegment = segmentNumber(data.segment) || run.segment;
    // A replay event describes the playback cursor, not game progression.
    if (run.status === 'active' && !String(type).startsWith('replay_')) this.setSegment(eventSegment);
    const seq = ++this._doc.lastSeq;
    const event = {
      id: `${this._doc.recorderId}:event:${seq}`, seq, runId: run.id, runIndex: run.runIndex,
      buildVersion: run.buildVersion, songId: run.songId, seed: run.seed,
      timestamp: iso(now), timeMs: now, elapsedMs: Math.max(0, now - run.startedAtMs),
      activeElapsedMs: run.metrics.activeMs, segment: eventSegment, type: String(type), payload: data,
    };
    run.events.push(event);
    run.lastEventAtMs = now;
    run.metrics.eventCount++;
    this._apply(run, event);
    this._retain();
    this.flush();
    return clone(event);
  }

  _apply(run, event) {
    const { type, payload, timeMs } = event, metrics = run.metrics;
    const cardKey = String(payload.cardKey || payload.key || payload.card?.key || payload.cardId || payload.card?.id || payload.id || 'unknown');
    if (type === 'card_offered') {
      const cards = (Array.isArray(payload.cards) ? payload.cards : []).filter(card => object(card) && card.eligible !== false && card.available !== false);
      const offerKey = String(payload.offerId || `${run.segment}|${payload.context || 'hand'}|${cards.map(card => `${card.id || ''}:${card.key || ''}`).sort().join(',')}`);
      if (!run.offerKeys.includes(offerKey)) {
        run.offerKeys.push(offerKey);
        for (const card of cards) {
          const key = String(card.key || card.id || 'unknown');
          metrics.offersByCard[key] = Number(metrics.offersByCard[key] || 0) + 1;
          metrics.cardOffers++;
        }
      }
    }
    if (type === 'card_played' || type === 'card_replaced') {
      metrics.cardChoices++;
      metrics.choicesByCard[cardKey] = Number(metrics.choicesByCard[cardKey] || 0) + 1;
      if (metrics.firstCardLatencyMs === null) metrics.firstCardLatencyMs = metrics.activeMs;
      if (type === 'card_replaced') metrics.replacements++;
    }
    if (type === 'card_removed') metrics.removals++;
    if (type === 'card_held') metrics.holdChanges++;
    if (type === 'card_discard' || type === 'card_discarded') metrics.discardChanges++;
    if (type === 'audio_start') {
      if (!run.timing.playing) metrics.audioStarts++;
      run.timing.playing = true;
      run.timing.mode = ['replay', 'work'].includes(payload.mode) ? 'replay' : 'arrange';
    }
    if (type === 'audio_stop') {
      // Completion, navigation and backgrounding are not deliberate pauses.
      if (run.timing.playing && [undefined, 'button', 'user', 'pause'].includes(payload.reason)) metrics.audioPauses++;
      run.timing.playing = false;
    }
    if (type === 'replay_start') {
      metrics.replayStarts++;
      run.timing.playing = true;
      run.timing.mode = 'replay';
    }
    if (type === 'replay_end' || type === 'replay_stop') run.timing.playing = false;
    if (type === 'visibility') {
      const visible = payload.hidden === false || payload.state === 'visible' || payload.visibilityState === 'visible';
      run.timing.present = visible;
      if (!visible) run.timing.playing = false;
    }
    if (type === 'page_hide') { run.timing.present = false; run.timing.playing = false; }
    if (type === 'page_show') { run.timing.present = true; run.timing.playing = false; }
    if (type === 'resume') metrics.resumes++;
    if (type === 'growth_choice') metrics.growthChoices.push({ segment: run.segment, id: payload.id || payload.choice || payload.type || null });
    if (type === 'segment_submit' && !metrics.submissions.some(item => item.segment === run.segment)) {
      if (metrics.firstSubmitLatencyMs === null) metrics.firstSubmitLatencyMs = metrics.activeMs;
      metrics.submissions.push({
        segment: run.segment, timestamp: event.timestamp,
        activeDecisionMs: Math.max(0, metrics.activeMs - run.timing.segmentActiveStart),
        listenMs: Math.max(0, metrics.listenMs - run.timing.segmentListenStart),
        score: Number(payload.score || payload.result?.score || 0),
        snapshot: snapshot(payload.snapshot || payload.state || payload.tracks || null),
        bonuses: snapshot(payload.bonuses || payload.result?.bonuses || []),
      });
      metrics.totalScore = Number(payload.total ?? payload.result?.total ?? metrics.submissions.reduce((sum, item) => sum + item.score, 0));
    }
    if (type === 'run_complete' || type === 'run_abandon') {
      if (run.status === 'active') {
        run.status = type === 'run_complete' ? 'completed' : 'abandoned';
        run.endedAt = event.timestamp; run.endedAtMs = timeMs;
      }
      if (type === 'run_complete') {
        metrics.totalScore = Number(payload.total ?? payload.score ?? metrics.totalScore);
        run.finalState = snapshot(payload.state || payload.snapshot || payload.history || null);
        if (payload.recovered === true) {
          run.completionRecovered = true;
          for (const part of Array.isArray(payload.state?.history) ? payload.state.history : []) {
            if (!segmentNumber(part.segment) || metrics.submissions.some(item => item.segment === part.segment)) continue;
            metrics.submissions.push({
              segment: part.segment, timestamp: null, activeDecisionMs: null, listenMs: null,
              score: Number(part.score || 0), snapshot: snapshot(part), bonuses: snapshot(part.bonuses || []), recovered: true,
            });
          }
          metrics.submissions.sort((a, b) => a.segment - b.segment);
        }
      } else { run.timing.present = false; run.timing.playing = false; }
    }
  }

  _retain() {
    const removeRun = index => {
      const [run] = this._doc.runs.splice(index, 1);
      this._doc.retention.removedRuns++;
      this._doc.retention.removedEvents += run.events.length;
    };
    while (this._doc.runs.length > this.maxRuns) {
      const index = this._doc.runs.findIndex(run => run.id !== this.activeRunId);
      if (index < 0) break;
      removeRun(index);
    }
    let count = this._doc.runs.reduce((sum, run) => sum + run.events.length, 0);
    while (count > this.maxEvents && this._doc.runs.length > 1) {
      const index = this._doc.runs.findIndex(run => run.id !== this.activeRunId);
      if (index < 0) break;
      count -= this._doc.runs[index].events.length;
      removeRun(index);
    }
    if (count > this.maxEvents) {
      const run = this._active();
      const amount = count - this.maxEvents;
      run.events.splice(0, amount);
      run.eventsTruncated += amount;
      this._doc.retention.removedEvents += amount;
      // Initial/final snapshots and per-section summaries remain outside the event ring.
    }
  }

  flush() {
    this._tick(this._active(), this._clock());
    if (this._blocked) return false;
    if (!this.storage) { this.storageError = 'storage_unavailable'; this.persisted = false; return false; }
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(this._doc));
      this.storageError = null;
      this.persisted = true;
      return true;
    } catch (error) {
      this.storageError = error?.name === 'QuotaExceededError' ? 'storage_full' : 'storage_unavailable';
      this.persisted = false;
      return false;
    }
  }

  data() {
    this._tick(this._active(), this._clock());
    return clone(this._doc);
  }

  getRuns() { return this.data().runs; }

  getSummary() {
    const doc = this.data();
    const runs = doc.runs.map(run => ({
      id: run.id, runIndex: run.runIndex, seed: run.seed, reason: run.reason,
      buildVersion: run.buildVersion, songId: run.songId, status: run.status,
      startedAt: run.startedAt, endedAt: run.endedAt, segment: run.segment,
      completionRecovered: run.completionRecovered === true,
      elapsedMs: Math.max(0, (run.endedAtMs ?? run.timing.lastTickMs) - run.startedAtMs),
      eventsRetained: run.events.length, eventsTruncated: run.eventsTruncated,
      ...run.metrics,
    }));
    return {
      schemaVersion: TELEMETRY_SCHEMA_VERSION, activeRunId: this.activeRunId,
      runsRecorded: doc.runCounter, runsRetained: runs.length,
      completedRuns: runs.filter(run => run.status === 'completed').length,
      abandonedRuns: runs.filter(run => run.status === 'abandoned').length,
      eventsRetained: runs.reduce((sum, run) => sum + run.eventsRetained, 0),
      retention: doc.retention, storageError: this.storageError, loadWarning: this.loadWarning,
      persisted: this.persisted, runs,
    };
  }

  exportJSON() {
    return JSON.stringify({
      format: 'rainy-night-playtest', schemaVersion: TELEMETRY_SCHEMA_VERSION,
      exportedAt: iso(this._clock()), privacy: 'local-only; no identity or device fingerprint collected',
      durationDefinitions: { elapsedMs: 'wall time, may include offline time; recovered completion uses recovery time', activeMs: 'foreground activity; current UI excludes menus, exhibition and background time', listenMs: 'arrangement audio time', replayListenMs: 'completed-work playback time', audioPauses: 'explicit user pauses, excludes automatic stops', recoveredSubmissions: 'restored musical snapshots; missing timing is null, never inferred' },
      summary: this.getSummary(), journal: this.data(),
    }, null, 2);
  }

  exportCSV() {
    const columns = ['schema_version', 'build_version', 'song_id', 'run_id', 'run_index', 'seed', 'run_reason', 'run_status', 'seq', 'timestamp', 'elapsed_ms', 'active_elapsed_ms', 'segment', 'event', 'payload_json', 'events_truncated'];
    const rows = [columns.map(safeCell).join(',')];
    for (const run of this.getRuns()) for (const event of run.events) {
      rows.push([
        TELEMETRY_SCHEMA_VERSION, run.buildVersion, run.songId, run.id, run.runIndex,
        typeof run.seed === 'object' ? JSON.stringify(run.seed) : run.seed, run.reason, run.status,
        event.seq, event.timestamp, event.elapsedMs, event.activeElapsedMs, event.segment,
        event.type, JSON.stringify(event.payload), run.eventsTruncated,
      ].map(safeCell).join(','));
    }
    return `\uFEFF${rows.join('\r\n')}\r\n`;
  }

  clear() {
    try { this.storage?.removeItem(this.storageKey); }
    catch { this.storageError = 'storage_unavailable'; return false; }
    this._blocked = false;
    this.loadWarning = null;
    this.storageError = this.storage ? null : 'storage_unavailable';
    this.persisted = false;
    this._doc = this._fresh();
    return true;
  }
}
