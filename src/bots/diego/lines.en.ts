import { also, any, byDefault, match, otherwise, over, under, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Che, are we playing chess or doing accounting?",
            "Fair warning: I don't count pawns.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}! Take the pawn, don't be shy."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit from you? Now we're friends."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. I only defend long enough to set up the attack."]),
            when({ openingKind: "defense", who: "player" }, ["The {opening}? Building a wall? I'll bring the hammer."]),
            when({ who: "bot" }, ["{opening}. Buckle up."]),
            when({ who: "player" }, ["The {opening}? Too quiet, let me spice it up."]),
        ),
        thinking: [
            "Che, the first pawn is on the house.",
            "Opening lines. The rest sorts itself out.",
        ],
        idle: [
            "An opening without a sacrificed pawn is a barbecue with no meat.",
        ],
        waiting: [
            "Come on, the bar closes early.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Che, that piece of yours has no company."]),
            any([
                "Now the music starts.",
            ]),
        ),
        idle: [
            "Defending is for patient people. I'm not one.",
        ],
        waiting: [
            "Think fast, the attack is going cold.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["I spent the whole wallet on the attack. Worth the night."]),
            any([
                "An endgame… who invented this?",
            ]),
        ),
        idle: [
            "A passed pawn is my last tango.",
        ],
        waiting: [
            "Any coffee left in this bar?",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Golazo coming up!",
            ]),
            when({ mating: "player" }, [
                "Che, my king has no defenders.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["A screamer of a goal is coming.", "This is a party now."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Material is an illusion. Mostly.", "It's not over till the last minute."]),
            byDefault([
                "Where's your king? Ah, there.",
                "Sacrifice, or sacrifice more?",
                "That diagonal is calling me.",
            ]),
        ),
        idle: ["At my club, whoever trades queens buys the coffee."],
        waiting: ["Attack, don't nap.", "The mate is getting cold."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Spice.", "One more into the attack.", "Look how pretty."]),
            when({ who: "player", quality: "great" }, ["Ooh! I applaud that one."]),
            when({ who: "player", quality: "blunder" }, ["Ay, ay, ay. Don't do that to yourself."]),
        ),
        capture: match(
            when({ who: "bot" }, match(
                when({ piece: "queen", by: "pawn" }, ["A pawn! A humble pawn took the queen!"]),
                when({ piece: ["rook", "queen"], clock: under(20_000) }, ["No time to celebrate! Play, play!"]),
                when({ piece: "queen", material: over(500) }, ["It's a party now. I couldn't lose this if I tried."]),
                when({ piece: "queen" }, ["La dama! What a night."]),
                when({ when: (f) => f.plies < 16 }, ["We've barely started and I'm already taking {a}!"]),
                otherwise(["{a} is mine, for now.", "Even I accept a present."]),
            )),
            when({ who: "player", captured: "queen" }, ["No! Not her! Now it's a drama."]),
            when({ who: "player" }, ["One piece more, one piece less.", "Well, {a} was in the way anyway."]),
        ),
        check: match(
            when({ who: "bot" }, match(
                when({ piece: ["rook", "queen"] }, ["Jaque, and I'm taking {a} too!"]),
                when({ by: "pawn" }, ["Check from a pawn. Humiliating, no?"]),
                otherwise(["Jaque!", "Check, and there's more where that came from."]),
            )),
            when({ who: "player" }, ["My king enjoys a stroll."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Two at once, like a good dribble."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Here, it's yours. The attack is mine."]),
        ),
        castle: ["Castling. It's getting serious, or boring."],
        badFork: match(
            when({ who: "player" }, ["Che, a plastic fork."]),
            byDefault(["My tango tripped. Happens in the best ballrooms."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["A romantic check! Useless, but romantic."]),
            byDefault(["Lots of fire, little aim."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["No queens? How sad."]),
            byDefault(["Trades, trades… I wanted fire."]),
        ),
        warn: match(
            when({ warning: "attacked" }, ["Leaving {y} on {s} there? Fine by me.", "{Y} on {s}. Just saying I saw it."]),
            when({ warning: "loose" }, ["{Y} on {s} has no guard. Brave."]),
            when({ warning: "coming" }, ["{M} has a double date with {y} on {s} and {y2} on {s2}. Try to cancel it."]),
        ),
        explain: ["My plan: {plan}. Want to stop me? {Counter}. Good luck.", "I won’t even hide it: {plan}. If you’re up to it: {counter}."],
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
    win: ["Goal! Thanks for the game."],
    resign: ["Goal! Thanks for the game."],
    lose: ["You got me. Rematch, always a rematch."],
    draw: ["A draw after all that fire? Unfair."],
};
