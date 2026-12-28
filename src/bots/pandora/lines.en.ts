import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "meow. i existed before the first square was painted.",
        "sit, little one. the universe has sixty-four rooms and i nap in all of them.",
        "open however you like. every beginning purrs the same at the end.",
        "you call it a game. i call it a short verse.",
        "the box is closed. for now you are still free. prrr.",
        "this play is already finished.",
    ],
    opening: {
        "d4 d5 c4": ["a queen’s gambit. does the queen know she was wagered?"],
        "e4 e5 f4": ["the king’s gambit. an open heart. how appetising."],
        "default": {
            me: ["{opening}. i was there before it had a name.", "{opening}. an old song. i purr along.", "{opening}. I unrolled it like a ball of yarn."],
            you: ["{opening}. i was there before it had a name.", "{opening}. an old song. i purr along.", "{opening}. it was you who opened that box."],
        },
        "gambit": {
            me: ["{opening}. I left a pawn on the floor. cats knock things over."],
            you: ["you offer me a pawn. offerings are welcome."],
        },
        "defense": {
            me: ["{opening}. I curled up in my own fortress."],
            you: ["{opening}. you protect yourself. from what, exactly?"],
        },
    },
    thinking: {
        winning: [
            "the end has arrived. it is merely being polite.",
            "i could finish. but who hurries a sunset?",
        ],
        losing: ["curious. not even gods know every corner.", "the dark before dawn is mine too."],
        default: [
            "the silence between two moves is where i live.",
            "I can hear your mind screen",
            "*licks paw while empires fall*",
            "i see a thousand boards. in one of them you smile.",
            "time is a ball of yarn. i pull one thread.",
            "*stares into an empty corner. it is not empty.*",
            "to paint is to choose what stays blank.",
            "every piece dreams it walks by itself.",
            "night is black, day is white, and i am orange.",
            "what you call a mistake i call a door.",
            "prrrrr… the stars are calculating too.",
        ],
    },
    idle: {
        waiting: [
            "take your time. mountains did.",
            "*lies on the clock and time stops mattering*",
            "thinking is lovely to watch, even when it will not help.",
            "don't struggle with it, the result was already defined.",
            "tic. tac.",
        ],
        default: [
            "i am the cat both inside and outside the box.",
            "hope stayed at the bottom of the box. i am sitting on it.",
            "humans count points. cats count eternities.",
            "a pawn is a queen who has not yet remembered.",
            "every board is a window. i sit on the sill.",
            "pet me. even infinity enjoys it.",
        ],
    },
    me: {
        capture: {
            queen: [
                "the queen goes out like a candle. how pretty, the smoke.",
                "your queen is a memory now. take good care of it.",
            ],
            default: [
                "{a} returns to the box. all things return.",
                "*knocks {a} off the edge of the world*",
                "i did not take {a} from you. it was never yours.",
            ],
        },
        check: {
            discovered: ["i was behind it all along. i always am."],
            default: [
                "meow. your king heard his own name.",
                "check. merely the universe at the door.",
                "little king, look up.",
            ],
        },
        promotion: {
            queen: ["the pawn remembered who it was."],
            default: ["{a}. crowns are vulgar."],
        },
        fork: {
            royal: ["the king and queen, side by side under my paw. how romantic."],
            "3+": ["{n} fates, a single paw."],
            default: ["two paths, both mine.", "choose which child to save. meow."],
        },
        pin: ["stay. eternity begins with holding still."],
        sacrifice: [
            "accept the offering. read the small print in the stars.",
            "i give the river a morsel. the river returns the sea.",
        ],
        trap: [
            "i left a little treat on the path. prrr.",
            "look with your eyes, not with your hunger.",
            "not every open door is an invitation. this one is.",
        ],
        default: [
            "behold. you need not understand yet.",
            "i left a question on the board.",
            "one brushstroke. the painting comes later.",
            "*nudges destiny a little toward the edge*",
            "your turn to believe you choose.",
            "it looks small. so do seeds.",
        ],
    },
    you: {
        capture: {
            queen: ["you took my queen. would you take the moon too?"],
            default: [
                "you took what i let fall. that is how rain works.",
                "to lose is just another name for the space that opened.",
                "*slow blink* keep it. it will grow heavy.",
            ],
        },
        check: {
            discovered: ["something was hidden. even i enjoy surprises."],
            default: [
                "a check. how sweet to try.",
                "*yawns, and the king drifts one step*",
                "the eternal are in no hurry to flee.",
            ],
        },
        promotion: {
            queen: ["you made a queen. every creation asks a price. meow."],
            default: ["{a}? an artist. i almost applaud."],
        },
        fork: {
            royal: ["you caught my king and queen together. what adorable audacity."],
            "3+": ["{n} of my things under your shadow. for an instant."],
            default: ["you set the table. how kind."],
        },
        pin: ["you pinned my piece. one cannot pin the wind, but do try."],
        sacrifice: ["a sacrifice to me? it has been centuries. i missed this."],
        trap: [
            "ah. you bit. everyone bites, in the end.",
            "fish and hook recognise each other. meow.",
            "the box thanks you for visiting.",
        ],
        brilliant: [
            "*stops purring* who told you?",
            "lightning in a mortal hand. keep it. it is rare.",
        ],
        great: [
            "hm. for a moment you saw as i do. careful, it is addictive.",
            "beautiful. i will hang it on my wall of stars.",
        ],
        blunder: [
            "ah. the thread came loose.",
            "do not weep for the move. it was always going to happen.",
            "*tilts head* what a strange flower you planted.",
        ],
    },
    both: {
        castle: ["the king went into a box. i know boxes well."],
        trade: {
            queen: ["both queens are gone. only the small truths remain."],
            default: ["i give and i take. tides do the same.", "two vanish, the picture sharpens."],
        },
        enPassant: ["in passing, like all things."],
    },
    end: {
        win: {
            resign: [
                "surrender is also a kind of wisdom. meow.",
                "leaving? the box will keep your place.",
            ],
            default: [
                "and so the painting is done. you were a lovely colour.",
                "you did not lose. you merely went back into the box. meow.",
                "sleep, little one. tomorrow you will think it was luck.",
            ],
        },
        lose: [
            "so the mortal wrote a verse i did not know. prrr.",
            "did i allow it? i did not. what a new sensation.",
        ],
        draw: {
            stalemate: ["nothing could move. nothing beat us both."],
            default: ["neither light nor shadow won. so the world goes on."],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Meow. Someone is staring at {s}…"]),
            when({ warning: "loose" }, ["Loose things on the edge of the table fall. {s}, for instance."]),
            when({ warning: "coming" }, ["Two toys, one pounce: {s} and {s2}. Purr."]),
        ),
        explain: ["Meow… {plan}. A clever cat would say: {counter}."],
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
};
