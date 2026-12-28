import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
function motifs(fen, san, prev) {
  const p = C.Position.fromFen(fen);
  const m = p.legalMoves().find((x) => p.san(x).replace(/[+#]/g, '') === san);
  assert.ok(m, san);
  const out = C.motifs(p, m, prev);
  assert.equal(p.toFen(), fen, 'a posição não muda');
  return out;
}

test('garfo de cavalo', () => assert.ok(motifs('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', 'Nc7').includes('fork')));
test('cravada no rei', () => assert.ok(motifs('4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1', 'Bb5').includes('pin')));
test('xeque descoberto', () => assert.ok(motifs('4k3/8/8/8/8/8/4N3/4R1K1 w - - 0 1', 'Nc3').includes('discovered')));
test('sacrifício', () => assert.ok(motifs('rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1', 'Bxf7').includes('sacrifice')));
test('lance quieto não é nada disso', () => assert.deepEqual(motifs(C.START_FEN, 'e4'), []));
test('troca de damas', () => {
  const prev = { m: C.enc(3, C.sqFromName('d5'), 0, C.CAP), cap: C.Q };
  assert.ok(motifs('4k3/8/4p3/3Q4/8/8/8/4K3 b - - 0 1', 'exd5', prev).includes('queenTrade'));
});

/* com o motor: só sobrevive o que funciona de verdade */
function confirmed(fen, san) {
  const p = C.Position.fromFen(fen);
  const m = p.legalMoves().find((x) => p.san(x).replace(/[+#]/g, '') === san);
  assert.ok(m, san);
  const suspects = C.motifs(p, m);
  const out = C.confirmMotifs(p, m, suspects);
  assert.equal(p.toFen(), fen, 'a posição não muda');
  return { suspects, out };
}
test('motor confirma um garfo que ganha material', () => assert.ok(confirmed('r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1', 'Nc7').out.includes('fork')));
test('motor descarta um garfo que deixa a dama pendurada em outro lugar', () => {
  const bad = confirmed('q3k3/8/8/1r3r2/8/8/2N5/Q3K3 w - - 0 1', 'Nd4');
  assert.ok(bad.suspects.includes('fork') && !bad.out.includes('fork'), bad.suspects.join() + ' / ' + bad.out.join());
});
test('motor confirma um sacrifício correto', () => {
  const r = confirmed('3r2k1/5ppp/8/8/8/4Q3/5PPP/4R1K1 w - - 0 1', 'Qe8');
  assert.ok(r.suspects.includes('sacrifice'), r.suspects.join());
  assert.ok(r.out.includes('sacrifice'));
});
test('entregar a dama à toa não é sacrifício', () => {
  const r = confirmed('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2', 'Qh4');
  assert.ok(r.suspects.includes('sacrifice') === false || !r.out.includes('sacrifice'));
  const s = confirmed('rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', 'Qh4');
  assert.ok(s.suspects.includes('sacrifice') && !s.out.includes('sacrifice'));
});
test('garfo falho: ataca duas peças mas o cavalo cai', () => {
  const r = confirmed('r3k3/1r6/8/3N4/8/8/8/4K3 w - - 0 1', 'Nc7');
  assert.ok(r.out.includes('badFork') && !r.out.includes('fork'), r.suspects.join() + ' / ' + r.out.join());
});
test('xeque falho: a dama se entrega à toa', () => {
  const bad = confirmed('4k3/4r3/8/8/8/8/3Q4/6K1 w - - 0 1', 'Qd7');
  assert.ok(bad.out.includes('badCheck'), bad.suspects.join() + ' / ' + bad.out.join());
});
