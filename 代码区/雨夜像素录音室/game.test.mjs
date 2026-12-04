import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, CARDS, INSTRUMENTS, SEGMENTS, SONG } from './dist/game.js';
import { createNotes } from './dist/score.js';

const card = (game, instrument) => game.hand.find((item) => item.instrument === instrument);
const allCards = (game) => [...game.hand, ...game.deck, ...game.discard];
function playAvailable(game, max = game.slotCount) {
  for (const instrument of game.ownedInstruments) {
    if (game.used >= max) break;
    const available = card(game, instrument);
    if (available) game.playCard(available.id);
  }
}
function next(game, growth) {
  playAvailable(game);
  game.submit();
  if (!game.ended) game.chooseGrowth(growth || game.availableGrowth[0].id);
}
// Controlled draws for scoring fixtures: preserve all instance IDs and card counts.
function deal(game, keys) {
  const pool = allCards(game);
  const chosen = keys.map((key) => pool.find((item) => item.key === key));
  assert.ok(chosen.every(Boolean));
  const remainder = pool.filter((item) => !chosen.includes(item));
  game.hand = [...chosen, ...remainder.splice(0, 5 - chosen.length)].map((item) => ({ ...item, held: false, discard: false }));
  game.deck = remainder.map((item) => ({ ...item, held: false, discard: false }));
  game.discard = [];
  game.tracks = game._emptyTracks();
}

test('exactly twelve unique cards: four genuinely different note patterns per instrument', () => {
  assert.equal(CARDS.length, 12);
  assert.equal(INSTRUMENTS.length, 3);
  assert.equal(new Set(CARDS.map((item) => item.key)).size, 12);
  assert.equal(new Set(CARDS.map((item) => item.name)).size, 12);
  for (const instrument of INSTRUMENTS) {
    const cards = CARDS.filter((item) => item.instrument === instrument.id);
    assert.deepEqual(cards.map((item) => item.pattern), [0, 1, 2, 3]);
    for (let segment = 1; segment <= 5; segment++) {
      const fingerprints = cards.map((item) => JSON.stringify(createNotes(item, segment)));
      assert.equal(new Set(fingerprints).size, 4, `${instrument.id}, section ${segment}`);
    }
  }
  assert.equal(SEGMENTS.length, 5);
  assert.equal(SONG.sections, 5);
  assert.equal(new Set(SEGMENTS.map((item) => JSON.stringify(createNotes({ role: 'melody' }, item.id)))).size, 5);
});

test('new runs have two accompaniment slots, no keys cards and both starter instruments in hand', () => {
  for (let seed = 0; seed < 100; seed++) {
    const game = new Game({ seed });
    assert.equal(game.tracks.length, 3);
    assert.equal(game.slotCount, 2);
    assert.equal(game.used, 0);
    assert.equal(game.hand.length, 5);
    assert.equal(allCards(game).length, 8);
    assert.ok(card(game, 'drums') && card(game, 'bass'));
    assert.ok(allCards(game).every((item) => item.instrument !== 'keys'));
  }
});

test('click adds automatically; another phrase of the same instrument replaces without consuming cards', () => {
  const game = new Game({ seed: 22 });
  const pool = game.hand.filter((item) => item.instrument === 'drums');
  const candidates = pool.length >= 2 ? pool : game.hand.filter((item) => item.instrument === 'bass');
  const beforeDeck = JSON.stringify(game.deck);
  assert.equal(game.playCard(candidates[0].id).row, 1);
  const replacement = game.playCard(candidates[1].id);
  assert.equal(replacement.row, 1);
  assert.equal(replacement.replaced.id, candidates[0].id);
  assert.equal(game.assignedRow(candidates[0].id), -1);
  assert.equal(game.used, 1);
  assert.equal(game.hand.length, 5);
  assert.equal(JSON.stringify(game.deck), beforeDeck);
  const other = game.hand.find((item) => item.instrument !== candidates[0].instrument);
  assert.equal(game.playCard(other.id).row, 2);
  assert.throws(() => game.remove(0), /伴奏轨道/);
  assert.throws(() => game.remove(3), /伴奏轨道/);
  game.remove(1);
  assert.equal(game.used, 1);
});

test('full slots request explicit replacement atomically; no duplicate instrument tracks', () => {
  const game = new Game({ seed: 3 });
  next(game, 'keys');
  deal(game, ['drums-steady', 'bass-roots', 'keys-chords']);
  game.playCard(card(game, 'drums').id);
  game.playCard(card(game, 'bass').id);
  const before = game.serialize();
  assert.deepEqual(game.playCard(card(game, 'keys').id), { needsReplacement: true, rows: [1, 2] });
  assert.equal(game.serialize(), before);
  const result = game.playCard(card(game, 'keys').id, 2);
  assert.equal(result.replaced.instrument, 'bass');
  assert.equal(game.tracks[2].instrument, 'keys');
  assert.equal(game.used, 2);
  assert.throws(() => game.playCard(card(game, 'bass').id, 3), /轨道/);
});

test('growth choices are equipment or a third slot in either order; acquisition guarantees a keys draw', () => {
  for (const first of ['keys', 'capacity']) {
    const game = new Game({ seed: 1 });
    game.playCard(game.hand[0].id);
    game.hand.slice(1).forEach((item) => game.toggleHold(item.id));
    game.submit();
    assert.deepEqual(game.availableGrowth.map((item) => item.id), ['keys', 'capacity']);
    game.chooseGrowth(first);
    assert.equal(game.hand.length, 5);
    assert.equal(game.slotCount, first === 'capacity' ? 3 : 2);
    assert.equal(game.tracks.length, game.slotCount + 1);
    if (first === 'keys') assert.ok(card(game, 'keys'));
    else assert.ok(allCards(game).every((item) => item.instrument !== 'keys'));
    playAvailable(game);
    game.submit();
    const second = first === 'keys' ? 'capacity' : 'keys';
    assert.deepEqual(game.availableGrowth.map((item) => item.id), [second]);
    game.chooseGrowth(second);
    assert.deepEqual(game.ownedInstruments, ['drums', 'bass', 'keys']);
    assert.equal(game.slotCount, 3);
    assert.equal(allCards(game).length, 12);
    if (second === 'keys') assert.ok(card(game, 'keys'));
    assert.equal(game.hand.length, 5);
  }
});

test('submit rejects empty and repeat submissions, snapshots tracks, and defers marked discard', () => {
  const game = new Game({ seed: 7 });
  assert.throws(() => game.submit(), /至少/);
  const [used, kept, discarded] = game.hand;
  game.toggleHold(kept.id);
  game.toggleDiscard(discarded.id);
  assert.ok(game.hand.some((item) => item.id === discarded.id));
  game.playCard(used.id);
  assert.throws(() => game.toggleHold(used.id), /已编配/);
  const result = game.submit();
  assert.equal(result.total, game.score);
  assert.equal(game.history.length, 1);
  assert.ok(game.discard.some((item) => item.id === used.id));
  assert.ok(game.discard.some((item) => item.id === discarded.id));
  assert.ok(game.hand.some((item) => item.id === kept.id && item.held));
  assert.throws(() => game.submit(), /本段已提交/);
  assert.throws(() => game.playCard(kept.id), /本段已提交/);
  assert.throws(() => game.remove(1), /本段已提交/);
  assert.deepEqual(game.preview().score, result.score);
  const snapshot = JSON.stringify(game.history[0]);
  game.chooseGrowth('capacity');
  game.playCard(game.hand[0].id);
  assert.equal(JSON.stringify(game.history[0]), snapshot);
});

test('a run ends exactly after five submissions and has no sixth growth or edit', () => {
  const game = new Game({ seed: 35 });
  assert.equal(game.target, 900);
  for (let section = 1; section <= 5; section++) {
    assert.equal(game.segment, section);
    playAvailable(game);
    const result = game.submit();
    assert.equal(result.ended, section === 5);
    if (section <= 2) game.chooseGrowth(game.availableGrowth[0].id);
    else if (section === 3) {
      assert.deepEqual(game.availableGrowth.map((item) => item.id), ['space', 'sync']);
      game.chooseGrowth('space');
    } else if (section < 5) {
      assert.deepEqual(game.availableGrowth.map((item) => item.id), ['continue']);
      game.chooseGrowth('continue');
    }
  }
  assert.equal(game.history.length, 5);
  assert.equal(game.segment, 5);
  assert.equal(game.ended, true);
  assert.equal(game.awaitingGrowth, false);
  assert.deepEqual(game.availableGrowth, []);
  assert.throws(() => game.submit(), /五段作品已完成/);
  assert.throws(() => game.remove(1), /五段作品已完成/);
  assert.throws(() => game.chooseGrowth('continue'), /当前可用/);
});

test('finishing below the challenge target still retains all five sections for complete playback', () => {
  const game = new Game({ seed: 38 });
  let final;
  while (!game.ended) {
    game.playCard(game.hand[0].id);
    final = game.submit();
    if (!game.ended) game.chooseGrowth(game.availableGrowth[0].id);
  }
  assert.ok(game.score < game.target);
  assert.equal(final.won, false);
  assert.equal(final.ended, true);
  assert.equal(game.history.length, 5);
  assert.ok(game.history.every((section) => section.tracks[0].role === 'melody' && section.tracks.some((track) => track.cardId)));
  assert.equal(Game.fromJSON(game.serialize()).history.length, 5);
});

test('same seed and choices reproduce every draw and score; preview has no side effects', () => {
  const a = new Game({ seed: 101 }), b = new Game({ seed: 101 });
  for (let section = 1; section <= 5; section++) {
    assert.deepEqual(a.toJSON(), b.toJSON());
    playAvailable(a); playAvailable(b);
    const before = a.serialize();
    assert.deepEqual(a.preview(), a.preview());
    assert.equal(a.serialize(), before);
    assert.deepEqual(a.submit(), b.submit());
    if (!a.ended) {
      const growth = a.availableGrowth[0].id;
      assert.deepEqual(a.chooseGrowth(growth), b.chooseGrowth(growth));
    }
  }
  assert.deepEqual(a.toJSON(), b.toJSON());
});

test('saving and restoring at every editable, submitted and final state preserves future draws', () => {
  let game = new Game({ seed: 401 });
  for (let section = 1; section <= 5; section++) {
    playAvailable(game);
    const restored = Game.fromJSON(game.serialize());
    assert.deepEqual(restored.toJSON(), game.toJSON());
    assert.deepEqual(restored.submit(), game.submit());
    const submitted = Game.fromJSON(game.toJSON());
    assert.deepEqual(submitted.toJSON(), game.toJSON());
    assert.deepEqual(submitted.preview(), game.preview());
    if (!game.ended) {
      const growth = game.availableGrowth[0].id;
      assert.deepEqual(submitted.chooseGrowth(growth), game.chooseGrowth(growth));
      assert.deepEqual(submitted.toJSON(), game.toJSON());
      game = submitted;
    }
  }
});

test('incompatible and inconsistent saves are rejected; display content is normalized from definitions', () => {
  const original = new Game({ seed: 2 }).toJSON();
  for (const mutate of [
    (data) => { data.version = 99; },
    (data) => { data.hand[0].key = 'keys-chords'; },
    (data) => { data.hand[0].id = data.hand[1].id; },
    (data) => { data.slotCount = 3; },
    (data) => { data.ended = true; },
    (data) => { data.score = 9999; },
    (data) => { data.hand.pop(); },
  ]) {
    const data = structuredClone(original);
    mutate(data);
    assert.throws(() => Game.fromJSON(data), /存档无效/);
  }
  const renamed = structuredClone(original);
  renamed.hand[0].name = '<img src=x onerror=alert(1)>';
  assert.equal(Game.fromJSON(renamed).hand[0].name, original.hand[0].name);
});

test('musical bonuses use actual note relations; dense notes do not automatically beat aligned roots', () => {
  const game = new Game({ seed: 1 });
  deal(game, ['drums-steady', 'bass-roots', 'bass-offbeat']);
  game.playCard(card(game, 'drums').id);
  game.playCard(game.hand.find((item) => item.key === 'bass-roots').id);
  const aligned = game.preview();
  assert.equal(aligned.bonuses.find((item) => item.name === '重音呼应').score, 36);
  game.playCard(game.hand.find((item) => item.key === 'bass-offbeat').id);
  const offbeat = game.preview();
  assert.equal(offbeat.bonuses.find((item) => item.name === '重音呼应'), undefined);
  assert.equal(offbeat.bonuses.find((item) => item.name === '切分接力').score, 24);
  assert.ok(aligned.score > offbeat.score);
  game.remove(1);
  assert.equal(game.preview().base, aligned.base);
});

test('long keys chords and answering keys earn distinct musical bonuses', () => {
  const game = new Game({ seed: 4 });
  next(game, 'keys');
  deal(game, ['keys-chords', 'keys-answer']);
  game.playCard(game.hand.find((item) => item.key === 'keys-chords').id);
  const sustained = game.preview();
  assert.ok(sustained.bonuses.some((item) => item.name === '和声空间' && item.score === 16));
  game.playCard(game.hand.find((item) => item.key === 'keys-answer').id);
  const answer = game.preview();
  assert.equal(answer.bonuses.find((item) => item.name === '和声空间'), undefined);
  assert.ok(answer.bonuses.some((item) => item.name === '留白回应'));
});

test('the target is attainable using no more than two simultaneous accompaniment tracks', () => {
  const game = new Game({ seed: 12 });
  while (!game.ended) {
    deal(game, ['drums-steady', 'bass-roots']);
    game.playCard(card(game, 'drums').id);
    game.playCard(card(game, 'bass').id);
    assert.equal(game.used, 2);
    game.submit();
    if (!game.ended) game.chooseGrowth(game.availableGrowth[0].id);
  }
  assert.ok(game.score >= game.target, `${game.score} < ${game.target}`);
});
