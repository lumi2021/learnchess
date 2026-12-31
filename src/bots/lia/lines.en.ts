import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "hi! just watched a 40-minute opening video, i’m dangerous",
            "good game! please play the line i studied",
            "let’s go. notebook open",
            "if you play 1. b3 i’m leaving",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bc4" }, ["the Italian! i know it by heart up to move 8"]),
            when({ line: "e4 c5" }, ["sicilian. the video was 3 hours, i watched 12 minutes"]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}: I gave the pawn on purpose, I swear"]),
            when({ openingKind: "gambit", who: "player" }, ["a gambit?? will this be on the test?"]),
            when({ openingKind: "defense", who: "bot" }, ["I went with the {opening}, the safest one I know"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. you studied this one, huh"]),
            when({ who: "bot" }, ["aaaa it’s the {opening}! i know this one", "{opening}. i made notes on this, bring it on", "I did the {opening}!! just like my notes"]),
            when({ who: "player" }, ["aaaa it’s the {opening}! i know this one", "{opening}. i made notes on this, bring it on", "you did the {opening}! hold on, I remember this one"]),
        ),
        thinking: [
            "ok, develop, control the centre, castle. ok",
            "this part was in the video! i think",
        ],
        idle: [
            "do you have a favourite opening?",
            "so far so good, nobody say anything",
        ],
        waiting: [
            "your turn! please play a move from the video",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["wait, is nobody watching that piece of yours?"]),
            any([
                "the video ended here. now it's on me",
            ]),
        ),
        idle: [
            "the middlegame is the part nobody explains properly",
        ],
        waiting: [
            "go ahead and think, i'm lost too",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["i'm up material, don't blunder it, don't blunder it"]),
            any([
                "endgame. i should've watched that video",
            ]),
        ),
        idle: [
            "king to the centre, right? the guy said that",
        ],
        waiting: [
            "breathe. i'm breathing too",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "OH MY GOD i found a mate",
            ]),
            when({ mating: "player" }, [
                "help, there's no video for this",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "if i throw this i’m uninstalling",
                "easy, Lia, don’t rush",
                "really enjoying this one",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "i need part 2 of that video",
                "still a game, i think, i hope",
                "ok, survival mode",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "rook endgames is the video i never open",
            "my rating went up 30 this week and down 45",
            "i dream about knight forks. literally",
            "coffee + chess = the shakes",
            "i swore i’d calculate calmly today",
        ],
        waiting: [
            "studying the position or your phone?",
            "i’ll reread my notes meanwhile",
            "no pressure. but i’m curious",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "i think that’s it",
                "played with conviction, no warranty",
                "noted",
                "your turn (be kind)",
                "a book move. from some book",
                "not proud, but it’s played",
            ]),
            when({ who: "player", quality: "brilliant" }, ["that was actually brilliant. screenshotting"]),
            when({ who: "player", quality: "great" }, [
                "that one’s going in the notebook",
                "ugh, what a good move",
                "that’s video-level stuff",
            ]),
            when({ who: "player", quality: "blunder" }, match(
                also({ playerLoose: over(0) }, ["wait… is that hanging?"]),
                any([
                    "i think i found something. don’t rush me",
                    "you sure? because i see something",
                ]),
            )),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "I TOOK THE QUEEN. screenshotting for the group chat",
                "pause. your queen. i need to breathe",
            ]),
            when({ who: "bot" }, [
                "{A}! that was in the video",
                "checked twice before taking {a}",
                "sorry about {a}, couldn’t help myself",
                "wait, that worked??",
            ]),
            when({ who: "player", captured: "queen" }, ["no. no no no. not the queen", "i’ll pretend it was a gambit"]),
            when({ who: "player" }, [
                "oh, {a}. no, it’s fine, i only studied so much",
                "how did i not see that i’d lose {a}?",
                "i’m blaming my glasses",
                "that wasn’t in the script",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["discovered check! i just discovered it too"]),
            when({ who: "bot" }, [
                "check! respectfully",
                "check. said it quietly so i don’t scare you",
                "mind the check",
            ]),
            when({ who: "player", discovered: true }, ["discovered... i should've seen the one behind"]),
            when({ who: "player" }, [
                "ok, breathe",
                "i should look after this king better",
                "check? hang on, let me breathe",
                "my king would like to file a complaint",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["ROYAL FORK. i did a royal fork. framing it"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces?! that wasn’t even in the video"]),
            when({ who: "bot" }, ["A FORK. a fork by me, not on me!"]),
            when({ who: "player" }, ["the fork. my eternal nemesis"]),
        ),
        pin: match(
            when({ who: "bot" }, ["a pin! i studied this one"]),
            when({ who: "player" }, ["i'm pinned. emotionally too"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["i sacrificed. if it fails, still on purpose"]),
            when({ who: "player" }, ["a sacrifice against me? controlled panic"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["promoted a pawn!! this never happens to me"]),
            when({ who: "bot" }, ["underpromotion: {a}. always wanted to do that"]),
            when({ who: "player", piece: "queen" }, ["i let the pawn through, didn’t i. classic", "ok, now it’s really complicated"]),
            when({ who: "player" }, ["{a}?? you saw something i didn't, right"]),
        ),
        castle: match(
            when({ who: "player" }, ["you castled. i wrote down that you’re supposed to", "oh, you castle properly. did you watch the video too?"]),
            byDefault(["castling: the one piece of advice i always follow", "king safe, heart calm"]),
        ),
        badFork: match(
            when({ who: "player" }, ["phew, i thought that was a real fork"]),
            byDefault(["wait, the fork worked in the video"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["a check as a present? i'll take it"]),
            byDefault(["check! no, wait, undo… can't, right"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["no queens. endgame now. missed that class"]),
            byDefault(["trade done. the video said trade when... i forgot"]),
        ),
        enPassant: ["EN PASSANT. the day has come"],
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
    win: [
        "I WON! studying pays off",
        "sending this to my group",
        "good game! i honestly thought i was losing",
    ],
    resign: ["resigned? against me? that never happens"],
    lose: [
        "you played great. i’ll check where it went wrong",
        "ugh, the middlegame again",
        "ok, next video: everything",
    ],
    draw: match(
        when({ stalemate: true }, ["stalemate!! i knew i'd ruin it"]),
        byDefault(["a draw! happily", "fair. we both suffered"]),
    ),
};
