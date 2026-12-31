/* Leitura do tabuleiro: o gabarito vem da engine; aqui se corrige e pontua. */
export type Relation = 'check' | 'active' | 'passive' | 'defense' | 'pin' | 'loose';
export const RELATIONS: Relation[] = ['check', 'active', 'passive', 'defense', 'pin', 'loose'];
export interface Item { type: Relation; from: string; to: string; via?: string }

export const parseRelations = (text: string): Item[] => text.split('\n').filter(Boolean).map((row) => {
  const [type, from, to, via] = row.split(' ');
  return { type: type as Relation, from, to, ...(via ? { via } : {}) };
});

export const keyOf = (x: Item) => `${x.type} ${x.from} ${x.to}`;
export function correct(items: Item[], marks: Item[]) {
  const want = new Set(items.map(keyOf)), got = new Set(marks.map(keyOf));
  return { right: items.filter((x) => got.has(keyOf(x))), wrong: marks.filter((x) => !want.has(keyOf(x))), missed: items.filter((x) => !got.has(keyOf(x))) };
}

/* de 0 a 1000: acerto (marca errada também pesa) vezes o tempo, que vale 1 até a referência e cai até 0,5 */
export function score(right: number, wrong: number, missed: number, seconds: number) {
  const total = right + wrong + missed, accuracy = total ? right / total : 1;
  const par = 20 + 3 * (right + missed);
  return { accuracy, par, score: Math.round(1000 * accuracy * Math.max(0.5, Math.min(1, par / Math.max(1, seconds)))) };
}
