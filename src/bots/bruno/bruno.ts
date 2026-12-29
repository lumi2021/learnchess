import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'bruno',
    name: 'Bruno Ataque',
    rating: 550,
    category: 'beginner',
    pace: 2,
    look: { bg: '#c2463b', skin: '#c98d65', hair: '#1f1a17', style: 'cap', outfit: 'jacket', shirt: '#2f3b55', accent: '#e8e4dc', face: 'square' },
    bio: {
        pt: 'Só conhece uma direção: para a frente. Sacrifica primeiro e pensa depois.',
        en: 'Knows only one direction: forward. Sacrifices first, thinks later.',
    },
    coaching: COACHING.showoff,
    profile: {
        ...base,
        tactician: 0.6,
        depth: 2,
        discipline: 0.3,
        precision: 0.55,
        tunnel: 0.5,
        longSight: 0.5,
        aggression: 1,
        greed: 0.2,
        trades: -0.3,
        checks: 0.9,
        tilt: 0.9,
        composure: 0.4,
        endgame: 0.2,
        openings: op(
            ['e4 e5 f4', 4],
            ['e4 e5 Nf3 Nc6 Bc4 Bc5 b4', 2],
            ['e4 e5 Nc3', 1],
            ['e4 c5 d4', 2],
            ['e4 d5', 2],
            ['d4 e5', 1],
        ),
        bookDepth: 6,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
