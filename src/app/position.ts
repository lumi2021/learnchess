/* Só o necessário para desenhar: as peças depois de uma lista de lances (as regras ficam na engine).
   Cada peça mantém o mesmo id enquanto anda, e é isso que faz a animação. */
export interface Piece { id: number; square: string; type: string; color: 'w' | 'b' }

export function piecesAfter(moves: string[], fen?: string): Piece[] {
  const rows = fen
    ? fen.split(' ')[0].split('/').map((r) => r.replace(/\d/g, (n) => ' '.repeat(+n)))
    : ['rnbqkbnr', 'pppppppp', '', '', '', '', 'PPPPPPPP', 'RNBQKBNR'];
  let id = 0;
  let pieces: Piece[] = rows.flatMap((row, r) => [...row].flatMap((c, f) => c === ' ' ? [] : [{ id: id++, square: 'abcdefgh'[f] + (8 - r), type: c.toLowerCase(), color: c === c.toLowerCase() ? 'b' as const : 'w' as const }]));
  for (const move of moves) {
    const from = move.slice(0, 2), to = move.slice(2, 4), mover = pieces.find((p) => p.square === from)!;
    const passant = mover.type === 'p' && from[0] !== to[0] && !pieces.some((p) => p.square === to);
    const gone = passant ? to[0] + from[1] : to;
    const rook = mover.type === 'k' && Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) === 2
      ? { from: (to[0] === 'g' ? 'h' : 'a') + from[1], to: (to[0] === 'g' ? 'f' : 'd') + from[1] } : null;
    pieces = pieces.filter((p) => p.square !== gone).map((p) =>
      p === mover ? { ...p, square: to, type: move[4] ?? p.type } : p.square === rook?.from ? { ...p, square: rook.to } : p);
  }
  return pieces;
}
