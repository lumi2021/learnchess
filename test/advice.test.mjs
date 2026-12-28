import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
const at = (s) => (s.charCodeAt(0) - 97) + (Number(s[1]) - 1) * 8;
const pos = (fen) => C.Position.fromFen(fen);

test('avisa da peça atacada, sem mexer na posição', () => {
  const p = pos('rnbqkbnr/ppp1pppp/8/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2');
  const fen = p.toFen();
  const w = C.Advice.warnings(pos('r1bqkbnr/pppp1ppp/2n5/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4'));
  assert.ok(w.some((x) => x.kind === 'attacked' && x.sq === at('e5')));
  C.Advice.warnings(p);
  assert.equal(p.toFen(), fen);
});

test('avisa do garfo que está por vir', () => {
  // o cavalo preto em d4 salta para c2 e pega rei e torre
  const fork = C.Advice.comingFork(pos('4k3/8/8/8/3n4/8/8/R3K3 w - - 0 1'));
  assert.ok(fork);
  assert.deepEqual([fork.sq, fork.sq2].sort((a, b) => a - b), [at('a1'), at('e1')]);
});

test('peça solta aparece; peça defendida não', () => {
  const w = C.Advice.warnings(pos('6k1/pp6/8/1B6/8/8/3N4/4K3 w - - 0 20'));
  assert.ok(w.some((x) => x.kind === 'loose' && x.sq === at('b5')));
  assert.ok(!w.some((x) => x.sq === at('d2')));
});

test('contra o fianqueto, devolve um método e nunca um lance', () => {
  const p = pos('rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/2N1BP2/PPPQ2PP/R3KBNR w KQ - 1 7');
  const fen = p.toFen();
  const c = C.Advice.counter(p, { depth: 5, timeMs: 1000 });
  assert.equal(p.toFen(), fen);
  assert.ok(c, 'há algo a explicar');
  assert.ok(c.method && c.idea.kind);
  assert.equal(c.move, undefined);
});

test('peças soltas de cada lado, só as sem defensor e ao alcance, sem mexer na posição', () => {
  /* cavalo preto em a5 sem defensor; no começo da partida nada conta */
  const p = pos('r1bqkbnr/pppp1ppp/8/n3p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 8');
  const fen = p.toFen();
  assert.ok(C.Advice.loose(p, 1).some((x) => x.sq === at('a5') && x.piece === C.N));
  assert.ok(!C.Advice.loose(p, 0).some((x) => x.sq === at('f3')));
  assert.equal(p.toFen(), fen);
  assert.deepEqual(C.Advice.loose(C.Position.fromFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'), 0), []);
});
