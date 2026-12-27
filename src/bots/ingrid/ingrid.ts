import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'ingrid',
    name: 'Ingrid Sistema',
    rating: 1350,
    category: 'intermediate',
    pace: 4,
    look: { bg: '#8fa7b3', skin: '#f3d1b0', hair: '#e3c47e', style: 'long', glasses: true, outfit: 'turtleneck', shirt: '#3f5560', eyes: '#3d6b8a', face: 'long' },
    bio: {
        pt: 'Engenheira sueca. Monta a mesma estrutura contra qualquer coisa, não arrisca e troca peças até sobrar só o que ela entende.',
        en: 'An engineer from Sweden. Builds the same setup against anything, takes no risks and trades down until only what she understands is left.',
    },
    coaching: COACHING.quiet,
    profile: {
        ...base, depth: 4, discipline: 0.9, precision: 0.77, tunnel: 0.12, longSight: 0.75, aggression: -0.5, greed: 0.25, trades: 0.7, checks: 0.1, tilt: 0.15, composure: 0.85, endgame: 0.7,
        openings: op(['d4 d5 Bf4 Nf6 e3 c5 c3', 6], ['d4 Nf6 Bf4', 4], ['d4 d5 Nf3 Nf6 Bf4 e6 e3', 3], ['e4 c6', 4], ['d4 d5', 3]),
        bookDepth: 8,
        plans: { structure: { cp: 60 }, earlyCastle: { cp: 70 } },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
