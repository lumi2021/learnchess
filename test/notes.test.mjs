// Toda posição do livro tem explicação, e os lances sugeridos para quebrar a ideia existem.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { reach } from '../src/layers/explain.ts';
import { bare, OPENINGS } from '../src/layers/openings.ts';
import { NOTES } from '../src/openings/lessons.ts';

/* linhas oficiais; as não oficiais são explicadas pelo texto da resposta */
const nodes = new Set(OPENINGS.flatMap((o) => o.lines.flatMap((l) => l.map((_, i) => l.slice(0, i + 1).join(' ')))));

test('cada posição do livro tem o porquê e como quebrar, nas duas línguas', () => {
  assert.deepEqual([...nodes].filter((k) => !NOTES.has(k)), []);
  assert.deepEqual([...NOTES.keys()].filter((k) => !nodes.has(k)), []);
  for (const [key, n] of NOTES) for (const text of [n.why.pt, n.why.en, n.counter.pt, n.counter.en]) assert.ok(text?.length > 8, key);
});

test('os lances de resposta são legais', async () => {
  const engine = await enginePort();
  const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  for (const [key, note] of NOTES) {
    const moves = [];
    for (const san of key.split(' ')) moves.push((await engine.legal({ fen, moves })).find((m) => bare(m.san) === san).uci);
    const legal = (await engine.legal({ fen, moves })).map((m) => bare(m.san));
    for (const reply of note.replies) assert.ok(legal.includes(reply), `${key} -> ${reply}`);
  }
});

test('o que a peça ataca, protege e controla', () => {
  const pieces = [{ square: 'f3', type: 'n', color: 'w' }, { square: 'e5', type: 'p', color: 'b' }, { square: 'd2', type: 'p', color: 'w' }, { square: 'e1', type: 'k', color: 'w' }];
  const found = reach('g1f3', pieces);
  assert.deepEqual(found.attacks, ['e5']);
  assert.deepEqual(found.defends, ['d2']);
  assert.deepEqual(found.centre.sort(), ['d4', 'e5']);
});
