import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hi. Play the middlegame, I'll wait for you in the ending.",
        "Good game. I'll just clear away the extras.",
    ],
    opening: {
        default: {
            me: ["{opening}. I know the ending this leads to."],
            you: ["The {opening}. Ok. Let's see where the pawns end up."],
        },
        gambit: {
            me: ["{opening}. A pawn now, activity later."],
            you: ["A gambit. In an ending, one pawn is a lot."],
        },
        defense: {
            me: ["{opening}. A good structure ages well."],
            you: ["{opening}. This one usually leads to a long ending."],
        },
    },
    thinking: {
        winning: ["This is a textbook exercise now.", "Only technique left."],
        losing: [
            "An active rook is worth a pawn. Let's see.",
            "Is there a fortress here? I think so.",
        ],
        default: [
            "To trade or not…",
            "Which of your pieces do I want to keep on the board?",
            "King to the centre when possible.",
        ],
    },
    idle: {
        waiting: ["Every pawn move is a decision for the ending.", "No rush. Endings reward calm."],
        default: ["The side with the active king usually laughs last."],
    },
    me: {
        capture: {
            queen: ["Queens out of the way."],
            default: ["{a}. One less thing in the way.", "I'll take {a}. It counts in the ending."],
        },
        check: ["Check, to gain a tempo."],
        fork: ["Two targets. Pick one to save."],
        sacrifice: ["Material for a passed pawn. Worth it."],
        default: ["Improving.", "Slowly.", "Now that piece is useful."],
    },
    you: {
        capture: {
            queen: ["No queen. A hard ending, but still an ending."],
            default: ["Ok, nice.", "I needed {a}. I'll make up for it with activity."],
        },
        check: ["The king was coming out anyway."],
        great: ["Very good. That changes the whole ending."],
        blunder: ["That will show up in the ending."],
    },
    both: {
        castle: ["Castling. Later the king goes back to work."],
        trade: {
            queen: ["Perfect, no queens."],
            default: ["Less material, more truth."],
        },
    },
    end: {
        win: ["Converted. Thanks for the game."],
        lose: ["You defended and won. Impressive."],
        draw: ["A theoretical draw. It happens."],
    },
};
