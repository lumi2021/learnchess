import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Hi. Let’s play a very long endgame.",
            "Cold today, isn’t it? Great for thinking.",
            "Any opening will do. The game decides later.",
            "Good game. I’m in no hurry at all.",
            "Let's see how long you can hold it.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. The pawn comes back. Or it does not need to."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit. I can simply keep the pawn."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Equalize first. The rest follows."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Solid. This will be a long game."]),
            when({ who: "bot" }, ["{opening}. That’ll do.", "{opening}. We can leave it whenever.", "{opening}. My choice. Any would do."]),
            when({ who: "player" }, ["{opening}. That’ll do.", "{opening}. We can leave it whenever.", "{opening}. Your choice. Fine."]),
        ),
        thinking: [
            "Nothing special yet. Just a solid start.",
            "The opening is only the road to the snow.",
        ],
        idle: [
            "I don't want an edge yet. I want a game.",
        ],
        waiting: [
            "It's early. Save your clock.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your pieces is out in the cold with no shelter."]),
            any([
                "A little space, a little ice.",
            ]),
        ),
        idle: [
            "Sometimes the best move changes nothing.",
        ],
        waiting: [
            "Find your worst piece in the meantime.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["I'm up material. I'll take it slowly."]),
            any([
                "Now the real winter.",
            ]),
            any([
                "This is where the game begins.",
                "The king belongs in the center.",
                "Pawns are becoming important.",
                "Every tempo matters now.",
                "The simplest position is often the hardest.",
            ]),
        ),
        idle: [
            "Any endgame can be played for a very long time.",
        ],
        waiting: [
            "Snow is in no hurry.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Thin ice. On your side.",
            ]),
            when({ mating: "player" }, [
                "A blizzard heading my way. Let's see.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Now just let nothing happen.", "The edge looks small and is hard to defend."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "This can be held.",
                "I’ll find a tricky road to a draw.",
                "I can make this unpleasant.",
                "You still have to prove it.",
            ]),
            byDefault([
                "Which is my worst piece?",
                "What did you want to do? Then no.",
                "A tiny bit better is enough.",
                "Nothing is happening. Great.",
                "I can squeeze a bit more.",
                "If it goes wrong, there’s a draw over there.",
                "That square will be a problem for you.",
                "Regrouping.",
                "Equal position? Let’s find out.",
                "You can have that square. For now.",
            ]),
        ),
        idle: [
            "I like positions with nothing in them. There’s always something.",
            "Patience is an extra piece.",
            "A good king move is gold in the endgame.",
            "Up north you learn to wait.",
        ],
        waiting: [
            "Take all the time you need.",
            "I’ll wait. So will the ice.",
            "Nothing urgent. I have time.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Go ahead.",
                "Improved a detail.",
                "Your idea will have to wait.",
                "Looks calm. It is calm. For now.",
                "Slowly it freezes.",
                "Lots of game left.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Brilliant. Nothing to prevent after that."]),
            when({ who: "player", quality: "great" }, ["Precise.", "Good. You solved the problem."]),
            when({ who: "player", quality: "blunder" }, ["I’ll be keeping that inaccuracy.", "Now there’s a target."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "The queen. That shortens the winter.",
                "Without a queen your position cools fast.",
                "One less problem for me.",
            ]),
            when({ who: "bot" }, [
                "I’ll keep {a}. Small things add up.",
                "{A} leaves, the pressure stays.",
                "Thanks {por}.",
            ]),
            when({ who: "player", captured: "queen" }, ["That was bad. I’ll look for a fortress."]),
            when({ who: "player" }, [
                "Right. There’s still a position.",
                "Lost {a}. Let’s see what’s left.",
                "That one slipped.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["The line opened at the right time."]),
            when({ who: "bot" }, ["Check.", "Check. Just to improve a king’s square. Yours, for the worse."]),
            when({ who: "player", discovered: true }, ["Nice, the danger came from behind."]),
            when({ who: "player" }, ["Foreseen.", "The king walks, no problem.", "Ok."]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["King and queen. Sometimes winter comes suddenly."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} things to defend and only one move."]),
            when({ who: "bot" }, ["Two things attacked. One will fall."]),
            when({ who: "player" }, ["I should have prevented that fork."]),
        ),
        pin: match(
            when({ who: "bot" }, ["That piece stays frozen."]),
            when({ who: "player" }, ["Pinned. No rush, I'll undo it."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Material for control. Worth it."]),
            when({ who: "player" }, ["A sacrifice. Just need to defend properly."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["The little pawn made it through winter."]),
            when({ who: "bot" }, ["{A}. The queen wasn't best."]),
            when({ who: "player" }, ["{a}. Let me check that it holds."]),
        ),
        badFork: match(
            when({ who: "player" }, ["That fork can't stand the cold."]),
            byDefault(["I rushed the winter."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Checks don't warm up a position."]),
            byDefault(["An impatient check. Not like me."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["No queens. Now we really play."]),
            byDefault(["A good trade for my endgame."]),
        ),
        enPassant: ["En passant. Details count."],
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
    win: ["Good game. It was by a little, many times in a row.", "The squeeze worked."],
    resign: ["Ok. Good game."],
    lose: [
        "Very well played. That one hurt.",
        "Congratulations. You held everything and struck back.",
    ],
    draw: match(
        when({ stalemate: true }, ["Stalemate. That's how half points slip."]),
        byDefault(["Half a point. I tried."]),
    ),
};
