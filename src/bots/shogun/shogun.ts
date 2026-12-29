/* Paródia de um grande enxadrista: repertório tirado de partidas reais, pesos do estilo ajustados nelas. */
import { COACHING } from "../advice";
import { base } from "../shared";
import type { BotDef } from "../types";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";
import openings from "./openings";

export default {
    id: "shogun",
    name: "Shogun Nakamura",
    rating: 2420,
    category: "grandmaster",
    pace: 2,
    look: {
        bg: "#a3302a",
        skin: "#dba878",
        hair: "#14100f",
        style: "spiky",
        outfit: "kimono",
        shirt: "#22262f",
        extras: [],
        face: "square",
        beard: "goatee",
    },
    bio: {
        pt: "Comandante veloz: deixa as peças sempre ativas, inventa problemas táticos e fica ainda mais perigoso quando está pior.",
        en: "A fast commander: keeps every piece active, invents tactical problems and gets even more dangerous when worse off.",
    },
    coaching: COACHING.showoff,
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
        openings,
        bookDepth: 14,
        plans: { fianchetto: { cp: 30, often: .5 }, endPawns: { cp: 15 } },
        margin: 30,
        style: {
            activity: 5,
            tactics: 5,
            counter: 8,
            activeDefense: 6,
            demanding: 8,
            coordination: 11,
            preparedCheck: 6,
            squeeze: 4,
            prophylaxis: 4,
            exploit: 3,
            trade: 8,
            kingAttack: 3,
            drawSense: -11,
            space: -5,
            tricky: -20,
        },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
