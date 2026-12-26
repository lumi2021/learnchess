/* Liga a partida em andamento ao banco "Meus erros". */
import { addMistake, type Found } from './mistake-list';
import { S } from './state';
import type { Analysis, MoveClass } from './types';

const LINE = 5;   // meios-lances da continuação guardados

export const isMistake = (cls: MoveClass['cls']): cls is Found['cls'] => cls === 'mistake' || cls === 'blunder' || cls === 'miss';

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

/* contra o computador os seus erros entram sozinhos; em PGN e dois jogadores não dá para saber quem é você */
export function collect(n: number, pos: ChessNS.Position, opts: { deep?: boolean; again?: boolean }) {
  if (S.mode !== 'ai' || S.plies[n - 1]?.color !== S.human) return;
  const found = foundAt(n, pos);
  if (found) addMistake(found, opts);
}
