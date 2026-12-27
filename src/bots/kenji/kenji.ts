import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'kenji',
    name: 'Kenji',
    rating: 1800,
    category: 'advanced',
    pace: 7,
    look: { bg: '#33597f', skin: '#eec39a', hair: '#15151a', style: 'short', glasses: true, outfit: 'turtleneck', shirt: '#2e3138', face: 'oval' },
    bio: {
        pt: 'Sólido e posicional. Erra pouco, não se abala e espera você errar.',
        en: 'Solid and positional. Rarely errs, never rattles, and waits for your mistake.',
    },
    coaching: COACHING.quiet,
    profile: {
        ...base,
        depth: 5,
        discipline: 0.95,
        precision: 0.9,
        tunnel: 0.05,
        longSight: 0.95,
        aggression: -0.2,
        greed: 0.1,
        trades: 0.2,
        checks: 0,
        tilt: 0.05,
        composure: 0.9,
        endgame: 0.8,
        openings: op(
            ['d4 d5 c4', 4],
            ['Nf3', 2],
            ['c4', 2],
            ['e4 e5 Nf3 Nc6 Bb5', 2],
            ['d4 Nf6 c4 e6', 3],
            ['e4 c6', 2],
        ),
        bookDepth: 14,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
