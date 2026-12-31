import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Namaste. Make yourself at home in the centre.",
            "Take whatever you like. We'll talk later.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. A pawn for an open diagonal."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit. Accepting is also counterattacking."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Stepping back is only the start of the leap."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Patient like me. Interesting."]),
            when({ who: "bot" }, ["{opening}. The bishop on the long diagonal sees far."]),
            when({ who: "player" }, ["The {opening}. Thank you for giving me a target."]),
        ),
        thinking: [
            "The bishops wake up first.",
            "Take the centre. For now.",
        ],
        idle: [
            "Advance early and you create targets early.",
        ],
        waiting: [
            "Watch the diagonals while you think.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your pieces lost its support. The diagonal smiles."]),
            any([
                "The tension is ripe. Almost time to break.",
            ]),
        ),
        idle: [
            "A big centre is pretty. And heavy to carry.",
        ],
        waiting: [
            "Every move you make leaves a square behind.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["I came out with extra material. Calm and precision."]),
            any([
                "Fewer pieces, more truth in the squares.",
            ]),
        ),
        idle: [
            "In the endgame, the king is the last teacher.",
        ],
        waiting: [
            "Breathe. The board is wider now.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "The end is already drawn on the diagonal.",
            ]),
            when({ mating: "player" }, [
                "Interesting. My king needs some quiet.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["The diagonal has done its job.", "Your centre can no longer hold itself up."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "The position still has resources.",
                "The bigger the centre, the bigger the target.",
            ]),
            byDefault([
                "Control from a distance…",
                "When to break? Not yet.",
                "That pawn went a little too far.",
            ]),
        ),
        idle: ["Pawns don't move backwards. Remember that."],
        waiting: ["Think about the move you cannot take back.", "No hurry. Tension suits me."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "The diagonal thanks you.",
                "Waiting is a move.",
                "Your centre is interesting. For me.",
            ]),
            when({ who: "player", quality: "great" }, ["Excellent. You didn't give in to the tension."]),
            when({ who: "player", quality: "blunder" }, ["That pawn is never coming back."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["The queen. The centre was hers, after all."]),
            when({ who: "bot" }, ["{a} was far from home.", "I'll take {a}, respectfully."]),
            when({ who: "player", captured: "queen" }, ["I lost the queen. The diagonal remains."]),
            when({ who: "player" }, ["Well spotted.", "{a} is gone. Recalculating the counterattack."]),
        ),
        check: match(
            when({ who: "bot" }, ["Check, from a distance."]),
            when({ who: "player" }, ["The king takes a walk."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Two pieces that went too far."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["I give material and keep the squares."]),
        ),
        castle: match(
            when({ who: "player" }, ["Your king has hidden. The diagonals are still open."]),
            byDefault(["My king behind the bishop, just how I like it."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Two targets, no support. Structure comes first."]),
            byDefault(["I attacked two and forgot to defend one. Mine."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["A check without a base holds nothing up."]),
            byDefault(["A check with no diagonal behind it. My mistake."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Without queens, the diagonals rule."]),
            byDefault(["A trade. Structure is what counts."]),
        ),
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
    win: ["The centre fell. Thank you for the game."],
    resign: ["The centre fell. Thank you for the game."],
    lose: ["Your centre held. Well deserved."],
    draw: ["A draw. The tension never resolved."],
};
