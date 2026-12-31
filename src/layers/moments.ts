/* O que há para um bot comentar sobre um lance: o veredito, o sacrifício, a cravada, a isca
   e os momentos de sempre, do mais raro ao mais comum. Só dados; quem escolhe a frase é speech.ts. */
import type { Facts as SpeechFacts, PieceName } from '../bots/match.ts';
import type { Cls } from './analysis.ts';
import type { Fill } from './speech.ts';
import type { MoveInfo, Theme } from './types';

export const NAME: Record<string, PieceName> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
export const VALUE: Record<string, number> = { p: 100, n: 300, b: 320, r: 500, q: 900, k: 0 };

export interface Placed { square: string; type: string }
export interface Comment {
  uci: string; san: string; piece: string; taken: string | null;
  cls?: Cls;
  themes: Theme[];
  sacrificed?: PieceName;                        // a peça entregue
  pinned?: { piece: PieceName; square: string }; // cravada nova
  fell?: boolean;                                // mordeu a isca
  baited?: boolean;                              // deixou uma isca
}
export type Moment = [moment: string, cases: string[], values: Fill, facts: Partial<SpeechFacts>];

/* a peça entregue: fica para ser capturada, valendo bem mais do que o lance levou, e não estava solta antes */
export function sacrificeOf(move: MoveInfo | undefined, pieces: Placed[]): PieceName | undefined {
  if (!move?.at || move.old || move.loss - move.takes < 200) return undefined;
  const found = pieces.find((p) => p.square === move.at);
  return found && NAME[found.type];
}

/* cravada que a peça recém-movida criou. rows são as relações "pin de para atravessa" antes e depois */
export function newPin(before: string, after: string, to: string, pieces: Placed[]) {
  const pins = (text: string) => text.split('\n').filter((r) => r.startsWith('pin ')).map((r) => r.split(' '));
  const old = new Set(pins(before).map((p) => p[3]));
  for (const [, from, , via] of pins(after)) {
    const piece = pieces.find((p) => p.square === via)?.type;
    if (from === to && !old.has(via) && piece && piece !== 'p') return { piece: NAME[piece], square: via };
  }
  return undefined;
}

/* iscas: capturas que parecem ganhar material e deixam quem capturar bem pior (notas de quem vai capturar) */
export function baits(moves: MoveInfo[], scores: Map<string, number>): string[] {
  const best = Math.max(...scores.values());
  return moves.filter((m) => {
    const score = scores.get(m.uci);
    return m.takes >= 300 && m.gain >= 100 && score !== undefined && score <= best - 200 && score <= -100;
  }).map((m) => m.uci);
}

export function moments(c: Comment, actor: 'bot' | 'player', pieces: Placed[], random: () => number): Moment[] {
  const side = actor === 'bot' ? 'me' : 'you';
  const check = /[+#]/.test(c.san), moved = NAME[c.piece], taken = c.taken ? NAME[c.taken] : undefined;
  const quality = c.cls === 'forced' ? 'onlyMove' : c.cls === 'brilliant' || c.cls === 'great' || c.cls === 'blunder' || c.cls === 'mistake' ? c.cls : undefined;
  const base: Partial<SpeechFacts> = { who: actor, by: moved, moved, check, piece: taken, captured: taken, quality, sacrificed: c.sacrificed };
  const out: Moment[] = [];
  const add = (moment: string, cases: string[] = [], values: Fill = {}, facts: Partial<SpeechFacts> = {}) => out.push([moment, cases, values, { ...base, ...facts }]);
  if (c.fell) add('you.trap');
  if (c.baited && random() < 0.5) add('me.trap');
  if (c.uci[4]) add(side + '.promotion', [NAME[c.uci[4]]], { piece: NAME[c.uci[4]] }, { piece: NAME[c.uci[4]] });
  const fork = c.themes.find((t) => t.theme === 'fork');
  if (fork) {
    const targets = fork.squares.slice(1).map((s) => NAME[pieces.find((p) => p.square === s)?.type ?? 'p']);
    if (fork.status === 'failed') add(side + '.badFork', [], { piece: moved });
    else if (fork.status === 'done') {
      const king = targets.includes('king'), queen = targets.includes('queen'), n = Math.max(2, targets.length);
      add(side + '.fork', [...(king && queen ? ['royal'] : []), n >= 3 ? '3+' : '2', ...(king ? ['king'] : []), ...(queen ? ['queen'] : [])], { n }, { targets });
    }
  }
  const given = c.sacrificed ? { piece: c.sacrificed } : {};
  if (c.cls === 'brilliant' && (actor === 'player' || random() < 0.6)) add(side + '.brilliant', [], given, given);
  if (c.sacrificed && c.cls !== 'blunder' && c.cls !== 'mistake') add(side + '.sacrifice', [c.sacrificed], given, given);
  if (c.pinned && random() < 0.7) add(side + '.pin', [c.pinned.piece], c.pinned, { piece: c.pinned.piece });
  if (c.themes.some((t) => t.theme === 'discovered' && t.status === 'done') && check) add(side + '.check', ['discovered']);
  if (c.cls === 'blunder' || c.cls === 'mistake') add(`${side}.${c.cls}`);
  if (c.cls === 'great' && actor === 'player') add('you.great');
  if (check) add(side + '.check', [], { piece: taken });
  else if (taken && VALUE[c.taken!] >= 300) add(side + '.capture', [taken], { piece: taken });
  else if (c.san.startsWith('O-O') && random() < 0.5) add('both.castle', [c.san.startsWith('O-O-O') ? 'long' : 'short']);
  return out;
}
