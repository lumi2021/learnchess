/* Quanto cada bot conta ao jogador. O TEXTO fica nas falas de cada bot (advice em lines.pt.ts / lines.en.ts);
   quem decide o que há para contar é a engine (engine/advice.js).
   Números = chance de falar quando há o que falar. */
import type { Coaching } from './types';

export const COACHING: Record<string, Coaching> = {
  mentor: { warn: { attacked: .9, loose: .5, coming: .9 }, strategy: .8 },
  strict: { warn: { loose: .25, coming: .35 }, strategy: .6 },
  friend: { warn: { attacked: .8, loose: .4, coming: .5 }, strategy: .4 },
  protective: { warn: { attacked: .9, loose: .7, coming: .7 } },
  showoff: { strategy: .6 },
  teaser: { warn: { attacked: .2, coming: .4 }, strategy: .35 },
  quiet: { warn: { loose: .2 }, strategy: .3 },
  /* o Goth.exe avisa insultando, e não acende a casa no tabuleiro */
  bully: { warn: { attacked: .45, loose: .35, coming: .5 }, strategy: .35, marks: false },
  cat: { warn: { attacked: .35, loose: .35, coming: .4 }, strategy: .35 },
};
