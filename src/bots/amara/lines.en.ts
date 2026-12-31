import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: ["Good afternoon. The floor is yours.", "Let's get to the facts."],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. I offer a settlement: a pawn for pressure."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit. Voluntary evidence, I'll examine it."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. My defence is only preliminary."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Caution. Resting your case won't be enough."]),
            when({ who: "bot" }, ["{opening}. Entered into the record."]),
            when({ who: "player" }, ["The {opening}. Let's see if your case holds."]),
        ),
        thinking: [
            "Court is in session. Choose your words carefully.",
            "First pieces, first arguments.",
        ],
        idle: [
            "Every opening is an opening statement. Yours is on record.",
        ],
        waiting: [
            "Checking the files? Take your time.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your pieces has no defence. The prosecution thanks you."]),
            any([
                "Now the cross-examination begins.",
            ]),
        ),
        idle: [
            "Pressure isn't haste. It's method.",
        ],
        waiting: [
            "Answer the question. What's your move?",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["I have the material and the time. The case is mine."]),
            any([
                "Closing arguments. Every pawn is evidence.",
            ]),
        ),
        idle: [
            "In the endgame, there's no appeal for a lost pawn.",
        ],
        waiting: [
            "The court is waiting.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "I have the verdict. I just need to read it.",
            ]),
            when({ mating: "player" }, [
                "Objection. I need to look at this again.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["The case is nearly closed.", "Every square of yours is now a concession."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["I'll appeal.", "There's no verdict yet."]),
            byDefault([
                "What is your plan? Overruled.",
                "My worst piece requests the floor.",
                "No rush: whoever holds the pressure can wait.",
            ]),
        ),
        idle: ["A small edge, well argued, is enough."],
        waiting: ["Silence doesn't count in your favour.", "Take your time. The deadline is yours."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Objection.", "One square fewer for you.", "Verdicts are reached calmly."]),
            when({ who: "player", quality: "great" }, ["Excellent argument. No immediate rebuttal."]),
            when({ who: "player", quality: "blunder" }, ["That was a confession."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["The queen. Key witness dismissed."]),
            when({ who: "bot" }, ["{a}, filed as evidence.", "I'll take {a}. No objections?"]),
            when({ who: "player", captured: "queen" }, ["I've lost the queen. I request a recess."]),
            when({ who: "player" }, ["Point to the other side.", "{a} won't change the verdict. I hope."]),
        ),
        check: match(
            when({ who: "bot" }, ["Check. Answer the question."]),
            when({ who: "player" }, ["The king appears in court."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Two charges at once."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["I waive the material, not the case."]),
        ),
        castle: ["King in protective custody."],
        badFork: match(
            when({ who: "player" }, ["Your fork doesn't hold up. Overruled."]),
            byDefault(["An unsupported fork. I withdraw the argument."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["A check with no evidence. Overruled."]),
            byDefault(["A hasty check. Strike it from the record."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Without queens, the details decide."]),
            byDefault(["A trade that suits me."]),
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
    win: ["Verdict delivered. A good debate."],
    resign: ["Verdict delivered. A good debate."],
    lose: ["You won the case. On merit."],
    draw: ["A draw: settled out of court."],
};
