// PGN → uma linha por partida do jogador, para o treino de estilo: "w;e4 c5 Nf3 ..." (a cor é a dele).
// Uso: node scripts/pgn-lances.mjs partidas.pgn NomeNoPGN > lances.txt
import { readFileSync } from 'node:fs';

const [file, name] = process.argv.slice(2);
for (const game of readFileSync(file, 'utf8').split(/\n(?=\[Event )/)) {
  const tag = (t) => game.match(new RegExp(`\\[${t} "([^"]*)"`))?.[1] ?? '';
  const side = tag('White').includes(name) ? 'w' : tag('Black').includes(name) ? 'b' : null;
  if (!side || /\[(FEN|SetUp|Variant) /.test(game)) continue;
  let text = game.replace(/^\[.*$/gm, '').replace(/\{[^}]*\}|;.*$/gm, '');
  while (/\([^()]*\)/.test(text)) text = text.replace(/\([^()]*\)/g, '');
  const sans = text.split(/\s+/).map((w) => w.replace(/^\d+\.+/, '').replace(/[+#!?]+/g, '').replace(/^0-0-0$/, 'O-O-O').replace(/^0-0$/, 'O-O'))
    .filter((w) => /^([KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?|O-O(-O)?)$/.test(w));
  if (sans.length > 10) console.log(side + ';' + sans.join(' '));
}
