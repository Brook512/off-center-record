import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, BUILD_VERSION, CARDS, SPECIALIZATIONS } from './dist/game.js';
import { createNotes } from './dist/score.js';

function submitAvailable(game) {
  for (const instrument of game.ownedInstruments) {
    const card = game.hand.find((item) => item.instrument === instrument);
    if (card) game.playCard(card.id);
  }
  return game.submit();
}

function beforeSpecialization(seed = 94) {
  const game = new Game({ seed });
  for (const choice of ['keys', 'capacity']) {
    submitAvailable(game);
    game.chooseGrowth(choice);
  }
  submitAvailable(game);
  return game;
}

function specialize(id) {
  const game = beforeSpecialization();
  game.chooseGrowth(id);
  return game;
}

// Controlled hand fixtures retain every original instance and a full valid deck.
function arrange(game, keys) {
  const pool = [...game.hand, ...game.deck, ...game.discard];
  const chosen = keys.map((key) => pool.find((card) => card.key === key));
  assert.ok(chosen.every(Boolean));
  const remainder = pool.filter((card) => !chosen.includes(card));
  game.hand = [...chosen, ...remainder.splice(0, 5 - chosen.length)].map((card) => ({ ...card, held: false, discard: false }));
  game.deck = remainder.map((card) => ({ ...card, held: false, discard: false }));
  game.discard = [];
  game.tracks = game._emptyTracks();
  for (const card of chosen) game.playCard(card.id);
}

function bonus(game) {
  return game.preview().bonuses.find((item) => item.name.startsWith('专精·'));
}

function withoutSpecializationFields(game) {
  const saved = game.toJSON();
  delete saved.specialization;
  saved.history.forEach((snapshot) => { delete snapshot.specialization; });
  return saved;
}

test('specialization is a mutually exclusive third growth choice that lasts through section five', () => {
  assert.equal(new Game({ seed: 1 }).specialization, null);
  assert.deepEqual(SPECIALIZATIONS.map(({ id }) => id), ['space', 'sync']);
  for (const id of ['space', 'sync']) {
    const game = beforeSpecialization();
    assert.deepEqual(game.availableGrowth, SPECIALIZATIONS);
    assert.throws(() => game.chooseGrowth('continue'), /当前可用/);
    const selected = game.chooseGrowth(id);
    assert.equal(selected.specialization, id);
    assert.equal(selected.segment, 4);
    assert.equal(game.specialization, id);
    assert.equal(game.target, 900);
    assert.equal(game.slotCount, 3);
    assert.equal(game.ownedInstruments.length, 3);
    assert.equal(game.hand.length + game.deck.length + game.discard.length, 12);
    assert.throws(() => game.chooseGrowth(id === 'space' ? 'sync' : 'space'), /当前可用/);
    submitAvailable(game);
    assert.deepEqual(game.availableGrowth.map((choice) => choice.id), ['continue']);
    assert.throws(() => game.chooseGrowth(id === 'space' ? 'sync' : 'space'), /当前可用/);
    assert.equal(game.chooseGrowth('continue').specialization, id);
    submitAvailable(game);
    assert.equal(game.ended, true);
    assert.deepEqual(game.history.map((section) => section.specialization), [null, null, null, id, id]);
    assert.deepEqual(game.availableGrowth, []);
  }
});

test('space rewards real melody gaps, sync rewards offbeats, and neither adds a zero-score bonus', () => {
  for (const id of ['space', 'sync']) {
    const game = specialize(id);
    const definition = SPECIALIZATIONS.find((item) => item.id === id);
    arrange(game, ['bass-roots']);
    assert.equal(bonus(game), undefined);
    assert.equal(bonus(Game.fromJSON(game.serialize())), undefined);
    arrange(game, [id === 'space' ? 'keys-answer' : 'bass-offbeat']);
    const earned = bonus(game);
    assert.equal(earned.name, definition.bonusName);
    assert.equal(earned.score, 12);
    assert.match(earned.detail, /\d+\/\d+ 个伴奏起音/);
    assert.match(earned.detail, /100%/);
    assert.match(earned.detail, /最多 \+12/);
  }
});

test('both specialization scores match unique note-onset fractions across all phrases in sections four and five', () => {
  for (const id of ['space', 'sync']) {
    const game = specialize(id);
    for (const segment of [4, 5]) {
      for (const card of CARDS) {
        arrange(game, [card.key]);
        const starts = [...new Set(createNotes(game.tracks[1], segment).map((note) => note.step))];
        const melody = createNotes(game.tracks[0], segment);
        const matching = starts.filter((step) => id === 'sync' ? step % 4 !== 0 : !melody.some((note) => step >= note.step && step < note.step + note.duration));
        const expected = Math.round(12 * matching.length / starts.length);
        assert.equal(bonus(game)?.score ?? 0, expected, `${id}, section ${segment}, ${card.key}`);
        assert.ok(expected >= 0 && expected <= 12);
      }
      if (segment === 4) {
        game.submit();
        game.chooseGrowth('continue');
      }
    }
  }
  const game = specialize('sync');
  arrange(game, ['bass-offbeat']);
  assert.equal(bonus(game).score, 12);
  arrange(game, ['bass-offbeat', 'keys-stabs']);
  assert.equal(bonus(game).score, 12, 'simultaneous chord pitches and instruments do not multiply onsets');
  arrange(game, ['bass-roots', 'keys-stabs']);
  assert.equal(bonus(game).score, 10, '16 offbeat starts out of 20 unique starts earn round(12 × 0.8)');
});

test('selection never changes already submitted scores or replay snapshots', () => {
  const game = beforeSpecialization();
  const originalHistory = structuredClone(game.history);
  const originalScore = game.score;
  game.chooseGrowth('space');
  assert.deepEqual(game.history, originalHistory);
  assert.equal(game.score, originalScore);
  arrange(game, ['keys-answer']);
  const submitted = game.submit();
  assert.equal(game.preview().score, submitted.score);
  assert.equal(game.history[3].specialization, 'space');
  assert.equal(game.history[3].bonuses.find((item) => item.name === '专精·留白').score, 12);
  assert.deepEqual(game.history.slice(0, 3), originalHistory);
  const restored = Game.fromJSON(game.serialize());
  assert.deepEqual(restored.toJSON(), game.toJSON());
  restored.chooseGrowth('continue');
  arrange(restored, ['bass-roots']);
  restored.submit();
  assert.deepEqual(restored.history.slice(0, 4), game.history);
});

test('both choices roundtrip at every late editable, submitted and finished state', () => {
  for (const id of ['space', 'sync']) {
    const game = beforeSpecialization();
    assert.deepEqual(Game.fromJSON(game.serialize()).toJSON(), game.toJSON());
    game.chooseGrowth(id);
    for (const segment of [4, 5]) {
      assert.equal(game.segment, segment);
      arrange(game, [id === 'space' ? 'keys-answer' : 'keys-stabs']);
      const restored = Game.fromJSON(game.serialize());
      assert.deepEqual(restored.toJSON(), game.toJSON());
      assert.deepEqual(restored.submit(), game.submit());
      assert.deepEqual(Game.fromJSON(game.serialize()).toJSON(), game.toJSON());
      if (!game.ended) game.chooseGrowth('continue');
    }
  }
});

test('optional v1 migration preserves early, late and completed legacy scores without retroactive specialization', () => {
  assert.equal(BUILD_VERSION, 'rainy-playtest-1.0.0');
  const initial = new Game({ seed: 144 });
  assert.equal(Game.fromJSON(withoutSpecializationFields(initial)).specialization, null);
  const game = beforeSpecialization();
  const oldThird = Game.fromJSON(withoutSpecializationFields(game));
  assert.deepEqual(oldThird.history.map((part) => part.score), game.history.map((part) => part.score));
  assert.deepEqual(oldThird.availableGrowth.map((choice) => choice.id), ['space', 'sync']);
  game.chooseGrowth('space');
  game.specialization = null; // Fixture: an old run already passed the third transition.
  for (const segment of [4, 5]) {
    arrange(game, ['keys-answer']);
    const editable = Game.fromJSON(withoutSpecializationFields(game));
    assert.equal(editable.specialization, null);
    assert.equal(bonus(editable), undefined);
    const expected = game.submit();
    assert.deepEqual(editable.submit(), expected);
    const saved = withoutSpecializationFields(game);
    const restored = Game.fromJSON(saved);
    assert.equal(restored.score, saved.score);
    assert.deepEqual(restored.history.map((part) => part.score), saved.history.map((part) => part.score));
    assert.deepEqual(restored.history.map((part) => part.bonuses), saved.history.map((part) => part.bonuses));
    assert.ok(restored.history.every((part) => part.specialization === null));
    assert.deepEqual(Game.fromJSON(restored.serialize()).toJSON(), restored.toJSON());
    if (segment === 4) {
      assert.deepEqual(restored.availableGrowth.map((choice) => choice.id), ['continue']);
      assert.equal(restored.chooseGrowth('continue').specialization, null);
      game.chooseGrowth('continue');
    } else assert.equal(restored.ended, true);
  }
});

test('unknown, early and inconsistent specialization save data is rejected', () => {
  const early = new Game({ seed: 6 }).toJSON();
  for (const specialization of ['space', 'sync', 'unknown', 1, false, {}]) {
    assert.throws(() => Game.fromJSON({ ...early, specialization }), /存档无效.*专精/);
  }
  const game = specialize('space');
  arrange(game, ['keys-answer']);
  game.submit();
  game.chooseGrowth('continue');
  const original = game.toJSON();
  for (const mutate of [
    (data) => { data.specialization = 'unknown'; },
    (data) => { data.specialization = 'sync'; },
    (data) => { data.specialization = null; },
    (data) => { delete data.specialization; },
    (data) => { data.history[0].specialization = 'space'; },
    (data) => { data.history[2].specialization = 'space'; },
    (data) => { data.history[3].specialization = 'sync'; },
    (data) => { data.history[3].specialization = 'unknown'; },
    (data) => { delete data.history[3].specialization; },
    (data) => { data.history[3].score += 12; data.score += 12; },
  ]) {
    const data = structuredClone(original);
    mutate(data);
    assert.throws(() => Game.fromJSON(data), /存档无效/);
  }
});
