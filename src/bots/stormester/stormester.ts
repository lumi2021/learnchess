/* Paródia de um grande enxadrista: repertório tirado de partidas reais, pesos do estilo ajustados nelas. */
import { COACHING } from "../advice";
import { base } from "../shared";
import type { BotDef } from "../types";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";
import openings from "./openings";

export default {
    id: "stormester",
    name: "Magnus Stormester",
    rating: 2450,
    category: "grandmaster",
    pace: 5,
    look: {
        bg: "#2c4a6e",
        skin: "#f1c7a0",
        hair: "#6b4a2b",
        style: "quiff",
        outfit: "sweater",
        shirt: "#394b63",
        accent: "#b9d8ea",
        eyes: "#3d6b8a",
        extras: ["scarf"],
        face: "square",
        beard: "short",
    },
    bio: {
        pt: "Grande mestre das geadas: melhora a pior peça, previne as suas ideias e aperta devagar até sobrar um erro.",
        en: "The frost grandmaster: improves his worst piece, prevents your ideas and squeezes slowly until a mistake is left over.",
    },
    coaching: COACHING.quiet,
    profile: {
        ...base,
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
        plans: { structure: { cp: 20 }, tension: { cp: 10, often: .6 }, endPawns: { cp: 15 } },
        margin: 30,
        style: {
            worstPiece: 5,
            squeeze: 5,
            restriction: 5,
            prophylaxis: 7,
            drawSense: 5,
            exploit: 5,
            coordination: 7,
            demanding: 9,
            preparedCheck: 3,
            looseCheck: 9,
            counter: 4,
            trade: 9,
            tactics: -2,
            space: -2,
            kingAttack: -5,
            tricky: -20,
        },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
