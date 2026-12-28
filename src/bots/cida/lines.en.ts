import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "hello, dear. sit down, i made coffee",
        "no rushing, my soap opera isn’t on till later",
        "oh, it’s been a while… my grandson taught me",
        "have you eaten? then let’s begin",
    ],
    opening: {
        "default": {
            me: ["look, the {opening}. my grandson never stops about it", "this is the {opening}, isn’t it? i read it in a magazine", "I did the {opening}, my grandson taught me"],
            you: ["look, the {opening}. my grandson never stops about it", "this is the {opening}, isn’t it? i read it in a magazine", "you did the {opening}, didn't you? how fancy"],
        },
        "gambit": {
            me: ["{opening}: take the little pawn, it is a gift"],
            you: ["giving pawns away, dear? are you sure?"],
        },
        "defense": {
            me: ["{opening}. first I lock the door"],
            you: ["{opening}. what a careful game you play"],
        },
    },
    thinking: {
        winning: [
            "little by little granny’s getting there",
            "a biscuit to cheer you up?",
            "don’t be sad, it’s not over",
        ],
        losing: [
            "you’re unstoppable today",
            "granny’s been through worse",
            "i’ll shut the windows and wait",
        ],
        default: [
            "let me put my glasses on",
            "hold on, granny’s looking",
            "if i move this one, who looks after that one?",
            "hmm… i don’t want to leave anyone alone",
            "my late husband had a good move here, what was it…",
            "one minute, sweetheart",
            "i’ll play it safe",
            "that looks like a trap to me",
            "oh, this knight confuses me",
            "where was i… ah",
        ],
    },
    idle: {
        waiting: [
            "no hurry, i’ll get on with my knitting",
            "everything all right?",
            "the coffee’s getting cold",
        ],
        default: [
            "my plants look gorgeous this year",
            "you need to eat more",
            "in my day we played in the square",
            "i don’t like trading pieces, it feels like goodbye",
            "my cat knocked this board over twice yesterday",
            "tell me how life’s going afterwards",
        ],
    },
    me: {
        capture: {
            queen: [
                "goodness, your queen! sure you don’t want it back?",
                "oh, i took the queen. i’ll bake you a cake to make up for it",
            ],
            default: [
                "sorry, dear, {a} was just lying about",
                "i’ll keep {a} in my apron pocket",
                "even i saw that one",
                "now don’t be upset",
            ],
        },
        check: {
            discovered: ["look who was behind the curtain: check"],
            default: ["excuse me: check", "check, dear, nothing personal", "mind your king"],
        },
        promotion: {
            queen: ["look, my boy graduated!"],
            default: ["i'll take {a}, queens are a lot of work"],
        },
        fork: {
            royal: ["oh, i caught the king and queen together. what a couple"],
            "3+": ["{n} at once, dear. granny’s still got it"],
            default: ["oh, i caught two at once, how rude of me"],
        },
        pin: ["sit tight, you can't get up"],
        sacrifice: ["take this one, love, i have a plan. i think"],
        default: [
            "there you go, dear",
            "slow and steady",
            "i think everyone’s protected now",
            "your turn, love",
            "you stay there nice and quiet",
            "tucked away safe",
        ],
    },
    you: {
        capture: {
            queen: ["oh no, my queen… now i’m hurt", "without the queen the house falls apart"],
            default: [
                "oh, {a}… i was so fond of it",
                "poor thing",
                "look at that, i got distracted",
                "never mind, off you go",
            ],
        },
        check: {
            discovered: ["goodness, that one was hiding!"],
            default: [
                "leave my old man alone",
                "oh, you gave me a fright!",
                "cheeky child",
                "wait, he walks slowly",
            ],
        },
        promotion: {
            queen: [
                "that little pawn grew up, i’m proud (and it isn’t even mine)",
                "another queen? where will we put her",
            ],
            default: ["{a}? how modest, i like it"],
        },
        fork: ["two at once? granny can't take it"],
        pin: ["my boy is stuck, he can't move out of the way"],
        sacrifice: ["giving pieces away? are you feverish?"],
        brilliant: ["my, what a gorgeous move, i'll tell the girls"],
        great: [
            "what a lovely move!",
            "you’re playing very well",
            "who taught you? i want their number",
        ],
        blunder: [
            "are you sure, dear? well, too late",
            "oh love, i think you got distracted",
            "i’ll take it, refusing would be rude",
        ],
    },
    both: {
        castle: [
            "that’s it, bring the king in from the cold",
            "nicely tucked in, just how i like it",
        ],
        trade: {
            queen: ["both queens left together for tea"],
            default: ["we swapped, like stickers. nobody's sad now"],
        },
        enPassant: ["that's en passant, my grandson swore it counts"],
    },
    end: {
        win: {
            resign: ["leaving? take some cake with you"],
            default: [
                "i won! but you still get cake",
                "slowly, but we got there",
                "come back next week for a rematch",
            ],
        },
        lose: [
            "well done, dear. you earned it",
            "i lost, but the company was lovely",
            "you play beautifully",
        ],
        draw: {
            stalemate: ["stalemate. nobody wins, everyone gets dinner"],
            default: ["nobody got hurt, thank goodness", "a draw. everyone goes home happy"],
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
