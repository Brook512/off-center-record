import test from 'node:test';
import assert from 'node:assert/strict';
import { createFullPreview, PREVIEW_INSTRUMENTS } from './dist/preview-data.js';
import { buildTrackTexture, NOTE_COLUMNS, MAX_TRACKS } from './dist/shader.js';
import { CARDS, INSTRUMENTS } from './dist/content.js';

const texel = (encoded, row, step) => [...encoded.pixels.slice((row * NOTE_COLUMNS + step * 4) * 4,
  (row * NOTE_COLUMNS + step * 4) * 4 + 4)];

test('full-preview fixture is independent of live content and of subsequent preview sessions', () => {
  const first = createFullPreview();
  first.instruments[0].name = 'modified';
  first.tracks[1].noteEvents[0].pitch = 0;
  first.hand[0].tags.push('modified');
  const second = createFullPreview();
  assert.equal(INSTRUMENTS.length, 3);
  assert.equal(CARDS.length, 12);
  assert.equal(second.instruments[0].name, '鼓组');
  assert.ok(second.tracks[1].noteEvents[0].pitch > 0);
  assert.ok(!second.hand[0].tags.includes('modified'));
  assert.ok(!CARDS.find(card => card.key === first.hand[0].key).tags.includes('modified'));
});

test('full preview has six unique connected instruments, seven nonempty lanes and a coherent twelve-card state', () => {
  const preview = createFullPreview();
  assert.equal(preview.tracks.length, 7);
  assert.equal(preview.tracks[0].role, 'melody');
  assert.deepEqual(new Set(preview.tracks.slice(1).map(track => track.instrument)), new Set(PREVIEW_INSTRUMENTS.map(item => item.id)));
  assert.ok(preview.tracks.every(track => track.active && track.noteEvents.length > 0));
  assert.equal(preview.hand.length + preview.deckCount + preview.discardCount + preview.tracks.length - 1, 12);
  assert.equal(preview.segment, preview.historyCount + 1);
  assert.equal(new Set(preview.tracks.slice(1).map(track => JSON.stringify(track.noteEvents))).size, 6);
  for (const track of preview.tracks) for (const note of track.noteEvents) {
    assert.ok(note.step >= 0 && note.step + note.duration <= 64);
    assert.ok(note.velocity > 0 && note.velocity <= 1);
  }
});

test('instrument colors stay attached when a card occupies a different row', () => {
  const drums = { active: true, instrument: 'drums', role: 'drums' };
  const bass = { active: true, instrument: 'bass', role: 'bass' };
  const a = buildTrackTexture([drums, bass]);
  const b = buildTrackTexture([bass, drums]);
  assert.deepEqual([...a.trackMeta.slice(0, 3)], [...b.trackMeta.slice(4, 7)]);
  assert.deepEqual([...a.trackMeta.slice(4, 7)], [...b.trackMeta.slice(0, 3)]);
  assert.notDeepEqual([...a.trackMeta.slice(0, 3)], [...a.trackMeta.slice(4, 7)]);
  const custom = buildTrackTexture([{ ...drums, color: '#f00' }]);
  assert.deepEqual([...custom.trackMeta.slice(0, 4)], [1, 0, 0, 1]);
});

test('explicit note events replace generated phrases, and empty/inactive tracks stay silent visually', () => {
  const note = { step: 4, duration: 2, pitch: 60 };
  const encoded = buildTrackTexture([
    { active: true, role: 'keys', noteEvents: [note] },
    { active: true, role: 'drums', noteEvents: [] },
    { active: false, role: 'keys', noteEvents: [note] },
  ]);
  assert.equal(texel(encoded, 0, 0)[3], 0);
  assert.equal(texel(encoded, 0, 4)[3], 255);
  assert.equal(texel(encoded, 0, 6)[3], 0);
  assert.ok(encoded.pixels.slice(NOTE_COLUMNS * 4, NOTE_COLUMNS * 4 * 3).every(value => value === 0));
  assert.equal(encoded.trackMeta[11], 0);
});

test('held notes do not acquire grid-step breaks, adjacent attacks retain distinct onset markers, and short hits remain short', () => {
  const encoded = buildTrackTexture([{ active: true, role: 'keys', pattern: 1, noteEvents: [
    { step: 0, duration: 4, pitch: 60 }, { step: 4, duration: 4, pitch: 60 },
    { step: 10, duration: .5, pitch: 72 },
  ] }]);
  assert.equal(texel(encoded, 0, 0)[1], 255);
  assert.equal(texel(encoded, 0, 1)[1], 0);
  assert.equal(texel(encoded, 0, 3.75)[3], 255);
  assert.equal(texel(encoded, 0, 4)[1], 255);
  assert.equal(texel(encoded, 0, 7.75)[3], 255);
  assert.equal(texel(encoded, 0, 8)[3], 0);
  assert.equal(texel(encoded, 0, 10.25)[3], 255);
  assert.equal(texel(encoded, 0, 10.5)[3], 0);
});

test('malformed notes cannot spill into another lane, and delayed echoes never overwrite its original notes', () => {
  const encoded = buildTrackTexture([{ active: true, role: 'keys', pattern: 1, effects: ['delay'], noteEvents: [
    { step: 0, duration: 1, pitch: 60 }, { step: 3, duration: 1, pitch: 72 },
    { step: 63.75, duration: 20, pitch: 60 },
    { step: Number.NaN, duration: 1, pitch: 60 }, { step: 5, duration: -1, pitch: 60 },
  ] }]);
  assert.equal(texel(encoded, 0, 3)[3], 255);
  assert.equal(texel(encoded, 0, 6)[3], 75);
  assert.equal(texel(encoded, 0, 63.75)[3], 255);
  assert.ok(encoded.pixels.slice(NOTE_COLUMNS * 4).every(value => value === 0));
  assert.equal(encoded.pixels.length, NOTE_COLUMNS * MAX_TRACKS * 4);
});
