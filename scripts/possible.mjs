import { controlled } from '../src/layers/explain.ts';

/* o lance serve para a peça que está na casa (sem olhar de quem é a vez) */
export function possible(move, pieces) {
  const from = move.slice(0, 2), to = move.slice(2, 4);
  const piece = pieces.find((p) => p.square === from), target = pieces.find((p) => p.square === to);
  if (!piece || target?.color === piece.color) return false;
  if (piece.type === 'k' && Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) === 2) {
    const between = to[0] === 'g' ? 'fg' : 'bcd';
    return ![...between].some((f) => pieces.some((p) => p.square === f + from[1]));
  }
  if (piece.type !== 'p') return controlled(piece, pieces).includes(to);
  if (from[0] !== to[0]) return !!target && controlled(piece, pieces).includes(to);
  const way = piece.color === 'w' ? 1 : -1, one = from[0] + (+from[1] + way), two = from[0] + (+from[1] + 2 * way);
  const free = (s) => !pieces.some((p) => p.square === s);
  return (to === one && free(one)) || (to === two && from[1] === (way === 1 ? '2' : '7') && free(one) && free(two));
}

