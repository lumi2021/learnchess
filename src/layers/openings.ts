/* Consultas ao livro de aberturas (src/openings/book.ts) e as regras do treino. */
import { BOOK, type OpeningBook, type OpeningType } from '../openings/book.ts';
import { PREVIEWS } from '../openings/previews.ts';
import { PLANS, type Plan } from '../openings/lessons.ts';
import EN from '../openings/names.en.ts';
import PT from '../openings/names.pt.ts';
import type { Book, BookNode, Text } from './types.ts';

export interface Opening {
  id: string; type: OpeningType; official: boolean;
  seq: string[]; name: Text;
  depth: number;          // quantas aberturas "mães" ele tem, para recuar na lista
  lines: string[][];      // linhas completas dentro dele, para praticar
}

export const bare = (san: string) => san.replace(/[+#]/g, '');
const starts = (seq: string[], prefix: string[]) => prefix.length <= seq.length && prefix.every((x, i) => seq[i] === x);

/* uma posição do livro */
interface Position { next: Map<string, Position>; id?: string }
const ROOT: Position = { next: new Map() };
const FOUND: { id: string; type: OpeningType; official: boolean; seq: string[] }[] = [];
const LINES: string[][] = [];       // linhas oficiais completas

(function walk(book: OpeningBook, from: Position, seq: string[], official: boolean) {
  for (const [moves, entry] of Object.entries(book)) {
    let node = from;
    const full = [...seq];
    for (const san of moves.split(' ').map(bare)) {
      let next = node.next.get(san);
      if (!next) node.next.set(san, (next = { next: new Map() }));
      node = next;
      full.push(san);
    }
    const ok = official && entry.official !== false;
    if (entry.id) { node.id = entry.id; FOUND.push({ id: entry.id, type: entry.type!, official: ok, seq: full }); }
    if (entry.next) walk(entry.next, node, full, ok);
    if (ok && !Object.values(entry.next ?? {}).some((child) => child.official !== false)) LINES.push(full);
  }
})(BOOK, ROOT, [], true);

const nameOf = (id: string): Text => ({ pt: PT[id], en: EN[id] });

export const ALL: Opening[] = FOUND.map(({ id, type, official, seq }) => {
  const lines = official ? LINES.filter((l) => starts(l, seq)) : [];
  return {
    id, type, official, seq, name: nameOf(id),
    depth: FOUND.filter((o) => o.official && o.seq.length < seq.length && starts(seq, o.seq)).length,
    lines: lines.length ? lines : [seq],
  };
});
const BY_ID = new Map(ALL.map((o) => [o.id, o]));
export const OPENINGS = ALL.filter((o) => o.official);
export const openingById = (id: string) => BY_ID.get(id);

const positionAt = (sans: string[]) => sans.reduce<Position | undefined>((n, san) => n?.next.get(bare(san)), ROOT);
/* a abertura que começa exatamente nesta posição */
export const openingAt = (sans: string[]) => BY_ID.get(positionAt(sans)?.id ?? '');

/* a abertura oficial mais específica que já está no tabuleiro */
export function nameAt(sans: string[]): Text | null {
  const played = sans.map(bare);
  let best: Opening | undefined;
  for (const o of OPENINGS) if (starts(played, o.seq) && o.seq.length > (best?.seq.length ?? 0)) best = o;
  return best?.name ?? null;
}

/* a partida ainda está dentro de alguma linha conhecida? */
export function inBook(sans: string[]) {
  const played = sans.map(bare);
  return LINES.some((l) => starts(l, played));
}

/* os lances oficiais a partir daqui, do mais estudado ao menos */
export function bookMoves(sans: string[]): { san: string; name: Text; lines: number }[] {
  const played = sans.map(bare), next = new Map<string, string[][]>();
  for (const l of LINES) if (l.length > played.length && starts(l, played)) next.set(l[played.length], [...(next.get(l[played.length]) ?? []), l]);
  return [...next].map(([san, lines]) => ({
    san, lines: lines.length,
    name: nameAt([...played, san]) ?? OPENINGS.find((o) => starts(o.seq, [...played, san]))!.name,
  })).sort((a, b) => b.lines - a.lines);
}

/* tudo o que o livro documenta a partir daqui, oficial ou não */
export const repliesAt = (sans: string[]) =>
  [...(positionAt(sans)?.next ?? [])].map(([san, node]) => ({ san, opening: BY_ID.get(node.id ?? '') }));

const leadsToName = (node: Position): boolean => !!node.id || [...node.next.values()].some(leadsToName);

/* as aberturas com nome mais próximas abaixo de uma posição */
export function openingsBelow(sans: string[]): Opening[] {
  const out: Opening[] = [];
  const walk = (node: Position) => { for (const n of node.next.values()) { const o = BY_ID.get(n.id ?? ''); if (o) out.push(o); else walk(n); } };
  const from = positionAt(sans);
  if (from) walk(from);
  return out;
}

/* os lances que a explicação percorre: os que formam a abertura e a continuação que não vira outra */
export function mainLine(opening: Opening): string[] {
  const line = [...opening.seq];
  for (let node = positionAt(line)!; ;) {
    const next = [...node.next].find(([, n]) => !leadsToName(n));
    if (!next) return line;
    line.push(next[0]);
    node = next[1];
  }
}

/* um passo da explicação: um lance da linha, ou algo a mais sobre a posição em que a abertura se forma */
export type LessonStep = { ply: number; extra?: number };
/* a abertura anterior: a mais funda pela qual esta passa; os lances até ela são explicados lá */
export function parentOf(opening: Opening): Opening | undefined {
  for (let n = opening.seq.length - 1; n > 0; n--) {
    const found = openingAt(opening.seq.slice(0, n));
    if (found) return found;
  }
}

/* `after`: quantos lances já foram vistos, quando se chega vindo de outra abertura */
export function lessonOf(opening: Opening, after?: number): LessonStep[] {
  const plan = PLANS[opening.id];
  const from = after !== undefined && after >= 0 && after < opening.seq.length ? after : parentOf(opening)?.seq.length ?? 0;
  return mainLine(opening).flatMap((_, i) => {
    const ply = i + 1;
    if (ply <= from) return [];
    return plan && ply === opening.seq.length ? [{ ply }, ...plan.steps.map((_, extra) => ({ ply, extra }))] : [{ ply }];
  });
}
export const explained = (opening: Opening) => !!PLANS[opening.id];

/* o que desenhar num passo extra: os lances já jogados (dos dois lados) e o trajeto de uma única peça */
export function planView(id: string, index: number): { before: string[]; route: string[] } {
  const { path } = PLANS[id].steps[index];
  let from = path.length - 1;
  while (from > 0 && path[from - 1].slice(2, 4) === path[from].slice(0, 2)) from--;
  const route = path.slice(Math.max(from, 0)), line = PREVIEWS[id][index].split(' ').filter(Boolean);
  return { before: route.length ? line.slice(0, line.lastIndexOf(route[0])) : line, route };
}

/* livros de bot aceitam ids: o id vira os lances da abertura, com o peso nos lances do lado dono dela */
export function expandBook(book: Book): Book {
  const ids = Object.keys(book).filter((k) => BY_ID.has(k));
  if (!ids.length) return book;
  const clone = (b: Book): Book => Object.fromEntries(Object.entries(b).map(([k, n]) => [k, { ...n, next: n.next && clone(n.next) }]));
  const out = clone(Object.fromEntries(Object.entries(book).filter(([k]) => !BY_ID.has(k))));
  for (const id of ids) {
    const { seq } = BY_ID.get(id)!, weight = book[id].weight ?? 1, owner = (seq.length - 1) % 2;
    let level = out;
    seq.forEach((san, ply) => {
      const node: BookNode = (level[san] ??= { weight: 0 });
      if (ply % 2 === owner) node.weight = Math.max(node.weight ?? 1, weight);
      if (ply < seq.length - 1) level = node.next ??= {};
      else if (book[id].next) node.next = { ...node.next, ...book[id].next };
    });
  }
  return out;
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
