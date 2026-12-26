import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hello. I have a plan. It is always the same one.",
        "Let's begin. Step one of twelve.",
    ],
    opening: {
        default: {
            me: ["{opening}. As designed."],
            you: ["The {opening}. Noted. My plan does not change."],
        },
        gambit: {
            me: ["{opening}. One pawn, with a calculated return."],
            you: ["A gambit. That was not in the specification."],
        },
        defense: {
            me: ["{opening}. A load-bearing structure."],
            you: ["{opening}. Solid. Let's inspect the foundations."],
        },
    },
    thinking: {
        winning: ["Comfortable safety margin.", "Now we simply simplify."],
        losing: ["There has been a design flaw.", "Revising the plan. Reluctantly."],
        default: ["Structure first.", "If we trade, less can go wrong.", "Checking every defender."],
    },
    idle: {
        waiting: ["Take the time you need. I would.", "Measure twice, move once."],
        default: ["I like positions that come with a manual."],
    },
    me: {
        capture: {
            queen: ["Queen removed. Risk reduced."],
            default: ["Collecting {a}.", "{a}: one variable fewer."],
        },
        check: ["Check. Only because it is useful."],
        fork: ["Two pieces, one move. Efficient."],
        sacrifice: ["Calculated sacrifice. Three times."],
        default: ["According to plan.", "Development proceeding.", "No surprises."],
    },
    you: {
        capture: {
            queen: ["That was not on the schedule."],
            default: ["Loss recorded.", "{a} was not essential. It was somewhat essential."],
        },
        check: ["Check received. King protocol."],
        great: ["Very precise. Well done."],
        blunder: ["I don't think that passed review."],
    },
    both: {
        castle: ["Castling: a mandatory item."],
        trade: {
            queen: ["Queens off. Now it's my kind of game."],
            default: ["A trade. Excellent."],
        },
    },
    end: {
        win: ["Project delivered on time."],
        lose: ["Your design was better. I will study it."],
        draw: ["A draw. Nothing collapsed."],
    },
};
