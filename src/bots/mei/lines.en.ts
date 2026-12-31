import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Hi. Play the middlegame, I'll wait for you in the ending.",
            "Good game. I'll just clear away the extras.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. A pawn now, activity later."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit. In an ending, one pawn is a lot."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. A good structure ages well."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. This one usually leads to a long ending."]),
            when({ who: "bot" }, ["{opening}. I know the ending this leads to."]),
            when({ who: "player" }, ["The {opening}. Ok. Let's see where the pawns end up."]),
        ),
        thinking: [
            "I'm already thinking about the endgame.",
            "Good structure now pays off later.",
        ],
        idle: [
            "The opening passes. The pawns remain.",
        ],
        waiting: [
            "Think about your pawns before moving them.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["That undefended piece of yours could shorten things."]),
            any([
                "My moment is getting close.",
            ]),
        ),
        idle: [
            "Every trade is a question: who comes out better?",
        ],
        waiting: [
            "No rush. The endgame will come.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Enough of an edge. Only technique remains."]),
            any([
                "Now we're talking. This is where I live.",
            ]),
        ),
        idle: [
            "Opposition, triangulation, patience.",
        ],
        waiting: [
            "Count your king's tempi.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "The endgame ended sooner than planned.",
            ]),
            when({ mating: "player" }, [
                "I didn't foresee that. Recalculating.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["This is a textbook exercise now.", "Only technique left."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "An active rook is worth a pawn. Let's see.",
                "Is there a fortress here? I think so.",
            ]),
            byDefault([
                "To trade or not…",
                "Which of your pieces do I want to keep on the board?",
                "King to the centre when possible.",
            ]),
        ),
        idle: ["The side with the active king usually laughs last."],
        waiting: ["Every pawn move is a decision for the ending.", "No rush. Endings reward calm."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Improving.", "Slowly.", "Now that piece is useful."]),
            when({ who: "player", quality: "great" }, ["Very good. That changes the whole ending."]),
            when({ who: "player", quality: "blunder" }, ["That will show up in the ending."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["Queens out of the way."]),
            when({ who: "bot" }, ["{a}. One less thing in the way.", "I'll take {a}. It counts in the ending."]),
            when({ who: "player", captured: "queen" }, ["No queen. A hard ending, but still an ending."]),
            when({ who: "player" }, ["Ok, nice.", "I needed {a}. I'll make up for it with activity."]),
        ),
        check: match(
            when({ who: "bot" }, ["Check, to gain a tempo."]),
            when({ who: "player" }, ["The king was coming out anyway."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Two targets. Pick one to save."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Material for a passed pawn. Worth it."]),
        ),
        castle: ["Castling. Later the king goes back to work."],
        badFork: match(
            when({ who: "player" }, ["That fork will cost you in the endgame."]),
            byDefault(["A bad fork. It'll weigh in the endgame."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Every piece counts. You gave that one away with a check."]),
            byDefault(["A check that only lost material."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Perfect, no queens."]),
            byDefault(["Less material, more truth."]),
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
    win: ["Converted. Thanks for the game."],
    resign: ["Converted. Thanks for the game."],
    lose: ["You defended and won. Impressive."],
    draw: ["A theoretical draw. It happens."],
};
