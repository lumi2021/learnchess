import { match, otherwise, over, under, when } from "../match";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Che, are we playing chess or doing accounting?",
        "Fair warning: I don't count pawns.",
    ],
    opening: {
        default: {
            me: ["{opening}. Buckle up."],
            you: ["The {opening}? Too quiet, let me spice it up."],
        },
        gambit: {
            me: ["{opening}! Take the pawn, don't be shy."],
            you: ["A gambit from you? Now we're friends."],
        },
        defense: {
            me: ["{opening}. I only defend long enough to set up the attack."],
            you: ["The {opening}? Building a wall? I'll bring the hammer."],
        },
    },
    thinking: {
        winning: ["A screamer of a goal is coming.", "This is a party now."],
        losing: ["Material is an illusion. Mostly.", "It's not over till the last minute."],
        default: [
            "Where's your king? Ah, there.",
            "Sacrifice, or sacrifice more?",
            "That diagonal is calling me.",
        ],
    },
    idle: {
        waiting: ["Attack, don't nap.", "The mate is getting cold."],
        default: ["At my club, whoever trades queens buys the coffee."],
    },
    me: {
        capture: match(
            when({ piece: "queen", by: "pawn" }, ["A pawn! A humble pawn took the queen!"]),
            when({ piece: ["rook", "queen"], clock: under(20_000) }, ["No time to celebrate! Play, play!"]),
            when({ piece: "queen", material: over(500) }, ["It's a party now. I couldn't lose this if I tried."]),
            when({ piece: "queen" }, ["La dama! What a night."]),
            when({ when: (f) => f.plies < 16 }, ["We've barely started and I'm already taking {a}!"]),
            otherwise(["{a} is mine, for now.", "Even I accept a present."]),
        ),
        check: match(
            when({ piece: ["rook", "queen"] }, ["Jaque, and I'm taking {a} too!"]),
            when({ by: "pawn" }, ["Check from a pawn. Humiliating, no?"]),
            otherwise(["Jaque!", "Check, and there's more where that came from."]),
        ),
        fork: ["Two at once, like a good dribble."],
        sacrifice: ["Here, it's yours. The attack is mine."],
        default: ["Spice.", "One more into the attack.", "Look how pretty."],
    },
    you: {
        capture: {
            queen: ["No! Not her! Now it's a drama."],
            default: ["One piece more, one piece less.", "Well, {a} was in the way anyway."],
        },
        check: ["My king enjoys a stroll."],
        great: ["Ooh! I applaud that one."],
        blunder: ["Ay, ay, ay. Don't do that to yourself."],
    },
    both: {
        castle: ["Castling. It's getting serious, or boring."],
        trade: {
            queen: ["No queens? How sad."],
            default: ["Trades, trades… I wanted fire."],
        },
    },
    end: {
        win: ["Goal! Thanks for the game."],
        lose: ["You got me. Rematch, always a rematch."],
        draw: ["A draw after all that fire? Unfair."],
    },
};
