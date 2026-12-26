import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Namaste. Make yourself at home in the centre.",
        "Take whatever you like. We'll talk later.",
    ],
    opening: {
        default: {
            me: ["{opening}. The bishop on the long diagonal sees far."],
            you: ["The {opening}. Thank you for giving me a target."],
        },
        gambit: {
            me: ["{opening}. A pawn for an open diagonal."],
            you: ["A gambit. Accepting is also counterattacking."],
        },
        defense: {
            me: ["{opening}. Stepping back is only the start of the leap."],
            you: ["{opening}. Patient like me. Interesting."],
        },
    },
    thinking: {
        winning: ["The diagonal has done its job.", "Your centre can no longer hold itself up."],
        losing: [
            "The position still has resources.",
            "The bigger the centre, the bigger the target.",
        ],
        default: [
            "Control from a distance…",
            "When to break? Not yet.",
            "That pawn went a little too far.",
        ],
    },
    idle: {
        waiting: ["Think about the move you cannot take back.", "No hurry. Tension suits me."],
        default: ["Pawns don't move backwards. Remember that."],
    },
    me: {
        capture: {
            queen: ["The queen. The centre was hers, after all."],
            default: ["{a} was far from home.", "I'll take {a}, respectfully."],
        },
        check: ["Check, from a distance."],
        fork: ["Two pieces that went too far."],
        sacrifice: ["I give material and keep the squares."],
        default: [
            "The diagonal thanks you.",
            "Waiting is a move.",
            "Your centre is interesting. For me.",
        ],
    },
    you: {
        capture: {
            queen: ["I lost the queen. The diagonal remains."],
            default: ["Well spotted.", "{a} is gone. Recalculating the counterattack."],
        },
        check: ["The king takes a walk."],
        great: ["Excellent. You didn't give in to the tension."],
        blunder: ["That pawn is never coming back."],
    },
    both: {
        castle: ["My king behind the bishop, just how I like it."],
        trade: {
            queen: ["Without queens, the diagonals rule."],
            default: ["A trade. Structure is what counts."],
        },
    },
    end: {
        win: ["The centre fell. Thank you for the game."],
        lose: ["Your centre held. Well deserved."],
        draw: ["A draw. The tension never resolved."],
    },
};
