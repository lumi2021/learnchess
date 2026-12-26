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
};
