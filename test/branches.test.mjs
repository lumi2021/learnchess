// Contra-ataques: todos são legais, explicados nas duas línguas, e o "o que o lance faz" sai do tabuleiro.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { piecesAfter } from '../src/app/position.ts';
import { effects } from '../src/layers/branches.ts';
import { bare } from '../src/layers/openings.ts';
import { COUNTERS } from '../src/training/lessons.ts';

test('cada contra-ataque é legal e tem o porquê', async () => {
  const engine = await enginePort(), fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  for (const [key, list] of COUNTERS) {
    const moves = [];
    for (const san of key.split(' ')) moves.push((await engine.legal({ fen, moves })).find((m) => bare(m.san) === san).uci);
    const legal = (await engine.legal({ fen, moves })).map((m) => bare(m.san));
    for (const { san, why } of list) {
      assert.ok(legal.includes(san), `${key} -> ${san}`);
      assert.ok(why.pt?.length > 20 && why.en?.length > 20, `${key} -> ${san}`);
    }
  }
});

test('o que o lance faz', () => {
  /* Na5 contra a Italiana ataca o bispo de c4 */
  const moves = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'];
  const found = effects('c6a5', piecesAfter(moves), piecesAfter([...moves, 'c6a5']));
  assert.deepEqual(found.hits.map((p) => p.square), ['c4']);
  assert.deepEqual(effects('g8f6', piecesAfter(moves), piecesAfter([...moves, 'g8f6'])).hits.map((p) => p.square), ['e4']);
});
