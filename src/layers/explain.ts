/* O que uma peça faz da casa onde parou: quem ela ataca, quem ela protege e que casas do centro controla.
   Sai do tabuleiro, então vale para qualquer lance, dentro ou fora do livro. */
export interface Placed { square: string; type: string; color: string }
export interface Reach { attacks: string[]; defends: string[]; centre: string[]; castles: boolean }

const CENTRE = ['d4', 'e4', 'd5', 'e5'];
const STRAIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1]], DIAGONAL = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const JUMPS = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

/* as casas que a peça alcança; a primeira peça de cada linha entra e encerra */
export function controlled(piece: Placed, pieces: Placed[]): string[] {
  const taken = new Set(pieces.map((p) => p.square));
  const file = piece.square.charCodeAt(0) - 97, rank = +piece.square[1] - 1;
  const out: string[] = [];
  const add = (f: number, r: number) => {
    if (f < 0 || f > 7 || r < 0 || r > 7) return false;
    const square = 'abcdefgh'[f] + (r + 1);
    out.push(square);
    return !taken.has(square);
  };
  if (piece.type === 'p') for (const df of [-1, 1]) add(file + df, rank + (piece.color === 'w' ? 1 : -1));
  else if (piece.type === 'n') for (const [df, dr] of JUMPS) add(file + df, rank + dr);
  else {
    const ways = piece.type === 'r' ? STRAIGHT : piece.type === 'b' ? DIAGONAL : [...STRAIGHT, ...DIAGONAL];
    for (const [df, dr] of ways) {
      for (let n = 1; add(file + df * n, rank + dr * n) && piece.type !== 'k'; n++);
    }
  }
  return out;
}

export function reach(uci: string, pieces: Placed[]): Reach | null {
  const piece = pieces.find((p) => p.square === uci.slice(2, 4));
  if (!piece) return null;
  const squares = controlled(piece, pieces);
  const found = (own: boolean) => squares.filter((s) => pieces.some((p) => p.square === s && (p.color === piece.color) === own && (own ? p.type !== 'k' : true)));
  return { attacks: found(false), defends: found(true), centre: squares.filter((s) => CENTRE.includes(s)), castles: piece.type === 'k' && Math.abs(uci.charCodeAt(2) - uci.charCodeAt(0)) === 2 };
}
