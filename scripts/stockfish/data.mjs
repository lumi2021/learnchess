// Gera posições calmas com a nota do Stockfish, para scripts/tune-eval.mjs. Uso: node scripts/stockfish/data.mjs <semente> <minutos>
import fs from 'node:fs';
import { engine } from './uci.mjs';
import '../../src/load-engine.js';
const C = globalThis.Chess;
let [seed, minutes] = process.argv.slice(2).map(Number);
const rand = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const sf = await engine({ Threads: 1, Hash: 32 });
const out = fs.createWriteStream(`data-${process.argv[2]}.txt`);
const end = Date.now() + minutes * 60000;
while (Date.now() < end) {
  const p = C.Position.fromFen(C.START_FEN), uci = []; sf.newgame();
  const random = 2 + Math.floor(rand() * 8), game = Math.floor(rand() * 1e9);
  for (let n = 0; n < 200 && !p.status().over && Date.now() < end; n++) {
    const legal = p.legalMoves(); let m = 0;
    if (n < random || rand() < 0.03) m = legal[Math.floor(rand() * legal.length)];
    else {
      const r = await sf.go(C.START_FEN, uci, 'depth 6', 3), top = r.pvs[0];
      if (!top) break;
      if (Math.abs(top.score) > 3000) break;
      const bm = legal.find((x) => p.uci(x) === top.move);
      if (!p.inCheck() && bm && !((bm >> 16) & C.CAP) && !((bm >> 12) & 15)) out.write(`${p.toFen()};${p.turn ? -top.score : top.score};${game}\n`);
      const w = r.pvs.map((v) => Math.exp((v.score - top.score) / 40)), sum = w.reduce((a, b) => a + b, 0);
      let t = rand() * sum, i = 0; while ((t -= w[i]) > 0) i++;
      m = legal.find((x) => p.uci(x) === r.pvs[i].move) ?? bm;
    }
    uci.push(p.uci(m)); p.make(m);
  }
}
out.end(); sf.quit();
