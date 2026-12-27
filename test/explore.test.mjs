import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
const play = (sans) => {
  const p = C.Position.fromFen(C.START_FEN);
  for (const s of sans.split(' ')) p.make(p.legalMoves().find((m) => p.san(m).replace(/[+#]/g, '') === s));
  return p;
};
const opts = { depth: 4, timeMs: 2000 };

test('na vez do adversário, devolve lances legais que incomodam, com explicação', () => {
  const p = play('e4 e5 Nf3 Nc6 Bc4');
  const fen = p.toFen();
  const list = C.explore(p, 0, opts);
  assert.equal(p.toFen(), fen);
  assert.ok(list.length >= 1 && list.length <= 4);
  for (const o of list) {
    assert.ok(p.legalMoves().includes(o.move));
    assert.equal(o.line[0], o.san);
  }
});

test('na sua vez, mostra como salvar a peça atacada', () => {
  const p = play('e4 e5 Nf3 Nc6 Bc4 Na5');
  p.make(p.legalMoves().find((m) => p.san(m) === 'd3'));
  p.make(p.legalMoves().find((m) => p.san(m) === 'Nxc4'));
  const list = C.explore(p, 0, opts);
  assert.equal(list[0].san, 'dxc4');
  assert.ok(list[0].tags.some((t) => t.kind === 'capture'));
});
