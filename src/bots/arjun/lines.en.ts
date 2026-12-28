import { match, when } from "../match";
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
