// Comportamento dos bots sobre o WASM. Rode antes: npm run wasm
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { seeded } from '../scripts/bots-arena.mjs';
import { botMove } from '../src/layers/play.ts';
import { bookOptions, newMind } from '../src/layers/behaviour.ts';

const engine = await enginePort();
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const sharp = { calculation: { depth: 4, noise: 0 }, temperament: { composure: 1 } };
const move = async (traits, fen, seed = 1, extra = {}) =>
  (await botMove(engine, { traits, ...extra }, newMind(), { fen, moves: [] }, [], seeded(seed))).move;
/* quantas vezes em 20 o lance sai */
const often = async (traits, fen, wanted) => {
  let n = 0;
  for (let s = 1; s <= 20; s++) if ((await move(traits, fen, s)) === wanted) n++;
  return n;
};
const FREE_QUEEN = '4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1';

test('sem defeitos, joga o que a engine manda', async () => assert.equal(await move(sharp, FREE_QUEEN), 'd1d5'));

test('quem não vê peça solta às vezes deixa a dama de graça passar', async () => {
  const blind = { ...sharp, blind: { hanging: 0.9 } };
  assert.ok((await often(blind, FREE_QUEEN, 'd1d5')) < 8);
});

test('xequeiro dá xeque à toa', async () => {
  const fen = '4k3/8/8/8/8/8/4P3/3QK3 w - - 0 1';
  const eager = { calculation: { depth: 2, noise: 0 }, habits: { checkHappy: 1 }, temperament: { composure: 1 } };
  const chosen = await move(eager, fen);
  assert.ok(parseInt((await engine.describe({ fen, moves: [] }, [chosen], false)).match(/check=(\d)/)[1]) === 1, chosen);
});

test('o livro manda enquanto há linha, e * cobre o resto', async () => {
  const book = { e4: { next: { c5: { next: { Nf3: {} } }, '*': { next: { d4: {} } } } } };
  assert.deepEqual(bookOptions(book, []).map((o) => o.san), ['e4']);
  assert.deepEqual(bookOptions(book, ['e4', 'c5']).map((o) => o.san), ['Nf3']);
  assert.deepEqual(bookOptions(book, ['e4', 'e6']).map((o) => o.san), ['d4']);
  assert.deepEqual(bookOptions(book, ['d4']), []);
  assert.equal(await move(sharp, START, 1, { book }), 'e2e4');
});

