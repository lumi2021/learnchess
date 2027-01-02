/* Que tipo de indicação uma seta é, e o caminho que ela faz no tabuleiro (o cavalo anda em L). */
import type { Placed } from './explain';

export type ArrowKind = 'move' | 'capture' | 'attack' | 'defend' | 'control' | 'pin';
export interface Point { x: number; y: number }

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const SLIDERS = ['b', 'r', 'q'];
const xy = (s: string) => ({ x: s.charCodeAt(0) - 97, y: +s[1] - 1 });

/* atrás do alvo, na mesma linha, há uma torre, dama ou rei dele valendo mais? devolve a casa dela */
export function pinnedTo(from: string, to: string, pieces: Placed[]): string | null {
  const piece = pieces.find((p) => p.square === from), target = pieces.find((p) => p.square === to);
  if (!piece || !target || target.color === piece.color || !SLIDERS.includes(piece.type)) return null;
  const a = xy(from), b = xy(to), dx = b.x - a.x, dy = b.y - a.y;
  const straight = !dx || !dy, diagonal = Math.abs(dx) === Math.abs(dy);
  if (piece.type === 'r' ? !straight : piece.type === 'b' ? !diagonal : !straight && !diagonal) return null;
  for (let x = b.x + Math.sign(dx), y = b.y + Math.sign(dy); x >= 0 && x < 8 && y >= 0 && y < 8; x += Math.sign(dx), y += Math.sign(dy)) {
    const behind = pieces.find((p) => p.square === 'abcdefgh'[x] + (y + 1));
    if (behind) return behind.color === target.color && VALUE[behind.type] >= 5 && VALUE[behind.type] > VALUE[target.type] ? behind.square : null;
  }
  return null;
}

/* o que a peça em `from` faz com a casa `to` */
export function aimKind(from: string, to: string, pieces: Placed[]): ArrowKind {
  const piece = pieces.find((p) => p.square === from), target = pieces.find((p) => p.square === to);
  if (!piece || !target) return 'control';
  if (target.color === piece.color) return 'defend';
  return pinnedTo(from, to, pieces) ? 'pin' : 'attack';
}

/* um lance: andar ou capturar */
export function moveKind(move: string, pieces: Placed[]): ArrowKind {
  const piece = pieces.find((p) => p.square === move.slice(0, 2)), target = pieces.find((p) => p.square === move.slice(2, 4));
  return target && target.color !== piece?.color ? 'capture' : 'move';
}

/* casas em coordenadas do desenho (0 a 8) */
export const centreOf = (square: string, flipped: boolean): Point => {
  const { x, y } = xy(square);
  return { x: (flipped ? 7 - x : x) + 0.5, y: (flipped ? y : 7 - y) + 0.5 };
};

/* reta, ou em L quando é salto de cavalo (primeiro o lado longo); `start` e `end` encurtam as pontas */
export function route(from: string, to: string, flipped: boolean, start = 0, end = 0): Point[] {
  const a = centreOf(from, flipped), b = centreOf(to, flipped);
  const dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y);
  const points = dx && dy && dx + dy === 3 ? [a, dx > dy ? { x: b.x, y: a.y } : { x: a.x, y: b.y }, b] : [a, b];
  const pull = (p: Point, towards: Point, by: number) => {
    const length = Math.hypot(towards.x - p.x, towards.y - p.y);
    return { x: p.x + ((towards.x - p.x) / length) * by, y: p.y + ((towards.y - p.y) / length) * by };
  };
  const first = pull(points[0], points[1], start), last = pull(points.at(-1)!, points.at(-2)!, end);
  return [first, ...points.slice(1, -1), last];
}
