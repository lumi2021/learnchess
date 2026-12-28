/* O professor da internet que deu defeito. Tem dois lados: enquanto você vai bem, é o professor simpático;
   quando a sua chance de vitória cai abaixo de 35%, a versão
   corrompida assume, e só devolve o lugar acima de 65% (ver personas). O jogo é o mesmo nos dois lados. */
import { COACHING } from "../advice";
import { byWinChance } from "../persona";
import { base } from "../shared";
import type { BotDef } from "../types";
import { EVIL_EN } from "./evil.en";
import { EVIL_PT } from "./evil.pt";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";
import openings from "./openings";

export default {
    id: "coach",
    name: "Chess Coach",
    rating: 2320,
    category: "master",
    pace: 4,
    look: {
        bg: "#1f4e5f",
        skin: "#dcae96",
        hair: "#1a1210",
        style: "curlytop",
        face: "long",
        glasses: true,
        beard: "goatee",
        outfit: "hoodie",
        shirt: "#7d1118",
        errorGlow: true,
    },
    bio: {
        pt: "Um professor simpático de xadrez... que não perdoa erros.",
        en: "A friendly chess coach... that doesn't forgives a mistake.",
    },
    /* professor: teoria afiada, desenvolve e coordena antes de atacar, tira o seu contrajogo e adora uma armadilha.
       Pesos escolhidos à mão (não ajustados em partidas); ver engine/style.js */
    coaching: COACHING.mentor,
    profile: {
        ...base,
        depth: 8,
        engineDepth: 11,
        discipline: 1,
        precision: 1,
        tunnel: 0,
        longSight: 1,
        greed: 0,
        checks: 0,
        tilt: 0,
        composure: 1,
        endgame: 0.9,
        openings,
        bookDepth: 12,
        margin: 35,
        style: {
            coordination: 7,
            worstPiece: 5,
            prophylaxis: 5,
            trap: 12,
            demanding: 6,
            preparedCheck: 4,
            looseCheck: -5,
            kingAttack: 4,
            tactics: 3,
            exploit: 4,
            trade: 2,
            tricky: -10,
        },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
    personas: {
        evil: { look: { bg: "#050505", stare: true }, lines: { pt: EVIL_PT, en: EVIL_EN }, coaching: COACHING.bully },
    },
    persona: byWinChance({ below: "evil", margin: 15 }),
} satisfies BotDef;
