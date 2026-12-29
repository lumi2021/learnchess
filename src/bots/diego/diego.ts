import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'diego',
    name: 'Diego Gambito',
    rating: 1100,
    category: 'intermediate',
    pace: 3,
    look: { bg: '#4a7fb5', skin: '#d29a72', hair: '#2a1b12', style: 'curly', outfit: 'jacket', shirt: '#e8e4dc', accent: '#4a7fb5', beard: 'stubble', face: 'square' },
    bio: {
        pt: 'Argentino de clube de bairro. Se há um peão para sacrificar na abertura, ele sacrifica. Ataca bonito e defende mal.',
        en: 'A club player from Argentina. If there is a pawn to sacrifice in the opening, he sacrifices it. Attacks beautifully, defends badly.',
    },
    coaching: COACHING.showoff,
    profile: {
        ...base,
        tactician: 0.7, depth: 3, discipline: 0.6, precision: 0.72, tunnel: 0.25, longSight: 0.7, aggression: 0.9, greed: 0.05, trades: -0.6, checks: 0.6, tilt: 0.6, composure: 0.5, endgame: 0.25,
        openings: op(['e4 e5 f4', 5], ['e4 e5 Nf3 Nc6 Bc4 Bc5 b4', 4], ['d4 d5 e4', 3], ['e4 e5 d4 exd4 c3', 3], ['e4 c5 b4', 2], ['e4 d5', 1], ['d4 Nf6 c4 e5', 2]),
        bookDepth: 8,
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
