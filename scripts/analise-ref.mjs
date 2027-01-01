// Gera a referência para medir a análise: partidas jogadas pelo Stockfish raso (com erros) e a nota
// do Stockfish forte em cada posição. Uso: STOCKFISH=/caminho node scripts/analise-ref.mjs [partidas]
import { writeFileSync } from 'node:fs';
import { stockfish } from './stockfish.mjs';
import { enginePort } from './engine-port.mjs';
import { scoreOf } from '../src/layers/analysis.ts';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const sf = await stockfish(), rules = await enginePort();
const status = async (moves) => (await rules.state({ fen: START, moves })).status;
let seed = 7;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

const games = [];
for (let g = 0; g < +(process.argv[2] ?? 12); g++) {
  sf.reset();
  const moves = [];
  while (moves.length < 70 && (await status(moves)) === 'playing') {
    const lines = await sf.search(moves, 5, 6);
    const temperature = random() < 0.08 ? 400 : 35;   // de vez em quando, um erro feio
    const weights = lines.map((l) => Math.exp((scoreOf(l) - scoreOf(lines[0])) / temperature));
    let x = random() * weights.reduce((a, b) => a + b), i = 0;
    while ((x -= weights[i]) > 0) i++;
    moves.push(lines[i].pv[0]);
  }
  sf.reset();
  const positions = [];
  for (let i = 0; i <= moves.length; i++) {
    const s = await status(moves.slice(0, i));
    if (s !== 'playing') positions.push({ score: s === 'checkmate' ? -30000 : 0 });
    else {
      const [first, second] = await sf.search(moves.slice(0, i), 16, 2);
      positions.push({ score: scoreOf(first), best: first.pv[0], second: second ? scoreOf(second) : null });
    }
  }
  games.push({ moves, positions });
  console.log('partida', g + 1, moves.length);
}
writeFileSync(new URL('analise-ref.json', import.meta.url), JSON.stringify(games));
sf.close();
