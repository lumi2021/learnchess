import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Hello. I have a plan. It is always the same one.",
            "Let's begin. Step one of twelve.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. One pawn, with a calculated return."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit. That was not in the specification."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. A load-bearing structure."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Solid. Let's inspect the foundations."]),
            when({ who: "bot" }, ["{opening}. As designed."]),
            when({ who: "player" }, ["The {opening}. Noted. My plan does not change."]),
        ),
        thinking: [
            "Step two: repeat step one.",
            "Assembly is proceeding per the manual.",
        ],
        idle: [
            "The structure doesn't depend on what you do. Almost.",
        ],
        waiting: [
            "No rush. There's slack in the schedule.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["I detected an unsupported piece of yours. Design flaw."]),
            any([
                "Foundation done. Now the upper floors.",
            ]),
        ),
        idle: [
            "A calculated risk is still a risk. Declined.",
        ],
        waiting: [
            "Check the load before you move.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Material surplus recorded. Simplify."]),
            any([
                "Finishing phase.",
            ]),
        ),
        idle: [
            "Few pieces. Few variables. Excellent.",
        ],
        waiting: [
            "Inspect every square. I'll wait.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Final sequence located. Executing.",
            ]),
            when({ mating: "player" }, [
                "Structural alert around my king.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Comfortable safety margin.", "Now we simply simplify."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["There has been a design flaw.", "Revising the plan. Reluctantly."]),
            byDefault(["Structure first.", "If we trade, less can go wrong.", "Checking every defender."]),
        ),
        idle: ["I like positions that come with a manual."],
        waiting: ["Take the time you need. I would.", "Measure twice, move once."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["According to plan.", "Development proceeding.", "No surprises."]),
            when({ who: "player", quality: "great" }, ["Very precise. Well done."]),
            when({ who: "player", quality: "blunder" }, ["I don't think that passed review."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["Queen removed. Risk reduced."]),
            when({ who: "bot" }, ["Collecting {a}.", "{a}: one variable fewer."]),
            when({ who: "player", captured: "queen" }, ["That was not on the schedule."]),
            when({ who: "player" }, ["Loss recorded.", "{a} was not essential. It was somewhat essential."]),
        ),
        check: match(
            when({ who: "bot" }, ["Check. Only because it is useful."]),
            when({ who: "player" }, ["Check received. King protocol."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Two pieces, one move. Efficient."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Calculated sacrifice. Three times."]),
        ),
        castle: ["Castling: a mandatory item."],
        badFork: match(
            when({ who: "player" }, ["A fork without a safety check."]),
            byDefault(["Procedural error: unverified fork."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["An unnecessary check. With a cost."]),
            byDefault(["Unplanned check. Noted."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Queens off. Now it's my kind of game."]),
            byDefault(["A trade. Excellent."]),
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
    win: ["Project delivered on time."],
    resign: ["Project delivered on time."],
    lose: ["Your design was better. I will study it."],
    draw: ["A draw. Nothing collapsed."],
};
