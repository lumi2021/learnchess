// Contra-ataques: todos são legais, explicados nas duas línguas, e o "o que o lance faz" sai do tabuleiro.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { piecesAfter } from '../src/app/position.ts';
import { effects } from '../src/layers/branches.ts';
import { ALL, bare, openingById, repliesAt } from '../src/layers/openings.ts';
import { REPLY_WHY } from '../src/openings/lessons.ts';

test('cada linha não oficial é legal e tem o porquê nas duas línguas', async () => {
  const engine = await enginePort(), fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  for (const o of ALL) {
    assert.ok(o.name.pt && o.name.en, o.id);
    if (o.official) continue;
    const moves = [];
    for (const san of o.seq) {
      const found = (await engine.legal({ fen, moves })).find((m) => bare(m.san) === san);
      assert.ok(found, `${o.id}: ${san}`);
      moves.push(found.uci);
    }
    const why = REPLY_WHY.get(o.id);
    assert.ok(why?.pt.length > 20 && why.en.length > 20, o.id);
  }
});

test('todo porquê de resposta aponta para um id ou uma posição do livro', () => {
  for (const key of REPLY_WHY.keys()) {
    const sans = key.split(' ');
    assert.ok(openingById(key) || repliesAt(sans.slice(0, -1)).some((r) => r.san === sans.at(-1)), key);
  }
});

test('o que o lance faz', () => {
  /* Na5 contra a Italiana ataca o bispo de c4 */
  const moves = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'];
  const found = effects('c6a5', piecesAfter(moves), piecesAfter([...moves, 'c6a5']));
  assert.deepEqual(found.hits.map((p) => p.square), ['c4']);
  assert.deepEqual(effects('g8f6', piecesAfter(moves), piecesAfter([...moves, 'g8f6'])).hits.map((p) => p.square), ['e4']);
});
