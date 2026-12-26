/* Agenda de revisão dos puzzles do banco e das linhas de abertura (guardada no navegador). */
import { storage } from './config';
import { failed, isDue, passed, type Review } from './srs';

const all: Record<string, Review> = storage.get('reviews', {});
const save = () => storage.set('reviews', all);

export const reviewOf = (key: string): Review | undefined => all[key];
export const dueCount = (keys: string[]) => keys.filter((k) => isDue(all[k])).length;
export function grade(key: string, ok: boolean) { all[key] = ok ? passed(all[key]) : failed(); save(); }

/* progresso de antes da agenda existir: entra para revisão a partir de amanhã */
export function adopt(keys: string[]) {
  const fresh = keys.filter((k) => !all[k]);
  if (!fresh.length) return;
  fresh.forEach((k) => { all[k] = passed(undefined); });
  save();
}
