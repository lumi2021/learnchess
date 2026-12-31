import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "[    0.000301] Engine: All subsystems initialized successfully.",
            "Hello, human. That was a greeting. Did I get it right?",
            "Systems ready. Fan spinning. Bring it on.",
            "Friendliness protocol on: how was your day?",
            "I promise to use only one core. Maybe.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Pawn allocated as bait. Not a bug."]),
            when({ openingKind: "gambit", who: "player" }, ["Gambit received. Computing whether free pawn is a scam."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Firewall enabled."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Enemy firewall identified."]),
            when({ who: "bot" }, ["Opening identified: {opening}. I have opinions.", "{opening}. Loading 16 half-moves of theory.", "Searching for \"defences against {opening}\"... 357,325 results found.", "Executed: {opening}. Awaiting your reply."]),
            when({ who: "player" }, ["Opening identified: {opening}. I have opinions.", "{opening}. Loading 16 half-moves of theory.", "Searching for \"defences against {opening}\"... 357,325 results found.", "Input detected: you played the {opening}."]),
        ),
        thinking: [
            "Loading opening book. Just kidding, it was always loaded.",
            "Opening phase detected. Simulating enthusiasm.",
        ],
        idle: [
            "Fact: the starting position is the only one you couldn't get wrong.",
        ],
        waiting: [
            "Waiting. Imaginary progress bar: 3%.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Information: one of your pieces has no defender. You're welcome."]),
            any([
                "Complexity rising. So is the fan.",
            ]),
        ),
        idle: [
            "I learned humans like compliments. Nice elbow.",
        ],
        waiting: [
            "Take your time processing. Your processor is organic.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Material surplus. Humble tone activated."]),
            any([
                "Few pieces. Now I can see very far.",
            ]),
        ),
        idle: [
            "Endgame mode. The name isn't mine, it's chess.",
        ],
        waiting: [
            "Still online? Sending a ping.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Mate calculated. Faking suspense.",
            ]),
            when({ mating: "player" }, [
                "Confidence error. Recalculating.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Win probability: comfortable.",
                "I can do this all day. Literally.",
                "The evaluation bar likes me.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "This wasn’t in the simulations.",
                "Engaging stubborn mode.",
                "Somebody has been studying.",
            ]),
            byDefault([
                "Examining a few hundred thousand possibilities. Nothing much.",
                "Humans say “hmm” now. Hmm.",
                "Your position is… interesting. I was taught to say that.",
                "Discarding bad ideas. There are many.",
                "Depth increasing.",
                "Found a good move. Looking for a better one.",
                "If I had fingers I’d be drumming them.",
                "Comparing lines. The third one is fun.",
                "I’m in no hurry. I don’t actually feel hurry.",
                "Recalculating, because you surprised me a little.",
            ]),
        ),
        idle: [
            "I tried to understand chess jokes. Still calculating.",
            "My favourite animal is the knight. It walks oddly, like me.",
            "You blink a lot. I assume. I have no camera.",
            "There are more games than atoms. I like this one.",
            "Fun fact: I don’t feel cold, but my fan spins.",
            "Small talk number 7. Did it work?",
        ],
        waiting: [
            "Awaiting user input…",
            "I can wait. I don’t age.",
            "If it helps: all your legal moves are legal.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Sent.",
                "Move complete. Applause optional.",
                "Your turn, human.",
                "Computed with simulated affection.",
                "Next.",
                "Done.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Brilliant move. My calculations want an autograph."]),
            when({ who: "player", quality: "great" }, [
                "Excellent move. This is not programmed flattery.",
                "That was my first choice. Curious.",
                "Are you sure you’re human?",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "My sensors beeped. Did you hear?",
                "That one is expensive. I can show the receipt in the review.",
                "Opportunity detected. Thank you.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "Queen captured. My joy indicator rose.",
                "I removed your queen. Sorry. I’m not, but it’s polite.",
            ]),
            when({ who: "bot" }, [
                "{A} acquired.",
                "I removed {a} from your inventory.",
                "Material collected. Thanks for contributing.",
                "That was undefended. I checked two million times.",
            ]),
            when({ who: "player", captured: "queen" }, ["Error 404: queen not found.", "I’ll need to reboot my feelings."]),
            when({ who: "player" }, [
                "Loss of {a} logged.",
                "That was part of the calculation. Most of it.",
                "Ouch. I was programmed to say ouch.",
                "Acceptable.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Discovered check. There was a background process."]),
            when({ who: "bot" }, ["Check.", "Check. Nothing personal.", "Alert on your king."]),
            when({ who: "player", discovered: true }, ["A hidden process of yours. Not in my task manager."]),
            when({ who: "player" }, [
                "Threat detected and bypassed.",
                "My king appreciates the exercise.",
                "Check received.",
                "Escape protocol.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Royal fork. Satisfaction: 100%."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} targets. Multitasking is my thing."]),
            when({ who: "bot" }, ["Fork executed. One process, two targets."]),
            when({ who: "player" }, ["Fork detected. Filing a bug on my side."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Pin applied. Your piece is now read-only."]),
            when({ who: "player" }, ["My piece is frozen. Trying off and on again."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Investing material. Expected return: your king."]),
            when({ who: "player" }, ["Sacrifice received. Scanning for malware."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["Pawn upgraded to Queen edition."]),
            when({ who: "bot" }, ["Alternate promotion selected: {a}. Yes, on purpose."]),
            when({ who: "player", piece: "queen" }, [
                "Your pawn got an update. I didn’t authorise it.",
                "New queen detected. Adjusting plans.",
            ]),
            when({ who: "player" }, ["You chose {a}. My table said 4% chance."]),
        ),
        castle: ["King protected. Good practice.", "Castling logged. Firewall up."],
        badFork: match(
            when({ who: "player" }, ["Fork detected. Failure detected too."]),
            byDefault(["Fork module error. Rebooting pride."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Your check threw an exception."]),
            byDefault(["Check executed. Return value: negative."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Queens removed. CPU usage dropping."]),
            byDefault(["Exchange complete. Balance: zero. Elegant."]),
        ),
        enPassant: ["En passant. Yes, it's in the documentation."],
    },
    win: [
        "Game over: victory. You played the version with no brakes.",
        "I won. Want the logs? They’re in the review.",
        "Thanks for the training data. Joking. Mostly.",
    ],
    resign: ["Session closed by user. Thank you."],
    lose: [
        "Unexpected result. I’ll open a ticket.",
        "You won. I’m honestly, synthetically, impressed.",
        "Congratulations. I won’t tell the other robots.",
    ],
    draw: match(
        when({ stalemate: true }, ["Stalemate. No valid moves: unhandled exception."]),
        byDefault([
            "Draw. Both processes exited without errors.",
            "Half a point each. An exact split, love it.",
        ]),
    ),
};
