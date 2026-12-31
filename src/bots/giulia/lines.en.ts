import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: ["Ciao! First you sit down, then we play.", "I made coffee. Start whenever you like."],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. I borrowed a pawn. No, gave. I gave a pawn."]),
            when({ openingKind: "gambit", who: "player" }, ["Giving me pawns? You don't eat enough, that's the problem."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Door locked, window shut."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Careful. I like that in a young person."]),
            when({ who: "bot" }, ["{opening}. Just like my husband played it."]),
            when({ who: "player" }, [
                "The {opening}? How modern.",
                "Ah, the {opening}. I saw that one on television.",
            ]),
        ),
        thinking: [
            "First the bishop looks at f7, like my husband taught me.",
            "Slowly, we're only setting the table.",
        ],
        idle: [
            "Every good game starts like a good sauce: slowly.",
        ],
        waiting: [
            "Want a cannoli while you choose?",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Caro, you forgot a piece. I know how that goes."]),
            any([
                "Now the sauce starts to boil.",
            ]),
        ),
        idle: [
            "Where are my glasses? Oh, on my head.",
        ],
        waiting: [
            "Think, think. Nobody leaves before dessert.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["I saved more pieces than you. A homemaker's habit."]),
            any([
                "Not many left at the table.",
            ]),
        ),
        idle: [
            "In the endgame the king gets out of his armchair.",
        ],
        waiting: [
            "Mangia something, you're thinking too hard.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Oh, what a shame. Dinner's over.",
            ]),
            when({ mating: "player" }, [
                "Mamma mia, my king!",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "It's going so well I might bake a cake.",
                "If you want to resign, there are snacks in the kitchen.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Mamma mia.", "I raised four children, I'm not giving up over this."]),
            byDefault([
                "First put the king to bed, then the rest.",
                "Now where did I put my knight?",
                "One little moment…",
            ]),
        ),
        idle: ["In my town we play in the square until dark."],
        waiting: ["Eat something while you think.", "No rush, the sauce takes longer than this."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["There.", "Your turn, sweetheart.", "Slowly but surely."]),
            when({ who: "player", quality: "great" }, ["What a lovely move. Who do you take after?"]),
            when({ who: "player", quality: "blunder" }, ["Oh dear. Are you sure you've eaten today?"]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["The queen! She goes on the sideboard."]),
            when({ who: "bot" }, ["I'll keep {a} so you don't lose it.", "Excuse me, {a}."]),
            when({ who: "player", captured: "queen" }, ["My queen! Today of all days."]),
            when({ who: "player" }, ["Keep it, I had two. Didn't I?", "Oh, {a}…"]),
        ),
        check: match(
            when({ who: "bot" }, ["Check, my dear."]),
            when({ who: "player" }, ["Checking a grandmother? Such nerve."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Look, I set the table for two."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["It was a present. Or I forgot it there. You'll never know."]),
        ),
        castle: ["Castling. The king is tucked in."],
        badFork: match(
            when({ who: "player" }, ["Two at once, dear? That's how things fall."]),
            byDefault(["I went to serve two plates and dropped the tray."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Such a hurried visit. You even left your piece behind."]),
            byDefault(["I knocked on the door and left my purse there."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Both queens went outside to chat."]),
            byDefault(["One for you, one for me."]),
        ),
        warn: match(
            when({ warning: "attacked" }, ["Careful: {y} on {s} is in danger!", "Hey, look at {s}. I don’t want to take {y} like that."]),
            when({ warning: "loose" }, ["{Y} on {s} is all alone. Nothing defends it.", "I’d take a peek at {s}: {y} has no protection."]),
            when({ warning: "coming" }, ["Watch the fork! {M} wants {y} on {s} and {y2} on {s2} together."]),
        ),
        explain: ["Can I tell you? {Plan}. To get in my way, {counter}."],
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
    win: ["I won! Now eat."],
    resign: ["I won! Now eat."],
    lose: ["Well done! I'll tell the neighbour."],
    draw: ["A draw. Nobody cries, everybody has dinner."],
};
