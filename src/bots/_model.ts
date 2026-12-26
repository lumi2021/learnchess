/* Modelo de bot: copie para <id>/<id>.ts (trocando './shared' e './types' por '../shared' e '../types'),
   separe as falas em <id>/lines.pt.ts e <id>/lines.en.ts, e ele aparece na aba Bots sozinho.
   Veja em types.ts os momentos da árvore de falas e os ganchos (Hooks), e em cues.ts inOrder e inARow. */
import { inARow } from './cues';
import { base, op } from './shared';
import type { BotDef } from './types';

export default {
    id: 'meu-id',
    name: 'Nome',
    rating: 1000,
    category: 'intermediate',
    pace: 4,
    look: { bg: '#446688', skin: '#e5b08a', hair: '#222222', style: 'short' },
    bio: { pt: 'Quem é, em uma ou duas frases.', en: 'Who they are, in a sentence or two.' },
    profile: { ...base, depth: 3, openings: op(['e4', 1], ['d4', 1]) },
    /* árvore de falas (ver types.ts). Uma lista simples basta; vire um objeto quando precisar de casos. */
    /* aberturas: casos pela sequência de lances, pelo tipo e por quem concluiu (me = o bot, you = você):
       opening: { 'e4 c6': [...], gambit: { me: [...], you: [...] }, default: { me: [...], you: [...] } } */
    lines: {
        pt: {
            start: ['Oi!'],
            thinking: ['Deixa eu ver…', inARow(['hm…', 'hmm…', 'já sei.'])],
            me: { capture: { queen: ['A dama!'], default: ['Fico com {a}.'] } },
        },
        en: {
            start: ['Hi!'],
            thinking: ['Let me see…', inARow(['hm…', 'hmm…', 'got it.'])],
            me: { capture: { queen: ['The queen!'], default: ['I’ll take {a}.'] } },
        },
    },
    hooks: {
        profile: (p, ctx) => (ctx.material < -300 ? { ...p, aggression: 1 } : p),
    },
} satisfies BotDef;

/* Opcional: personas (ver persona.ts). Outra cara e/ou outras falas, trocadas durante a partida:

   personas: { bravo: { look: { stare: true }, lines: { pt: BRAVO_PT, en: BRAVO_EN } } },
   persona: byWinChance({ below: 'bravo' }),

   "persona" recebe o Ctx (winChance, material, xeques...), então a regra pode ser qualquer outra.
   Guarde as falas em arquivos que o index.ts ignore (lines.*.ts ou evil.*.ts). */
