import test from 'node:test';
import assert from 'node:assert/strict';
import { PlaytestRecorder, TELEMETRY_STORAGE_KEY } from './dist/telemetry.js';

function harness(options = {}) {
  let time = 1000;
  const values = new Map();
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
  const recorder = new PlaytestRecorder({ storage, now: () => time, buildVersion: 'test-build', songId: 'five-part-song', ...options });
  return { recorder, storage, values, now: () => time, advance: ms => time += ms };
}

function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (char === ',' && !quoted) { row.push(cell); cell = ''; }
    else if (char === '\n' && !quoted) { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += char;
  }
  assert.equal(quoted, false, 'CSV ended inside a quoted cell');
  return rows;
}

test('reload and resume preserve seed, event order and state without counting offline time', () => {
  const h = harness();
  const id = h.recorder.startRun({ seed: 123, initialState: { segment: 1, hand: [{ id: '1', key: 'drums-steady' }] } });
  h.advance(500);
  h.recorder.record('audio_start');
  h.advance(1000);
  h.recorder.record('card_played', { cardKey: 'drums-steady', row: 1 });
  const loaded = new PlaytestRecorder({ storage: h.storage, now: h.now, buildVersion: 'next-build', songId: 'five-part-song' });
  h.advance(60000);
  assert.equal(loaded.resumeRun(id, { segment: 1 }), true);
  let summary = loaded.getSummary().runs[0];
  assert.equal(summary.activeMs, 1500);
  assert.equal(summary.listenMs, 1000);
  assert.equal(summary.firstCardLatencyMs, 1500);
  assert.equal(summary.resumes, 1);
  loaded.record('card_removed', { row: 1 });
  const events = loaded.getRuns()[0].events;
  assert.equal(new Set(events.map(event => event.id)).size, events.length);
  assert.deepEqual(events.map(event => event.seq), [1, 2, 3, 4, 5]);
  assert.ok(events.every(event => event.seed === 123 && event.buildVersion === 'test-build'));
  assert.equal(loaded.getRuns()[0].initialState.hand[0].key, 'drums-steady');
});

test('background and replay time are distinct from active arrangement listening', () => {
  const h = harness();
  h.recorder.startRun({ seed: 1 });
  h.recorder.record('audio_start');
  h.advance(3000);
  h.recorder.record('visibility', { state: 'hidden' });
  h.advance(20000);
  h.recorder.record('visibility', { state: 'visible' });
  h.advance(2000);
  h.recorder.record('audio_start');
  h.advance(1000);
  h.recorder.record('audio_stop', { reason: 'user' });
  h.recorder.record('run_complete', { total: 750 });
  h.recorder.record('replay_start');
  h.advance(8000);
  h.recorder.record('replay_end');
  const run = h.recorder.getSummary().runs[0];
  assert.equal(run.listenMs, 4000);
  assert.equal(run.replayListenMs, 8000);
  assert.equal(run.activeMs, 14000);
  assert.equal(run.replayStarts, 1);
  assert.equal(run.audioPauses, 1);
  assert.equal(run.status, 'completed');
});

test('offered denominator deduplicates rerenders and excludes ineligible cards', () => {
  const h = harness();
  h.recorder.startRun({ seed: 4 });
  const offer = { cards: [{ id: 'd1', key: 'drums-steady' }, { id: 'b1', key: 'bass-long' }, { id: 'k1', key: 'keys-chord', eligible: false }] };
  h.recorder.record('card_offered', offer);
  h.recorder.record('card_offered', offer);
  h.recorder.record('card_played', { card: { key: 'drums-steady' } });
  h.recorder.record('card_replaced', { cardKey: 'bass-long' });
  h.recorder.setSegment(2);
  h.recorder.record('card_offered', offer);
  const run = h.recorder.getSummary().runs[0];
  assert.equal(run.cardOffers, 4);
  assert.deepEqual(run.offersByCard, { 'drums-steady': 2, 'bass-long': 2 });
  assert.equal(run.cardChoices, 2);
  assert.equal(run.replacements, 1);
  assert.equal(run.choicesByCard['drums-steady'], 1);
});

test('five submissions retain musical snapshots and per-section decision times', () => {
  const h = harness();
  h.recorder.startRun({ seed: 24 });
  for (let segment = 1; segment <= 5; segment++) {
    h.recorder.setSegment(segment);
    h.advance(1000 * segment);
    h.recorder.record('segment_submit', { segment, score: segment * 10, tracks: [{ role: 'melody', pattern: segment }], bonuses: [{ name: 'test', score: 10 }] });
    h.recorder.record('segment_submit', { segment, score: 999 });
  }
  h.recorder.record('run_complete', { total: 150, state: { ended: true, history: [1, 2, 3, 4, 5] } });
  const run = h.recorder.getRuns()[0];
  assert.equal(run.metrics.submissions.length, 5);
  assert.deepEqual(run.metrics.submissions.map(item => item.activeDecisionMs), [1000, 2000, 3000, 4000, 5000]);
  assert.equal(run.metrics.submissions[4].snapshot[0].pattern, 5);
  assert.equal(run.metrics.totalScore, 150);
  assert.equal(run.finalState.ended, true);
});

test('starting again labels abandonment separately from completed-run replay', () => {
  const h = harness();
  const first = h.recorder.startRun({ seed: 10 });
  h.advance(100);
  const second = h.recorder.startRun({ seed: 20, reason: 'restart' });
  h.recorder.record('run_complete', { total: 50 });
  const third = h.recorder.startRun({ seed: 20, reason: 'replay_seed' });
  const runs = h.recorder.getSummary().runs;
  assert.deepEqual(runs.map(run => run.status), ['abandoned', 'completed', 'active']);
  assert.deepEqual(runs.map(run => run.reason), ['first_start', 'restart', 'replay_seed']);
  assert.equal(h.recorder.resumeRun(first), false);
  assert.notEqual(first, second);
  assert.notEqual(second, third);
});

test('storage failure keeps exportable memory records and permits recovery', () => {
  const h = harness();
  let full = true;
  h.storage.setItem = (key, value) => {
    if (full) { const error = new Error('quota'); error.name = 'QuotaExceededError'; throw error; }
    h.values.set(key, value);
  };
  h.recorder.startRun({ seed: 'safe' });
  h.recorder.record('card_played', { cardKey: 'bass-long' });
  assert.equal(h.recorder.storageError, 'storage_full');
  assert.equal(JSON.parse(h.recorder.exportJSON()).journal.runs[0].events.length, 2);
  full = false;
  assert.equal(h.recorder.flush(), true);
  assert.equal(h.recorder.storageError, null);
  assert.ok(h.values.has(TELEMETRY_STORAGE_KEY));
  const unavailable = new PlaytestRecorder({ storage: null });
  unavailable.startRun({ seed: 8 });
  assert.equal(unavailable.getRuns().length, 1);
  assert.equal(unavailable.storageError, 'storage_unavailable');
});

test('corrupt and future-version journals remain untouched until explicit clear', () => {
  for (const raw of ['{broken', JSON.stringify({ schemaVersion: 999 }), JSON.stringify({ schemaVersion: 1, runs: 'bad' })]) {
    const h = harness();
    h.values.set(TELEMETRY_STORAGE_KEY, raw);
    const recorder = new PlaytestRecorder({ storage: h.storage, now: h.now });
    recorder.startRun({ seed: 2 });
    assert.equal(h.values.get(TELEMETRY_STORAGE_KEY), raw);
    assert.ok(recorder.loadWarning);
    assert.equal(recorder.getRuns().length, 1);
    assert.equal(recorder.clear(), true);
    recorder.startRun({ seed: 3 });
    assert.equal(JSON.parse(h.values.get(TELEMETRY_STORAGE_KEY)).runs[0].seed, 3);
  }
});

test('retention is bounded, explicitly counted, and preserves musical section summaries', () => {
  const h = harness({ maxRuns: 2, maxEvents: 5 });
  h.recorder.startRun({ seed: 1 });
  h.recorder.record('segment_submit', { segment: 1, score: 10, tracks: [{ role: 'bass', pattern: 2 }] });
  for (let i = 0; i < 10; i++) h.recorder.record('card_removed', { row: 1 });
  let run = h.recorder.getRuns()[0];
  assert.equal(run.events.length, 5);
  assert.equal(run.eventsTruncated, 7);
  assert.equal(run.metrics.submissions[0].snapshot[0].pattern, 2);
  assert.equal(run.metrics.eventCount, 12);
  h.recorder.startRun({ seed: 2 });
  h.recorder.startRun({ seed: 3 });
  const data = h.recorder.data();
  assert.ok(data.runs.length <= 2);
  assert.ok(data.runs.flatMap(item => item.events).length <= 5);
  assert.ok(data.retention.removedRuns >= 1);
  assert.ok(data.retention.removedEvents >= 7);
});

test('CSV quotes JSON/newlines safely and neutralizes spreadsheet formula prefixes', () => {
  const h = harness();
  h.recorder.startRun({ seed: '=1+1', reason: '+formula' });
  h.recorder.record('@unsafe-type', { text: '中文, "引号"\n第二行', tracks: [{ role: 'keys' }] });
  const csv = h.recorder.exportCSV();
  assert.ok(csv.startsWith('\uFEFF'));
  assert.ok(csv.includes('"\'=1+1"'));
  assert.ok(csv.includes('"\'+formula"'));
  assert.ok(csv.includes('"\'@unsafe-type"'));
  assert.ok(csv.includes('中文, \\""引号\\""\\n第二行'));
  const rows = parseCSV(csv);
  assert.equal(rows.length, 3);
  assert.ok(rows.every(row => row.length === rows[0].length));
  const exported = Object.fromEntries(rows[0].map((name, index) => [name, rows[2][index]]));
  assert.equal(exported.seed, "'=1+1");
  assert.equal(exported.run_reason, "'+formula");
  assert.equal(exported.event, "'@unsafe-type");
  assert.deepEqual(JSON.parse(exported.payload_json), { text: '中文, "引号"\n第二行', tracks: [{ role: 'keys' }] });
  const json = JSON.parse(h.recorder.exportJSON());
  assert.equal(json.journal.runs[0].events[1].payload.text, '中文, "引号"\n第二行');
  assert.equal(json.summary.runs[0].seed, '=1+1');
});

test('recorded snapshots are isolated from caller mutations and public getters', () => {
  const h = harness();
  const state = { segment: 1, tracks: [{ cardId: 'd1' }] };
  h.recorder.startRun({ seed: 5, initialState: state });
  const payload = { cardId: 'd1', arrangement: [{ cardId: 'd1' }] };
  const event = h.recorder.record('card_played', payload);
  state.tracks[0].cardId = 'changed';
  payload.arrangement[0].cardId = 'changed';
  event.payload.arrangement[0].cardId = 'changed';
  const publicRuns = h.recorder.getRuns();
  publicRuns[0].initialState.tracks.length = 0;
  const stored = h.recorder.getRuns()[0];
  assert.equal(stored.initialState.tracks[0].cardId, 'd1');
  assert.equal(stored.events[1].payload.arrangement[0].cardId, 'd1');
  assert.equal(stored.metrics.choicesByCard.d1, 1);
});

test('resuming in the same page preserves time and different runs remain isolated', () => {
  const h = harness();
  const first = h.recorder.startRun({ seed: 1 });
  h.recorder.record('card_played', { id: 'd1' });
  h.advance(1000);
  h.recorder.resumeRun(first);
  assert.equal(h.recorder.getSummary().runs[0].activeMs, 1000);
  h.recorder.record('run_complete');
  h.recorder.startRun({ seed: 2, reason: 'restart' });
  h.recorder.record('card_played', { id: 'b1' });
  const runs = h.recorder.getSummary().runs;
  assert.deepEqual(runs.map(run => run.choicesByCard), [{ d1: 1 }, { b1: 1 }]);
});

test('nested corrupt timing is rejected without overwriting the original journal', () => {
  const h = harness();
  h.recorder.startRun({ seed: 1 });
  const damaged = h.recorder.data();
  delete damaged.runs[0].timing.segmentActiveStart;
  const raw = JSON.stringify(damaged);
  h.values.set(TELEMETRY_STORAGE_KEY, raw);
  const loaded = new PlaytestRecorder({ storage: h.storage, now: h.now });
  assert.equal(loaded.loadWarning, 'invalid_data');
  loaded.startRun({ seed: 2 });
  assert.equal(h.values.get(TELEMETRY_STORAGE_KEY), raw);
});

test('a backwards clock cannot produce negative durations or decreasing timestamps', () => {
  let time = 1000;
  const recorder = new PlaytestRecorder({ storage: null, now: () => time });
  recorder.startRun({ seed: 1 });
  time = 2000;
  recorder.record('audio_start');
  time = 1500;
  recorder.record('audio_stop');
  const events = recorder.getRuns()[0].events;
  assert.deepEqual(events.map(event => event.timeMs), [1000, 2000, 2000]);
  assert.equal(recorder.getSummary().runs[0].listenMs, 0);
});

test('app completion and forty-second replay preserve progress and count only deliberate pauses', () => {
  const h = harness();
  h.recorder.startRun({ seed: 1, initialState: { segment: 5 } });
  h.recorder.record('audio_start', { reason: 'button', segment: 5 });
  h.advance(1000);
  h.recorder.record('run_complete', { segment: 5, total: 900 });
  h.advance(850); // The app finishes the short recording animation while audio continues.
  h.recorder.record('audio_stop', { reason: 'complete', segment: 5 });
  h.recorder.record('replay_start', { segment: 1, segments: 5, seconds: 40 });
  h.advance(8000);
  const playback = h.recorder.record('replay_segment', { segment: 2, tracks: [{ role: 'bass' }] });
  assert.equal(playback.segment, 2);
  assert.equal(h.recorder.getSummary().runs[0].segment, 5);
  h.advance(32000);
  h.recorder.record('replay_end', { segment: 5, reason: 'completed' });
  const summary = h.recorder.getSummary().runs[0];
  assert.equal(summary.listenMs, 1850);
  assert.equal(summary.replayListenMs, 40000);
  assert.equal(summary.audioPauses, 0);
  assert.equal(summary.status, 'completed');
  assert.equal(summary.elapsedMs, 1000);
});

test('completed game save reconciles an older active journal without inventing missed timings', () => {
  const h = harness();
  const id = h.recorder.startRun({ seed: 22 });
  h.advance(1000);
  h.recorder.record('segment_submit', { segment: 1, score: 180, snapshot: { segment: 1, tracks: [{ cardId: 'first' }] } });
  h.recorder.record('page_hide');
  h.advance(60000);
  const loaded = new PlaytestRecorder({ storage: h.storage, now: h.now });
  const completedSave = { segment: 5, ended: true, score: 900, history: Array.from({ length: 5 }, (_, index) => ({ segment: index + 1, score: 180, tracks: [{ cardId: `phrase-${index + 1}` }] })) };
  assert.equal(loaded.resumeRun(id, completedSave), true);
  assert.equal(loaded.resumeRun(id, completedSave), true);
  const run = loaded.getRuns()[0];
  assert.equal(run.status, 'completed');
  assert.equal(run.completionRecovered, true);
  assert.equal(run.events.filter(event => event.type === 'run_complete').length, 1);
  assert.equal(run.metrics.submissions.length, 5);
  assert.equal(run.metrics.submissions[0].activeDecisionMs, 1000);
  assert.equal(run.metrics.submissions[4].activeDecisionMs, null);
  assert.equal(run.metrics.submissions[4].listenMs, null);
  assert.equal(run.metrics.submissions[4].snapshot.tracks[0].cardId, 'phrase-5');
  assert.equal(run.metrics.totalScore, 900);
  assert.equal(run.metrics.activeMs, 1000);
});

test('completed-journal restore supports replay without an extra completion or offline listening', () => {
  const h = harness();
  const id = h.recorder.startRun({ seed: 88, initialState: { segment: 5 } });
  h.recorder.record('run_complete', { total: 900 });
  h.recorder.record('replay_start', { segment: 1 });
  h.advance(3000);
  h.recorder.record('visibility', { state: 'hidden', segment: 5 });
  h.recorder.record('replay_end', { reason: 'page_hidden', segment: 5 });
  h.advance(60000);
  const loaded = new PlaytestRecorder({ storage: h.storage, now: h.now });
  loaded.resumeRun(id, { segment: 5, ended: true });
  loaded.record('replay_start', { segment: 1 });
  h.advance(1000);
  loaded.record('replay_end', { reason: 'replay_button', segment: 5 });
  const run = loaded.getRuns()[0];
  assert.equal(run.events.filter(event => event.type === 'run_complete').length, 1);
  assert.equal(run.metrics.replayListenMs, 4000);
  assert.equal(run.metrics.replayStarts, 2);
  assert.equal(run.metrics.listenMs, 0);
  assert.equal(run.status, 'completed');
});
