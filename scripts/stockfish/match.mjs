// Partidas entre dois motores, 0,5 s por lance. Uso: node scripts/stockfish/match.mjs <A> <B> 0 1 <jogos>
// A/B = caminho de uma pasta src (relativo a scripts/stockfish, ex.: ../../src) ou sf:<elo>. O placar é o de A.
import { Worker } from 'node:worker_threads';
import { engine } from './uci.mjs';
import '../../src/load-engine.js';
const C = globalThis.Chess, [A, B, first, step, total] = process.argv.slice(2), MS = 500;
const lines = ['e2e4 e7e5 g1f3 b8c6', 'd2d4 d7d5 c2c4 e7e6', 'e2e4 c7c5 g1f3 d7d6', 'd2d4 g8f6 c2c4 g7g6', 'e2e4 e7e6 d2d4 d7d5', 'c2c4 e7e5 b1c3 g8f6', 'e2e4 c7c6 d2d4 d7d5', 'g1f3 d7d5 g2g3 g8f6', 'd2d4 d7d5 g1f3 g8f6', 'e2e4 d7d6 d2d4 g8f6', 'e2e4 e7e5 f1c4 g8f6', 'd2d4 f7f5 g2g3 g8f6'];
async function player(spec) {
  if (spec.startsWith('sf:')) { const e = await engine({ Threads: 1, UCI_LimitStrength: true, UCI_Elo: +spec.slice(3) }); return { move: async (uci) => (await e.go(C.START_FEN, uci, 'movetime ' + MS)).best }; }
  const w = new Worker(new URL('./player.mjs', import.meta.url), { workerData: new URL(spec, import.meta.url).pathname });
  await new Promise((r) => w.once('message', r));
  return { move: (uci) => new Promise((r) => { w.once('message', r); w.postMessage({ uci, ms: MS }); }) };
}
for (let g = +first; g < +total; g += +step) {
  const a = await player(A), b = await player(B), white = g % 2 === 0;
  const uci = lines[Math.floor(g / 2) % lines.length].split(' '), p = C.Position.fromFen(C.START_FEN);
  for (const u of uci) p.make(p.legalMoves().find((m) => p.uci(m) === u));
  let st = p.status();
  while (!st.over && uci.length < 240) {
    const side = (p.turn === 0) === white ? a : b;
    const u = await side.move(uci); const m = p.legalMoves().find((x) => p.uci(x) === u); p.make(m); uci.push(u); st = p.status();
  }
  const s = st.over && st.type === 'checkmate' ? (st.winner === (white ? 0 : 1) ? 1 : 0) : 0.5;
  console.log(g, s, st.type || 'longa', uci.length);
}
process.exit(0);
