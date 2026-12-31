/* Os motivos de um lance viram frases, em português e inglês. */
import type { Cls, Ply } from '../layers/analysis';
import type { Lang, PlanName, ThemeName } from '../layers/types';

export const MARKS: Record<Cls, { sym?: string; glyph?: 'book' | 'star' | 'thumb' | 'check' | 'cross' | 'arrow'; color: string; pt: string; en: string }> = {
  brilliant: { sym: '!!', color: '#1baca6', pt: 'Brilhante', en: 'Brilliant' },
  great: { sym: '!', color: '#5c8bb0', pt: 'Ótimo', en: 'Great' },
  book: { glyph: 'book', color: '#a88865', pt: 'Teoria', en: 'Book' },
  best: { glyph: 'star', color: '#81b64c', pt: 'Melhor', en: 'Best' },
  excellent: { glyph: 'thumb', color: '#81b64c', pt: 'Excelente', en: 'Excellent' },
  good: { glyph: 'check', color: '#95b776', pt: 'Bom', en: 'Good' },
  inaccuracy: { sym: '?!', color: '#f7c631', pt: 'Imprecisão', en: 'Inaccuracy' },
  mistake: { sym: '?', color: '#ffa459', pt: 'Erro', en: 'Mistake' },
  miss: { glyph: 'cross', color: '#ff7769', pt: 'Chance perdida', en: 'Miss' },
  blunder: { sym: '??', color: '#fa412d', pt: 'Erro grave', en: 'Blunder' },
  forced: { glyph: 'arrow', color: '#989795', pt: 'Forçado', en: 'Forced' },
};

const THEMES: Record<ThemeName, [string, string]> = {
  fork: ['um garfo', 'a fork'], pin: ['uma cravada', 'a pin'], skewer: ['um espeto', 'a skewer'], discovered: ['um ataque descoberto', 'a discovered attack'],
  doubleCheck: ['um xeque duplo', 'a double check'], backRank: ['um mate na última fileira', 'a back-rank mate'], hanging: ['ganhar uma peça solta', 'winning a loose piece'],
  removeDefender: ['eliminar o defensor', 'removing the defender'], deflection: ['um desvio', 'a deflection'], overload: ['uma sobrecarga', 'an overload'],
  trappedPiece: ['prender uma peça', 'trapping a piece'], zwischenzug: ['um lance intermediário', 'an in-between move'],
};
const PLANS: Record<PlanName, [string, string]> = {
  kingsideAttack: ['atacar na ala do rei', 'attacking on the kingside'], queensideAttack: ['atacar na ala da dama', 'attacking on the queenside'],
  centerBreak: ['romper o centro', 'breaking open the centre'], openFile: ['ocupar uma coluna aberta', 'taking an open file'],
  outpost: ['instalar uma peça num posto avançado', 'planting a piece on an outpost'], passedPawn: ['criar um peão passado', 'creating a passed pawn'],
  trade: ['trocar peças', 'trading pieces'], defend: ['reforçar a defesa', 'shoring up the defence'],
};
const PIECES: Record<string, [string, string]> = {
  p: ['o peão', 'the pawn'], n: ['o cavalo', 'the knight'], b: ['o bispo', 'the bishop'], r: ['a torre', 'the rook'], q: ['a dama', 'the queen'], k: ['o rei', 'the king'],
};
const worth = (cp: number, lang: Lang) => cp >= 800 ? (lang === 'pt' ? 'a dama' : 'the queen') : cp >= 450 ? (lang === 'pt' ? 'uma torre' : 'a rook') : cp >= 250 ? (lang === 'pt' ? 'uma peça' : 'a piece') : lang === 'pt' ? 'um peão' : 'a pawn';

/* nomes dos temas nos puzzles (inclui os do banco: captura, garfo, brilhante) */
export function themeName(theme: string, lang: Lang) {
  const own: Record<string, [string, string]> = { capture: ['captura que ganha material', 'a capture that wins material'], brilliant: ['um sacrifício', 'a sacrifice'] };
  return (own[theme] ?? THEMES[theme as ThemeName])?.[lang === 'pt' ? 0 : 1] ?? theme;
}

export const planName = (plan: PlanName, lang: Lang) => PLANS[plan][lang === 'pt' ? 0 : 1];

export function explain(p: Ply, lang: Lang): { why: string[]; idea: string | null; answer: string | null } {
  const i = lang === 'pt' ? 0 : 1, say = (pt: string, en: string) => (lang === 'pt' ? pt : en);
  const list = <K extends string>(table: Record<K, [string, string]>, keys: K[]) => keys.map((k) => table[k][i]).join(say(' e ', ' and '));
  const why: string[] = [];
  if (p.mate === 'found') why.push(say('Leva ao mate.', 'This leads to mate.'));
  if (p.mate === 'missed') why.push(say('Havia um mate forçado e ele escapou.', 'There was a forced mate, and it slipped away.'));
  if (p.mate === 'allowed') why.push(say('Permite um mate forçado.', 'This allows a forced mate.'));
  if (p.cls === 'brilliant') why.push(say('Entrega material e mesmo assim a posição continua boa.', 'Gives up material and the position still holds up.'));
  if (p.cls === 'great') why.push(say('Era o único lance que mantinha a posição assim.', 'It was the only move that kept the position this good.'));
  if (p.hangs) why.push(say(`Deixa ${PIECES[p.hangs.piece][0]} em ${p.hangs.square} para ser capturado${'rq'.includes(p.hangs.piece) ? 'a' : ''}.`, `Leaves ${PIECES[p.hangs.piece][1]} on ${p.hangs.square} to be taken.`));
  if (p.allows.length) why.push(say(`Dá ao adversário ${list(THEMES, p.allows)}.`, `Gives the opponent ${list(THEMES, p.allows)}.`));
  if (p.failed.length) why.push(say(`A ideia era ${list(THEMES, p.failed)}, mas não funciona.`, `The idea was ${list(THEMES, p.failed)}, but it doesn't work.`));
  if (p.missed.length) why.push(say(`Perdeu a chance de ${list(THEMES, p.missed)}.`, `Missed ${list(THEMES, p.missed)}.`));
  else if (p.bestWins) why.push(say(`Dava para ganhar ${worth(p.bestWins, lang)}.`, `You could have won ${worth(p.bestWins, lang)}.`));
  if (p.did.length) why.push(say(`Executa ${list(THEMES, p.did)}.`, `Carries out ${list(THEMES, p.did)}.`));
  else if (p.cls !== 'brilliant' && p.wins && p.wins >= 100) why.push(say(`Ganha ${worth(p.wins, lang)}.`, `Wins ${worth(p.wins, lang)}.`));
  if (p.cls === 'book') why.unshift(say('Lance de teoria: está no livro de aberturas.', 'A theory move: it is in the opening book.'));
  if (!why.length) {
    if (p.loss > 0.05) why.push(say('Cede vantagem: há um lance bem mais forte na posição.', 'Gives away some of the advantage: there was a much stronger move.'));
    else if (p.cls === 'forced') why.push(say('Era o único lance legal.', 'It was the only legal move.'));
    else why.push(say('Mantém a avaliação da posição.', 'Keeps the evaluation where it was.'));
  }
  return {
    why,
    idea: p.idea.length ? say(`A ideia do lance: ${list(PLANS, p.idea)}.`, `The idea behind it: ${list(PLANS, p.idea)}.`) : null,
    answer: p.answer.length ? say(`Plano: ${list(PLANS, p.answer)}.`, `Plan: ${list(PLANS, p.answer)}.`) : null,
  };
}
