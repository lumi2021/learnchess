import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'amara',
    name: 'Amara Pressão',
    rating: 2000,
    category: 'master',
    pace: 6,
    look: { bg: '#1f6f5c', skin: '#6f4430', hair: '#14100f', style: 'bun', outfit: 'suit', shirt: '#d1a23a', accent: '#14100f', extras: ['earrings'], face: 'diamond' },
    bio: {
        pt: 'Advogada nigeriana. Tira os seus melhores lances um a um: melhora a pior peça, impede o seu plano e aperta até alguma coisa ceder.',
        en: 'A lawyer from Nigeria. Takes your good moves away one by one: improves her worst piece, stops your plan and squeezes until something gives.',
    },
    coaching: COACHING.quiet,
    profile: {
        ...base, depth: 8, engineDepth: 5, discipline: 1, precision: 0.93, tunnel: 0.03, longSight: 0.95, greed: 0, checks: 0, tilt: 0.05, composure: 0.95, endgame: 0.8,
        margin: 45, style: { restriction: 9, prophylaxis: 8, worstPiece: 6, squeeze: 6, space: 4, coordination: 5, looseCheck: -5 },
        openings: op(['d4 d5 c4', 4], ['c4', 3], ['e4 c5 Nf3 Nc6 Bb5', 2], ['e4 e6', 3], ['d4 Nf6 c4 e6', 3]),
        bookDepth: 12,
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
