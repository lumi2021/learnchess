/* O professor da internet que deu defeito. Tem dois lados: enquanto você vai bem, é o professor simpático;
   quando a partida vira contra você, a versão corrompida assume (ver personas). Joga sempre igual. */
import { byWinChance } from "../persona";
import { base, op } from "../shared";
import type { BotDef } from "../types";
import { EVIL_EN } from "./evil.en";
import { EVIL_PT } from "./evil.pt";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";

export default {
    id: "gothbot",
    name: "Goth.exe",
    rating: 2500,
    category: "special",
    pace: 4,
    look: {
        bg: '#1f4e5f', skin: '#dcae96', hair: '#1a1210', style: 'curlytop', face: 'long', glasses: true, beard: 'goatee', outfit: 'hoodie', shirt: '#7d1118',
        errorGlow: true,
    },
    bio: {
        pt: "Era um professor simpático de xadrez. A última atualização corrompeu alguma coisa. A aula continua.",
        en: "It used to be a friendly chess coach. The last update corrupted something. The lesson goes on.",
    },
    profile: {
        ...base,
        depth: 7,
        discipline: 1,
        precision: 0.9,
        tunnel: 0.05,
        longSight: 0.9,
        aggression: 0.5,
        checks: 0.3,
        tilt: 0,
        composure: 1,
        endgame: 0.9,
        openings: op(
            ["e4 e5 Nf3 Nc6 Bc4", 3],
            ["e4 e5 Nf3 Nc6 d4", 2],
            ["d4 d5 c4", 2],
            ["d4 d5 Nf3 Nf6 Bf4", 2],
            ["e4 c6", 3],
            ["e4 c5", 1],
            ["d4 Nf6 c4 g6", 1],
        ),
        bookDepth: 10,
    },
    lines: { pt: LINES_PT, en: LINES_EN },
    personas: {
        evil: { look: { bg: '#050505', stare: true }, lines: { pt: EVIL_PT, en: EVIL_EN } },
    },
    persona: byWinChance({ below: 'evil' }),
} satisfies BotDef;
