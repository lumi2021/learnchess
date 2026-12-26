/* Banco "Meus erros": posições em que você errou, com a agenda de revisão de cada uma. */
import { storage } from './config';
import { failed, isDue, passed, type Review } from './srs';

export interface Mistake extends Review {
  id: string;        // posição (FEN sem os contadores): o mesmo erro não entra duas vezes
  fen: string;
  played: string;    // o que você jogou (SAN)
  line: string[];    // melhor continuação (SAN); line[0] é a resposta
  cls: 'mistake' | 'blunder' | 'miss';
  score: number;     // avaliação da posição para quem joga, com o melhor lance
  added: number;
}
export type Found = Pick<Mistake, 'fen' | 'played' | 'line' | 'cls' | 'score'>;

const MAX = 200;
let list: Mistake[] = storage.get('mistakes', []);
const save = () => storage.set('mistakes', list);
const idOf = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

export const mistakes = () => list;
export const findMistake = (id: string) => list.find((m) => m.id === id);
export const hasMistake = (fen: string) => !!findMistake(idOf(fen));
export const dueMistakes = (now = Date.now()) => list.filter((m) => isDue(m, now));

/* "deep": veio da revisão completa, que vale mais que o julgamento rápido feito durante a partida.
   "again": o erro acabou de acontecer numa partida (e não numa nova análise da mesma) */
export function addMistake(found: Found, { deep = false, again = false } = {}, now = Date.now()) {
  const id = idOf(found.fen), old = findMistake(id);
  if (old) {
    if (deep) Object.assign(old, { line: found.line, score: found.score, cls: found.cls, played: found.played });
    if (again) Object.assign(old, { step: 0, due: now });
  } else {
    list.push({ ...found, id, added: now, step: 0, due: now });
    /* cheio: saem primeiro os mais dominados e, entre eles, os mais antigos */
    if (list.length > MAX) {
      const drop = [...list].sort((a, b) => b.step - a.step || a.added - b.added)[0];
      list = list.filter((m) => m !== drop);
    }
  }
  save();
}
export function removeMistake(id: string) { list = list.filter((m) => m.id !== id); save(); }
export function gradeMistake(id: string, ok: boolean, now = Date.now()) {
  const m = findMistake(id);
  if (!m) return;
  Object.assign(m, ok ? passed(m, now) : failed(now));
  save();
}
/* o próximo a treinar: o vencido há mais tempo; sem vencidos, o que vence antes */
export const nextMistake = (current?: string) =>
  [...list].filter((m) => m.id !== current || list.length === 1).sort((a, b) => a.due - b.due || a.added - b.added)[0];
