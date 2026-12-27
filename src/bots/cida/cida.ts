import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'dona-cida',
    name: 'Dona Cida',
    rating: 750,
    category: 'beginner',
    pace: 4,
    look: { bg: '#b86b8f', skin: '#e5b08a', hair: '#cfcfcf', style: 'bun', glasses: true, outfit: 'sweater', shirt: '#7a5a9e', extras: ['earrings', 'blush'], face: 'wide' },
    bio: {
        pt: 'Joga para proteger a família inteira de peças. Não gosta de trocar e raramente ataca.',
        en: 'Plays to keep her whole family of pieces safe. Dislikes trading and seldom attacks.',
    },
    coaching: COACHING.protective,
    profile: {
        ...base,
        depth: 2,
        discipline: 0.35,
        precision: 0.4,
        tunnel: 0.55,
        longSight: 0.35,
        aggression: -0.9,
        greed: 0.1,
        trades: -0.8,
        checks: 0,
        tilt: 0.2,
        composure: 0.4,
        endgame: 0.4,
        openings: op(['e4 e6', 3], ['d4 Nf6 c4 e6', 1], ['d3', 2], ['e3', 2], ['Nf3', 1]),
        bookDepth: 4,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
