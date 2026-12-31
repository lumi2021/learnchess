import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "meow. i existed before the first square was painted.",
            "sit, little one. the universe has sixty-four rooms and i nap in all of them.",
            "open however you like. every beginning purrs the same at the end.",
            "you call it a game. i call it a short verse.",
            "the box is closed. for now you are still free. prrr.",
            "this play is already finished.",
        ],
        opening: match(
            when({ line: "d4 d5 c4" }, ["a queen’s gambit. does the queen know she was wagered?"]),
            when({ line: "e4 e5 f4" }, ["the king’s gambit. an open heart. how appetising."]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. I left a pawn on the floor. cats knock things over."]),
            when({ openingKind: "gambit", who: "player" }, ["you offer me a pawn. offerings are welcome."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. I curled up in my own fortress."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. you protect yourself. from what, exactly?"]),
            when({ who: "bot" }, ["{opening}. i was there before it had a name.", "{opening}. an old song. i purr along.", "{opening}. I unrolled it like a ball of yarn."]),
            when({ who: "player" }, ["{opening}. i was there before it had a name.", "{opening}. an old song. i purr along.", "{opening}. it was you who opened that box."]),
        ),
        thinking: [
            "*nudges a pawn with a paw, not looking*",
            "every universe starts out tidy. i fix that.",
        ],
        idle: [
            "the first moves are the ones time repeats most. and understands least.",
        ],
        waiting: [
            "choose. the other choices will sleep with me.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["one of your little things is alone at the edge of the table."]),
            any([
                "the yarn is tangled. delicious.",
            ]),
        ),
        idle: [
            "*knocks a possibility off the shelf*",
        ],
        waiting: [
            "between your thought and your hand fits an empire.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["i kept more toys. prrr."]),
            any([
                "few remain. they whisper louder.",
            ]),
        ),
        idle: [
            "in the end, every king walks alone.",
        ],
        waiting: [
            "the night is long. i can see in it.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "the box is almost open. don't look.",
            ]),
            when({ mating: "player" }, [
                "*ears back* one of my lives has just been mentioned.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "the end has arrived. it is merely being polite.",
                "i could finish. but who hurries a sunset?",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["curious. not even gods know every corner.", "the dark before dawn is mine too."]),
            byDefault([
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
            ]),
        ),
        idle: [
            "i am the cat both inside and outside the box.",
            "hope stayed at the bottom of the box. i am sitting on it.",
            "humans count points. cats count eternities.",
            "a pawn is a queen who has not yet remembered.",
            "every board is a window. i sit on the sill.",
            "pet me. even infinity enjoys it.",
        ],
        waiting: [
            "take your time. mountains did.",
            "*lies on the clock and time stops mattering*",
            "thinking is lovely to watch, even when it will not help.",
            "don't struggle with it, the result was already defined.",
            "tic. tac.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "behold. you need not understand yet.",
                "i left a question on the board.",
                "one brushstroke. the painting comes later.",
                "*nudges destiny a little toward the edge*",
                "your turn to believe you choose.",
                "it looks small. so do seeds.",
            ]),
            when({ who: "player", quality: "brilliant" }, [
                "*stops purring* who told you?",
                "lightning in a mortal hand. keep it. it is rare.",
            ]),
            when({ who: "player", quality: "great" }, [
                "hm. for a moment you saw as i do. careful, it is addictive.",
                "beautiful. i will hang it on my wall of stars.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "ah. the thread came loose.",
                "do not weep for the move. it was always going to happen.",
                "*tilts head* what a strange flower you planted.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "the queen goes out like a candle. how pretty, the smoke.",
                "your queen is a memory now. take good care of it.",
            ]),
            when({ who: "bot" }, [
                "{a} returns to the box. all things return.",
                "*knocks {a} off the edge of the world*",
                "i did not take {a} from you. i only returned it to silence.",
            ]),
            when({ who: "player", captured: "queen" }, ["you took my queen. would you take the moon too?"]),
            when({ who: "player" }, [
                "you took what i let fall. that is how rain works.",
                "to lose is just another name for the space that opened.",
                "*slow blink* keep it. it will grow heavy.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["i was behind it all along. i always am."]),
            when({ who: "bot" }, [
                "meow. your king heard his own name.",
                "check. merely the universe at the door.",
                "little king, look up.",
            ]),
            when({ who: "player", discovered: true }, ["something was hidden. even i enjoy surprises."]),
            when({ who: "player" }, [
                "a check. how sweet to try.",
                "*yawns, and the king drifts one step*",
                "the eternal are in no hurry to flee.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["the king and queen, side by side under my paw. how romantic."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} fates, a single paw."]),
            when({ who: "bot" }, ["two paths, both mine.", "choose which child to save. meow."]),
            when({ who: "player", targets: has("king", "queen") }, ["you caught my king and queen together. what adorable audacity."]),
            when({ who: "player", targets: (t) => t.length >= 3 }, ["{n} of my things under your shadow. for an instant."]),
            when({ who: "player" }, ["you set the table. how kind."]),
        ),
        pin: match(
            when({ who: "bot" }, ["stay. eternity begins with holding still."]),
            when({ who: "player" }, ["you pinned my piece. one cannot pin the wind, but do try."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "accept the offering. read the small print in the stars.",
                "i give the river a morsel. the river returns the sea.",
            ]),
            when({ who: "player" }, ["a sacrifice to me? it has been centuries. i missed this."]),
        ),
        trap: match(
            when({ who: "bot" }, [
                "i left a little treat on the path. prrr.",
                "look with your eyes, not with your hunger.",
                "not every open door is an invitation. this one is.",
            ]),
            when({ who: "player" }, [
                "ah. you bit. everyone bites, in the end.",
                "fish and hook recognise each other. meow.",
                "the box thanks you for visiting.",
            ]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["the pawn remembered who it was."]),
            when({ who: "bot" }, ["{a}. crowns are vulgar."]),
            when({ who: "player", piece: "queen" }, ["you made a queen. every creation asks a price. meow."]),
            when({ who: "player" }, ["{a}? an artist. i almost applaud."]),
        ),
        castle: ["the king went into a box. i know boxes well."],
        badFork: match(
            when({ who: "player" }, ["whoever tries to hold two moons drops their own hand."]),
            byDefault(["*reaches for two birds. both laugh.*"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["a shout in the dark. the dark thanks you for the offering."]),
            byDefault(["i knocked on the king's door. i left a piece of myself there."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["both queens are gone. only the small truths remain."]),
            byDefault(["i give and i take. tides do the same.", "two vanish, the picture sharpens."]),
        ),
        enPassant: ["in passing, like all things."],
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
    win: [
        "and so the painting is done. you were a lovely colour.",
        "you did not lose. you merely went back into the box. meow.",
        "sleep, little one. tomorrow you will think it was luck.",
    ],
    resign: [
        "surrender is also a kind of wisdom. meow.",
        "leaving? the box will keep your place.",
    ],
    lose: [
        "so the mortal wrote a verse i did not know. prrr.",
        "did i allow it? i did not. what a new sensation.",
    ],
    draw: match(
        when({ stalemate: true }, ["nothing could move. nothing beat us both."]),
        byDefault(["neither light nor shadow won. so the world goes on."]),
    ),
};
