/* Modelo de bot: copie para <id>/<id>.ts (trocando './shared' e './types' por '../shared' e '../types'),
   separe as falas em <id>/lines.pt.ts e <id>/lines.en.ts, e ele aparece na aba Bots sozinho.
   Veja em types.ts o que cada momento (Event) e cada gancho (Hooks) faz. */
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
    lines: {
        pt: { start: ['Oi!'], thinking: ['Deixa eu ver…'], take: ['Fico com {a}.'] },
        en: { start: ['Hi!'], thinking: ['Let me see…'], take: ['I’ll take {a}.'] },
    },
    hooks: {
        profile: (p, ctx) => (ctx.material < -300 ? { ...p, aggression: 1 } : p),
    },
} satisfies BotDef;
