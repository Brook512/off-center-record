import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from './dist/game.js';

test('demo consumes one shared capacity and seven rows remain visible', () => {
  const g = new Game({ seed: 1 });
  assert.equal(g.tracks.length, 7);
  assert.equal(g.used, 6);
  assert.equal(g.hand.length, 5);
  assert.throws(() => g.place(g.hand[4].id, 5), /容量/);
  g.remove(4);
  assert.equal(g.used, 4);
  assert.deepEqual(g.tracks[4].effects, ['delay']);
  g.place(g.hand[4].id, 4);
  assert.equal(g.used, 6);
});

test('phrase instance cannot duplicate, replace and withdraw do not draw or shuffle', () => {
  const g = new Game({ seed: 2 });
  const original = JSON.stringify(g.deck);
  const seed = g._seed;
  assert.throws(() => g.place(g.hand[0].id, 5), /另一条/);
  g.place(g.hand[4].id, 4);
  assert.equal(g.assignedRow(g.hand[3].id), -1);
  g.remove(4);
  assert.equal(g.hand.length, 5);
  assert.equal(JSON.stringify(g.deck), original);
  assert.equal(g._seed, seed);
});

test('effects transfer atomically and never duplicate capacity', () => {
  const g = new Game({ seed: 3 });
  g.toggleEffect('delay', 2);
  assert.equal(g.used, 6);
  assert.equal(g.tracks[4].effects.length, 0);
  assert.deepEqual(g.tracks[2].effects, ['delay']);
  assert.throws(() => g.toggleEffect('filter', 2), /容量/);
  assert.deepEqual(g.tracks[2].effects, ['delay']);
});

test('preview is deterministic, does not advance RNG or mutate the deck', () => {
  const g = new Game({ seed: 4 });
  const before = JSON.stringify(g);
  const a = g.preview();
  assert.deepEqual(g.preview(), a);
  assert.equal(JSON.stringify(g), before);
  assert.ok(a.bonuses.some((bonus) => bonus.name === '重音呼应'));
  assert.ok(a.bonuses.some((bonus) => bonus.name === '留白回应'));
});

test('submit locks once, retains unused cards and consumes only selected cards', () => {
  const g = new Game({ seed: 5 });
  const keeper = g.hand[4].id;
  g.toggleHold(keeper);
  const result = g.submit();
  const score = g.score;
  assert.equal(g.hand.length, 1);
  assert.equal(g.hand[0].id, keeper);
  assert.equal(g.discard.length, 4);
  assert.equal(result.total, score);
  assert.throws(() => g.submit(), /锁定/);
  assert.throws(() => g.place(keeper, 1), /锁定/);
  assert.equal(g.score, score);
  const deckBefore = g.deck.length;
  g.chooseGrowth('capacity');
  assert.equal(g.q, 7);
  assert.equal(g.segment, 2);
  assert.equal(g.hand.length, 5);
  assert.equal(g.hand[0].id, keeper);
  assert.equal(g.deck.length, deckBefore - 4);
  assert.equal(g.used, 0);
  assert.throws(() => g.chooseGrowth('capacity'), /只有/);
});

test('discard choice waits for submission; incompatible instruments are rejected', () => {
  const g = new Game({ seed: 6 });
  const candidate = g.hand[4].id;
  g.toggleDiscard(candidate);
  assert.equal(g.discard.length, 0);
  assert.equal(g.hand.length, 5);
  assert.throws(() => g.setInstrument('bass', 3), /不能演奏/);
  assert.equal(g.tracks[3].instrument, 'guitar');
  g.setInstrument('synth', 3);
  assert.equal(g.tracks[3].instrument, 'synth');
  g.submit();
  assert.equal(g.discard.length, 5);
  assert.equal(g.hand.length, 0);
});

test('four sections finish exactly once even after target reached early', () => {
  const g = new Game({ seed: 7 });
  g.target = 1;
  for (let section = 1; section <= 4; section++) {
    if (section > 1) {
      g.chooseGrowth('capacity');
      g.hand.forEach((card, i) => g.place(card.id, i + 1));
    }
    g.submit();
    assert.equal(g.ended, section === 4);
  }
  assert.equal(g.history.length, 4);
  assert.equal(g.segment, 4);
  assert.throws(() => g.submit(), /已完成/);
  assert.throws(() => g.chooseGrowth('card'), /只有/);
});

test('growth card joins draw pile rather than directly occupying a track', () => {
  const g = new Game({ seed: 8 });
  const total = g.hand.length + g.deck.length + g.discard.length;
  g.submit();
  g.chooseGrowth('card');
  assert.equal(g.hand.length + g.deck.length + g.discard.length, total + 1);
  assert.equal(g.used, 0);
  assert.equal(new Set([...g.hand, ...g.deck, ...g.discard].map((c) => c.id)).size, total + 1);
});

test('same instrument and same beat only earn one accent event', () => {
  const g = new Game({ seed: 9 });
  const before = g.preview().bonuses.find((bonus) => bonus.name === '重音呼应').score;
  g.q = 8;
  const duplicate = { ...g.hand[1], id: 'test-bass-copy' };
  g.hand.push(duplicate);
  g.place(duplicate.id, 5);
  assert.equal(g.preview().bonuses.find((bonus) => bonus.name === '重音呼应').score, before);
});

test('real sparse note gaps earn more echo events than dense phrase', () => {
  const g = new Game({ seed: 10 });
  const before = g.preview().bonuses.find((bonus) => bonus.name === '留白回应').score;
  g.place(g.hand[4].id, 4);
  const after = g.preview().bonuses.find((bonus) => bonus.name === '留白回应').score;
  assert.ok(before > after);
});

test('pending effect chains are checked before refilling empty row', () => {
  const g = new Game({ seed: 11 });
  g.remove(4);
  g.place(g.hand[4].id, 5);
  assert.equal(g.used, 5);
  assert.throws(() => g.place(g.hand[3].id, 4), /容量/);
  assert.equal(g.tracks[4].active, false);
  assert.equal(g.assignedRow(g.hand[3].id), -1);
});
