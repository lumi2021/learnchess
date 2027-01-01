// Compara a análise da nossa engine com a referência do Stockfish (scripts/analise-ref.mjs).
// Uso: node scripts/analise-bench.mjs [rede.nnue] [profundidade] [engine.wasm]
// SF=12 mede o próprio Stockfish nessa profundidade no lugar da nossa engine: é o teto das métricas.
import { readFileSync } from 'node:fs';
import { instantiate } from '../src/engine/wasm.ts';
import { parseInfo, parseLegal, parseState, positionCommand } from '../src/engine/protocol.ts';
import { classify, scoreOf, winPct } from '../src/layers/analysis.ts';
import { parseMoves } from '../src/layers/play.ts';
import { stockfish } from './stockfish.mjs';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('public/weights/manifest.json', root)));
const [net = new URL('public/weights/' + manifest.net, root), depth = '10', wasm = new URL('src/engine/engine.wasm', root)] = process.argv.slice(2);
const engine = await instantiate(readFileSync(wasm));
if (!engine.loadNet(readFileSync(net))) throw new Error('rede inválida');
const games = JSON.parse(readFileSync(new URL('analise-ref.json', import.meta.url)));
const sf = await stockfish();
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const at = (moves, command) => { engine.command(positionCommand({ fen: START, moves })); return engine.command(command); };

let spent = 0;
async function ours(moves) {
  const state = parseState(at(moves, 'state'));
  if (state.status !== 'playing') return { score: state.status === 'checkmate' ? -30000 : 0 };
  const start = performance.now();
  if (process.env.SF) {
    const [a, b] = await sf.search(moves, +process.env.SF, 2);
    spent += performance.now() - start;
    return { score: scoreOf(a), best: a.pv[0], second: b ? scoreOf(b) : null };
  }
  let last;
  engine.command(positionCommand({ fen: START, moves }));
  for (let d = 1; d <= +depth; d++) last = parseInfo(engine.command(`go depth ${d} multipv 2`)) ?? last;
  spent += performance.now() - start;
  const [first, second] = last.lines;
  return { score: scoreOf(first), best: first.pv[0], second: second ? scoreOf(second) : null };
}

const rows = [], accuracy = [];
for (const { moves, positions } of games) {
  engine.command('ucinewgame');
  sf.reset();
  const mine = [];
  for (let i = 0; i <= moves.length; i++) mine.push(await ours(moves.slice(0, i)));
  const previous = [0, 0], side = [[[], []], [[], []]];
  for (let i = 0; i < moves.length; i++) {
    const past = moves.slice(0, i), uci = moves[i];
    const played = parseMoves(at(past, `describe 0 ${uci}`))[0];
    const common = { legal: parseLegal(at(past, 'legal')).length, sacrifice: played.old ? 0 : Math.max(0, played.loss - played.takes), recapture: i > 0 && uci.slice(2, 4) === moves[i - 1].slice(2, 4) };
    const [o, r] = [mine, positions].map((list, k) => {
      const judged = classify({ ...common, before: list[i].score, after: -list[i + 1].score, second: list[i].second, best: uci === list[i].best, previousLoss: previous[k] });
      previous[k] = judged.loss;
      side[k][i % 2].push(judged.accuracy);
      return judged;
    });
    let cost = 0;   // o que a sugestão da nossa engine perde, na opinião do Stockfish
    if (mine[i].best !== positions[i].best) {
      const [alt] = await sf.search(past, 16, 1, mine[i].best);
      cost = Math.max(0, winPct(positions[i].score) - winPct(scoreOf(alt)));
    }
    rows.push({ same: mine[i].best === positions[i].best, cost, diff: Math.abs(winPct(mine[i].score) - winPct(positions[i].score)), ours: o.cls, ref: r.cls });
  }
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  for (const color of [0, 1]) accuracy.push(Math.abs(mean(side[0][color]) - mean(side[1][color])));
}
sf.close();

const n = rows.length, percent = (k) => (100 * k / n).toFixed(1) + '%', mean = (f) => (rows.reduce((a, x) => a + f(x), 0) / n).toFixed(2);
console.log(`${n} posições, profundidade ${depth}, ${(spent / n).toFixed(0)} ms por posição`);
console.log(`mesmo melhor lance ${percent(rows.filter((x) => x.same).length)} | custo médio ${mean((x) => x.cost)} | perde >10: ${percent(rows.filter((x) => x.cost > 10).length)}`);
console.log(`diferença de avaliação ${mean((x) => x.diff)} | mesma nota ${percent(rows.filter((x) => x.ours === x.ref).length)}`);
console.log(`diferença de precisão por jogador: média ${(accuracy.reduce((a, b) => a + b) / accuracy.length).toFixed(2)}, máxima ${Math.max(...accuracy).toFixed(2)}`);
for (const [name, list] of [['imprecisão ou pior', ['inaccuracy', 'mistake', 'miss', 'blunder']], ['erro grave', ['mistake', 'miss', 'blunder']], ['capivarada', ['blunder']]]) {
  const ref = rows.filter((x) => list.includes(x.ref)), mineMarked = rows.filter((x) => list.includes(x.ours));
  const both = ref.filter((x) => list.includes(x.ours)).length;
  console.log(`${name}: pegamos ${both}/${ref.length}, confirmados ${both}/${mineMarked.length}`);
}
