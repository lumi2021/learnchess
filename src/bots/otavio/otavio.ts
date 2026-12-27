import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';

import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'otavio',
    name: 'Professor Otávio',
    rating: 1200,
    category: 'intermediate',
    pace: 6,
    look: { bg: '#5b6e3a', skin: '#8d5a3b', hair: '#e8e4dc', style: 'bald', beard: true, outfit: 'sweater', shirt: '#6e5138', extras: ['mustache'], face: 'long' },
    bio: {
        pt: 'Joga o final como ninguém da praça. Troca tudo que puder para chegar lá.',
        en: 'The best endgame player in the park. Trades everything to get there.',
    },
    coaching: COACHING.mentor,
    profile: {
        ...base,
        depth: 3,
        discipline: 0.75,
        precision: 0.65,
        tunnel: 0.25,
        longSight: 0.65,
        aggression: -0.3,
        greed: 0.3,
        trades: 1,
        checks: 0.1,
        tilt: 0.1,
        composure: 0.7,
        endgame: 1,
        openings: op(['d4 d5 Nf3 Nf6 Bf4', 3], ['e4 c6', 3], ['d4 d5', 3], ['e4 e6', 1], ['c4', 1]),
        bookDepth: 8,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
    hooks: {
        // no final, calcula mais fundo
        profile: (p, ctx) => (ctx.pieces <= 4 ? { ...p, depth: 5, precision: 0.85 } : p),
    },
} satisfies BotDef;
