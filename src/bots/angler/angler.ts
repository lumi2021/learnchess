/* Paródia de um grande campeão: repertório tirado de partidas reais, pesos do estilo ajustados nelas. */
import { COACHING } from "../advice";
import openings from "./openings";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";
import { base } from "../shared";
import type { BotDef } from "../types";

export default {
    id: "angler",
    name: "Angler Bob",
    rating: 2400,
    category: "grandmaster",
    pace: 4,
    look: {
        bg: "#2f5d62",
        skin: "#e9bd98",
        hair: "#6e5a44",
        style: "short",
        outfit: "jacket",
        shirt: "#6b6b45",
        accent: "#8fb0b5",
        eyes: "#3d6b8a",
        extras: ["bucketHat"],
        face: "long",
        beard: true,
        beardColor: "#b4aa9a",
    },
    bio: {
        pt: "Pescador paciente: restringe suas peças, toma espaço, ocupa as casas fracas e só dá xeque quando o resto do cardume já chegou.",
        en: "A patient angler: restricts your pieces, grabs space, settles on weak squares and only checks once the rest of the shoal has arrived.",
    },
    coaching: COACHING.quiet,
    profile: {
        ...base,
        tactician: 0.9,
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
        plans: { fianchetto: { cp: 30, often: .45 }, earlyCastle: { cp: 25 } },
        margin: 30,
        style: {
            restriction: 5,
            space: 5,
            weakSquares: 5,
            coordination: 7,
            preparedCheck: 5,
            looseCheck: -7,
            activeDefense: 2,
            demanding: 8,
            worstPiece: 2,
            prophylaxis: 4,
            drawSense: 4,
            exploit: 9,
            trade: 5,
            tricky: -20,
        },
    },
    lines: { pt: LINES_PT, en: LINES_EN },
} satisfies BotDef;
