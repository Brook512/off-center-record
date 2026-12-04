// Reproduce the internal rule simulation. This is NOT a human playtest,
// audio listening evaluation, fun score, or estimate of real-player win rate.
// Run from any cwd: node <absolute-path>/balance-simulation.mjs
import { Game } from '../../dist/game.js';
import { SONG, BUILD_VERSION } from '../../dist/content.js';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SEED_COUNT = 250;
const policies = ['deterministic-combination', 'fill-first', 'greedy-immediate'];

function legalCombinations(game) {
  const groups = game.ownedInstruments.map(id => [null, ...game.hand.filter(card => card.instrument === id)]);
  const combinations = [];
  function walk(index, cards) {
    if (index === groups.length) {
      if (cards.length && cards.length <= game.slotCount) combinations.push(cards);
      return;
    }
    for (const card of groups[index]) walk(index + 1, card ? [...cards, card] : cards);
  }
  walk(0, []);
  return combinations;
}

function selectCards(game, policy) {
  if (policy === 'fill-first') {
    const firstOfEachInstrument = new Map();
    for (const card of game.hand) {
      if (!firstOfEachInstrument.has(card.instrument)) firstOfEachInstrument.set(card.instrument, card);
    }
    return [...firstOfEachInstrument.values()].slice(0, game.slotCount);
  }
  const combinations = legalCombinations(game);
  if (policy === 'deterministic-combination') {
    // Includes legal under-filled arrangements. This is a deterministic
    // baseline, not a uniform random player or simulated human behaviour.
    return combinations[(game.seed * 7 + game.segment * 23) % combinations.length];
  }
  let best = null;
  for (const cards of combinations) {
    const candidate = Game.fromJSON(game.toJSON());
    for (const card of cards) candidate.playCard(card.id);
    const score = candidate.preview().score;
    if (!best || score > best.score) best = { cards, score };
  }
  return best.cards;
}

const results = [];
for (const policy of policies) {
  const runs = [];
  for (let seed = 1; seed <= SEED_COUNT; seed++) {
    const game = new Game({ seed });
    while (!game.ended) {
      for (const card of selectCards(game, policy)) game.playCard(card.id);
      game.submit();
      if (game.awaitingGrowth) {
        const choices = game.availableGrowth;
        const growth = ['keys', 'capacity', 'space'].map(id => choices.find(choice => choice.id === id)).find(Boolean) || choices[0];
        game.chooseGrowth(growth.id);
      }
    }
    runs.push({ seed, score: game.score, target: game.target, won: game.score >= game.target });
  }
  const scores = runs.map(run => run.score), wins = runs.filter(run => run.won).length;
  results.push({ policy, runCount: runs.length, wins, winRate: wins / runs.length,
    mean: Math.round(scores.reduce((sum, score) => sum + score, 0) / runs.length),
    min: Math.min(...scores), max: Math.max(...scores), runs });
}

const sourceHashes = {};
for (const name of ['game.js', 'content.js', 'score.js']) {
  const bytes = await readFile(new URL('../../dist/' + name, import.meta.url));
  sourceHashes[name] = createHash('sha256').update(bytes).digest('hex');
}
const report = {
  schema: 'rainy-night/rule-simulation/v1', date: '2026-12-03',
  evidenceType: '代码规则模拟，非玩家游玩，非音频听感评测',
  buildVersion: BUILD_VERSION, songId: SONG.id, sourceHashes,
  assumptions: {
    seeds: { first: 1, last: SEED_COUNT },
    growthPriority: ['keys', 'capacity', 'space'],
    holdOrDiscardUsed: false,
    audioListening: false,
    greedyLookahead: 'immediate section score only; no cross-section planning',
  },
  interpretation: '填轨优先策略无需试听、比较即时评分或理解搭配即可在此样本中大多达标；反映900分基础门槛较宽松，不证明真人胜率或音乐好听。',
  results,
};
const output = new URL('./balance-simulation.json', import.meta.url);
await writeFile(output, JSON.stringify(report, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({ output: fileURLToPath(output), evidenceType: report.evidenceType,
  results: results.map(({ runs, ...summary }) => summary) }, null, 2));
