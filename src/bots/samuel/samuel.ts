import { base, op } from "../shared";
import type { BotDef } from "../types";
import { LINES_EN } from "./lines.en";
import { LINES_PT } from "./lines.pt";

export default {
    id: "samuel",
    name: "samuel",
    rating: "???",
    category: "intermediate",
    pace: 200,
    look: {
        bg: "#33597f",
        skin: "#9a6440",
        hair: "#17110e",
        style: "afro",
        glasses: false,
        outfit: "suit",
        shirt: "#34405c",
        accent: "#c2352b",
        extras: ["bowtie", "muttonchops", "sunglasses"],
        face: "oval",
    },
    bio: {
        pt: "Um larper completo. Surpreendentemente, aprendeu a jogar xadrez ontem.",
        en: "A complete larper. Surprisingly, learned how to play chess yesterday.",
    },
    profile: {
        ...base,
        tactician: 0.2,
        depth: 5,
        discipline: 0.95,
        precision: 0.7,
        tunnel: 1,
        longSight: 0.95,
        aggression: -0.2,
        greed: 0.1,
        trades: 0,
        checks: 0,
        tilt: 0.05,
        composure: 0.9,
        endgame: 0.8,
        openings: op(
            ["d4 d5 c4", 4],
            ["Nf3", 2],
            ["c4", 2],
            ["e4 e5 Nf3 Nc6 Bb5", 2],
            ["d4 Nf6 c4 e6", 3],
            ["e4 c6", 2],
        ),
        bookDepth: 14,
    },
    lines: {
        pt: LINES_PT,
        en: LINES_EN,
    },
} satisfies BotDef;
