import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "hi! just watched a 40-minute opening video, i’m dangerous",
        "good game! please play the line i studied",
        "let’s go. notebook open",
        "if you play 1. b3 i’m leaving",
    ],
    opening: {
        "e4 e5 Nf3 Nc6 Bc4": ["the Italian! i know it by heart up to move 8"],
        "e4 c5": ["sicilian. the video was 3 hours, i watched 12 minutes"],
        "default": {
            me: ["aaaa it’s the {opening}! i know this one", "{opening}. i made notes on this, bring it on", "I did the {opening}!! just like my notes"],
            you: ["aaaa it’s the {opening}! i know this one", "{opening}. i made notes on this, bring it on", "you did the {opening}! hold on, I remember this one"],
        },
        "gambit": {
            me: ["{opening}: I gave the pawn on purpose, I swear"],
            you: ["a gambit?? will this be on the test?"],
        },
        "defense": {
            me: ["I went with the {opening}, the safest one I know"],
            you: ["{opening}. you studied this one, huh"],
        },
    },
    thinking: {
        winning: [
            "if i throw this i’m uninstalling",
            "easy, Lia, don’t rush",
            "really enjoying this one",
        ],
        losing: [
            "i need part 2 of that video",
            "still a game, i think, i hope",
            "ok, survival mode",
        ],
        default: [
            "what would the video guy do here…",
            "control the centre, develop, castle. ok",
            "i’ve seen this somewhere",
            "i’m out of theory, help",
            "let me calculate properly this time",
            "if i go there, you come here, then i… forgot",
            "which of my pieces is asleep?",
            "i have an idea but i don’t trust it",
            "defended, defended, def… oops",
            "i need a plan. any plan",
        ],
    },
    idle: {
        waiting: [
            "studying the position or your phone?",
            "i’ll reread my notes meanwhile",
            "no pressure. but i’m curious",
        ],
        default: [
            "rook endgames is the video i never open",
            "my rating went up 30 this week and down 45",
            "do you have a favourite opening?",
            "i dream about knight forks. literally",
            "coffee + chess = the shakes",
            "i swore i’d calculate calmly today",
        ],
    },
    me: {
        capture: {
            queen: [
                "I TOOK THE QUEEN. screenshotting for the group chat",
                "pause. your queen. i need to breathe",
            ],
            default: [
                "{A}! that was in the video",
                "checked twice: {a} was mine",
                "sorry about {a}, couldn’t help myself",
                "wait, that worked??",
            ],
        },
        check: {
            discovered: ["discovered check! i just discovered it too"],
            default: [
                "check! respectfully",
                "check. said it quietly so i don’t scare you",
                "mind the check",
            ],
        },
        promotion: {
            queen: ["promoted a pawn!! this never happens to me"],
            default: ["underpromotion: {a}. always wanted to do that"],
        },
        fork: {
            royal: ["ROYAL FORK. i did a royal fork. framing it"],
            "3+": ["{n} pieces?! that wasn’t even in the video"],
            default: ["A FORK. a fork by me, not on me!"],
        },
        pin: ["a pin! i studied this one"],
        sacrifice: ["i sacrificed. if it fails, still on purpose"],
        default: [
            "i think that’s it",
            "played with conviction, no warranty",
            "noted",
            "your turn (be kind)",
            "a book move. from some book",
            "not proud, but it’s played",
        ],
    },
    you: {
        capture: {
            queen: ["no. no no no. not the queen", "i’ll pretend it was a gambit"],
            default: [
                "oh, {a}. no, it’s fine, i only studied so much",
                "how did i not see that i’d lose {a}?",
                "i’m blaming my glasses",
                "that wasn’t in the script",
            ],
        },
        check: {
            discovered: ["discovered... i should've seen the one behind"],
            default: [
                "ok, breathe",
                "i should have castled",
                "check? already? it’s early",
                "my king would like to file a complaint",
            ],
        },
        promotion: {
            queen: ["i let the pawn through, didn’t i. classic", "ok, now it’s really complicated"],
            default: ["{a}?? you saw something i didn't, right"],
        },
        fork: ["the fork. my eternal nemesis"],
        pin: ["i'm pinned. emotionally too"],
        sacrifice: ["a sacrifice against me? controlled panic"],
        brilliant: ["that was actually brilliant. screenshotting"],
        great: [
            "that one’s going in the notebook",
            "ugh, what a good move",
            "that’s video-level stuff",
        ],
        blunder: [
            "wait… is that hanging?",
            "i think i found something. don’t rush me",
            "you sure? because i see something",
        ],
    },
    both: {
        castle: ["castling: the one piece of advice i always follow", "king safe, heart calm"],
        trade: {
            queen: ["no queens. endgame now. missed that class"],
            default: ["trade done. the video said trade when... i forgot"],
        },
        enPassant: ["EN PASSANT. the day has come"],
    },
    end: {
        win: {
            resign: ["resigned? against me? that never happens"],
            default: [
                "I WON! studying pays off",
                "sending this to my group",
                "good game! i honestly thought i was losing",
            ],
        },
        lose: [
            "you played great. i’ll check where it went wrong",
            "ugh, the middlegame again",
            "ok, next video: everything",
        ],
        draw: {
            stalemate: ["stalemate!! i knew i'd ruin it"],
            default: ["a draw! happily", "fair. we both suffered"],
        },
    },
};
