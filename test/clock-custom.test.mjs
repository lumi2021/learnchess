// Relógio e bot personalizado.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALL_BOTS as BOTS } from '../src/bots/index.ts';
import { clockText, parseControl, pressureOf } from '../src/layers/clock.ts';
import { buildCustom, newCustom, sanitize } from '../src/layers/custom.ts';

test('controle de tempo, texto e aperto', () => {
  assert.deepEqual(parseControl('3+2'), { base: 180_000, inc: 2000 });
  assert.equal(parseControl('off'), null);
  assert.equal(clockText(61_000), '1:01');
  assert.equal(clockText(5_450), '5.4');
  const control = parseControl('10+0');
  assert.equal(pressureOf(600_000, control), 0);
  assert.equal(pressureOf(0, control), 1);
});

test('bot personalizado: dados estragados caem no padrão', () => {
  const custom = sanitize({ name: 'x'.repeat(50), net: 'nada', traits: { calculation: { depth: 99, noise: 'a' } } });
  assert.equal(custom.name.length, 24);
  assert.equal(custom.net, 'base');
  assert.equal(custom.traits.calculation.depth, 10);
  assert.equal(custom.traits.calculation.noise, newCustom().traits.calculation.noise);
  const bot = buildCustom({ ...custom, look: 'bruno' }, BOTS);
  assert.equal(bot.id, 'custom');
  assert.equal(bot.portrait.sheet, 'portraits/placeholder.png');
  assert.equal(bot.traits.calculation.depth, 10);
});
