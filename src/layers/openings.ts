/* Livro de aberturas e regras do treino. O livro é uma árvore:
   "lances em SAN": { name, en, variants }, e "*" é o nome do nó pai. */
import { BOOK, type Book } from '../training/book.ts';
import type { Plan } from '../training/lessons.ts';
import type { Text } from './types';

export interface Opening {
  id: string; seq: string[]; name: Text;
  depth: number;          // quantas aberturas "mães" ele tem, para recuar na lista
  lines: string[][];      // linhas completas dentro dele
}

export const bare = (san: string) => san.replace(/[+#]/g, '');
const starts = (seq: string[], prefix: string[]) => prefix.length <= seq.length && prefix.every((x, i) => seq[i] === x);
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const ENTRIES: { seq: string[]; name: Text; plan?: Plan }[] = [];
(function walk(nodes: Book, seq: string[], parent: Text) {
  for (const [moves, node] of Object.entries(nodes)) {
    const full = [...seq, ...moves.split(' ').map(bare)];
    const name = { pt: node.name.replace('*', parent.pt), en: node.en.replace('*', parent.en) };
    ENTRIES.push({ seq: full, name, plan: node.plan });
    if (node.variants) walk(node.variants, full, name);
  }
})(BOOK, [], { pt: '', en: '' });

export const OPENINGS: Opening[] = (() => {
  const leaves = ENTRIES.filter((l) => !ENTRIES.some((o) => o.seq.length > l.seq.length && starts(o.seq, l.seq)));
  const out: Opening[] = [], used = new Set<string>();
  for (const e of ENTRIES) {
    const parents = out.filter((o) => e.seq.length > o.seq.length && starts(e.seq, o.seq));
    if (parents.some((o) => o.name.en === e.name.en)) continue;     // só estende a mãe: já está nela
    let id = slug(e.name.en);
    for (let n = 2; used.has(id); n++) id = slug(e.name.en) + '-' + n;
    used.add(id);
    out.push({ id, seq: e.seq, name: e.name, depth: parents.length, lines: leaves.filter((l) => starts(l.seq, e.seq)).map((l) => l.seq) });
  }
  return out;
})();

/* a abertura mais específica que já está no tabuleiro */
export function nameAt(sans: string[]): Text | null {
  const played = sans.map(bare);
  let best: (typeof ENTRIES)[number] | null = null;
  for (const e of ENTRIES) if (starts(played, e.seq) && e.seq.length > (best?.seq.length ?? 0)) best = e;
  return best?.name ?? null;
}

/* o plano da abertura mais específica que tem um, e em quantos lances ela se forma */
export function planAt(sans: string[]): { plan: Plan; ply: number; seq: string[]; name: Text } | null {
  const played = sans.map(bare);
  let best: (typeof ENTRIES)[number] | null = null;
  for (const e of ENTRIES) if (e.plan && starts(played, e.seq) && e.seq.length > (best?.seq.length ?? 0)) best = e;
  return best ? { plan: best.plan!, ply: best.seq.length, seq: best.seq, name: best.name } : null;
}

/* os lances já feitos no plano até o passo: os dos passos anteriores, voltando à base nas alternativas */
export function planMoves(plan: Plan, index: number): string[] {
  let moves: string[] = [];
  plan.steps.slice(0, index).forEach((s) => { moves = s.reset ? [...s.path] : [...moves, ...s.path]; });
  return plan.steps[index].reset ? [] : moves;
}

/* a partida ainda está dentro de alguma linha do livro? */
export function inBook(sans: string[]) {
  const played = sans.map(bare);
  return ENTRIES.some((e) => starts(e.seq, played));
}

/* os lances do livro a partir daqui, do mais estudado ao menos */
export function bookMoves(sans: string[]): { san: string; name: Text; lines: number }[] {
  const played = sans.map(bare), next = new Map<string, number>();
  for (const e of ENTRIES) if (e.seq.length > played.length && starts(e.seq, played)) next.set(e.seq[played.length], (next.get(e.seq[played.length]) ?? 0) + 1);
  return [...next].map(([san, lines]) => ({ san, lines, name: nameAt([...played, san]) ?? ENTRIES.find((e) => starts(e.seq, [...played, san]))!.name })).sort((a, b) => b.lines - a.lines);
}

/* a linha que continua valendo depois do lance: a atual, ou outra da mesma abertura */
export function follow(opening: Opening, target: string[], played: string[]): string[] | null {
  const sans = played.map(bare);
  return starts(target, sans) ? target : opening.lines.find((l) => starts(l, sans)) ?? null;
}

/* sorteia a próxima linha: revisões vencidas, depois as ainda não dominadas, sem repetir a atual */
export function pickLine(opening: Opening, current: string[] | null, due: (line: string[]) => boolean, done: (line: string[]) => boolean, random: () => number) {
  const others = opening.lines.filter((l) => l.join(' ') !== current?.join(' '));
  let pool = others.filter(due);
  if (!pool.length) pool = others.filter((l) => !done(l));
  if (!pool.length) pool = others.length ? others : opening.lines;
  return pool[Math.floor(random() * pool.length)];
}
