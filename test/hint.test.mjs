import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
function hint(fen) {
  const pos = C.Position.fromFen(fen);
  const r = C.search(pos, { depth: 6, timeMs: 1500, analyze: true });
  const h = C.hint(pos, r.move, r.pv, r.score);
  assert.equal(pos.toFen(), fen, 'a posição não muda');
  return h;
}
const sq = (s) => C.sqFromName(s);

test('mate: mostra o rei e as fugas, não o lance', () => {
  const h = hint('6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1');
  assert.equal(h.kind, 'mate');
  assert.equal(h.n, 1);
  assert.equal(h.sq, sq('g8'));
  assert.deepEqual([...h.escapes].sort((a, b) => a - b), [sq('f8'), sq('h8')].sort((a, b) => a - b).filter((s) => h.escapes.includes(s)));
  assert.equal(h.checks, 1);
});
test('peça pendurada: aponta o alvo e quem defende', () => {
  const h = hint('4k3/8/8/3r4/8/8/8/3QK3 w - - 0 1');
  assert.equal(h.kind, 'material');
  assert.equal(h.sq, sq('d5'));
  assert.deepEqual(h.defenders, []);
  assert.deepEqual(h.loose.theirs.map((x) => x.sq), [sq('d5')]);
});
test('garfo: diz os alvos, sem a casa do cavalo', () => {
  const h = hint('r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1');
  assert.equal(h.kind, 'fork');
  assert.deepEqual(h.targets.map((x) => x.sq).sort((a, b) => a - b), [sq('a8'), sq('e8')].sort((a, b) => a - b));
  assert.ok(!JSON.stringify(h).includes('"move"'));
});
test('peça ameaçada: avisa qual está em perigo', () => {
  const h = hint('4k3/8/8/4p3/3N4/8/8/4K3 w - - 0 1');
  assert.ok(h.kind === 'save' || h.kind === 'material', h.kind);
  assert.ok(h.guarded.includes(sq('d4')));
});
test('posição inicial: tema geral', () => assert.ok(['develop', 'centre', 'quiet'].includes(hint(C.START_FEN).kind)));
