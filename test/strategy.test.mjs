import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
/* a linha é dada em SAN; o lado analisado é quem joga na posição */
function read(fen, sans, score = 0) {
  const pos = C.Position.fromFen(fen), probe = C.Position.fromFen(fen), side = pos.turn;
  const pv = sans.split(' ').filter(Boolean).map((san) => {
    const m = probe.legalMoves().find((x) => probe.san(x).replace(/[+#]/g, '') === san);
    assert.ok(m, 'lance ' + san);
    probe.make(m);
    return m;
  });
  const out = C.strategy(pos, pv, side, score);
  assert.equal(pos.toFen(), C.Position.fromFen(fen).toFen(), 'a posição volta como estava');
  return { ...out, kinds: out.ideas.map((i) => i.kind) };
}

test('estratégia: desenvolvimento e roque na abertura', () => {
  const r = read('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', 'Nf3 Nc6 Bc4 Bc5 O-O Nf6');
  assert.ok(r.kinds.includes('develop'));
  assert.deepEqual(r.moves, ['Nf3', 'Bc4', 'O-O']);
});

test('estratégia: ataque ao rei', () => {
  const r = read('r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - - 0 6', 'Ng5 h6 Nxf7 Rxf7 Bxf7 Kxf7');
  assert.ok(r.kinds.includes('kingAttack'), r.kinds.join());
});

test('estratégia: peça pendurada vira ameaça imediata', () => {
  const r = read('rnb1kbnr/pppp1ppp/8/4p1q1/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq - 0 3', 'Bxg5');
  assert.ok(r.kinds.includes('threat'), r.kinds.join());
});

test('estratégia: sem tema, diz que é posicional', () => {
  assert.deepEqual(read('4k3/8/8/8/8/8/8/4K3 w - - 0 40', 'Kd2').kinds, ['quiet']);
});
