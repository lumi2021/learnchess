/* Liga a partida em andamento ao banco "Meus erros". */
import { addMistake, decisive, type Found } from './mistake-list';
import { S } from './state';
import type { Analysis, MoveClass } from './types';

const LINE = 5;   // meios-lances da continuação guardados

export const isMistake = (cls: MoveClass['cls']) => cls === 'mistake' || cls === 'blunder' || cls === 'miss';

/* dados do lance n, se ele for um erro e houver um lance melhor conhecido */
export function foundAt(n: number, pos: ChessNS.Position): Found | null {
  const c = S.cls[n], before: Analysis | undefined = S.an[n - 1], ply = S.plies[n - 1];
  if (!c || !before?.best || !ply || before.best === ply.m || !isMistake(c.cls)) return null;
  const fen = pos.toFen(), line: string[] = [];
  const pv = before.pv[0] === before.best ? before.pv : [before.best];
  for (const m of pv.slice(0, LINE)) {
    if (!pos.legalMoves().includes(m)) break;
    line.push(pos.san(m)); pos.make(m);
  }
  return line.length ? { fen, played: ply.san, line, cls: c.cls, score: before.score } : null;
}

const GAP = 0.15;   // quanto o 2º melhor lance precisa ser pior para a posição ser "decisiva"
const WON = 900;    // com a partida já decidida só interessam os lances ótimos e brilhantes

/* dados do lance n, se ali havia um momento decisivo: você achou um lance ótimo ou brilhante,
   ou um lance era muito melhor que todos os outros (tendo achado ou não) */
export function decisiveAt(n: number, pos: ChessNS.Position): Found | null {
  const c = S.cls[n], before: Analysis | undefined = S.an[n - 1], ply = S.plies[n - 1], prev = S.plies[n - 2];
  if (!c || !before?.best || !ply || c.cls === 'book' || c.cls === 'forced') return null;
  const good = c.cls === 'brilliant' || c.cls === 'great';
  if (!good) {
    const gap = before.second ? (Chess.Judge.winPct(before.score) - Chess.Judge.winPct(before.second.score)) / 100 : 0;
    const recapture = !!prev?.cap && ((prev.m >> 6) & 63) === ((before.best >> 6) & 63);   // retomar não é exercício
    if (gap < GAP || recapture || Math.abs(before.score) > WON) return null;
  }
  const fen = pos.toFen(), accept = good && ply.m !== before.best ? [ply.san] : undefined, line: string[] = [];
  const pv = before.pv[0] === before.best ? before.pv : [before.best];
  for (const m of pv.slice(0, LINE)) {
    if (!pos.legalMoves().includes(m)) break;
    line.push(pos.san(m)); pos.make(m);
  }
  return line.length ? { fen, played: ply.san, line, cls: c.cls, score: before.score, accept } : null;
}

/* contra o computador os seus erros entram sozinhos; em PGN e dois jogadores não dá para saber quem é você */
export function collect(n: number, pos: ChessNS.Position, opts: { deep?: boolean; again?: boolean }) {
  if (S.mode !== 'ai' || S.plies[n - 1]?.color !== S.human) return;
  const fen = pos.toFen(), found = foundAt(n, pos);
  if (found) addMistake(found, opts);
  const key = decisiveAt(n, Chess.Position.fromFen(fen));
  if (key) decisive.add(key, { deep: opts.deep });
}
