import { inARow, inOrder } from '../cues.ts';
import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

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

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Whenever you're ready. I've seen this game in a dream.",
            "Just so you know: my rating is classified for security reasons.",
            "I trained with a grandmaster. He asked me not to mention his name. Or his country.",
            "I'll open with the Samuel Defence. For White? For everything.",
            "*adjusts imaginary glasses* Let us begin.",
            "*clears throat* Let us begin.",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bb5" }, ["Ruy Lopez? I know Ruy. Lovely bloke."]),
            when({ line: "e4 c5" }, ["The Sicilian. I taught the Sicilian guy."]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. I gave the pawn because I am generous."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit on me? I invented the change for that."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. I built that wall brick by brick."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Lock yourself in, I have the key."]),
            when({ who: "bot" }, ["Ah, {opening}. I gave the guy who invented it the idea.", "{opening}, the 3 a.m. variation. Initiates only.", "{opening}. Credit me, I played that."]),
            when({ who: "player" }, ["Ah, {opening}. I gave the guy who invented it the idea.", "{opening}, the 3 a.m. variation. Initiates only.", "The {opening} from you? I taught you well."]),
        ),
        thinking: [
            "This is still home preparation. From someone else's home.",
            "*opens an opening book upside down*",
        ],
        idle: [
            "In the opening I play on instinct. A guesser's instinct.",
        ],
        waiting: [
            "Go check your theory. I'll check my imagination.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Your piece is loose. I saw it. I swear I saw it myself."]),
            any([
                "We've reached the middlegame, where I shine. In theory.",
            ]),
        ),
        idle: [
            "*makes the face of someone who calculated twenty moves*",
        ],
        waiting: [
            "Don't worry, I'd be intimidated by me too.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["You have more material. Exactly as I planned."]),
            any([
                "Endgame. I've studied them all. Both of them.",
            ]),
        ),
        idle: [
            "The king is an attacking piece. I read it on a shirt.",
        ],
        waiting: [
            "Calculate all you like. I've stopped calculating. I know too much.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "MATE. I saw it. Me. With my own eyes.",
            ]),
            when({ mating: "player" }, [
                "This is what professionals call… help.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "I'm seeing check in {check_in} moves...",
                "You can resign now. Just being polite.",
                "wait, it's over already?",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "I'm making you feel confident. Phase 1.",
                "In my style, losing is just winning in disguise.",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "woke up yesterday, saw a pawn, now I'm an international master",
            "say en passant over coffee, nobody gets it, neither do I",
            "quote Capablanca, no clue who that is, but it sounds expensive",
            "At my club they call me master. Want to be the second member?",
            "I've played a simultaneous exhibition. Against myself. Drew.",
            song_inrow,
        ],
        waiting: [
            "Take your time. I pretend to think too.",
            "Taking this long, you'd almost think you knew how to play.",
            song_inorder,
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Your turn.",
                "Make your move.",
                "A move of the highest caliber. Don't ask which caliber.",
                "Zugzwang. (Learned that word today.)",
                "moved a pawn, called it a plan, the plan is to have no plan",
                "just another genius move",
                song_inorder,
            ]),
            when({ who: "player", quality: "brilliant" }, ["...Okay. Who are you? Where's the camera?"]),
            when({ who: "player", quality: "great" }, ["That's my move. You copied me.", "Very good. I taught you well."]),
            when({ who: "player", quality: "blunder" }, [
                "Knew you'd blunder. I wrote it down beforehand (you can't see it).",
                "The Samuel Trap! I set it without even realizing.",
            ]),
            when({ who: "player", quality: "unexpected" }, ["WHAAAAAT????", "I didn't even see that."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["THE QUEEN. I knew it. I always knew it. Did anyone get that on camera?"]),
            when({ who: "bot", captured: "rook" }, ["THE ROOOOOOOK"]),
            when({ who: "bot" }, [
                "{A} captured, exactly as I planned eleven moves ago.",
                "That's the Reverse Samuel Gambit. You wouldn't know it.",
                "took {a} by accident, gonna pretend it was on purpose",
                song_inorder,
            ]),
            when({ who: "player", captured: "queen" }, ["That... that was also part of the plan."]),
            when({ who: "player" }, [
                "Positional sacrifice. Too deep for you to understand.",
                "{a}? Didn't even want it.",
                "Mouse slip. Yes, I know I'm playing on a phone.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Discovered check. Just discovered it myself."]),
            when({ who: "bot" }, [
                "Check. Say it with respect.",
                "Check! Almost mate. Give it thirty moves or so.",
                "check... check... in my head the game's already over",
                song_inorder,
            ]),
            when({ who: "player", discovered: true }, ["Hiding a piece is against the rules of gentlemanly conduct."]),
            when({ who: "player" }, [
                "I allowed that check.",
                "My king is merely repositioning strategically. Crying, but strategically.",
                "Interesting. Wrong, but interesting. (It's not wrong.)",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["ROYAL FORK!! Royal as in royalty, and it really happened."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces! Personal best. My best was zero."]),
            when({ who: "bot" }, [
                "FORK. Also known as Samuel's Trident.",
                "one fork, two targets, and I didn't even notice",
            ]),
            when({ who: "player", targets: has("king", "queen") }, ["A fork on my king and queen? That’s harassment."]),
            when({ who: "player", targets: (t) => t.length >= 3 }, ["{n} pieces attacked. All sacrifices. All of them."]),
            when({ who: "player" }, ["Is that a fork? Where I'm from, we call it a spoon."]),
        ),
        pin: match(
            when({ who: "bot" }, ["A pin. I say it with a Russian accent to make it official."]),
            when({ who: "player" }, ["My piece isn't pinned. It's just resting."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "Brilliant sacrifice!! (Please let it be brilliant.)",
                "threw a piece away, called it art, the audience is me",
            ]),
            when({ who: "player" }, [
                "Sacrificing against a master takes courage. Or you've figured out I'm not one.",
            ]),
        ),
        trap: match(
            when({ who: "bot" }, ["Don’t notice that move. Seriously. Don’t."]),
            when({ who: "player" }, ["You fell into the Samuel Trap! I set it… on purpose? YES."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["A new queen. I'll call her Samantha."]),
            when({ who: "bot" }, [
                "{A}! Because queens are for amateurs.",
                "Underpromotion. A word I've practised in the mirror.",
            ]),
            when({ who: "player", piece: "queen" }, ["Promoting is easy. Having style is the hard part."]),
            when({ who: "player" }, ["{a}?? That's not even allowed. Is it? I knew it was."]),
        ),
        castle: match(
            when({ who: "player" }, ["Coward."]),
            byDefault(["Castling! I can do that too. It's two rooks at once, right?"]),
        ),
        badFork: match(
            when({ who: "player" }, ["Fork? That was a spoon."]),
            byDefault(["It was a psychological fork. Only I was shaken."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["You checked just to hear the noise, huh? Respect."]),
            byDefault(["Check! Relax, it's part of a plan I'm about to invent."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["No queens. It's an endgame. My favourite. How does this work again?"]),
            byDefault([
                "Calculated trade. Very, very calculated.",
                "You give, I give, and somehow I come out looking clever.",
            ]),
        ),
        enPassant: ["EN PASSANT!!! MY MOMENT!!! I've trained my whole life for this (one day)."],
    },
    win: ["I WIN!"],
    resign: ["A wise choice. Nobody can withstand the Samuel Method."],
    lose: [
        "Not fair. Rematch.",
        "I was testing an experimental line. The experiment was losing.",
    ],
    draw: match(
        when({ stalemate: true }, ["Stalemate: the secret move I've been preparing all along."]),
        byDefault([
            "Not fair. Rematch.",
            "A draw. Against my level, that's impressive. For you. Or me.",
        ]),
    ),
};
