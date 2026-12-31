/* t(lang, 'ramo.chave'): o caminho é conferido pelo compilador. */
import type { Lang, Text } from '../layers/types';
import { EN } from './en.ts';
import { PT, type Dictionary } from './pt.ts';

/* todos os caminhos que terminam num texto */
type Paths<T> = { [K in keyof T & string]: T[K] extends string ? K : `${K}.${Paths<T[K]>}` }[keyof T & string];
export type Key = Paths<Dictionary>;

const DICTIONARIES: Record<Lang, Dictionary> = { pt: PT, en: EN };

export const t = (lang: Lang, key: Key): string =>
  key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], DICTIONARIES[lang]) as string;
export const nameOf = (name: string | Text, lang: Lang) => (typeof name === 'string' ? name : name[lang]);
