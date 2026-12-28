import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hello. Good game.",
        "Whenever you’re ready.",
        "Let’s go slowly. I like to understand the position.",
        "Good to see you. May it be an interesting game.",
    ],
    opening: {
        "default": {
            me: ["{opening}. I’m fond of it.", "We’ve reached the {opening}. Many plans here.", "I chose the {opening}. I like what it asks for."],
            you: ["{opening}. I’m fond of it.", "We’ve reached the {opening}. Many plans here.", "So you brought the {opening}. With pleasure."],
        },
        "gambit": {
            me: ["{opening}. A pawn for time. Seems fair."],
            you: ["You give up a pawn early. Let's see what it buys."],
        },
        "defense": {
            me: ["{opening}. I start by having no weaknesses."],
            you: ["{opening}. You want a firm structure."],
        },
    },
    thinking: {
        winning: ["Now, no hurry at all.", "An edge must be looked after.", "I’ll simplify."],
        losing: [
            "There are still resources.",
            "Defending is playing too.",
            "I’ll wait for a chance.",
        ],
        default: [
            "One moment.",
            "Which is my worst piece?",
            "What do you want to do? That first.",
            "No hurry to open things up.",
            "The weak square is that one.",
            "Improve, then attack.",
            "There are two good moves. Difficult.",
            "If nothing is urgent, I breathe.",
            "An interesting choice of yours.",
            "Piece by piece.",
        ],
    },
    idle: {
        waiting: ["Take your time.", "A hard decision, I know.", "The tea is still hot."],
        default: [
            "A good knight is worth a whole afternoon.",
            "My grandfather taught me on the porch.",
            "Not every move needs a threat.",
            "I like a long game on a rainy day.",
            "Pawns don’t go back. Think twice.",
            "Silence is good for calculating.",
        ],
    },
    me: {
        capture: {
            queen: ["The queen. I imagine that hurt.", "That changes a great deal."],
            default: [
                "I accept {a}.",
                "A small edge.",
                "Thank you {por}.",
                "The position allowed it.",
            ],
        },
        check: {
            discovered: ["The line has opened."],
            default: ["Check.", "Check. Calmly.", "The king first."],
        },
        promotion: {
            queen: ["The pawn arrived."],
            default: ["{A}. The right piece for this moment."],
        },
        fork: {
            royal: ["King and queen. There is nothing to discuss."],
            "3+": ["{n} pieces, one move."],
            default: ["Two pieces, one answer."],
        },
        pin: ["That piece will stay where it is."],
        sacrifice: ["I give material for time."],
        default: [
            "Your turn.",
            "A little better this way.",
            "Nothing new.",
            "We’ll see.",
            "Keeping the tension.",
            "That will do for now.",
        ],
    },
    you: {
        capture: {
            queen: ["A serious error. I must accept it.", "Without the queen, discipline remains."],
            default: [
                "I see.",
                "You saw it before I did.",
                "{A} is gone. I play on.",
                "Well done.",
            ],
        },
        check: {
            discovered: ["Well hidden."],
            default: [
                "Expected.",
                "It’s all right.",
                "The king is safer than he looks.",
                "A step aside.",
            ],
        },
        promotion: {
            queen: ["You shepherded that pawn well.", "I underestimated that pawn."],
            default: ["{a}. A choice that deserves attention."],
        },
        fork: ["A fork. I failed to respect that square."],
        pin: ["I am pinned, for now."],
        sacrifice: ["A sacrifice. I will examine it calmly."],
        brilliant: ["Beautiful. There is no other word."],
        great: ["Very precise.", "I respect that move.", "You calculated well."],
        blunder: [
            "I don’t think you meant that.",
            "That square wasn’t available.",
            "It happens. Breathe.",
        ],
    },
    both: {
        castle: ["Sensible.", "Now we can think about the centre."],
        trade: {
            queen: ["The queens leave. The game breathes."],
            default: ["A fair exchange."],
        },
        enPassant: ["En passant. The quietest rule."],
    },
    end: {
        win: {
            resign: ["Thank you for this game."],
            default: [
                "Thank you for the game.",
                "Decided by details.",
                "Play again whenever you like.",
            ],
        },
        lose: [
            "You played better. Congratulations.",
            "A good loss. I’ll study it.",
            "A deserved win.",
        ],
        draw: {
            stalemate: ["Stalemate. Balance finds a way."],
            default: ["Balanced to the end.", "A fair result."],
        },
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
