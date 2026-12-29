/* Posições das suas partidas, com a agenda de revisão de cada uma. São três bancos:
   "Meus erros" (onde você errou), "Momentos decisivos" (onde um lance era bem melhor que os outros, acertando ou não)
   e "Táticas" (onde havia um tema tático: que você fez, perdeu ou permitiu). Só a posição é guardada, não a partida. */
import { storage } from './config';
import { failed, isDue, passed, type Review } from './srs';
import type { ClsName } from './types';

export interface Mistake extends Review {
  id: string;        // posição (FEN sem os contadores): o mesmo erro não entra duas vezes
  fen: string;
  played: string;    // o que você jogou (SAN)
  line: string[];    // melhor continuação (SAN); line[0] é a resposta
  cls: ClsName;
  accept?: string[]; // outros lances que também valem (o ótimo ou brilhante que você jogou)
  score: number;     // avaliação da posição para quem joga, com o melhor lance
  theme?: ChessNS.ThemeName;
  how?: 'done' | 'missed' | 'allowed';   // o que aconteceu com o tema na partida
  added: number;
}
export type Found = Pick<Mistake, 'fen' | 'played' | 'line' | 'cls' | 'score' | 'accept' | 'theme' | 'how'>;

const MAX = 200;
const idOf = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

function bank(key: string) {
  let list: Mistake[] = storage.get(key, []);
  const save = () => storage.set(key, list);
  const find = (id: string) => list.find((m) => m.id === id);
  return {
    list: () => list,
    find,
    has: (fen: string) => !!find(idOf(fen)),
    due: (now = Date.now()) => list.filter((m) => isDue(m, now)),
    /* "deep": veio da revisão completa, que vale mais que o julgamento rápido feito durante a partida.
       "again": o erro acabou de acontecer numa partida (e não numa nova análise da mesma) */
    add(found: Found, { deep = false, again = false } = {}, now = Date.now()) {
      const id = idOf(found.fen), old = find(id);
      if (old) {
        if (deep) Object.assign(old, { line: found.line, score: found.score, cls: found.cls, played: found.played, accept: found.accept, theme: found.theme, how: found.how });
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
    },
    remove(id: string) { list = list.filter((m) => m.id !== id); save(); },
    grade(id: string, ok: boolean, now = Date.now()) {
      const m = find(id);
      if (!m) return;
      Object.assign(m, ok ? passed(m, now) : failed(now));
      save();
    },
    /* o próximo a treinar: o vencido há mais tempo; sem vencidos, o que vence antes */
    next: (current?: string) =>
      [...list].filter((m) => m.id !== current || list.length === 1).sort((a, b) => a.due - b.due || a.added - b.added)[0],
  };
}

const errors = bank('mistakes');
export const decisive = bank('decisive');
export const tactics = bank('themes');
export const mistakes = errors.list, findMistake = errors.find, hasMistake = errors.has, dueMistakes = errors.due;
export const addMistake = errors.add, removeMistake = errors.remove, gradeMistake = errors.grade, nextMistake = errors.next;
/* o banco de cada tipo de puzzle que vem das partidas */
export const bankOf = (kind: string) => (kind === 'mine' ? errors : kind === 'games' ? decisive : kind === 'themes' ? tactics : null);
