import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'arjun',
    name: 'Arjun Fianqueto',
    rating: 1650,
    category: 'advanced',
    pace: 5,
    look: { bg: '#c9822b', skin: '#a9714b', hair: '#17110e', style: 'short', glasses: true, outfit: 'sweater', shirt: '#2f4858', extras: ['mustache'], face: 'oval' },
    bio: {
        pt: 'Indiano, hipermoderno: deixa você ocupar o centro, aponta os bispos de longe e contra-ataca quando os seus peões já não podem voltar.',
        en: 'From India, a hypermodern player: lets you take the centre, aims his bishops from afar and strikes back once your pawns cannot return.',
    },
    coaching: COACHING.quiet,
    profile: {
        ...base, depth: 4, discipline: 0.85, precision: 0.84, tunnel: 0.1, longSight: 0.95, aggression: 0.2, greed: 0.2, trades: -0.2, checks: 0.2, tilt: 0.25, composure: 0.75, endgame: 0.6,
        openings: op(['d4 Nf6 c4 g6 Nc3 Bg7 e4 d6', 6], ['d4 Nf6 c4 g6 Nc3 d5', 3], ['e4 g6 d4 Bg7', 4], ['e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6', 3], ['Nf3 d5 g3', 4], ['c4 e5 g3', 2]),
        bookDepth: 12,
        plans: { fianchetto: { cp: 80, often: .9 }, tension: { cp: 40 } },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
