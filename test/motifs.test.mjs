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
