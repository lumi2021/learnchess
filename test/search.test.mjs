import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
const at = (fen) => C.Position.fromFen(fen);
const bySan = (p, san) => p.legalMoves().find((m) => p.san(m).replace(/[+#]/g, '') === san);
const best = (fen, ms = 400) => { const p = at(fen); return p.san(C.search(p, { depth: 20, timeMs: ms }).move); };

test('troca estática: conta as recapturas e não altera o tabuleiro', () => {
  const p = at('4k3/8/3p4/4p3/8/5N2/8/4R1K1 w - - 0 1');
  const before = p.toFen();
  assert.equal(C.see(p, bySan(p, 'Nxe5')), 100 - 320 + 100);
  assert.equal(C.see(p, bySan(p, 'Rxe5')), 100 - 500 + 100);   // o cavalo retoma o peão
  assert.equal(p.toFen(), before);
});
test('acha mate em 1 e em 2', () => {
  assert.equal(best('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'), 'Rd8#');
  const p = at('r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1');
  assert.equal(p.san(C.search(p, { depth: 6, timeMs: 1000 }).move), 'Qxf7#');
  assert.ok(C.search(at('r5rk/5p1p/5R2/4B3/8/8/7P/7K w - - 0 1'), { depth: 8, timeMs: 3000, analyze: true }).score > C.MATE - 10);
});
test('avaliação é simétrica para as duas cores', () => {
  const a = at('r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7');
  const b = at('r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 0 7');
  assert.equal(C.evaluate(a), C.evaluate(b));
  assert.ok(Math.abs(C.evaluate(at(C.START_FEN))) < 60);
});
