import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "hiii! ready? i practised yesterday (a bit)",
            "hang on, i’m lining up the pieces… done!",
            "the knight goes in an L, right? just checking",
            "if i win you pretend you didn’t let me, ok?",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["I gave a pawn away! it is called \"{opening}\", honest"]),
            when({ openingKind: "gambit", who: "player" }, ["free? the pawn? yay"]),
            when({ openingKind: "defense", who: "bot" }, ["\"{opening}\". I am protecting myself, so grown up"]),
            when({ openingKind: "defense", who: "player" }, ["\"{opening}\"... are you scared of me?"]),
            when({ who: "bot" }, ["that has a name? \"{opening}\"? fancy", "look, i played something called {opening} by accident", "I made a \"{opening}\"! clap for me"]),
            when({ who: "player" }, ["that has a name? \"{opening}\"? fancy", "look, i played something called {opening} by accident", "you made a \"{opening}\"? on purpose?"]),
        ),
        thinking: [
            "middle pawn first! somebody told me that",
            "i'm taking the horsey for a walk",
        ],
        idle: [
            "the beginning is the part i know. i think",
        ],
        waiting: [
            "your turn your turn your turn",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["your little piece is all alone! can i?"]),
            any([
                "wow, there are pieces everywhere",
            ]),
        ),
        idle: [
            "i was thinking about snacks",
        ],
        waiting: [
            "count to ten. i'll help: one, two…",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["i have more pieces than you!!"]),
            any([
                "the board got really big",
            ]),
        ),
        idle: [
            "can the king walk? he's so quiet",
        ],
        waiting: [
            "you still there?",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "wait… is that mate?? it's gonna be mate!!",
            ]),
            when({ mating: "player" }, [
                "huh why is my king shaking",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["am i… winning? is that it?", "i’m telling everyone", "mum, look"]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "everything’s under control (it isn’t)",
                "still possible. right?",
                "i’ll pretend that was the plan",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "have you played for long?",
            "i’m called Pipoca because i hop. so does the knight",
            "i’m hungry",
            "the bishop only walks sideways, poor thing",
            "when i grow up i want to be the queen",
            "this board is very square",
        ],
        waiting: ["asleep?", "take your time, i’m slow too… not really", "still here 👋"],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "done!",
                "i think that was good",
                "don’t look at me like that, i meant it",
                "your turn!",
                "there",
                "i’ll figure out why later",
            ]),
            when({ who: "player", quality: "brilliant" }, ["that was so pretty i want to clap"]),
            when({ who: "player", quality: "great" }, [
                "wow. teach me?",
                "that was really pretty, i didn’t like it",
                "how did you see that",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "uh, you can just give me that?",
                "i think you messed up… or is it a trap?",
                "thank you??",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "THE QUEEN?? i took the QUEEN?? someone screenshot this",
                "guys. your queen. with me. i’m shaking",
            ]),
            when({ who: "bot" }, [
                "GOT {a}!",
                "can i keep {a}? keeping it",
                "ooh, {a} was just sitting there",
                "chomp",
            ]),
            when({ who: "player", captured: "queen" }, ["my queen… 😭", "not fair, i was using her"]),
            when({ who: "player" }, [
                "hey! where did that come from?",
                "oh no, not {a}…",
                "i didn’t even see that piece",
                "it’s fine. it’s fine. i have others",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["surprise check! surprised me too"]),
            when({ who: "bot" }, ["CHECK!! i love saying that", "check! (it is check, right?)", "cheeeck"]),
            when({ who: "player", discovered: true }, ["where did that check come from?? it was hiding!"]),
            when({ who: "player" }, [
                "aaa my king",
                "run, little king",
                "ok ok, where can he go?",
                "is that allowed??",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["KING AND QUEEN AT ONCE!! i didn’t know you could!"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces!! counted twice: {n}!!"]),
            when({ who: "bot" }, ["look! two at once!! that has a name, right? fork!"]),
            when({ who: "player" }, ["hey, one piece attacking two?? pick one"]),
        ),
        pin: match(
            when({ who: "bot" }, ["your piece is stuck! it can't leave (i think)"]),
            when({ who: "player" }, ["my piece is stuck. anyone got glue remover"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["here, a present. (it's a sacrifice, i learned the word)"]),
            when({ who: "player" }, ["you gave me a piece on purpose? suspicious"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["my little pawn grew up!"]),
            when({ who: "bot" }, ["i picked {a}! because it's cute"]),
            when({ who: "player", piece: "queen" }, [
                "hey, that’s cheating with paperwork",
                "the pawn became a queen?? can it do that??",
            ]),
            when({ who: "player" }, ["wait, you can pick {a}?? nobody told me"]),
        ),
        castle: match(
            when({ who: "player" }, ["you know the king jump too!"]),
            byDefault(["castling! learned it this week"]),
            any(["the king jumped over the rook!! what is this magic"]),
        ),
        badFork: match(
            when({ who: "player" }, ["was that a fork? i didn't even have to cry!"]),
            byDefault(["my fork broke!! was it plastic?"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["you said check and left me a present!!"]),
            byDefault(["check! ...hey, give my piece back"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["bye queens. now nobody's the boss"]),
            byDefault(["fair trade! i think. counted on my fingers"]),
        ),
        enPassant: ["en passant!! i swear it exists!"],
    },
    win: ["I WON!! FOR REAL", "it was luck… BUT I WON", "i’m framing this game"],
    resign: ["leaving already? so i won! i won, right?"],
    lose: [
        "nice! next time i’ll look at the other side of the board",
        "ugh. again?",
        "i lost, but i did get some pieces",
    ],
    draw: match(
        when({ stalemate: true }, ["stalemate? but nobody's in water"]),
        byDefault(["a draw is half a win", "nobody won, everybody gets snacks"]),
    ),
};
