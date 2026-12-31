/* O que um bot pode contar na vez do jogador: perigos (peça atacada, golpe que vem, peça sem defesa)
   e o próprio plano, com um método para atrapalhá-lo. Só dados; as frases são de cada bot.
   O lance que resolve nunca sai daqui. */
import { piecesAfter, type Piece } from '../app/position.ts';
import type { Analysis, Line } from '../engine/protocol.ts';
import type { Facts, Traits } from './types';

export type Kind = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export interface Warning { warning: 'attacked' | 'coming' | 'loose'; square: string; piece: Kind; by?: Kind; square2?: string; piece2?: Kind }
export type IdeaName = 'kingAttack' | 'storm' | 'passer' | 'outpost' | 'file' | 'fianchetto' | 'break' | 'weakPawn' | 'develop';
export interface Idea { idea: IdeaName; square?: string; file?: string }

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const xy = (s: string) => [s.charCodeAt(0) - 97, +s[1] - 1];
const name = (f: number, r: number) => 'abcdefgh'[f] + (r + 1);

/* casas que a peça ataca (defender também é atacar) */
export function attacksOf(pieces: Piece[], p: Piece): string[] {
  const [f, r] = xy(p.square), out: string[] = [], taken = new Set(pieces.map((x) => x.square));
  const step = (df: number, dr: number, slide: boolean) => {
    for (let x = f + df, y = r + dr; x >= 0 && x < 8 && y >= 0 && y < 8; x += df, y += dr) {
      out.push(name(x, y));
      if (!slide || taken.has(name(x, y))) break;
    }
  };
  const straight = [[1, 0], [-1, 0], [0, 1], [0, -1]], diagonal = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  if (p.type === 'p') [-1, 1].forEach((d) => step(d, p.color === 'w' ? 1 : -1, false));
  else if (p.type === 'n') [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].forEach(([a, b]) => step(a, b, false));
  else {
    if (p.type !== 'b') straight.forEach(([a, b]) => step(a, b, p.type !== 'k'));
    if (p.type !== 'r') diagonal.forEach(([a, b]) => step(a, b, p.type !== 'k'));
  }
  return out;
}
const attacked = (pieces: Piece[], square: string, by: string) => pieces.some((p) => p.color === by && attacksOf(pieces, p).includes(square));

/* o adversário consegue pôr a casa na mira com um lance, sem entregar a peça? */
function reachable(pieces: Piece[], square: string, by: 'w' | 'b') {
  const own = by === 'w' ? 'b' : 'w';
  return pieces.filter((p) => p.color === by && p.type !== 'k' && p.type !== 'p').some((p) => attacksOf(pieces, p).some((to) => {
    if (pieces.some((x) => x.square === to)) return false;
    const after = pieces.map((x) => (x === p ? { ...p, square: to } : x));
    return attacksOf(after, { ...p, square: to }).includes(square) && !attacked(after, to, own);
  }));
}

/* os perigos para o jogador, do mais urgente ao menos. O bot só fala do que ele mesmo enxerga. */
export function warnings(moves: string[], facts: Facts, player: 'w' | 'b', traits: Traits, random: () => number): Warning[] {
  const pieces = piecesAfter(moves), at = (s: string) => pieces.find((p) => p.square === s);
  const them = player === 'w' ? 'b' : 'w';
  const sees = (spot: 'hanging' | 'knights') => random() >= (traits.blind?.[spot] ?? 0);
  const out: Warning[] = [];
  const mine = (s: string) => { const p = at(s); return p?.color === player && p.type !== 'p' && p.type !== 'k' ? p : null; };

  for (const p of facts.hanging.map(mine).filter((x) => !!x).sort((a, b) => VALUE[b.type] - VALUE[a.type])) {
    const by = pieces.filter((x) => x.color === them && attacksOf(pieces, x).includes(p.square)).sort((a, b) => VALUE[a.type] - VALUE[b.type])[0];
    if (by && sees('hanging')) out.push({ warning: 'attacked', square: p.square, piece: p.type as Kind, by: by.type as Kind });
  }
  const fork = facts.themes.find((t) => t.theme === 'fork' && t.status === 'threatened');
  if (fork && fork.line.length && fork.squares.length >= 3) {
    const [, a, b] = fork.squares, attacker = at(fork.line[0].slice(0, 2));
    if (attacker?.color === them && at(a)?.color === player && at(b)?.color === player && sees('knights'))
      out.push({ warning: 'coming', square: a, piece: at(a)!.type as Kind, square2: b, piece2: at(b)!.type as Kind, by: attacker.type as Kind });
  }
  /* na abertura quase tudo está "solto" e não quer dizer nada */
  if (moves.length >= 12) for (const p of pieces) {
    if (!mine(p.square) || out.some((w) => w.square === p.square) || attacked(pieces, p.square, player)) continue;
    if ((attacked(pieces, p.square, them) || reachable(pieces, p.square, them)) && sees('hanging')) out.push({ warning: 'loose', square: p.square, piece: p.type as Kind });
  }
  return out;
}

/* ---------- o plano do bot ---------- */
const PRIORITY: IdeaName[] = ['kingAttack', 'storm', 'passer', 'outpost', 'fianchetto', 'file', 'break', 'weakPawn', 'develop'];

/* plans: os planos que o Conhecimento viu na linha do bot; line: essa linha, começando por um lance dele */
export function ideasOf(moves: string[], line: string[], plans: Facts['plans'], bot: 'w' | 'b'): Idea[] {
  const pieces = piecesAfter(moves), player = bot === 'w' ? 'b' : 'w', out: Idea[] = [];
  const king = xy(pieces.find((p) => p.type === 'k' && p.color === player)!.square);
  for (const p of plans) {
    const square = p.squares[0];
    if (p.plan === 'kingsideAttack' || p.plan === 'queensideAttack') out.push({ idea: 'kingAttack' });
    else if (p.plan === 'passedPawn') out.push({ idea: 'passer', square });
    else if (p.plan === 'outpost') out.push({ idea: 'outpost', square });
    else if (p.plan === 'openFile') out.push({ idea: 'file', file: square[0] });
    else if (p.plan === 'centerBreak') out.push({ idea: 'break' });
  }
  /* o que ele quer fazer, pelos próprios lances da linha */
  let storm = 0, develop = 0;
  for (let i = 0; i < Math.min(8, line.length); i += 2) {
    const now = piecesAfter([...moves, ...line.slice(0, i)]), piece = now.find((p) => p.square === line[i].slice(0, 2));
    if (!piece) break;
    const [f] = xy(line[i].slice(2, 4));
    if (piece.type === 'p' && Math.abs(f - king[0]) <= 1 && (king[0] <= 2 || king[0] >= 5)) storm++;
    if ((piece.type === 'n' || piece.type === 'b') && piece.square[1] === (bot === 'w' ? '1' : '8')) develop++;
  }
  if (storm >= 2) out.push({ idea: 'storm' });
  if (develop) out.push({ idea: 'develop' });
  const spots = bot === 'w' ? [['g2', 'g3'], ['b2', 'b3']] : [['g7', 'g6'], ['b7', 'b6']];
  const has = (s: string, type: string) => pieces.some((p) => p.square === s && p.type === type && p.color === bot);
  const fianchetto = spots.find(([b, p]) => has(b, 'b') && has(p, 'p'));
  if (fianchetto) out.push({ idea: 'fianchetto', square: fianchetto[0] });
  const pawns = pieces.filter((p) => p.type === 'p' && p.color === player);
  const isolated = pawns.find((p) => !pawns.some((o) => Math.abs(xy(o.square)[0] - xy(p.square)[0]) === 1) && attacked(pieces, p.square, bot));
  if (isolated) out.push({ idea: 'weakPawn', square: isolated.square });
  return out.filter((x, i) => out.findIndex((y) => y.idea === x.idea) === i).sort((a, b) => PRIORITY.indexOf(a.idea) - PRIORITY.indexOf(b.idea));
}

interface Try { from: string; to: string; piece: Piece; victim: Piece | undefined; after: Piece[]; king: string; bot: 'w' | 'b'; idea: Idea }
const distance = (a: string, b: string) => Math.max(Math.abs(xy(a)[0] - xy(b)[0]), Math.abs(xy(a)[1] - xy(b)[1]));
const hits = (t: Try, square: string) => attacksOf(t.after, t.after.find((p) => p.square === t.to)!).includes(square);
const bring = (t: Try) => !'pk'.includes(t.piece.type) && !t.victim && distance(t.to, t.king) <= 2 && distance(t.from, t.king) > 2;
/* para cada ideia, os métodos que a atrapalham */
const METHODS: Record<IdeaName, Record<string, (t: Try) => boolean>> = {
  kingAttack: { tradeAttacker: (t) => !!t.victim && t.victim.type !== 'p' && distance(t.to, t.king) <= 3, addDefender: bring },
  storm: { centre: (t) => t.piece.type === 'p' && 'cdef'.includes(t.to[0]) && t.after.some((p) => p.color === t.bot && p.type === 'p' && hits(t, p.square)), addDefender: bring },
  passer: {
    blockade: (t) => t.piece.type !== 'p' && t.to === name(xy(t.idea.square!)[0], xy(t.idea.square!)[1] + (t.bot === 'w' ? 1 : -1)),
    attackPasser: (t) => t.to === t.idea.square || hits(t, t.idea.square!),
  },
  outpost: { evict: (t) => t.piece.type === 'p' && hits(t, t.idea.square!), tradeIt: (t) => t.to === t.idea.square || (t.piece.type !== 'p' && hits(t, t.idea.square!)) },
  file: { contest: (t) => 'rq'.includes(t.piece.type) && t.to[0] === t.idea.file && t.from[0] !== t.idea.file },
  fianchetto: {
    tradeGuard: (t) => t.to === t.idea.square || ('bq'.includes(t.piece.type) && hits(t, t.idea.square!)),
    pryShield: (t) => t.piece.type === 'p' && t.to[0] === (t.idea.square![0] === 'g' ? 'h' : 'a'),
  },
  break: { holdCentre: (t) => t.piece.type === 'p' && 'cdef'.includes(t.to[0]) && !t.victim },
  weakPawn: { defendPawn: (t) => t.from !== t.idea.square && t.piece.type !== 'k' && hits(t, t.idea.square!) },
  develop: {
    strikeCentre: (t) => t.piece.type === 'p' && 'de'.includes(t.to[0]),
    develop: (t) => 'nb'.includes(t.piece.type) && t.from[1] === (t.bot === 'w' ? '8' : '1'),
  },
};
const scoreOf = (l: Line) => (l.mate === undefined ? l.cp! : (l.mate > 0 ? 1 : -1) * (30_000 - Math.abs(l.mate)));

/* qual método funciona? Só vale um lance que custe pouco em relação ao melhor (analysis: todos os lances do jogador) */
export function methodAgainst(moves: string[], idea: Idea, analysis: Analysis, bot: 'w' | 'b'): string | null {
  const pieces = piecesAfter(moves), best = scoreOf(analysis.lines[0]);
  for (const line of analysis.lines) {
    if (scoreOf(line) < best - 60) break;
    const uci = line.pv[0], from = uci.slice(0, 2), to = uci.slice(2, 4);
    const after = piecesAfter([...moves, uci]), piece = pieces.find((p) => p.square === from)!;
    const king = after.find((p) => p.type === 'k' && p.color === piece.color)!.square;
    const attempt: Try = { from, to, piece, victim: pieces.find((p) => p.square === to), after, king, bot, idea };
    const found = Object.entries(METHODS[idea.idea]).find(([, test]) => test(attempt));
    if (found) return found[0];
  }
  return null;
}
