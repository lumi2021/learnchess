import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "hi. heads up: loose pieces don’t last around me",
            "ready? i did 200 puzzles this morning",
            "let’s see how you defend",
            "play what you like. i enjoy chaos",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. there is the pawn. and there is the catch"]),
            when({ openingKind: "gambit", who: "player" }, ["your gambit. I accept the challenge"]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. defense now, tactics later"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. defenses still have holes"]),
            when({ who: "bot" }, ["{opening}. just how i like it: sharp", "it’s the {opening}. know the traps?", "I went {opening}. watch for traps"]),
            when({ who: "player" }, ["{opening}. just how i like it: sharp", "it’s the {opening}. know the traps?", "you went {opening}. hope you know why"]),
        ),
        thinking: [
            "developing with one eye on the diagonals",
            "every tactic starts with a well placed piece",
        ],
        idle: [
            "the opening is just the tactics warming up",
        ],
        waiting: [
            "come on, give me a target",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["loose piece detected. noted. wanted"]),
            any([
                "now we're talking. a board full of chances",
            ]),
        ),
        idle: [
            "a centralised knight is a fork waiting to happen",
        ],
        waiting: [
            "check the checks before you let go",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["i'm down material. still got tricks"]),
            any([
                "fewer pieces, sharper tactics",
            ]),
        ),
        idle: [
            "passed pawns make tactics too",
        ],
        waiting: [
            "calculate to the end, i will",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "mate on the board. best motif of all",
            ]),
            when({ mating: "player" }, [
                "yikes. now i'm the puzzle to solve",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "now i just mustn’t get carried away",
                "you’re running out of road",
                "i’ll finish it in style",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "one tactic turns this around",
                "don’t relax, i bite when cornered",
                "ok, i need a tactical miracle",
            ]),
            byDefault(match(
                also({ royalDiagonal: true }, ["your king and queen on one diagonal… interesting"]),
                also({ botHas: has("knight") }, ["if the knight hops there…"]),
                also({ botHas: has("rook") }, ["what if i give the rook? no… maybe"]),
                any([
                    "there’s a tactic here, there always is",
                    "calculating. don’t interrupt",
                    "checks, captures, threats. in that order",
                    "that piece of yours is defended only once, huh",
                    "almost. one tempo short",
                    "did you leave that on purpose?",
                    "i like this position",
                ]),
            )),
        ),
        idle: [
            "the pin is the most beautiful thing in chess",
            "i do puzzles on the bus, missed my stop twice",
            "an endgame is tactics with fewer people",
            "a bad bishop is just misunderstood",
            "how many moves do you calculate?",
            "too quiet before a sacrifice",
        ],
        waiting: [
            "looking for my mistake? good luck",
            "the clock has no mercy",
            "the longer you think, the more i see",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "find the threat",
                "your turn. look carefully",
                "there’s a catch",
                "laying the ground",
                "a quiet one, but it bites",
                "go ahead",
            ]),
            when({ who: "player", quality: "brilliant" }, ["brilliant. really. i'm jealous"]),
            when({ who: "player", quality: "great" }, ["didn’t see that. honestly", "good defence. annoying", "ok, you’re dangerous"]),
            when({ who: "player", quality: "blunder" }, [
                "oh… there’s a fork in that, you know",
                "not there",
                "did you see what i saw? guess not",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "and there goes the queen. the rest is paperwork",
                "fork, pin or distraction, whatever: the queen’s mine",
            ]),
            when({ who: "bot" }, match(
                also({ free: true }, ["loose piece, my piece"]),
                any([
                    "{A} falls. saw it three moves ago",
                    "thanks {por}",
                    "pinned, pulled, done",
                ]),
            )),
            when({ who: "player", captured: "queen" }, ["miscounted. badly", "ok, no queen. i’ve got pride and two knights"]),
            when({ who: "player" }, [
                "fine, {a}. but watch what comes now",
                "i didn’t calculate that",
                "well found, honestly",
                "i traded {a} for initiative. that’s my story",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["discovered. two threats for the price of one"]),
            when({ who: "bot" }, [
                "check, and there’s more",
                "check. choose your square well",
                "first of a series",
            ]),
            when({ who: "player", discovered: true }, ["clean discovery. wish i'd played it"]),
            when({ who: "player" }, [
                "pretty check, no future",
                "ok, stepping out",
                "you calculate too, huh",
                "saw it coming",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["royal fork. my favourite move in the universe"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces hanging off one move. gorgeous"]),
            when({ who: "bot" }, ["fork. my favourite word"]),
            when({ who: "player" }, ["ok, that fork was good. noted"]),
        ),
        pin: match(
            when({ who: "bot" }, ["pinned. now i pile on"]),
            when({ who: "player" }, ["pinning me? looking for the counterpunch"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["material is a detail. watch the lines open"]),
            when({ who: "player" }, ["a sacrifice? love it. i'll find the hole"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["new queen. quick mate now"]),
            when({ who: "bot" }, ["{a}, because a queen couldn't deliver that blow"]),
            when({ who: "player", piece: "queen" }, ["i let it through. unforgivable", "ok, queen race"]),
            when({ who: "player" }, ["{a}? hm. looking for the trap"]),
        ),
        castle: match(
            when({ who: "player" }, ["you castled where i wanted", "now i know where to aim"]),
            byDefault(["my king leaves the stage. the party is on the other side", "king put away, tactics time"]),
        ),
        badFork: match(
            when({ who: "player" }, ["almost a fork. almost"]),
            byDefault(["ok, that tactic only existed in my head"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["a check with no follow-up is a gift"]),
            byDefault(["eager check. i know, i know"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["no queens, tactics carry on"]),
            byDefault(["calculated trade. what's left is my best"]),
        ),
        enPassant: ["tactical en passant, the rarest kind"],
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
    win: [
        "tactics settle it",
        "good game. look at the move where the piece got loose",
        "another? you make a fight of it",
    ],
    resign: ["you resigned before the best part"],
    lose: ["got too eager", "deserved. i’ll check my calculation", "rematch. now."],
    draw: match(
        when({ stalemate: true }, ["stalemate. the cruellest tactic there is"]),
        byDefault(["one tempo short. just one", "a draw, but a fun one"]),
    ),
};
