import { match, when } from "../match";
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
