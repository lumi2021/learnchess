import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'lia',
    name: 'Lia',
    rating: 950,
    category: 'intermediate',
    pace: 5,
    look: { bg: '#3c8f8a', skin: '#f3d1b0', hair: '#c0582b', style: 'long', glasses: true, outfit: 'hoodie', shirt: '#46507a', eyes: '#3f7d5a', extras: ['headset', 'freckles'], face: 'heart' },
    bio: {
        pt: 'Estudou aberturas em vídeo e joga o começo direitinho. Depois do repertório, se perde um pouco.',
        en: 'Studied openings on video and starts well. Gets a bit lost once theory ends.',
    },
    coaching: COACHING.friend,
    profile: {
        ...base,
        tactician: 0.5,
        depth: 3,
        discipline: 0.65,
        precision: 0.5,
        tunnel: 0.35,
        longSight: 0.6,
        aggression: 0.1,
        greed: 0.3,
        trades: 0.1,
        checks: 0.2,
        tilt: 0.6,
        composure: 0.3,
        endgame: 0.25,
        openings: op(
            ['e4 e5 Nf3 Nc6 Bc4', 4],
            ['e4 e5 Nf3 Nc6 d4', 1],
            ['e4 c5', 3],
            ['d4 d5 c4', 2],
            ['d4 d5 c4 c6', 2],
            ['e4 e5 Nf3 Nc6 Bb5 a6', 1],
        ),
        bookDepth: 12,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
