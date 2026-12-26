/* Personas dos bots. Rode com: npm test */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { byWinChance, dress } from '../src/bots/persona.ts';
import { EVIL_EN } from '../src/bots/gothbot/evil.en.ts';
import { EVIL_PT } from '../src/bots/gothbot/evil.pt.ts';
import { LINES_EN } from '../src/bots/gothbot/lines.en.ts';
import { LINES_PT } from '../src/bots/gothbot/lines.pt.ts';

const leaves = (node, path = []) => Array.isArray(node) ? [[path.join('.'), node.length]] : Object.entries(node).flatMap(([k, v]) => leaves(v, [...path, k]));

test('troca pela chance de vitória, com folga no meio', () => {
  const choose = byWinChance({ below: 'evil' });
  const at = (winChance, current) => choose({ winChance }, current);
  assert.equal(at(40, null), 'evil');
  assert.equal(at(60, 'evil'), null);
  assert.equal(at(51, 'evil'), 'evil');
  assert.equal(at(49, null), null);
  assert.equal(at(null, 'evil'), 'evil');
});
test('a persona troca só o que declara', () => {
  const bot = { look: { bg: 'a', skin: 's' }, lines: 'normais', personas: { x: { look: { bg: 'b' } } } };
  assert.deepEqual(dress(bot, 'x'), { look: { bg: 'b', skin: 's' }, lines: 'normais' });
  assert.equal(dress(bot, null).look.bg, 'a');
});
test('Goth.exe: os dois lados e as duas línguas cobrem os mesmos momentos', () => {
  const expected = leaves(LINES_PT).map(([k]) => k).sort();
  for (const tree of [LINES_EN, EVIL_PT, EVIL_EN]) assert.deepEqual(leaves(tree).map(([k]) => k).sort(), expected);
  assert.deepEqual(leaves(LINES_EN), leaves(LINES_PT));
  assert.deepEqual(leaves(EVIL_EN), leaves(EVIL_PT));
});
