import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'giulia',
    name: 'Nonna Giulia',
    rating: 400,
    category: 'beginner',
    pace: 3,
    look: { bg: '#8a3b2e', skin: '#e8b893', hair: '#e8e4dc', style: 'bun', outfit: 'sweater', shirt: '#2f5d46', extras: ['earrings', 'blush'], face: 'round' },
    bio: {
        pt: 'Italiana, aprendeu com o marido e só joga a Italiana. Faz o roque cedo, protege tudo e esquece uma peça de vez em quando.',
        en: 'From Italy, learned from her husband and only plays the Italian. Castles early, protects everything and forgets a piece now and then.',
    },
    coaching: COACHING.friend,
    profile: {
        ...base, depth: 1, discipline: 0.65, precision: 0.5, tunnel: 0.35, longSight: 0.5, aggression: -0.5, checks: 0.1, tilt: 0.1, composure: 0.8, endgame: 0.2,
        openings: op(['e4 e5 Nf3 Nc6 Bc4 Bc5 c3', 6], ['e4 e5 Nf3 Nc6 Bc4 Nf6 d3', 4], ['e4 e5 Bc4', 3], ['d4 d5 Nf3', 1]),
        bookDepth: 6,
        plans: { earlyCastle: { cp: 150 } },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
