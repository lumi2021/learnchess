/* Leitura simples de PGN: devolve partidas como listas de lances SAN, com a cor do jogador procurado. */
import { readFileSync } from 'node:fs';
import '../../src/load-engine.js';

const C = globalThis.Chess;
export function games(file, surname) {
  const out = [];
  for (const chunk of readFileSync(file, 'latin1').split(/\n(?=\[Event )/)) {
    const tag = (name) => chunk.match(new RegExp('\\[' + name + ' "([^"]*)"'))?.[1] ?? '';
    const side = tag('White').startsWith(surname) ? 0 : tag('Black').startsWith(surname) ? 1 : -1;
    if (side < 0 || tag('FEN')) continue;
    const text = chunk.replace(/^\[.*$/gm, '').replace(/\{[^}]*\}|\$\d+/g, ' ');
    const sans = text.split(/\s+/).map((t) => t.replace(/^\d+\.+/, '').replace(/[+#!?]/g, '')).filter((t) => /^[a-hKQRBNO]/.test(t));
    out.push({ side, sans });
  }
  return out;
}
/* posição antes de cada lance: chama fn(pos, lance, índice) */
export function replay(sans, fn) {
  const pos = C.Position.fromFen(C.START_FEN);
  for (let i = 0; i < sans.length; i++) {
    const m = pos.legalMoves().find((x) => pos.san(x).replace(/[+#]/g, '') === sans[i]);
    if (!m) return;
    fn(pos, m, i);
    pos.make(m);
  }
}
