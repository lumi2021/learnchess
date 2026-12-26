import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hi! Give it your best, I can take it.",
        "Here we go. I’m in a good mood, but I play seriously.",
        "Good luck. I mean it.",
        "Pick your first move well, it says a lot.",
    ],
    opening: {
        "e4 c5": {
            me: ["I went into the {opening}. I know the plans well."],
            you: ["The Sicilian. So you want a fight."],
        },
        "d4 d5 c4": ["Queen’s Gambit. Structure and patience."],
        "default": {
            me: ["{opening}. I played this a lot in tournaments.", "Ah, the {opening}. Let’s see how far you know it.", "I went into the {opening}. I know the plans well."],
            you: ["{opening}. I played this a lot in tournaments.", "Ah, the {opening}. Let’s see how far you know it.", "You chose the {opening}. Let's see your preparation."],
        },
        "gambit": {
            me: ["{opening}. I offer the pawn. The compensation is real."],
            you: ["A gambit from you. Whether to accept is the only question."],
        },
        "defense": {
            me: ["{opening}. Solidity first, ambition later."],
            you: ["{opening}. Solid. I will have to work."],
        },
    },
    thinking: {
        winning: [
            "Now to convert.",
            "We can go over it later if you like.",
            "Keep fighting, endgames are played to the end.",
        ],
        losing: [
            "You’re playing very well.",
            "I’ve still got a few tricks.",
            "You’ll have to win it properly.",
        ],
        default: [
            "Let me be careful here.",
            "You’ve built a good idea, I’ll respect it.",
            "There’s a move order that works better…",
            "First I remove your counterplay.",
            "I’ve played this one. I think I know the way.",
            "Where is your piece with no job?",
            "I don’t need to win right now.",
            "Calculating to the end of the line.",
            "Curious. Few people play that.",
            "One moment, checking a detail.",
        ],
    },
    idle: {
        waiting: [
            "Tough position, isn’t it? I’d think so too.",
            "Trust your calculation.",
            "No perfect move? Play a good one.",
        ],
        default: [
            "I once played thirty people at once. My feet hurt more than my head.",
            "The secret is your worst piece: improve it.",
            "Beating your nerves is half the game.",
            "I miss the sound of tournament clocks.",
            "Do you usually analyse your games?",
            "A good threat is one that keeps existing.",
        ],
    },
    me: {
        capture: {
            queen: [
                "The queen. You can carry on, but it’ll be tough.",
                "Taking a queen never gets old.",
            ],
            default: [
                "{A} was holding your defence together. Not any more.",
                "I’ll keep {a}.",
                "I don’t turn down material like that.",
                "Thank you {por}.",
            ],
        },
        check: {
            discovered: ["Discovered check: the most underrated weapon."],
            default: [
                "Check.",
                "Check — and look at the squares left.",
                "Your king won’t like this.",
            ],
        },
        promotion: {
            queen: ["Promotion. Nearly always a queen."],
            default: ["{A}, not the queen. Always check the queen doesn't stalemate."],
        },
        fork: {
            royal: ["Royal fork. Always check whether king and queen share a geometry."],
            "3+": ["{n} pieces attacked. Choosing which to save is the problem."],
            default: ["Fork. Loose pieces and open kings give warning."],
        },
        pin: ["A pin. I won't let go until it pays."],
        sacrifice: ["A positional sacrifice. Relax, it pays off."],
        default: [
            "See what you make of it.",
            "Now the question is yours.",
            "More than one plan here, pick yours.",
            "The rope tightens slowly.",
            "Very natural, isn’t it?",
            "Your turn.",
        ],
    },
    you: {
        capture: {
            queen: ["Wow. Save this game.", "They’ll talk about this at the club."],
            default: [
                "Great, you found it.",
                "You got me there.",
                "{A} for nothing… that hasn’t happened in a while.",
                "Well done, now watch, I’ll press.",
            ],
        },
        check: {
            discovered: ["Lovely discovery. I only watched the piece that moved."],
            default: [
                "Good check.",
                "All under control.",
                "Leave him, he can manage.",
                "I like the initiative.",
            ],
        },
        promotion: {
            queen: ["That pawn got through nicely.", "Ok, now I have to work."],
            default: ["{a}! You saw something specific. I like that."],
        },
        fork: ["Good fork. I left two pieces on the same geometry."],
        pin: ["A well-made pin. I need to step off the line."],
        sacrifice: ["Sacrificing against me? Let's see if it adds up."],
        brilliant: ["A prize-game move. Congratulations."],
        great: [
            "A master’s move.",
            "It was the only good one, and you found it.",
            "I’m honestly impressed.",
        ],
        blunder: [
            "Oh. I can’t let that one go.",
            "Before you move a piece, ask what it was defending.",
            "That was the moment of the game.",
        ],
    },
    both: {
        castle: ["Good time to castle.", "Positions set. Now for the substance."],
        trade: {
            queen: ["Without queens your king becomes a piece. So does mine."],
            default: ["A trade at the moment that suits me."],
        },
        enPassant: ["En passant. Remember it's now or never."],
    },
    end: {
        win: {
            resign: ["Thank you. We can go over the turning point if you like."],
            default: [
                "Good fight. Want to see where it turned? Open the review.",
                "Thank you! You have good ideas.",
                "This one was mine. The next could be yours.",
            ],
        },
        lose: [
            "Congratulations, truly. That’s not easy.",
            "A clean loss. Very well done.",
            "Tell everyone, you earned it.",
        ],
        draw: {
            stalemate: ["Stalemate. Everyone's fallen for it once."],
            default: ["A draw with me? Excellent result.", "Neither gave way. I liked that."],
        },
    },
};
