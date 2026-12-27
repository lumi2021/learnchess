import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'mei',
    name: 'Mei Final',
    rating: 2300,
    category: 'master',
    pace: 5,
    look: { bg: '#27415e', skin: '#eec39a', hair: '#101014', style: 'short', outfit: 'turtleneck', shirt: '#b3363b', extras: ['headset'], face: 'oval' },
    bio: {
        pt: 'Prodígio chinesa dos finais. Troca na hora certa, ativa o rei e converte vantagens que você nem percebeu que deu.',
        en: 'An endgame prodigy from China. Trades at the right moment, activates her king and converts edges you did not notice giving away.',
    },
    coaching: COACHING.quiet,
    profile: {
        ...base, depth: 8, engineDepth: 9, discipline: 1, precision: 0.99, tunnel: 0, longSight: 1, greed: 0, checks: 0, tilt: 0, composure: 1, endgame: 1,
        margin: 30, style: { trade: 8, drawSense: 4, worstPiece: 5, exploit: 6, prophylaxis: 4, coordination: 4, activity: 3 },
        openings: op(['e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4', 3], ['e4 c6 d4 d5 exd5 cxd5', 2], ['d4 d5 c4 dxc4', 3], ['d4 d5 c4 c6', 2], ['e4 e5 Nf3 Nf6', 3], ['Nf3 d5 g3', 2]),
        bookDepth: 16,
        plans: { structure: { cp: 25 }, endPawns: { cp: 25 } },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
