/* Liga a partida em andamento ao banco "Meus erros". */
import { addMistake, decisive, tactics, type Found } from './mistake-list';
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

/* a linha do motor em SAN, a partir de pos (que não muda) */
function sans(pos: ChessNS.Position, moves: number[]) {
  const p = Chess.Position.fromFen(pos.toFen()), out: string[] = [];
  for (const m of moves.slice(0, LINE)) {
    if (!p.legalMoves().includes(m)) break;
    out.push(p.san(m)); p.make(m);
  }
  return out;
}

export interface Tactic extends Found { theme: ChessNS.ThemeName; how: 'done' | 'missed' | 'allowed'; first: string }
const GOOD = ['brilliant', 'great', 'best', 'excellent'];

/* temas táticos do lance n: o que foi feito, o que se deixou passar e o que se permitiu ao adversário.
   pos = posição antes do lance. Só entra o que a linha do motor confirma */
export function themesAt(n: number, pos: ChessNS.Position): Tactic[] {
  const c = S.cls[n], before: Analysis | undefined = S.an[n - 1], after: Analysis | undefined = S.an[n];
  const ply = S.plies[n - 1], prev = S.plies[n - 2];
  if (!c || !before?.best || !after || !ply || c.cls === 'book' || c.cls === 'forced') return [];
  const out: Tactic[] = [];
  const add = (how: Tactic['how'], at: ChessNS.Position, line: number[], score: number) => {
    const found = Chess.Themes.inLine(at, line);
    /* retomar a peça que acabou de capturar não é achar uma peça solta */
    if (!found || (found.theme === 'hanging' && how !== 'allowed' && !!prev?.cap && ((prev.m >> 6) & 63) === ((line[0] >> 6) & 63))) return;
    const moves = sans(at, line);
    if (moves.length) out.push({ theme: found.theme, how, first: moves[found.at], fen: at.toFen(), played: ply.san, line: moves, cls: c.cls, score });
  };
  const here = Chess.Position.fromFen(pos.toFen());
  if (GOOD.includes(c.cls)) add('done', here, [ply.m, ...after.pv], before.score);
  if (isMistake(c.cls)) {
    if (before.best !== ply.m) add('missed', here, before.pv[0] === before.best ? before.pv : [before.best], before.score);
    const next = Chess.Position.fromFen(pos.toFen());
    next.make(ply.m);
    add('allowed', next, after.pv, after.score);
  }
  return out;
}

/* contra o computador os seus erros entram sozinhos; em PGN e dois jogadores não dá para saber quem é você */
export function collect(n: number, pos: ChessNS.Position, opts: { deep?: boolean; again?: boolean }) {
  if (S.mode !== 'ai' || S.plies[n - 1]?.color !== S.human) return;
  const fen = pos.toFen(), found = foundAt(n, pos);
  if (found) addMistake(found, opts);
  const key = decisiveAt(n, Chess.Position.fromFen(fen));
  if (key) decisive.add(key, { deep: opts.deep });
  for (const { first: _, ...tactic } of themesAt(n, Chess.Position.fromFen(fen))) tactics.add(tactic, { deep: opts.deep });
}
