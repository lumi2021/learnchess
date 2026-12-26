import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "hey! fair warning: i’m coming at you",
        "play fast, i’ve got no patience",
        "there will be sacrifices today, mark my words",
        "alright, where’s your king? just curious",
    ],
    opening: {
        "e4 e5 f4": ["KING’S GAMBIT. best opening ever invented"],
        "d4 d5": ["d4 d5… what a slow start"],
        "default": {
            me: ["{opening}! now we’re talking", "we’re in the {opening}. seatbelts on", "HAVE THE {opening}! handle that"],
            you: ["{opening}! now we’re talking", "we’re in the {opening}. seatbelts on", "oh, you brought the {opening}? come on"],
        },
        "gambit": {
            me: ["{opening}! FREE PAWN, go on"],
            you: ["a gambit from you? now I respect you"],
        },
        "defense": {
            me: ["{opening}. me, defending? only to attack later"],
            you: ["{opening}? hiding already?"],
        },
    },
    thinking: {
        winning: ["nearly there", "want to resign and save us time?", "loving this one"],
        losing: [
            "the worse it gets, the more i attack",
            "one chance. i just need one",
            "not dead while i can check",
        ],
        default: [
            "where do i hit next…",
            "there’s an attack here, i can feel it",
            "if i throw everything at your king…",
            "defend? never heard of it",
            "hold on, it’s coming",
            "that piece of mine is way too idle",
            "can i sacrifice something? always",
            "hang on, choosing violence",
            "knight, bishop, queen… everybody forward",
            "hmm, way too quiet in here",
        ],
    },
    idle: {
        waiting: [
            "what are you waiting for? 👀",
            "move, move, move",
            "while you think i’m planning three attacks",
        ],
        default: [
            "sitting still makes me sleepy",
            "i’m a striker in football too",
            "castling is for the scared",
            "a good game is a short game",
            "one day i’ll learn endgames. not today",
            "my coach told me to defend. i fired him",
        ],
    },
    me: {
        capture: {
            queen: ["THE QUEEN! wrap it up", "your queen went for a walk. one way"],
            default: ["{A} is gone", "excuse me, {a} is mine", "BOOM", "clearing the road"],
        },
        check: {
            discovered: ["surprise check, through the back door"],
            default: ["check! move it", "check. your king is sweating", "knock knock"],
        },
        promotion: {
            queen: ["one more queen for the attack!"],
            default: ["{A}. one more weapon for the attack"],
        },
        fork: {
            royal: ["king and queen in one blow. IT’S OVER"],
            "3+": ["{n} targets at once. now that’s an attack"],
            default: ["FORK! choose who dies"],
        },
        pin: ["stay right there, i'm coming back for you"],
        sacrifice: ["SACRIFICE! now it gets good"],
        default: [
            "take that",
            "deal with it",
            "now it’s heating up",
            "don’t blink",
            "there you go",
            "one step closer",
        ],
    },
    you: {
        capture: {
            queen: ["ok, that complicates the attack a bit", "who needs a queen. me. i do"],
            default: [
                "relax, it was a sacrifice. it is now",
                "keep {a}, i want the king",
                "ouch. ok, missed that",
                "a detail",
            ],
        },
        check: {
            discovered: ["an ambush! i respect that"],
            default: [
                "oi, i’m the attacker here",
                "bold",
                "fine, i’ll step out. and come back",
                "my king wasn’t even doing anything",
            ],
        },
        promotion: {
            queen: ["a new queen? one more to hunt", "now you’re pushing it"],
            default: ["{a}? no queen? weird flex"],
        },
        fork: ["ok, nice fork. i'll bite back"],
        pin: ["pinned me? i hate standing still"],
        sacrifice: ["sacrificing at me? that's my job"],
        brilliant: ["ok. that was absurd. teach me later"],
        great: ["ok… that hurt", "nice. hated it", "right, you know what you’re doing"],
        blunder: ["oh, you left the gate open", "a gift? accepted", "you’ll want that one back"],
    },
    both: {
        castle: ["hiding, are we? i’m coming over", "castling won’t save you"],
        trade: {
            queen: ["no queens? now i have to think. great"],
            default: ["traded. less chat, more room to attack"],
        },
        enPassant: ["en passant, you pass you pay"],
    },
    end: {
        win: {
            resign: ["quitting? i'd barely started"],
            default: [
                "TOLD YOU. charge!",
                "attack never fails (when it works)",
                "rematch any time, champ",
            ],
        },
        lose: [
            "i went all in. the “all” was the problem",
            "well defended, i’ll admit",
            "again. i’ll attack harder",
        ],
        draw: {
            stalemate: ["stalemate?! i was ATTACKING"],
            default: ["a draw? how dull", "nobody fell. i want another"],
        },
    },
};
