/* Tipos trocados com o worker e leitura das respostas em texto da engine. */
export interface Line {
  cp?: number;       // nota para quem tem a vez
  mate?: number;     // mate em N (negativo = levando mate)
  pv: string[];      // lances UCI
}
/* capped: a profundidade seguinte estoura o limite de nós; não adianta tentar de novo */
export interface Analysis { depth: number; lines: Line[]; capped?: boolean }
export interface GameState { fen: string; status: 'playing' | 'checkmate' | 'stalemate' | 'fifty' | 'repetition' | 'material'; check: boolean }
export interface LegalMove { uci: string; san: string }

export interface Game { fen: string; moves: string[] }
/* fresh: não usa nem grava análise guardada (um bot não pode herdar uma conta mais funda que a dele) */
export interface Limits { depth: number; multipv: number; fresh?: boolean }

export type Request =
  | { id: number; type: 'init'; base: string }
  | { id: number; type: 'bot'; bot: string | null }
  | { id: number; type: 'state' | 'legal'; game: Game }
  | { id: number; type: 'facts'; game: Game; pv: string[] }
  | { id: number; type: 'relations'; game: Game }
  | { id: number; type: 'describe'; game: Game; moves: string[]; full: boolean }
  | { id: number; type: 'analyze'; game: Game; limits: Limits }
  | { id: number; type: 'stop' };

export type Reply =
  | { id: number; type: 'info'; analysis: Analysis; saved: boolean }
  | { id: number; type: 'done'; result?: unknown }
  | { id: number; type: 'error'; message: string };

export const positionCommand = ({ fen, moves }: Game) => `position fen ${fen}${moves.length ? ' moves ' + moves.join(' ') : ''}`;

export function parseInfo(text: string): Analysis | null {
  const lines: Line[] = [];
  let depth = 0;
  for (const row of text.split('\n')) {
    const m = row.match(/^info depth (\d+) multipv (\d+) score (cp|mate) (-?\d+) nodes \d+ pv (.+)$/);
    if (!m) continue;
    depth = +m[1];
    lines[+m[2] - 1] = { [m[3]]: +m[4], pv: m[5].split(' ') };
  }
  /* cada linha é uma busca própria: uma posterior pode sair com nota um pouco maior */
  const score = (l: Line) => l.mate === undefined ? l.cp! : (l.mate > 0 ? 1 : -1) * (100_000 - Math.abs(l.mate));
  lines.sort((a, b) => score(b) - score(a));
  return lines.length ? { depth, lines } : null;
}

export function parseState(text: string): GameState {
  const field = (name: string) => text.match(new RegExp(`^${name} (.+)$`, 'm'))?.[1] ?? '';
  return { fen: field('fen'), status: field('status') as GameState['status'], check: field('check') === '1' };
}

export const parseLegal = (text: string): LegalMove[] =>
  text.split(' ').slice(1).filter(Boolean).map((s) => { const [uci, san] = s.split(':'); return { uci, san }; });
