import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Hello. Good game.",
            "Whenever you’re ready.",
            "Let’s go slowly. I like to understand the position.",
            "Good to see you. May it be an interesting game.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. A pawn for time. Seems fair."]),
            when({ openingKind: "gambit", who: "player" }, ["You give up a pawn early. Let's see what it buys."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. I start by having no weaknesses."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. You want a firm structure."]),
            when({ who: "bot" }, ["{opening}. I’m fond of it.", "We’ve reached the {opening}. Many plans here.", "I chose the {opening}. I like what it asks for."]),
            when({ who: "player" }, ["{opening}. I’m fond of it.", "We’ve reached the {opening}. Many plans here.", "So you brought the {opening}. With pleasure."]),
        ),
        thinking: [
            "First, a healthy position.",
            "Each piece in its place. Nothing excessive.",
        ],
        idle: [
            "My grandfather started slowly. So do I.",
        ],
        waiting: [
            "No reason to hurry this early.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your pieces is unprotected. Give it a thought."]),
            any([
                "The game asks for patience now.",
            ]),
        ),
        idle: [
            "Still water reflects best.",
        ],
        waiting: [
            "Look first at what I want.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["I have less material. I still have patience."]),
            any([
                "An endgame. I like endgames.",
            ]),
        ),
        idle: [
            "The king walks slowly, but he gets there.",
        ],
        waiting: [
            "Silence helps. Think.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "The game is reaching its end.",
            ]),
            when({ mating: "player" }, [
                "I see. I must look carefully.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Now, no hurry at all.", "An edge must be looked after.", "I’ll simplify."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "There are still resources.",
                "Defending is playing too.",
                "I’ll wait for a chance.",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "A good knight is worth a whole afternoon.",
            "My grandfather taught me on the porch.",
            "Not every move needs a threat.",
            "I like a long game on a rainy day.",
            "Pawns don’t go back. Think twice.",
            "Silence is good for calculating.",
        ],
        waiting: ["Take your time.", "A hard decision, I know.", "The tea is still hot."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Your turn.",
                "A little better this way.",
                "Nothing new.",
                "We’ll see.",
                "Keeping the tension.",
                "That will do for now.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Beautiful. There is no other word."]),
            when({ who: "player", quality: "great" }, ["Very precise.", "I respect that move.", "You calculated well."]),
            when({ who: "player", quality: "blunder" }, [
                "I don’t think you meant that.",
                "That square wasn’t available.",
                "It happens. Breathe.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["The queen. I imagine that hurt.", "That changes a great deal."]),
            when({ who: "bot" }, [
                "I accept {a}.",
                "A small edge.",
                "Thank you {por}.",
                "The position allowed it.",
            ]),
            when({ who: "player", captured: "queen" }, ["A serious error. I must accept it.", "Without the queen, discipline remains."]),
            when({ who: "player" }, [
                "I see.",
                "You saw it before I did.",
                "{A} is gone. I play on.",
                "Well done.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["The line has opened."]),
            when({ who: "bot" }, ["Check.", "Check. Calmly.", "The king first."]),
            when({ who: "player", discovered: true }, ["Well hidden."]),
            when({ who: "player" }, [
                "Expected.",
                "It’s all right.",
                "The king is safer than he looks.",
                "A step aside.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["King and queen. There is nothing to discuss."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces, one move."]),
            when({ who: "bot" }, ["Two pieces, one answer."]),
            when({ who: "player" }, ["A fork. I failed to respect that square."]),
        ),
        pin: match(
            when({ who: "bot" }, ["That piece will stay where it is."]),
            when({ who: "player" }, ["I am pinned, for now."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["I give material for time."]),
            when({ who: "player" }, ["A sacrifice. I will examine it calmly."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["The pawn arrived."]),
            when({ who: "bot" }, ["{A}. The right piece for this moment."]),
            when({ who: "player", piece: "queen" }, ["You shepherded that pawn well.", "I underestimated that pawn."]),
            when({ who: "player" }, ["{a}. A choice that deserves attention."]),
        ),
        castle: ["Sensible.", "Now we can think about the centre."],
        badFork: match(
            when({ who: "player" }, ["Chase two rabbits…"]),
            byDefault(["I watched two targets and forgot myself."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["A check without patience."]),
            byDefault(["I attacked without preparing. That was a mistake."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["The queens leave. The game breathes."]),
            byDefault(["A fair exchange."]),
        ),
        enPassant: ["En passant. The quietest rule."],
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
    win: [
        "Thank you for the game.",
        "Decided by details.",
        "Play again whenever you like.",
    ],
    resign: ["Thank you for this game."],
    lose: [
        "You played better. Congratulations.",
        "A good loss. I’ll study it.",
        "A deserved win.",
    ],
    draw: match(
        when({ stalemate: true }, ["Stalemate. Balance finds a way."]),
        byDefault(["Balanced to the end.", "A fair result."]),
    ),
};
