/* Um gato laranja. Motor no máximo, com gosto por armadilhas: entre os lances quase tão bons quanto o melhor,
   prefere o que arma uma armadilha (trap), o que parece ruim de cara (tricky) e o que deixa você com uma única
   resposta (demanding). Com daring, aceita jogar um pouco pior por um lance capcioso (!?). */
import { COACHING } from '../advice';
import { base, op } from '../shared';
import type { BotDef } from '../types';
import { LINES_EN } from './lines.en';
import { LINES_PT } from './lines.pt';

export default {
    id: 'pandora',
    name: 'Pandora',
    rating: '???',
    category: 'special',
    pace: 4,
    look: { bg: '#3b2a4f', skin: '#ee8c2e', hair: '#b85a12', style: 'cat' },
    bio: {
        pt: 'Um gato laranja que só quer brincar. Não abra a caixa.',
        en: 'An orange cat that only wants to play. Do not open the box.',
    },
    coaching: COACHING.cat,
    profile: {
        ...base,
        tactician: 0.8,
        depth: 8,
        engineDepth: 12,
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
            ['e4 e5 Nf3 Nf6 Nxe5 Nc6', 3],
            ['d4 d5 e4 dxe4 Nc3', 2],
            ['e4 e5 d4 exd4 c3', 2],
            ['e4 c5 d4 cxd4 c3', 2],
            ['e4 e5 f4', 2],
            ['e4', 2],
            ['d4 Nf6 c4 e5', 2],
            ['e4 c5', 2],
        ),
        bookDepth: 6,
        margin: 20,
        candidates: 7,
        daring: 70,
        style: { trap: 60, tricky: 25, demanding: 20 },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
