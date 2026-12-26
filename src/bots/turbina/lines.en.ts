import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "[    0.000301] Engine: All subsystems initialized successfully.",
        "Hello, human. That was a greeting. Did I get it right?",
        "Systems ready. Fan spinning. Bring it on.",
        "Friendliness protocol on: how was your day?",
        "I promise to use only one core. Maybe.",
    ],
    opening: {
        "default": {
            me: ["Opening identified: {opening}. I have opinions.", "{opening}. Loading 16 half-moves of theory.", "Searching for \"defences against {opening}\"... 357,325 results found.", "Executed: {opening}. Awaiting your reply."],
            you: ["Opening identified: {opening}. I have opinions.", "{opening}. Loading 16 half-moves of theory.", "Searching for \"defences against {opening}\"... 357,325 results found.", "Input detected: you played the {opening}."],
        },
        "gambit": {
            me: ["{opening}. Pawn allocated as bait. Not a bug."],
            you: ["Gambit received. Computing whether free pawn is a scam."],
        },
        "defense": {
            me: ["{opening}. Firewall enabled."],
            you: ["{opening}. Enemy firewall identified."],
        },
    },
    thinking: {
        winning: [
            "Win probability: comfortable.",
            "I can do this all day. Literally.",
            "The evaluation bar likes me.",
        ],
        losing: [
            "This wasn’t in the simulations.",
            "Engaging stubborn mode.",
            "Somebody has been studying.",
        ],
        default: [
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
        ],
    },
    idle: {
        waiting: [
            "Awaiting user input…",
            "I can wait. I don’t age.",
            "If it helps: all your legal moves are legal.",
        ],
        default: [
            "I tried to understand chess jokes. Still calculating.",
            "My favourite animal is the knight. It walks oddly, like me.",
            "You blink a lot. I assume. I have no camera.",
            "There are more games than atoms. I like this one.",
            "Fun fact: I don’t feel cold, but my fan spins.",
            "Small talk number 7. Did it work?",
        ],
    },
    me: {
        capture: {
            queen: [
                "Queen captured. My joy indicator rose.",
                "I removed your queen. Sorry. I’m not, but it’s polite.",
            ],
            default: [
                "{A} acquired.",
                "I removed {a} from your inventory.",
                "Material collected. Thanks for contributing.",
                "That was undefended. I checked two million times.",
            ],
        },
        check: {
            discovered: ["Discovered check. There was a background process."],
            default: ["Check.", "Check. Nothing personal.", "Alert on your king."],
        },
        promotion: {
            queen: ["Pawn upgraded to Queen edition."],
            default: ["Alternate promotion selected: {a}. Yes, on purpose."],
        },
        fork: {
            royal: ["Royal fork. Satisfaction: 100%."],
            "3+": ["{n} targets. Multitasking is my thing."],
            default: ["Fork executed. One process, two targets."],
        },
        pin: ["Pin applied. Your piece is now read-only."],
        sacrifice: ["Investing material. Expected return: your king."],
        default: [
            "Sent.",
            "Move complete. Applause optional.",
            "Your turn, human.",
            "Computed with simulated affection.",
            "Next.",
            "Done.",
        ],
    },
    you: {
        capture: {
            queen: ["Error 404: queen not found.", "I’ll need to reboot my feelings."],
            default: [
                "Loss of {a} logged.",
                "That was part of the calculation. Most of it.",
                "Ouch. I was programmed to say ouch.",
                "Acceptable.",
            ],
        },
        check: {
            discovered: ["A hidden process of yours. Not in my task manager."],
            default: [
                "Threat detected and bypassed.",
                "My king appreciates the exercise.",
                "Check received.",
                "Escape protocol.",
            ],
        },
        promotion: {
            queen: [
                "Your pawn got an update. I didn’t authorise it.",
                "New queen detected. Adjusting plans.",
            ],
            default: ["You chose {a}. My table said 4% chance."],
        },
        fork: ["Fork detected. Filing a bug on my side."],
        pin: ["My piece is frozen. Trying off and on again."],
        sacrifice: ["Sacrifice received. Scanning for malware."],
        brilliant: ["Brilliant move. My calculations want an autograph."],
        great: [
            "Excellent move. This is not programmed flattery.",
            "That was my first choice. Curious.",
            "Are you sure you’re human?",
        ],
        blunder: [
            "My sensors beeped. Did you hear?",
            "That one is expensive. I can show the receipt in the review.",
            "Opportunity detected. Thank you.",
        ],
    },
    both: {
        castle: ["King protected. Good practice.", "Castling logged. Firewall up."],
        trade: {
            queen: ["Queens removed. CPU usage dropping."],
            default: ["Exchange complete. Balance: zero. Elegant."],
        },
        enPassant: ["En passant. Yes, it's in the documentation."],
    },
    end: {
        win: {
            resign: ["Session closed by user. Thank you."],
            default: [
                "Game over: victory. You played the version with no brakes.",
                "I won. Want the logs? They’re in the review.",
                "Thanks for the training data. Joking. Mostly.",
            ],
        },
        lose: [
            "Unexpected result. I’ll open a ticket.",
            "You won. I’m honestly, synthetically, impressed.",
            "Congratulations. I won’t tell the other robots.",
        ],
        draw: {
            stalemate: ["Stalemate. No valid moves: unhandled exception."],
            default: [
                "Draw. Both processes exited without errors.",
                "Half a point each. An exact split, love it.",
            ],
        },
    },
};
