import test from 'node:test';
import assert from 'node:assert/strict';
import { ActivityClock } from './dist/activity-clock.js';

function harness(start = 0) {
  let time = start;
  return { clock: new ActivityClock(() => time), at: value => { time = value; } };
}

test('decision time starts at zero and advances only while active', () => {
  const { clock, at } = harness(100);
  assert.equal(clock.active, true);
  assert.equal(clock.now(), 0);
  at(125.5);
  assert.equal(clock.now(), 25.5);
  assert.equal(clock.set('menu', true), false);
  at(9125.5);
  assert.equal(clock.now(), 25.5);
  assert.equal(clock.set('menu', false), true);
  at(9200);
  assert.equal(clock.now(), 100);
});

test('overlapping menu, preview and background reasons block their entire union', () => {
  const { clock, at } = harness();
  at(100); clock.set('menu', true);
  at(200); clock.set('preview', true);
  at(500); assert.equal(clock.set('menu', false), false);
  at(600); clock.set('background', true);
  at(700); assert.equal(clock.set('preview', false), false);
  at(1000); assert.equal(clock.now(), 100);
  assert.equal(clock.set('background', false), true);
  at(1250);
  assert.equal(clock.now(), 350);
});

test('repeated open and close notifications do not restart or duplicate intervals', () => {
  const { clock, at } = harness();
  at(100); assert.equal(clock.set('menu', false), true);
  at(200); assert.equal(clock.set('menu', true), false);
  at(1000); assert.equal(clock.set('menu', true), false);
  at(2000); assert.equal(clock.set('preview', false), false);
  assert.equal(clock.now(), 200);
  at(3000); assert.equal(clock.set('menu', false), true);
  at(3100); assert.equal(clock.set('menu', false), true);
  at(3300);
  assert.equal(clock.now(), 500);
});

test('background changes cannot resume time while a menu remains open', () => {
  const { clock, at } = harness();
  at(1000); clock.set('menu', true);
  at(2000); clock.set('background', true);
  at(32000); assert.equal(clock.set('background', false), false);
  at(40000); assert.equal(clock.now(), 1000);
  clock.set('menu', false);
  at(42000);
  assert.equal(clock.now(), 3000);
});

test('decision deltas survive changing pause reasons without losing earlier activity', () => {
  const { clock, at } = harness();
  const segmentStart = clock.now();
  at(1000); const lastChoice = clock.now();
  at(1500); clock.set('menu', true);
  at(2000); clock.set('preview', true);
  clock.set('menu', false);
  at(22000); clock.set('preview', false);
  at(23000);
  assert.equal(clock.now() - lastChoice, 1500);
  assert.equal(clock.now() - segmentStart, 2500);
});

test('backwards source samples never produce negative time or count recovery twice', () => {
  const { clock, at } = harness(100);
  at(150); assert.equal(clock.now(), 50);
  at(75); assert.equal(clock.now(), 50);
  at(160); assert.equal(clock.now(), 60);
  clock.set('background', true);
  at(90); assert.equal(clock.now(), 60);
  at(150); clock.set('background', false);
  at(170); assert.equal(clock.now(), 70);
});

test('invalid source samples are ignored and later finite samples recover', () => {
  const { clock, at } = harness(Number.NaN);
  assert.equal(clock.now(), 0);
  at(500); assert.equal(clock.now(), 0);
  at(600); assert.equal(clock.now(), 100);
  at(Number.POSITIVE_INFINITY); assert.equal(clock.now(), 100);
  at(Number.NaN); assert.equal(clock.now(), 100);
  at(650); assert.equal(clock.now(), 150);
});

test('invalid reasons or flags cannot silently leave the clock blocked', () => {
  const { clock, at } = harness();
  assert.throws(() => new ActivityClock(1), TypeError);
  assert.throws(() => clock.set('menue', true), RangeError);
  assert.throws(() => clock.set('menu', 'false'), TypeError);
  at(100);
  assert.equal(clock.active, true);
  assert.equal(clock.now(), 100);
});
