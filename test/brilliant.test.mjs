/* Detecção de lances brilhantes. Rode com: npm test */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import '../src/load-engine.js';

const C = globalThis.Chess;
const bare = (s) => s.replace(/[+#!?]/g, '');

function findMove(pos, san) {
  const m = pos.legalMoves().find((x) => bare(pos.san(x)) === bare(san));
  assert.ok(m, `lance ilegal no teste: ${san}`);
  return m;
}
/* posição antes do último lance de "line" */
function setup(line, fen = C.START_FEN) {
  const sans = line.split(' '), last = sans.pop();
  const pos = C.Position.fromFen(fen), moves = [];
  for (const san of sans) { const m = findMove(pos, san); moves.push(m); pos.make(m); }
  return { pos, moves, move: findMove(pos, last), fen };
}
/* julga o último lance como a revisão faz (profundidade fixa, para o resultado não depender da máquina) */
function judge(line, fen) {
  const { pos, moves, move } = setup(line, fen);
  const analyze = (ms) => C.runTask({ type: 'analyze', startFen: fen || C.START_FEN, moves: ms, depth: 8, timeMs: 60000 });
  const before = analyze(moves), after = analyze([...moves, move]);
  return C.Judge.classify({
    beforeScore: before.score, afterScore: -after.score, playedMove: move, bestMove: before.best,
    legalCount: pos.legalMoves().length, inBook: false, secondScore: null,
    sacrifice: C.Explain.sacrifice(pos, move), prevOppLoss: 0, isRecapture: false,
  }).cls;
}
const offered = (line, fen) => { const { pos, move } = setup(line, fen); return C.Explain.sacrifice(pos, move); };

const LEGAL = 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5';
const OPERA = 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5 Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7 Nxd7 Qb8';

test('mate de Légal: entregar a dama é brilhante', () => assert.equal(judge(LEGAL), 'brilliant'));
test('partida da Ópera: Qb8+ é brilhante mesmo com a partida já ganha', () => assert.equal(judge(OPERA), 'brilliant'));

test('sacrifício de qualidade conta', () => assert.ok(offered('Rxc6', '6k1/1p3ppp/2n5/8/8/8/5PPP/2R3K1 w - - 0 1') >= 150));
test('troca igual não é sacrifício', () => assert.equal(offered('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3'), 0));
test('deixar pendurada uma peça que dava para salvar é oferecê-la', () => assert.ok(offered('Kg2', '6k1/8/8/4p3/3N4/8/8/6K1 w - - 0 1') >= 150));
test('partida do século: 17...Be6 deixa a dama atacada e é brilhante', () => assert.equal(judge(
  'Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4 Bg5 Na4 Qa3 Nxc3 bxc3 Nxe4 Bxe7 Qb6 Bc4 Nxc3 Bc5 Rfe8+ Kf1 Be6'), 'brilliant'));
test('oferta que perde e é tentadora de aceitar: capcioso só se o motor não desaprovar demais', () => {
  const base = { beforeScore: 50, afterScore: -10, playedMove: 2, bestMove: 1, legalCount: 30, inBook: false, secondScore: null, sacrifice: 0, prevOppLoss: 0, isRecapture: false };
  assert.equal(C.Judge.classify({ ...base, trick: true }).cls, 'tricky');
  assert.equal(C.Judge.classify({ ...base, trick: false }).cls, 'inaccuracy');
  assert.equal(C.Judge.classify({ ...base, trick: true, afterScore: -600 }).cls, 'blunder');
});
test('capcioso: o cavalo de Légal é uma isca, e um recuo nunca conta', () => {
  const legal = setup(LEGAL);
  assert.equal(C.Judge.trick(legal.pos, legal.move).bait, true);
  const back = setup('e4 e5 Nf3 Nc6 Ng1');
  assert.equal(C.Judge.trick(back.pos, back.move), null);
});
