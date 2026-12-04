import test from 'node:test';
import assert from 'node:assert/strict';
import { MenuArt } from './dist/menus.js';
import { Game, CARDS, INSTRUMENTS } from './dist/game.js';

const roll = card => `<svg data-test-pattern="${card.pattern}" viewBox="0 0 168 68"></svg>`;

test('growth cards only select; one explicit confirmation commits the selected direction', () => {
  const game = new Game({seed: 17});
  game.awaitingGrowth = true;
  const before = JSON.stringify(game);
  const waiting = MenuArt.growth({game});
  assert.equal((waiting.match(/data-select-growth=/g) || []).length, 2);
  assert.match(waiting, /class="growth-confirm" data-growth="" disabled/);
  const selected = MenuArt.growth({game, selectedGrowth:'keys'});
  assert.match(selected, /data-select-growth="keys" aria-pressed="true"/);
  assert.match(selected, /class="growth-confirm" data-growth="keys"\s+aria-label="确认选择/);
  assert.equal(JSON.stringify(game), before, 'presenting or selecting growth must not consume the choice');
});

test('specialization renders two different diagrams and keeps the precise scoring descriptions', () => {
  const game = new Game({seed: 2});
  game.segment = 3;
  game.awaitingGrowth = true;
  const html = MenuArt.growth({game, selectedGrowth:'sync'});
  assert.match(html, /data-select-growth="space"/);
  assert.match(html, /data-select-growth="sync" aria-pressed="true"/);
  assert.match(html, /主旋律空隙/);
  assert.match(html, /非正拍/);
  const diagrams = [...html.matchAll(/<svg class="growth-roll"[\s\S]*?<\/svg>/g)].map(match => match[0]);
  assert.equal(diagrams.length, 2);
  assert.notEqual(diagrams[0], diagrams[1]);
});

test('a continue reward is clearly a completed recording, with one next-section action', () => {
  const game = new Game({seed: 9});
  game.segment = 4;
  game.awaitingGrowth = true;
  game.specialization = 'space';
  const html = MenuArt.growth({game});
  assert.match(html, /id="modal-title">录制完成/);
  assert.match(html, /data-growth="continue"/);
  assert.doesNotMatch(html, /data-select-growth|二选一|growth-confirm/);
  assert.match(html, /下一段/);
});

test('equipment catalogue has four independent auditions, readable names, and no play-card actions', () => {
  const cards = CARDS.filter(card => card.instrument === 'drums');
  const before = JSON.stringify(cards);
  const html = MenuArt.equipment({item:INSTRUMENTS[0],owned:true,cards,pianoRoll:roll,auditionKey:'drums-sync',auditionPlaying:true});
  assert.equal((html.match(/data-audition=/g) || []).length, 4);
  for(const card of cards) assert.ok(html.includes(`<b class="phrase-name">${card.name}</b>`));
  assert.match(html, /data-audition="drums-sync" aria-label="暂停后拍夜行" aria-pressed="true"/);
  assert.match(html, /id="phrase-listener-name">后拍夜行/);
  assert.match(html, /id="phrase-listener-toggle" data-action="audition-toggle"/);
  assert.doesNotMatch(html, /data-card=|data-hold=|data-discard=/);
  assert.equal(JSON.stringify(cards),before);
});

test('an empty or unknown audition selection is safe and never produces an invalid card action', () => {
  const cards = CARDS.filter(card => card.instrument === 'keys');
  const html = MenuArt.equipment({item:INSTRUMENTS[2],owned:false,cards,pianoRoll:roll,auditionKey:'missing'});
  assert.match(html, /id="phrase-listener-name">窗边长和弦/);
  const empty = MenuArt.equipment({item:INSTRUMENTS[2],owned:false,cards:[],pianoRoll:roll});
  assert.match(empty, /id="phrase-listener-toggle"[^>]+disabled/);
  assert.doesNotMatch(empty, /data-audition=/);
});

test('help can restart the practical guide without starting a new run', () => {
  const html = MenuArt.help();
  assert.match(html, /data-action="restart-guide"/);
  assert.match(html, /重新开始实机引导/);
  assert.match(html, /第三段后选择留白或切分专精/);
  assert.doesNotMatch(html, /data-action="new"/);
});
