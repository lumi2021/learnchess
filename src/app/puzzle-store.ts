/* O que fica no navegador: a agenda de revisão e as posições tiradas das suas partidas. */
import bank from '../puzzles/bank.json' with { type: 'json' };
import { failed, idOf, isDue, passed, type Kind, type Puzzle, type Review } from '../layers/puzzles.ts';

const LIMIT = 200;
function read<T>(key: string, fallback: T): T {
  try { return (JSON.parse(localStorage.getItem(key) ?? 'null') as T) ?? fallback; } catch { return fallback; }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sem armazenamento */ }
}

type Own = Record<Kind, Puzzle[]>;
const own = () => ({ mine: [], best: [], mate: [], themes: [], ...read<Partial<Own>>('lc-found', {}) }) as Own;
export const reviews = () => read<Record<string, Review>>('lc-reviews', {});

export function puzzlesOf(kind: Kind): Puzzle[] {
  const mine = own()[kind];
  if (kind === 'mine') return mine;
  if (kind === 'mate') return bank.mate;
  if (kind === 'best') return [...mine, ...bank.best];
  return [...mine, ...(['capture', 'fork', 'brilliant'] as const).flatMap((theme) => bank[theme].map((p) => ({ ...p, theme })))];
}

export function keepFound(found: { kind: Kind; puzzle: Puzzle }[]) {
  const all = own();
  for (const { kind, puzzle } of found) {
    if (all[kind].some((p) => idOf(kind, p) === idOf(kind, puzzle))) continue;
    all[kind] = [...all[kind], puzzle].slice(-LIMIT);     // cheio: sai o mais antigo
  }
  write('lc-found', all);
}
export function forget(kind: Kind, puzzle: Puzzle) {
  const all = own();
  all[kind] = all[kind].filter((p) => idOf(kind, p) !== idOf(kind, puzzle));
  write('lc-found', all);
}
export const isOwn = (kind: Kind, puzzle: Puzzle) => own()[kind].some((p) => idOf(kind, p) === idOf(kind, puzzle));

export function grade(kind: Kind, puzzle: Puzzle, ok: boolean) {
  const all = reviews(), id = idOf(kind, puzzle);
  all[id] = ok ? passed(all[id]) : failed();
  write('lc-reviews', all);
}

/* linhas de abertura: mesma agenda de revisão dos puzzles */
const lineKey = (line: string[]) => 'line:' + line.join(' ');
export const mastered = () => new Set(read<string[]>('lc-lines', []));
export const lineDue = (line: string[]) => isDue(reviews()[lineKey(line)]);
export function gradeLine(line: string[], ok: boolean) {
  const all = reviews(), id = lineKey(line);
  all[id] = ok ? passed(all[id]) : failed();
  write('lc-reviews', all);
  if (ok) write('lc-lines', [...mastered().add(line.join(' '))]);
}
