/* Das árvores de falas até o balão: escolhe a fala (sem repetir), preenche os marcadores e diz o rosto. */
import { holdTime, type Line } from '../bots/cues.ts';
import type { Facts, PieceName } from '../bots/match.ts';
import { pick } from '../bots/pick.ts';
import type { Lang, SpeechTree } from './types.ts';

export type Spoken = { text: Record<Lang, string>; face: string; delay: number };
export interface Fill {
  piece?: PieceName; square?: string; move?: string; n?: number;
  piece2?: PieceName; square2?: string; by?: PieceName; file?: string;
  owned?: boolean;      // conselho: a peça citada é "sua" e a do bot, "minha"
  text?: Record<Lang, Record<string, string>>;     // pedaços que já vêm escritos em cada idioma ({plan}, {counter})
}

const NAMES: Record<Lang, Record<'a' | 'de' | 'por', Record<PieceName, string>>> = {
  pt: {
    a: { pawn: 'o peão', knight: 'o cavalo', bishop: 'o bispo', rook: 'a torre', queen: 'a dama', king: 'o rei' },
    de: { pawn: 'do peão', knight: 'do cavalo', bishop: 'do bispo', rook: 'da torre', queen: 'da dama', king: 'do rei' },
    por: { pawn: 'pelo peão', knight: 'pelo cavalo', bishop: 'pelo bispo', rook: 'pela torre', queen: 'pela dama', king: 'pelo rei' },
  },
  en: {
    a: { pawn: 'the pawn', knight: 'the knight', bishop: 'the bishop', rook: 'the rook', queen: 'the queen', king: 'the king' },
    de: { pawn: 'of the pawn', knight: 'of the knight', bishop: 'of the bishop', rook: 'of the rook', queen: 'of the queen', king: 'of the king' },
    por: { pawn: 'for the pawn', knight: 'for the knight', bishop: 'for the bishop', rook: 'for the rook', queen: 'for the queen', king: 'for the king' },
  },
};

export function fill(text: string, lang: Lang, { piece = 'pawn', square = '', move = '', n = 2, piece2, square2, by, file, owned, text: written }: Fill) {
  const name = NAMES[lang];
  const up = (s: string) => s.replace(/^./, (c) => c.toUpperCase());
  /* {y}, {y2} e {m} sozinhos; {a}, {de} e {por} continuam com o artigo */
  const whose = (p: PieceName, mine: boolean) => {
    if (!owned) return name.a[p];
    const word = name.a[p].split(' ')[1];
    if (lang === 'en') return (mine ? 'my ' : 'your ') + word;
    return (p === 'rook' || p === 'queen' ? (mine ? 'minha ' : 'sua ') : mine ? 'meu ' : 'seu ') + word;
  };
  const extra: Record<string, string | undefined> = { y: whose(piece, false), Y: up(whose(piece, false)), y2: piece2 && whose(piece2, false), s2: square2, m: by && whose(by, true), M: by && up(whose(by, true)), f: file, ...written?.[lang] };
  if (written?.[lang].plan) extra.Plan = up(written[lang].plan);
  return text
    .replace(/\{(\w+)\}/g, (all, k: string) => extra[k] ?? all)
    .replace(/\{(a|de|por)\}/g, (_, k: 'a' | 'de' | 'por') => name[k][piece])
    .replace(/\{y\}/g, name.a[piece])
    .replace(/\{[AY]\}/g, name.a[piece].replace(/^./, (c) => c.toUpperCase()))
    .replace(/\{s\}/g, square).replace(/\{move\}/g, move).replace(/\{n\}/g, String(n));
}

/* o rosto é o do caminho mais específico que a tabela conhece */
export function faceOf(table: Record<string, string>, path: string) {
  const parts = path.split('.');
  while (parts.length && !table[parts.join('.')]) parts.pop();
  return table[parts.join('.')] ?? 'neutral';
}

/* não devolve uma fala com marcador que ninguém soube preencher */
const unfilled = (t: string) => /\{\w+\}/.test(t);

export interface Memory { said: string[]; next: Record<string, number> }

export function speak(
  trees: Record<Lang, SpeechTree>, faces: Record<string, string>, memory: Memory,
  moment: string, cases: string[], facts: Partial<Facts>, values: Fill, random = Math.random,
): Spoken[] {
  const pt = pick(trees.pt, moment, [...cases], facts), en = pick(trees.en, moment, [...cases], facts);
  if (!pt || !en) return [];
  const textOf = (l: Line) => (typeof l === 'string' ? l : l.lines[0]);
  /* primeiro as nunca ditas; depois a dita há mais tempo */
  const age = pt.list.map((l) => memory.said.lastIndexOf(textOf(l)));
  const fresh = age.flatMap((at, i) => (at < 0 ? [i] : []));
  const i = fresh.length ? fresh[Math.floor(random() * fresh.length)] : age.indexOf(Math.min(...age));
  const line = pt.list[i], other = en.list[i % en.list.length];
  memory.said = [...memory.said.filter((t) => t !== textOf(line)), textOf(line)].slice(-400);

  const face = faceOf(faces, moment === pt.path ? moment : pt.path.startsWith(moment) ? pt.path : moment);
  const both = (a: string, b: string, delay: number): Spoken => ({ text: { pt: fill(a, 'pt', values), en: fill(b, 'en', values) }, face, delay });
  let out: Spoken[];
  if (typeof line === 'string') out = [both(line, typeof other === 'string' ? other : line, 0)];
  else {
    const english = typeof other === 'string' ? line.lines : other.lines;
    if (line.kind === 'inOrder') {
      const at = (memory.next[line.lines[0]] ?? 0) % line.lines.length;
      memory.next[line.lines[0]] = at + 1;
      out = [both(line.lines[at], english[at % english.length], 0)];
    } else {
      let delay = 0;
      out = line.lines.map((l, k) => { const at = delay; delay += holdTime(l, line.msPerChar); return both(l, english[k % english.length], at); });
    }
  }
  return out.some((s) => unfilled(s.text.pt) || unfilled(s.text.en)) ? [] : out;
}
