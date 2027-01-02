/* O que um lance faz, tirado do tabuleiro: é o "por quê" concreto de uma resposta. */
import { pinnedTo } from './arrows.ts';
import { controlled, type Placed } from './explain.ts';

export interface Effects {
  captures: Placed | null;
  hits: Placed[];           // peças atacadas que estão sem defesa ou valem mais
  pins: Placed[];
  saves: Placed[];          // peças suas, sob ataque, que passam a ter essa defesa
  centre: string[];
}

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const reaches = (pieces: Placed[], color: string, square: string) => pieces.some((p) => p.color === color && controlled(p, pieces).includes(square));

export function effects(move: string, before: Placed[], after: Placed[]): Effects {
  const to = move.slice(2, 4), piece = after.find((p) => p.square === to)!;
  const squares = controlled(piece, after);
  const touched = after.filter((p) => squares.includes(p.square));
  const enemies = touched.filter((p) => p.color !== piece.color);
  const other = enemies[0]?.color ?? (piece.color === 'w' ? 'b' : 'w');
  const pins = enemies.filter((p) => pinnedTo(to, p.square, after));
  return {
    captures: before.find((p) => p.square === to) ?? null,
    pins,
    hits: enemies.filter((p) => !pins.includes(p) && (VALUE[p.type] > VALUE[piece.type] || !reaches(after, p.color, p.square))),
    saves: touched.filter((p) => p.color === piece.color && p.type !== 'k' && reaches(after, other, p.square)),
    centre: squares.filter((s) => ['d4', 'e4', 'd5', 'e5'].includes(s)),
  };
}
