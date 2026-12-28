import { match, when } from "../match";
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
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Careful: {y} on {s} is in danger!", "Hey, look at {s}. I don’t want to take {y} like that."]),
            when({ warning: "loose" }, ["{Y} on {s} is all alone. Nothing defends it.", "I’d take a peek at {s}: {y} has no protection."]),
            when({ warning: "coming" }, ["Watch the fork! {M} wants {y} on {s} and {y2} on {s2} together."]),
        ),
        explain: ["Can I tell you? {Plan}. To get in my way, {counter}."],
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
