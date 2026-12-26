import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'pipoca',
    name: 'Pipoca',
    rating: 250,
    category: 'beginner',
    pace: 2.5,
    look: { bg: '#e8a13a', skin: '#f1c7a0', hair: '#8a4b23', style: 'curly', outfit: 'hoodie', shirt: '#d9483b', extras: ['freckles', 'blush'], face: 'round' },
    bio: {
        pt: 'Aprendeu a jogar semana passada. Adora dar xeque e quase nunca olha o tabuleiro inteiro.',
        en: 'Learned to play last week. Loves giving check and rarely looks at the whole board.',
    },
    profile: {
        ...base,
        depth: 1,
        discipline: 0.1,
        precision: 0.25,
        tunnel: 0.9,
        longSight: 0.15,
        aggression: 0.3,
        greed: 0.8,
        checks: 1,
        tilt: 0.5,
        composure: 0.2,
        endgame: 0.1,
        openings: op(['e4', 3], ['h4', 1], ['a4', 1], ['e4 e5 Qh5', 3]),
        bookDepth: 0,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
    hooks: {
        // conta os próprios xeques, muito orgulhoso
        say: (moment, ctx) =>
            moment === 'me.check' && ctx.checksGiven >= 3
                ? {
                      pt: 'xeque número ' + ctx.checksGiven + '!! tô contando',
                      en: 'check number ' + ctx.checksGiven + '!! i’m counting',
                  }
                : undefined,
    },
} satisfies BotDef;
