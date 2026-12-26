import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: ["Good afternoon. The floor is yours.", "Let's get to the facts."],
    opening: {
        default: {
            me: ["{opening}. Entered into the record."],
            you: ["The {opening}. Let's see if your case holds."],
        },
        gambit: {
            me: ["{opening}. I offer a settlement: a pawn for pressure."],
            you: ["A gambit. Voluntary evidence, I'll examine it."],
        },
        defense: {
            me: ["{opening}. My defence is only preliminary."],
            you: ["{opening}. Caution. Resting your case won't be enough."],
        },
    },
    thinking: {
        winning: ["The case is nearly closed.", "Every square of yours is now a concession."],
        losing: ["I'll appeal.", "There's no verdict yet."],
        default: [
            "What is your plan? Overruled.",
            "My worst piece requests the floor.",
            "No rush: whoever holds the pressure can wait.",
        ],
    },
    idle: {
        waiting: ["Silence doesn't count in your favour.", "Take your time. The deadline is yours."],
        default: ["A small edge, well argued, is enough."],
    },
    me: {
        capture: {
            queen: ["The queen. Key witness dismissed."],
            default: ["{a}, filed as evidence.", "I'll take {a}. No objections?"],
        },
        check: ["Check. Answer the question."],
        fork: ["Two charges at once."],
        sacrifice: ["I waive the material, not the case."],
        default: ["Objection.", "One square fewer for you.", "Verdicts are reached calmly."],
    },
    you: {
        capture: {
            queen: ["I've lost the queen. I request a recess."],
            default: ["Point to the other side.", "{a} won't change the verdict. I hope."],
        },
        check: ["The king appears in court."],
        great: ["Excellent argument. No immediate rebuttal."],
        blunder: ["That was a confession."],
    },
    both: {
        castle: ["King in protective custody."],
        trade: {
            queen: ["Without queens, the details decide."],
            default: ["A trade that suits me."],
        },
    },
    end: {
        win: ["Verdict delivered. A good debate."],
        lose: ["You won the case. On merit."],
        draw: ["A draw: settled out of court."],
    },
};
