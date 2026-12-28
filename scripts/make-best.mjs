/* Gera src/app/best.json: posições em que um lance é claramente o melhor, conferidas pelo Stockfish.
   Uso: STOCKFISH=/usr/games/stockfish node scripts/make-best.mjs [minutos] [semente] [arquivo de saída] */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { engine } from './stockfish/uci.mjs';
import '../src/load-engine.js';

const C = globalThis.Chess, E = C.Explain, J = C.Judge;
const FILE = process.argv[4] || new URL('../src/app/best.json', import.meta.url);
const minutes = Number(process.argv[2] || 10);
let seed = Number(process.argv[3] || 1);
const rand = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const list = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : [];
const seen = new Set(list.map((p) => p.fen));
const save = () => writeFileSync(FILE, '[\n' + list.map((p) => ' ' + JSON.stringify(p)).join(',\n') + '\n]\n');
const GAP = 15;   // pontos de chance de vitória entre o melhor e o segundo

const sf = await engine({ Threads: 1, Hash: 64 });
/* só serve se houver UM lance claramente melhor e a posição ainda estiver em disputa */
async function check(pos, depth) {
  const r = await sf.go(pos.toFen(), [], 'depth ' + depth, 2), [a, b] = r.pvs;
  if (!a || !b || Math.abs(a.score) > 700 || J.winPct(a.score) - J.winPct(b.score) < GAP) return null;
  return a;
}
function sanLine(fen, first, pv) {
  const p = C.Position.fromFen(fen), out = [];
  for (const u of [first, ...pv]) { const m = p.legalMoves().find((x) => p.uci(x) === u); if (!m) break; out.push(p.san(m)); p.make(m); }
  return out;
}
/* linha principal do Stockfish */
async function pvOf(fen) {
  const uci = [], p = C.Position.fromFen(fen);
  for (let i = 0; i < 5 && !p.status().over; i++) {
    const r = await sf.go(fen, uci, 'depth 14'), m = p.legalMoves().find((x) => p.uci(x) === r.best);
    if (!m) break;
    uci.push(r.best); p.make(m);
  }
  return sanLine(fen, uci[0], uci.slice(1));
}

const end = Date.now() + minutes * 60000;
while (Date.now() < end) {
  const pos = C.Position.fromFen(C.START_FEN); sf.newgame();
  let found = 0, prev = 0;
  for (let n = 0; n < 100 && !pos.status().over && found < 2 && Date.now() < end; n++) {
    const r = await sf.go(pos.toFen(), [], 'depth 5', 4), top = r.pvs[0];
    if (!top || Math.abs(top.score) > 900) break;
    const legal = pos.legalMoves();
    /* jogo "de clube": escolhe entre os 4 melhores, às vezes erra de vez */
    const w = r.pvs.map((v) => Math.exp((v.score - top.score) / 90)), sum = w.reduce((a, b) => a + b, 0);
    let t = rand() * sum, i = 0; while ((t -= w[i]) > 0) i++;
    let m = legal.find((x) => pos.uci(x) === r.pvs[i].move);
    if (rand() < 0.08) m = C.Human.lapse(pos, { maxLoss: 300 }) || legal[Math.floor(rand() * legal.length)];
    if (n >= 10 && !pos.inCheck() && await check(pos, 9)) {
      const fen = pos.toFen(), a = await check(pos, 18);
      const best = a && legal.find((x) => pos.uci(x) === a.move);
      /* retomadas óbvias ficam de fora */
      const obvious = best && ((best >> 16) & C.CAP) && ((prev >> 16) & C.CAP) && ((best >> 6) & 63) === ((prev >> 6) & 63);
      if (best && !obvious && !seen.has(fen)) {
        const line = await pvOf(fen);
        if (line[0] === pos.san(best)) {
          list.push({ fen, line, score: a.score, ...(E.sacrifice(pos, best) >= 100 ? { brilliant: 1 } : {}) });
          seen.add(fen); found++; save();
        }
      }
    }
    pos.make(m); prev = m;
  }
}
sf.quit();
console.log(list.length, 'posições');
