import { match, when } from "../match";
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
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["There is an attack on {y} on {s}."]),
            when({ warning: "loose" }, ["{Y} on {s} is undefended."]),
            when({ warning: "coming" }, ["A fork on {y} ({s}) and {y2} ({s2}) is available."]),
        ),
        explain: ["{Plan}. The reply: {counter}."],
        plan: match(
            when({ idea: "kingAttack" }, ["I’m gathering pieces against your king"]),
            when({ idea: "storm" }, ["my pawns are going to march at your king"]),
            when({ idea: "passer" }, ["I’m betting on a passed pawn coming through {s}"]),
            when({ idea: "outpost" }, ["I want my knight planted on {s}"]),
            when({ idea: "file" }, ["I want to own the {f}-file"]),
            when({ idea: "fianchetto" }, ["my bishop on {s} holds everything together on the long diagonal"]),
            when({ idea: "break" }, ["I’m preparing a pawn break to open things up"]),
            when({ idea: "weakPawn" }, ["I’m aiming at your pawn on {s}"]),
            when({ idea: "develop" }, ["I want to finish developing before you do"]),
        ),
        counter: match(
            when({ method: "tradeAttacker" }, ["trade off one of the pieces near your king: no attackers, no attack"]),
            when({ method: "addDefender" }, ["bring one more defender next to your king"]),
            when({ method: "centre" }, ["open the centre: a wing attack is answered in the middle"]),
            when({ method: "blockade" }, ["park a piece right in front of that pawn: blocked, it goes nowhere"]),
            when({ method: "attackPasser" }, ["start attacking that pawn before it runs, so I have to spend pieces on it"]),
            when({ method: "evict" }, ["one of your pawns can take that square away from me. Find which"]),
            when({ method: "tradeIt" }, ["fight for the square with a piece and force me to trade the knight"]),
            when({ method: "contest" }, ["contest the file with one of your heavy pieces"]),
            when({ method: "tradeGuard" }, ["try to trade that bishop: without it the squares around it get weak"]),
            when({ method: "pryShield" }, ["push your rook pawn to pry open its shelter"]),
            when({ method: "holdCentre" }, ["back up your centre with another pawn before I break it"]),
            when({ method: "defendPawn" }, ["give it a defender now, before I add pressure"]),
            when({ method: "strikeCentre" }, ["don’t give me the centre for free: push a central pawn"]),
            when({ method: "develop" }, ["get your pieces off the back rank before going on adventures"]),
        ),
    },
};
