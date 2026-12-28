import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "hi. heads up: loose pieces don’t last around me",
        "ready? i did 200 puzzles this morning",
        "let’s see how you defend",
        "play what you like. i enjoy chaos",
    ],
    opening: {
        "default": {
            me: ["{opening}. just how i like it: sharp", "it’s the {opening}. know the traps?", "I went {opening}. watch for traps"],
            you: ["{opening}. just how i like it: sharp", "it’s the {opening}. know the traps?", "you went {opening}. hope you know why"],
        },
        "gambit": {
            me: ["{opening}. there is the pawn. and there is the catch"],
            you: ["your gambit. I accept the challenge"],
        },
        "defense": {
            me: ["{opening}. defense now, tactics later"],
            you: ["{opening}. defenses still have holes"],
        },
    },
    thinking: {
        winning: [
            "now i just mustn’t get carried away",
            "you’re running out of road",
            "i’ll finish it in style",
        ],
        losing: [
            "one tactic turns this around",
            "don’t relax, i bite when cornered",
            "ok, i need a tactical miracle",
        ],
        default: [
            "there’s a tactic here, there always is",
            "your king and queen on one diagonal… interesting",
            "if the knight hops there…",
            "calculating. don’t interrupt",
            "checks, captures, threats. in that order",
            "that piece of yours is defended only once, huh",
            "almost. one tempo short",
            "what if i give the rook? no… maybe",
            "did you leave that on purpose?",
            "i like this position",
        ],
    },
    idle: {
        waiting: [
            "looking for my mistake? good luck",
            "the clock has no mercy",
            "the longer you think, the more i see",
        ],
        default: [
            "the pin is the most beautiful thing in chess",
            "i do puzzles on the bus, missed my stop twice",
            "an endgame is tactics with fewer people",
            "a bad bishop is just misunderstood",
            "how many moves do you calculate?",
            "too quiet before a sacrifice",
        ],
    },
    me: {
        capture: {
            queen: [
                "and there goes the queen. the rest is paperwork",
                "fork, pin or distraction, whatever: the queen’s mine",
            ],
            default: [
                "{A} falls. saw it three moves ago",
                "thanks {por}",
                "pinned, pulled, done",
                "loose piece, my piece",
            ],
        },
        check: {
            discovered: ["discovered. two threats for the price of one"],
            default: [
                "check, and there’s more",
                "check. choose your square well",
                "first of a series",
            ],
        },
        promotion: {
            queen: ["new queen. quick mate now"],
            default: ["{a}, because a queen couldn't deliver that blow"],
        },
        fork: {
            royal: ["royal fork. my favourite move in the universe"],
            "3+": ["{n} pieces hanging off one move. gorgeous"],
            default: ["fork. my favourite word"],
        },
        pin: ["pinned. now i pile on"],
        sacrifice: ["material is a detail. watch the lines open"],
        default: [
            "find the threat",
            "your turn. look carefully",
            "there’s a catch",
            "laying the ground",
            "a quiet one, but it bites",
            "go ahead",
        ],
    },
    you: {
        capture: {
            queen: ["miscounted. badly", "ok, no queen. i’ve got pride and two knights"],
            default: [
                "fine, {a}. but watch what comes now",
                "i didn’t calculate that",
                "well found, honestly",
                "i traded {a} for initiative. that’s my story",
            ],
        },
        check: {
            discovered: ["clean discovery. wish i'd played it"],
            default: [
                "pretty check, no future",
                "ok, stepping out",
                "you calculate too, huh",
                "saw it coming",
            ],
        },
        promotion: {
            queen: ["i let it through. unforgivable", "ok, queen race"],
            default: ["{a}? hm. looking for the trap"],
        },
        fork: ["ok, that fork was good. noted"],
        pin: ["pinning me? looking for the counterpunch"],
        sacrifice: ["a sacrifice? love it. i'll find the hole"],
        brilliant: ["brilliant. really. i'm jealous"],
        great: ["didn’t see that. honestly", "good defence. annoying", "ok, you’re dangerous"],
        blunder: [
            "oh… there’s a fork in that, you know",
            "not there",
            "did you see what i saw? guess not",
        ],
    },
    both: {
        castle: ["you castled where i wanted", "now i know where to aim"],
        trade: {
            queen: ["no queens, tactics carry on"],
            default: ["calculated trade. what's left is my best"],
        },
        enPassant: ["tactical en passant, the rarest kind"],
    },
    end: {
        win: {
            resign: ["you resigned before the best part"],
            default: [
                "tactics settle it",
                "good game. look at the move where the piece got loose",
                "another? you make a fight of it",
            ],
        },
        lose: ["got too eager", "deserved. i’ll check my calculation", "rematch. now."],
        draw: {
            stalemate: ["stalemate. the cruellest tactic there is"],
            default: ["one tempo short. just one", "a draw, but a fun one"],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Leaving {y} on {s} there? Fine by me.", "{Y} on {s}. Just saying I saw it."]),
            when({ warning: "loose" }, ["{Y} on {s} has no guard. Brave."]),
            when({ warning: "coming" }, ["{M} has a double date with {y} on {s} and {y2} on {s2}. Try to cancel it."]),
        ),
        explain: ["My plan: {plan}. Want to stop me? {Counter}. Good luck.", "I won’t even hide it: {plan}. If you’re up to it: {counter}."],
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
