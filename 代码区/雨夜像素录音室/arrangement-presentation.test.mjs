import test from 'node:test';
import assert from 'node:assert/strict';
import { ArrangementPresentation } from './dist/arrangement-presentation.js';

const melody = () => ({active: true, instrument: 'keys', role: 'melody', pattern: 0, effects: []});
const empty = () => ({active: false, instrument: null, role: null, pattern: 0, effects: []});
const phrase = pattern => ({active: true, instrument: 'drums', role: 'drums', pattern, cardKey: `drums-${pattern}`, effects: []});
const arrangement = pattern => [melody(), pattern === null ? empty() : phrase(pattern), empty()];
function appliedInitial() {
  const presentation = new ArrangementPresentation(), tracks = arrangement(null);
  presentation.apply(presentation.request(tracks, 1), tracks, 1);
  return presentation;
}

test('pending lasts until the actual apply callback and retains the prior audible phrase', () => {
  const p = appliedInitial(), next = arrangement(1);
  const revision = p.request(next, 1, {waiting: true});
  assert.equal(p.pending, true);
  assert.deepEqual(p.pendingRows, [1]);
  assert.equal(p.audibleTracks[1].active, false);
  // A prepared audio bank does not call apply; unrelated state reads must not
  // clear presentation while the scheduler waits for its audible timestamp.
  for (let i = 0; i < 5; i++) assert.equal(p.pending, true);
  const result = p.apply(revision, next, 1);
  assert.equal(result.current, true);
  assert.deepEqual(result.changedRows, [1]);
  assert.equal(p.pending, false);
  assert.deepEqual(p.pendingRows, []);
  assert.equal(p.audibleTracks[1].pattern, 1);
});

test('an older audible callback cannot acknowledge a newer card selection', () => {
  const p = appliedInitial(), first = arrangement(1), second = arrangement(2);
  const older = p.request(first, 1, {waiting: true});
  const newer = p.request(second, 1, {waiting: true});
  assert.equal(p.apply(older, first, 1).current, false);
  assert.equal(p.revision, newer);
  assert.equal(p.tracks[1].pattern, 2);
  assert.equal(p.audibleTracks[1].pattern, 1, 'the old phrase may actually become audible first');
  assert.equal(p.pending, true);
  assert.deepEqual(p.pendingRows, [1]);
  assert.equal(p.apply(newer, second, 1).current, true);
  assert.equal(p.pending, false);
  assert.equal(p.audibleTracks[1].pattern, 2);
});

test('withdrawal is pending until silence is applied; segment changes include the fixed melody', () => {
  const p = appliedInitial(), playing = arrangement(0), silent = arrangement(null);
  p.apply(p.request(playing, 1), playing, 1);
  const withdrawal = p.request(silent, 1, {waiting: true});
  assert.deepEqual(p.pendingRows, [1]);
  assert.equal(p.audibleTracks[1].active, true);
  p.apply(withdrawal, silent, 1);
  assert.equal(p.audibleTracks[1].active, false);
  const segmentChange = p.request(silent, 2, {waiting: true});
  assert.deepEqual(p.pendingRows, [0, 1, 2]);
  p.apply(segmentChange, silent, 2);
  assert.equal(p.pending, false);
  assert.equal(p.audibleSegment, 2);
});

test('paused edits and musically identical requests do not create a waiting state', () => {
  const p = appliedInitial(), first = arrangement(1);
  const paused = p.request(first, 1, {waiting: false});
  assert.equal(p.pending, false);
  p.apply(paused, first, 1);
  const equivalent = first.map(track => ({...track, cardId: 'different-instance', name: 'display-only'}));
  p.request(equivalent, 1, {waiting: true});
  assert.deepEqual(p.pendingRows, []);
  assert.equal(p.pending, false);
});

test('queued and audible snapshots do not change when caller-owned note data is later edited', () => {
  const p = appliedInitial(), input = arrangement(1);
  input[1].effects = ['delay']; input[1].noteEvents = [{step: 1, duration: 2, pitch: 60}];
  const revision = p.request(input, 1, {waiting: true});
  input[1].effects.push('reverb'); input[1].noteEvents[0].pitch = 90;
  assert.deepEqual(p.tracks[1].effects, ['delay']);
  assert.equal(p.tracks[1].noteEvents[0].pitch, 60);
  const applied = structuredClone(p.tracks);
  p.apply(revision, applied, 1);
  applied[1].noteEvents[0].pitch = 20;
  assert.equal(p.audibleTracks[1].noteEvents[0].pitch, 60);
});
