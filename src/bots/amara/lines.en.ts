import { match, when } from "../match";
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
