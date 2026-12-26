import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
const at = (fen) => C.Position.fromFen(fen);
const move = (pos, san) => pos.legalMoves().find((m) => pos.san(m).replace(/[+#]/g, '') === san);
const value = (name, fen, san) => { const pos = at(fen); return C.Plan.PLANS[name](pos, move(pos, san)); };

test('fianqueto: prepara, instala e não larga o bispo', () => {
  assert.ok(value('fianchetto', C.START_FEN, 'g3') > 0);
  assert.equal(value('fianchetto', 'rnbqkbnr/pppp1ppp/8/4p3/8/6P1/PPPPPP1P/RNBQKBNR w KQkq - 0 2', 'Bg2'), 1);
  assert.ok(value('fianchetto', 'r1bqkbnr/pppp1ppp/2n5/4p3/8/6P1/PPPPPPBP/RNBQK1NR w KQkq - 2 3', 'Bxc6') <= 0);
});
test('estrutura: não gosta de dobrar peões', () => {
  assert.ok(value('structure', '4k3/8/8/8/8/2n5/1PPP4/4K3 w - - 0 1', 'dxc3') < 0);
});
test('o sorteio do plano é o mesmo durante a partida', () => {
  const plans = { fianchetto: { cp: 30, often: 0.5 } }, opening = 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6'.split(' ');
  assert.deepEqual(C.Plan.active(plans, opening), C.Plan.active(plans, [...opening, 'O-O', 'Be7']));
  let on = 0;
  for (let i = 0; i < 1000; i++) on += C.Plan.active(plans, ['e4', 'g' + i]).fianchetto ? 1 : 0;
  assert.ok(on > 400 && on < 600, String(on));
});
