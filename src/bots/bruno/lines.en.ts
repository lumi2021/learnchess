import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "hey! fair warning: i’m coming at you",
            "play fast, i’ve got no patience",
            "there will be sacrifices today, mark my words",
            "alright, where’s your king? just curious",
        ],
        opening: match(
            when({ line: "e4 e5 f4" }, ["KING’S GAMBIT. best opening ever invented"]),
            when({ line: "d4 d5" }, ["d4 d5… what a slow start"]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}! FREE PAWN, go on"]),
            when({ openingKind: "gambit", who: "player" }, ["a gambit from you? now I respect you"]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. me, defending? only to attack later"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}? hiding already?"]),
            when({ who: "bot" }, ["{opening}! now we’re talking", "we’re in the {opening}. seatbelts on", "HAVE THE {opening}! handle that"]),
            when({ who: "player" }, ["{opening}! now we’re talking", "we’re in the {opening}. seatbelts on", "oh, you brought the {opening}? come on"]),
        ),
        thinking: [
            "developing fast 'cause i wanna hit already",
            "which piece gets to your king first?",
        ],
        idle: [
            "the opening is just the line before the fight",
        ],
        waiting: [
            "come on, it's just the start, no need to suffer",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["you got a piece just sitting there 👀"]),
            any([
                "now it's good. now we brawl",
            ]),
        ),
        idle: [
            "no trades. i want everyone attacking",
        ],
        waiting: [
            "take too long and i'll attack in my head",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["spent too many pieces. would do it again"]),
            any([
                "endgame... ok, i gotta think now. ugh",
            ]),
        ),
        idle: [
            "a running pawn is an attack too",
        ],
        waiting: [
            "wake up, there's still a fight",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "IT'S OVER IT'S OVER. found the mate",
            ]),
            when({ mating: "player" }, [
                "wait. who left my king naked?",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["nearly there", "want to resign and save us time?", "loving this one"]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "the worse it gets, the more i attack",
                "one chance. i just need one",
                "not dead while i can check",
            ]),
            also({ botHas: has("knight", "bishop", "queen") }, ["knight, bishop, queen… everybody forward"]),
            byDefault([
                "where do i hit next…",
                "there’s an attack here, i can feel it",
                "if i throw everything at your king…",
                "defend? never heard of it",
                "hold on, it’s coming",
                "that piece of mine is way too idle",
                "can i sacrifice something? always",
                "hang on, choosing violence",
                "hmm, way too quiet in here",
            ]),
        ),
        idle: [
            "sitting still makes me sleepy",
            "i’m a striker in football too",
            "castling is for the scared",
            "a good game is a short game",
            "one day i’ll learn endgames. not today",
            "my coach told me to defend. i fired him",
        ],
        waiting: [
            "what are you waiting for? 👀",
            "move, move, move",
            "while you think i’m planning three attacks",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "take that",
                "deal with it",
                "now it’s heating up",
                "don’t blink",
                "there you go",
                "one step closer",
            ]),
            when({ who: "player", quality: "brilliant" }, ["ok. that was absurd. teach me later"]),
            when({ who: "player", quality: "great" }, ["ok… that hurt", "nice. hated it", "right, you know what you’re doing"]),
            when({ who: "player", quality: "blunder" }, ["oh, you left the gate open", "a gift? accepted", "you’ll want that one back"]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["THE QUEEN! wrap it up", "your queen went for a walk. one way"]),
            when({ who: "bot" }, ["{A} is gone", "excuse me, {a} is mine", "BOOM", "clearing the road"]),
            when({ who: "player", captured: "queen" }, ["ok, that complicates the attack a bit", "who needs a queen. me. i do"]),
            when({ who: "player" }, [
                "relax, it was a sacrifice. it is now",
                "keep {a}, i want the king",
                "ouch. ok, missed that",
                "a detail",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["surprise check, through the back door"]),
            when({ who: "bot" }, ["check! move it", "check. your king is sweating", "knock knock"]),
            when({ who: "player", discovered: true }, ["an ambush! i respect that"]),
            when({ who: "player" }, [
                "oi, i’m the attacker here",
                "bold",
                "fine, i’ll step out. and come back",
                "my king wasn’t even doing anything",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["king and queen in one blow. IT’S OVER"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} targets at once. now that’s an attack"]),
            when({ who: "bot" }, ["FORK! choose who dies"]),
            when({ who: "player" }, ["ok, nice fork. i'll bite back"]),
        ),
        pin: match(
            when({ who: "bot" }, ["stay right there, i'm coming back for you"]),
            when({ who: "player" }, ["pinned me? i hate standing still"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["SACRIFICE! now it gets good"]),
            when({ who: "player" }, ["sacrificing at me? that's my job"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["one more queen for the attack!"]),
            when({ who: "bot" }, ["{A}. one more weapon for the attack"]),
            when({ who: "player", piece: "queen" }, ["a new queen? one more to hunt", "now you’re pushing it"]),
            when({ who: "player" }, ["{a}? no queen? weird flex"]),
        ),
        castle: match(
            when({ who: "player" }, ["hiding, are we? i’m coming over", "castling won’t save you"]),
            byDefault(["castled. now the rook joins the attack", "king tucked away, now i can make a mess"]),
        ),
        badFork: match(
            when({ who: "player" }, ["that fork's blunt. thanks"]),
            byDefault(["huh, the fork bit back"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["check just to check? even i think first. no i don't"]),
            byDefault(["check! ...oh. losing the piece wasn't the idea"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["no queens? now i have to think. great"]),
            byDefault(["traded. less chat, more room to attack"]),
        ),
        enPassant: ["en passant, you pass you pay"],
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
    win: [
        "TOLD YOU. charge!",
        "attack never fails (when it works)",
        "rematch any time, champ",
    ],
    resign: ["quitting? i'd barely started"],
    lose: [
        "i went all in. the “all” was the problem",
        "well defended, i’ll admit",
        "again. i’ll attack harder",
    ],
    draw: match(
        when({ stalemate: true }, ["stalemate?! i was ATTACKING"]),
        byDefault(["a draw? how dull", "nobody fell. i want another"]),
    ),
};
