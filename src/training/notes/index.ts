/* As explicações do treino de aberturas, lidas como árvore: a profundidade diz de qual lance cada linha continua. */
import type { Text } from '../../layers/types';
import e4 from './e4.ts';
import flank from './flank.ts';
import queen from './queen.ts';
import rest from './rest.ts';

export interface Note { why: Text; replies: string[]; counter: Text }

/* chave: os lances desde o início, em SAN sem + e # */
export const NOTES: ReadonlyMap<string, Note> = (() => {
  const notes = new Map<string, Note>(), path: string[] = [];
  for (const row of [flank, queen, e4, rest].join('\n').split('\n')) {
    if (!row.trim()) continue;
    const [head, pt, en, replies, counterPt, counterEn] = row.split(' | ');
    const [depth, move] = head.split(' ');
    path.length = +depth;
    path.push(move);
    notes.set(path.join(' '), { why: { pt, en }, replies: replies === '-' ? [] : replies.split(' '), counter: { pt: counterPt, en: counterEn } });
  }
  return notes;
})();
