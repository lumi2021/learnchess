import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "hiii! ready? i practised yesterday (a bit)",
        "hang on, i’m lining up the pieces… done!",
        "the knight goes in an L, right? just checking",
        "if i win you pretend you didn’t let me, ok?",
    ],
    opening: {
        "default": {
            me: ["that has a name? \"{opening}\"? fancy", "look, i played something called {opening} by accident", "I made a \"{opening}\"! clap for me"],
            you: ["that has a name? \"{opening}\"? fancy", "look, i played something called {opening} by accident", "you made a \"{opening}\"? on purpose?"],
        },
        "gambit": {
            me: ["I gave a pawn away! it is called \"{opening}\", honest"],
            you: ["free? the pawn? yay"],
        },
        "defense": {
            me: ["\"{opening}\". I am protecting myself, so grown up"],
            you: ["\"{opening}\"... are you scared of me?"],
        },
    },
    thinking: {
        winning: ["am i… winning? is that it?", "i’m telling everyone", "mum, look"],
        losing: [
            "everything’s under control (it isn’t)",
            "still possible. right?",
            "i’ll pretend that was the plan",
        ],
        default: [
            "hmmmm",
            "wait wait wait",
            "what if i… no. what if… also no",
            "which one is the rook? oh, the little castle",
            "i’m thinking so hard it hurts",
            "this one looks fun",
            "my teacher said to look at everything first. looking",
            "is that even allowed?",
            "ugh, so many pieces",
            "one, two, three… ok, counted",
        ],
    },
    idle: {
        waiting: ["asleep?", "take your time, i’m slow too… not really", "still here 👋"],
        default: [
            "have you played for long?",
            "i’m called Pipoca because i hop. so does the knight",
            "i’m hungry",
            "the bishop only walks sideways, poor thing",
            "when i grow up i want to be the queen",
            "this board is very square",
        ],
    },
    me: {
        capture: {
            queen: [
                "THE QUEEN?? i took the QUEEN?? someone screenshot this",
                "guys. your queen. with me. i’m shaking",
            ],
            default: [
                "GOT {a}!",
                "can i keep {a}? keeping it",
                "ooh, {a} was just sitting there",
                "chomp",
            ],
        },
        check: {
            discovered: ["surprise check! surprised me too"],
            default: ["CHECK!! i love saying that", "check! (it is check, right?)", "cheeeck"],
        },
        promotion: {
            queen: ["my little pawn grew up!"],
            default: ["i picked {a}! because it's cute"],
        },
        fork: {
            royal: ["KING AND QUEEN AT ONCE!! i didn’t know you could!"],
            "3+": ["{n} pieces!! counted twice: {n}!!"],
            default: ["look! two at once!! that has a name, right? fork!"],
        },
        pin: ["your piece is stuck! it can't leave (i think)"],
        sacrifice: ["here, a present. (it's a sacrifice, i learned the word)"],
        default: [
            "done!",
            "i think that was good",
            "don’t look at me like that, i meant it",
            "your turn!",
            "there",
            "i’ll figure out why later",
        ],
    },
    you: {
        capture: {
            queen: ["my queen… 😭", "not fair, i was using her"],
            default: [
                "hey! where did that come from?",
                "oh no, not {a}…",
                "i didn’t even see that piece",
                "it’s fine. it’s fine. i have others",
            ],
        },
        check: {
            discovered: ["where did that check come from?? it was hiding!"],
            default: [
                "aaa my king",
                "run, little king",
                "ok ok, where can he go?",
                "is that allowed??",
            ],
        },
        promotion: {
            queen: [
                "hey, that’s cheating with paperwork",
                "the pawn became a queen?? can it do that??",
            ],
            default: ["wait, you can pick {a}?? nobody told me"],
        },
        fork: ["hey, one piece attacking two?? pick one"],
        pin: ["my piece is stuck. anyone got glue remover"],
        sacrifice: ["you gave me a piece on purpose? suspicious"],
        brilliant: ["that was so pretty i want to clap"],
        great: [
            "wow. teach me?",
            "that was really pretty, i didn’t like it",
            "how did you see that",
        ],
        blunder: [
            "uh, you can just give me that?",
            "i think you messed up… or is it a trap?",
            "thank you??",
        ],
    },
    both: {
        castle: [
            "the king jumped over the rook!! what is this magic",
            "castling! learned it this week",
        ],
        trade: {
            queen: ["bye queens. now nobody's the boss"],
            default: ["fair trade! i think. counted on my fingers"],
        },
        enPassant: ["en passant!! i swear it exists!"],
    },
    end: {
        win: {
            resign: ["leaving already? so i won! i won, right?"],
            default: ["I WON!! FOR REAL", "it was luck… BUT I WON", "i’m framing this game"],
        },
        lose: [
            "nice! next time i’ll look at the other side of the board",
            "ugh. again?",
            "i lost, but i did get some pieces",
        ],
        draw: {
            stalemate: ["stalemate? but nobody's in water"],
            default: ["a draw is half a win", "nobody won, everybody gets snacks"],
        },
    },
};
