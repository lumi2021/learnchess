import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'maquina',
    name: 'Turbina',
    rating: 2500,
    category: 'grandmaster',
    pace: 3,
    look: { bg: '#4b5563', skin: '#aeb8c4', hair: '#6b7280', style: 'bald', robot: true },
    bio: {
        pt: 'O motor do jogo sem nenhuma limitação. Um robô que está aprendendo a jogar conversa fora.',
        en: 'The game engine with no handicaps. A robot still learning small talk.',
    },
    profile: {
        ...base,
        tactician: 0.5,
        depth: 8,
        discipline: 1,
        precision: 1,
        tunnel: 0,
        longSight: 1,
        greed: 0,
        checks: 0,
        tilt: 0,
        composure: 1,
        endgame: 1,
        openings: op(
            ['e4', 3],
            ['d4', 3],
            ['e4 c5', 3],
            ['e4 e5', 2],
            ['d4 Nf6', 3],
            ['d4 d5', 2],
            ['c4', 1],
            ['Nf3', 1],
        ),
        bookDepth: 16,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
