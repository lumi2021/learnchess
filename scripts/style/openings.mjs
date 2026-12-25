/* Repertório real de um jogador, tirado das partidas dele.
   node scripts/style/openings.mjs partidas.pgn Sobrenome > src/bots/<id>/openings.ts */
import { games } from './pgn.mjs';

const [file, surname] = process.argv.slice(2);
const all = games(file, surname);
const lines = [];
for (const side of [0, 1]) {
  const mine = all.filter((g) => g.side === side), plies = side ? 10 : 9, count = new Map();
  for (const g of mine) if (g.sans.length >= plies) { const k = g.sans.slice(0, plies).join(' '); count.set(k, (count.get(k) ?? 0) + 1); }
  /* lances iniciais: frequência verdadeira; depois, as linhas mais repetidas */
  const first = new Map();
  for (const g of mine) { const k = g.sans.slice(0, side ? 2 : 1).join(' '); first.set(k, (first.get(k) ?? 0) + 1); }
  const top = [...count].sort((a, b) => b[1] - a[1]).slice(0, 45);
  for (const [k, n] of [...first].sort((a, b) => b[1] - a[1])) if (n >= mine.length * .02) {
    const inside = top.filter(([l]) => l.startsWith(k + ' ')).reduce((s, x) => s + x[1], 0);
    if (n > inside) lines.push({ moves: k, weight: n - inside, side });
  }
  for (const [moves, weight] of top) if (weight >= 2) lines.push({ moves, weight, side });
}
console.log('/* gerado por scripts/style/openings.mjs a partir de ' + all.length + ' partidas reais */');
console.log('export default [\n' + lines.map((l) => `  { moves: '${l.moves}', weight: ${l.weight}, side: ${l.side} },`).join('\n') + '\n] satisfies ChessNS.BotProfile[\'openings\'];');
