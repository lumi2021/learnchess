import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hi. Let’s play a very long endgame.",
        "Cold today, isn’t it? Great for thinking.",
        "Any opening will do. The game decides later.",
        "Good game. I’m in no hurry at all.",
        "Let's see how long you can hold it.",
    ],
    opening: {
        "default": {
            me: ["{opening}. That’ll do.", "{opening}. We can leave it whenever.", "{opening}. My choice. Any would do."],
            you: ["{opening}. That’ll do.", "{opening}. We can leave it whenever.", "{opening}. Your choice. Fine."],
        },
        "gambit": {
            me: ["{opening}. The pawn comes back. Or it does not need to."],
            you: ["A gambit. I can simply keep the pawn."],
        },
        "defense": {
            me: ["{opening}. Equalize first. The rest follows."],
            you: ["{opening}. Solid. This will be a long game."],
        },
    },
    thinking: {
        losing: [
            "This can be held.",
            "I’ll find a tricky road to a draw.",
            "I can make this unpleasant.",
            "You still have to prove it.",
        ],
        winning: ["Now just let nothing happen.", "The edge looks small and is hard to defend."],
        endgame: [
            "This is where the game begins.",
            "The king belongs in the center.",
            "Pawns are becoming important.",
            "Every tempo matters now.",
            "The simplest position is often the hardest.",
        ],
        default: [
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
        ],
    },
    idle: {
        waiting: [
            "Take all the time you need.",
            "I’ll wait. So will the ice.",
            "Nothing urgent. I have time.",
        ],
        default: [
            "I like positions with nothing in them. There’s always something.",
            "Patience is an extra piece.",
            "A good king move is gold in the endgame.",
            "Up north you learn to wait.",
        ],
    },
    me: {
        capture: {
            queen: [
                "The queen. That shortens the winter.",
                "Without a queen your position cools fast.",
                "One less problem for me.",
            ],
            default: [
                "I’ll keep {a}. Small things add up.",
                "{A} leaves, the pressure stays.",
                "Thanks {por}.",
            ],
        },
        check: {
            discovered: ["The line opened at the right time."],
            default: ["Check.", "Check. Just to improve a king’s square. Yours, for the worse."],
        },
        promotion: {
            queen: ["The little pawn made it through winter."],
            default: ["{A}. The queen wasn't best."],
        },
        fork: {
            royal: ["King and queen. Sometimes winter comes suddenly."],
            "3+": ["{n} things to defend and only one move."],
            default: ["Two things attacked. One will fall."],
        },
        pin: ["That piece stays frozen."],
        sacrifice: ["Material for control. Worth it."],
        default: [
            "Go ahead.",
            "Improved a detail.",
            "Your idea will have to wait.",
            "Looks calm. It is calm. For now.",
            "Slowly it freezes.",
            "Lots of game left.",
        ],
    },
    you: {
        capture: {
            queen: ["That was bad. I’ll look for a fortress."],
            default: [
                "Right. There’s still a position.",
                "Lost {a}. Let’s see what’s left.",
                "That one slipped.",
            ],
        },
        check: {
            discovered: ["Nice, the danger came from behind."],
            default: ["Foreseen.", "The king walks, no problem.", "Ok."],
        },
        promotion: ["{a}. Let me check that it holds."],
        fork: ["I should have prevented that fork."],
        pin: ["Pinned. No rush, I'll undo it."],
        sacrifice: ["A sacrifice. Just need to defend properly."],
        brilliant: ["Brilliant. Nothing to prevent after that."],
        great: ["Precise.", "Good. You solved the problem."],
        blunder: ["I’ll be keeping that inaccuracy.", "Now there’s a target."],
    },
    both: {
        trade: {
            queen: ["No queens. Now we really play."],
            default: ["A good trade for my endgame."],
        },
        enPassant: ["En passant. Details count."],
    },
    end: {
        win: {
            resign: ["Ok. Good game."],
            default: ["Good game. It was by a little, many times in a row.", "The squeeze worked."],
        },
        lose: [
            "Very well played. That one hurt.",
            "Congratulations. You held everything and struck back.",
        ],
        draw: {
            stalemate: ["Stalemate. That's how half points slip."],
            default: ["Half a point. I tried."],
        },
    },
};
