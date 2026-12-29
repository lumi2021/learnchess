import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'marina',
    name: 'Marina Tática',
    rating: 1500,
    category: 'advanced',
    pace: 5,
    look: { bg: '#5a53a6', skin: '#d9a47c', hair: '#2b1d3a', style: 'short', outfit: 'jacket', shirt: '#c56b3c', accent: '#f4efe4', extras: ['earrings'], face: 'diamond' },
    bio: {
        pt: 'Caça garfos e cravadas. Calcula bem, mas confia demais no próprio ataque.',
        en: 'Hunts forks and pins. Calculates well but trusts her attack too much.',
    },
    coaching: COACHING.teaser,
    profile: {
        ...base,
        tactician: 1,
        depth: 4,
        discipline: 0.75,
        precision: 0.75,
        tunnel: 0.15,
        longSight: 0.8,
        aggression: 0.6,
        greed: 0.4,
        trades: 0,
        checks: 0.4,
        tilt: 0.5,
        composure: 0.6,
        endgame: 0.5,
        openings: op(
            ['e4 c5', 5],
            ['e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', 4],
            ['d4 Nf6 c4 g6', 3],
            ['e4 e5 Nf3 Nc6 d4', 1],
        ),
        bookDepth: 10,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
