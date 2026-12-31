// Baixa partidas públicas do Chess.com e junta num PGN por jogador. Precisa só do Node 18 ou mais novo.
//   node baixar-partidas.mjs GothamChess MagnusCarlsen Hikaru
// Opções: --max=3000 (as mais recentes)   --ritmos=rapid,blitz
import { writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const option = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const max = +option('max', 3000), speeds = option('ritmos', 'rapid,blitz').split(',');
const users = args.filter((a) => !a.startsWith('--'));
if (!users.length) { console.log('uso: node baixar-partidas.mjs usuario [usuario...]'); process.exit(1); }

/* um pedido por vez; se o site pedir calma (429), espera e tenta de novo */
async function get(url) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'learnchess (github.com/lumi2021/learnchess)' } });
    if (res.ok) return res.json();
    if (res.status !== 429 || attempt > 5) throw new Error(`${res.status} em ${url}`);
    await new Promise((r) => setTimeout(r, attempt * 5000));
  }
}

for (const user of users) {
  const { archives } = await get(`https://api.chess.com/pub/player/${user.toLowerCase()}/games/archives`);
  const found = [];
  for (const month of archives.reverse()) {
    const { games } = await get(month);
    for (const g of games.reverse()) {
      if (g.rules !== 'chess' || !speeds.includes(g.time_class) || !g.pgn || /\[(SetUp|FEN) /.test(g.pgn)) continue;
      found.push(g.pgn.replace(/ ?\{\[%[^}]*\}/g, '').trim());   // sem as marcas de relógio
      if (found.length === max) break;
    }
    process.stdout.write(`\r${user}: ${found.length} partidas`);
    if (found.length === max) break;
  }
  writeFileSync(`${user}.pgn`, found.join('\n\n') + '\n');
  console.log(` → ${user}.pgn`);
}
