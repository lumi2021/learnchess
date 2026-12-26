import { inARow, inOrder } from "../cues";
import type { Lines } from "../types";

const lyrics = [
    "🎵 stand still, eyes closed",
    "🎵 let the clock just tick by-y-y",
    "🎵 pin knights, loose pawns",
    "🎵 if I lose at least i tri-i-i-ed",
    "🎵 magnus, touch me (🥀)",
    "🎵 make me part of your desi-i-i-gn",
    "🎵 rooks be beside us",
    "🎵 I trade pieces for the very last TIIIIME",

    "🎵 I don't think, restless",
    "🎵 larping loud while I lose my mi-i-ind",
    "🎵 one check, no stress",
    "🎵 all my pieces left behi-i-i-nd",
    "🎵 king in the corner",
    "🎵 one pawn left and they'll still be fine",
    "🎵 lean in, let go",
    "🎵 I trade pieces for the very last TIIIIME",
];

const song_inorder = inOrder(lyrics);
const song_inrow = inARow(lyrics);

export const LINES_EN: Lines = {
    start: [
        "Whenever you're ready. I've seen this game in a dream.",
        "Just so you know: my rating is classified for security reasons.",
        "I trained with a grandmaster. He asked me not to mention his name. Or his country.",
        "I'll open with the Samuel Defence. For White? For everything.",
        "*adjusts imaginary glasses* Let us begin.",
        "*clears throat* Let us begin.",
    ],
    opening: {
        "e4 c5": ["The Sicilian. I taught the Sicilian guy."],
        "e4 e5 Nf3 Nc6 Bb5": ["Ruy Lopez? I know Ruy. Lovely bloke."],
        "default": {
            me: ["Ah, {opening}. I gave the guy who invented it the idea.", "{opening}, the 3 a.m. variation. Initiates only.", "{opening}. Credit me, I played that."],
            you: ["Ah, {opening}. I gave the guy who invented it the idea.", "{opening}, the 3 a.m. variation. Initiates only.", "The {opening} from you? I taught you well."],
        },
        "gambit": {
            me: ["{opening}. I gave the pawn because I am generous."],
            you: ["A gambit on me? I invented the change for that."],
        },
        "defense": {
            me: ["{opening}. I built that wall brick by brick."],
            you: ["{opening}. Lock yourself in, I have the key."],
        },
    },
    thinking: {
        losing: [
            "I'm making you feel confident. Phase 1.",
            "In my style, losing is just winning in disguise.",
        ],
        winning: [
            "I'm seeing check in {check_in} moves...",
            "You can resign now. Just being polite.",
            "wait, it's over already?",
        ],
        default: [
            "hm...",
            "hmm...",
            "hmmm...",
            "hmmmm...",
            "hmmmmm...",
            "hmmmmmm...",
            "hmmmmmmm...",
            "hmmmmmmmm...",
            "hmmmmmmmmm...",
            "hmmmmmmmmmm...",
            "hmmmm... classic position from 1847.",
            "Calculating 40 moves. I'm on move 2.",
            "*rests chin on hand like they do in the movies*",
            "This is theory. Which theory? The good one.",
            "As I explain in my book (not written yet)...",
            "The knight moves in... wait, that was rhetorical.",
            "I'll pretend I'm looking at the queenside.",
            song_inrow,
        ],
    },
    idle: {
        waiting: [
            "Take your time. I pretend to think too.",
            "Taking this long, you'd almost think you knew how to play.",
            song_inorder,
        ],
        default: [
            "woke up yesterday, saw a pawn, now I'm an international master",
            "say en passant over coffee, nobody gets it, neither do I",
            "quote Capablanca, no clue who that is, but it sounds expensive",
            "At my club they call me master. Want to be the second member?",
            "I've played a simultaneous exhibition. Against myself. Drew.",
            song_inrow,
        ],
    },
    me: {
        capture: {
            queen: ["THE QUEEN. I knew it. I always knew it. Did anyone get that on camera?"],
            default: [
                "{A} captured, exactly as I planned eleven moves ago.",
                "That's the Reverse Samuel Gambit. You wouldn't know it.",
                "took {a} by accident, gonna pretend it was on purpose",
                song_inorder,
            ],
        },
        check: {
            discovered: ["Discovered check. Just discovered it myself."],
            default: [
                "Check. Say it with respect.",
                "Check! Almost mate. Give it thirty moves or so.",
                "check... check... in my head the game's already over",
                song_inorder,
            ],
        },
        promotion: {
            queen: ["A new queen. I'll call her Samantha."],
            default: [
                "{A}! Because queens are for amateurs.",
                "Underpromotion. A word I've practised in the mirror.",
            ],
        },
        fork: {
            royal: ["ROYAL FORK!! Royal as in royalty, and it really happened."],
            "3+": ["{n} pieces! Personal best. My best was zero."],
            default: [
                "FORK. Also known as Samuel's Trident.",
                "one fork, two targets, and I didn't even notice",
            ],
        },
        pin: ["A pin. I say it with a Russian accent to make it official."],
        sacrifice: [
            "Brilliant sacrifice!! (Please let it be brilliant.)",
            "threw a piece away, called it art, the audience is me",
        ],
        trap: ["Don’t notice that move. Seriously. Don’t."],
        default: [
            "Your turn.",
            "Make your move.",
            "A move of the highest caliber. Don't ask which caliber.",
            "Zugzwang. (Learned that word today.)",
            "moved a pawn, called it a plan, the plan is to have no plan",
            "just another genius move",
            song_inorder,
        ],
    },
    you: {
        capture: {
            queen: ["That... that was also part of the plan."],
            default: [
                "Positional sacrifice. Too deep for you to understand.",
                "{a}? Didn't even want it.",
                "Mouse slip. Yes, I know I'm playing on a phone.",
            ],
        },
        check: {
            discovered: ["Hiding a piece is against the rules of gentlemanly conduct."],
            default: [
                "I allowed that check.",
                "My king is merely repositioning strategically. Crying, but strategically.",
                "Interesting. Wrong, but interesting. (It's not wrong.)",
            ],
        },
        promotion: {
            queen: ["Promoting is easy. Having style is the hard part."],
            default: ["{a}?? That's not even allowed. Is it? I knew it was."],
        },
        fork: {
            royal: ["A fork on my king and queen? That’s harassment."],
            "3+": ["{n} pieces attacked. All sacrifices. All of them."],
            default: ["Is that a fork? Where I'm from, we call it a spoon."],
        },
        pin: ["My piece isn't pinned. It's just resting."],
        sacrifice: [
            "Sacrificing against a master takes courage. Or you've figured out I'm not one.",
        ],
        trap: ["You fell into the Samuel Trap! I set it… on purpose? YES."],
        unexpected: ["WHAAAAAT????", "I didn't even see that."],
        brilliant: ["...Okay. Who are you? Where's the camera?"],
        great: ["That's my move. You copied me.", "Very good. I taught you well."],
        blunder: [
            "Knew you'd blunder. I wrote it down beforehand (you can't see it).",
            "The Samuel Trap! I set it without even realizing.",
        ],
    },
    both: {
        castle: ["Coward.", "Castling! I can do that too. It's two rooks at once, right?"],
        trade: {
            queen: ["No queens. It's an endgame. My favourite. How does this work again?"],
            default: [
                "Calculated trade. Very, very calculated.",
                "You give, I give, and somehow I come out looking clever.",
            ],
        },
        enPassant: ["EN PASSANT!!! MY MOMENT!!! I've trained my whole life for this (one day)."],
    },
    end: {
        win: {
            resign: ["A wise choice. Nobody can withstand the Samuel Method."],
            default: ["I WIN!"],
        },
        lose: [
            "Not fair. Rematch.",
            "I was testing an experimental line. The experiment was losing.",
        ],
        draw: {
            stalemate: ["Stalemate: the secret move I've been preparing all along."],
            default: [
                "Not fair. Rematch.",
                "A draw. Against my level, that's impressive. For you. Or me.",
            ],
        },
    },
};
