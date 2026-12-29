import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
const move = (p, san) => {
  const m = p.legalMoves().find((x) => p.san(x).replace(/[+#]/g, '') === san);
  assert.ok(m, san);
  return m;
};
const themes = (fen, san) => {
  const p = C.Position.fromFen(fen), out = C.Themes.find(p, move(p, san)).map((t) => t.theme);
  assert.equal(p.toFen(), fen, 'a posição não muda');
  return out;
};

test('garfo', () => assert.ok(themes('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', 'Nc7').includes('fork')));
test('espeto de bispo no rei', () => assert.ok(themes('6r1/8/4k3/8/8/8/8/5B1K w - - 0 1', 'Bc4').includes('skewer')));
test('mate na última fileira', () => assert.ok(themes('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', 'Ra8').includes('backRank')));
test('peça solta', () => assert.ok(themes('4k3/8/8/3r4/8/8/8/3RK3 w - - 0 1', 'Rxd5').includes('hanging')));
test('lance quieto não tem tema', () => assert.deepEqual(themes(C.START_FEN, 'e4'), []));
test('a linha confirma o garfo que ganha material', () => {
  const p = C.Position.fromFen('r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1');
  const line = [];
  for (const san of ['Nc7', 'Kd7', 'Nxa8']) { const m = move(p, san); line.push(m); p.make(m); }
  line.forEach(() => p.unmake());
  assert.equal(C.Themes.inLine(p, line)?.theme, 'fork');
});
test('armar: lance que prepara um garfo vale pontos', () => {
  const p = C.Position.fromFen('r3k3/8/8/8/1N6/8/8/4K3 w - - 0 1');
  const s = C.Themes.setups(p);
  assert.ok(s(move(p, 'Nd5')) > 0);
  assert.equal(s(move(p, 'Kd1')), 0);
});
