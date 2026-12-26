/* O professor da internet que deu defeito: explica o que está fazendo, como numa aula, enquanto te humilha.
   O comportamento ainda é o básico (joga forte e sem estilo próprio); vai ser ajustado depois. */
import { base, op } from "../shared";
import type { BotDef } from "../types";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";

export default {
    id: "gothbot",
    name: "Goth.exe",
    rating: 2500,
    category: "special",
    pace: 4,
    look: {
        bg: "#2a0d12",
        skin: "#d9a883",
        hair: "#17110f",
        style: "short",
        outfit: "hoodie",
        shirt: "#16161b",
        eyes: "#ff2b2b",
        face: "oval",
        beard: "short",
        extras: ["glitch"],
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
} satisfies BotDef;
