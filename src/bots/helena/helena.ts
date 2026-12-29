import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'helena',
    name: 'Mestra Helena',
    rating: 2200,
    category: 'master',
    pace: 6,
    look: { bg: '#7a3b4f', skin: '#c68e6a', hair: '#1d1512', style: 'long', outfit: 'suit', shirt: '#2b2b33', accent: '#c9a227', extras: ['earrings'], face: 'heart' },
    bio: {
        pt: 'Ex-campeã regional. Joga de forma limpa, comenta como quem dá uma simultânea e quase não perdoa.',
        en: 'Former regional champion. Plays cleanly, chats like she’s giving a simul, and rarely forgives.',
    },
    coaching: COACHING.strict,
    profile: {
        ...base,
        tactician: 0.4,
        depth: 8,
        engineDepth: 6,
        discipline: 1,
        precision: 0.97,
        tunnel: 0,
        longSight: 1,
        greed: 0,
        checks: 0,
        tilt: 0,
        composure: 1,
        endgame: 1,
        openings: op(
            ['d4', 3],
            ['e4', 2],
            ['e4 c5', 2],
            ['d4 Nf6 c4 e6', 2],
            ['d4 d5 c4 c6', 2],
            ['e4 e5 Nf3 Nc6 Bb5 a6', 2],
        ),
        bookDepth: 16,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
