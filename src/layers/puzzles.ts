/* Camada de Puzzles: que lance resolve, e quando cada posição volta. Não sabe de tela nem de armazenamento. */
import type { Analysis, Game, GameState } from '../engine/protocol.ts';
import { scoreOf, winPct, type Ply } from './analysis.ts';

export type Kind = 'mine' | 'best' | 'mate' | 'themes';
export const KINDS: Kind[] = ['mine', 'best', 'mate', 'themes'];
export interface Puzzle {
  fen: string;
  line?: string[];                 // melhor continuação (SAN); line[0] é a resposta
  n?: number;                      // mate em n
  played?: string;                 // o que você jogou na partida (não vale de novo)
  accept?: string[];               // o ótimo ou brilhante que você jogou também vale
  theme?: string;                  // capture, fork, brilliant ou um tema da análise
}
export const idOf = (kind: Kind, p: Puzzle) => kind + ':' + p.fen.split(' ').slice(0, 4).join(' ');

/* ---------- repetição espaçada: 1, 3, 7, 21 e 60 dias enquanto acerta; errar ou pedir dica zera ---------- */
export interface Review { step: number; due: number }
export const INTERVALS = [1, 3, 7, 21, 60];
function dayAfter(now: number, days: number) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}
export const isDue = (r: Review | undefined, now = Date.now()) => !!r && r.due <= now;
export function passed(r: Review | undefined, now = Date.now()): Review {
  if (r && !isDue(r, now)) return r;     // treinar antes da hora não adianta a sequência
  const step = r?.step ?? 0;
  return { step: step + 1, due: dayAfter(now, INTERVALS[Math.min(step, INTERVALS.length - 1)]) };
}
export const failed = (now = Date.now()): Review => ({ step: 0, due: dayAfter(now, 1) });

/* a próxima posição: primeiro as revisões vencidas, depois as inéditas, depois a que vence antes */
export function pick(kind: Kind, list: Puzzle[], reviews: Record<string, Review>, current: Puzzle | null, random: () => number, now = Date.now()): Puzzle | null {
  const others = list.length > 1 ? list.filter((p) => !current || idOf(kind, p) !== idOf(kind, current)) : list;
  const of = (p: Puzzle) => reviews[idOf(kind, p)];
  const due = others.filter((p) => isDue(of(p), now)).sort((a, b) => of(a).due - of(b).due);
  if (due.length) return due[0];
  const fresh = others.filter((p) => !of(p));
  if (fresh.length) return fresh[Math.floor(random() * fresh.length)];
  return [...others].sort((a, b) => of(a).due - of(b).due)[0] ?? null;
}

/* ---------- o lance resolve? ---------- */
export interface Judge {
  state(game: Game): Promise<GameState>;
  analyze(game: Game, depth: number): Promise<Analysis | null>;
}
const DEPTH = 10, MARGIN = 5;    // pontos de chance de vitória que um lance "tão bom quanto" pode perder

/* chance de vitória que sobra para quem jogou, depois dos lances */
async function worth(judge: Judge, game: Game) {
  const state = await judge.state(game);
  if (state.status !== 'playing') return state.status === 'checkmate' ? 100 : 50;
  const a = await judge.analyze(game, DEPTH);
  return a ? 100 - winPct(scoreOf(a.lines[0])) : null;
}

export async function solves(judge: Judge, puzzle: Puzzle, at: Game, move: string, san: string, expected: { uci: string } | null, movesLeft: number): Promise<boolean> {
  const after = { ...at, moves: [...at.moves, move] };
  if (puzzle.n) {
    const state = await judge.state(after);
    if (state.status === 'checkmate') return true;
    if (state.status !== 'playing' || movesLeft <= 1) return false;
    const mate = (await judge.analyze(after, 2 * movesLeft + 2))?.lines[0].mate;
    return mate !== undefined && mate < 0 && -mate <= movesLeft - 1;
  }
  if (move === expected?.uci) return true;
  if (!at.moves.length && puzzle.played === san) return false;
  if (!at.moves.length && puzzle.accept?.includes(san)) return true;
  const mine = await worth(judge, after);
  const top = expected ? await worth(judge, { ...at, moves: [...at.moves, expected.uci] }) : null;
  return mine !== null && top !== null && top - mine <= MARGIN;
}

/* ---------- as posições que saem das suas partidas ---------- */
export function fromReview(plies: Ply[], color: 'w' | 'b'): { kind: Kind; puzzle: Puzzle }[] {
  const out: { kind: Kind; puzzle: Puzzle }[] = [];
  plies.forEach((p, i) => {
    if ((i % 2 === 0 ? 'w' : 'b') !== color) return;
    if (['mistake', 'blunder', 'miss'].includes(p.cls) && p.best) {
      out.push({ kind: 'mine', puzzle: { fen: p.fen, line: [p.best], played: p.san } });
      if (p.missed.length) out.push({ kind: 'themes', puzzle: { fen: p.fen, line: [p.best], played: p.san, theme: p.missed[0] } });
    }
    if (p.cls === 'great' || p.cls === 'brilliant') out.push({ kind: 'best', puzzle: { fen: p.fen, line: [p.best ?? p.san], accept: [p.san] } });
  });
  return out;
}
