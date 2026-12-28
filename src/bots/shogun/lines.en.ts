import { inARow } from "../cues";
import { match, when } from "../match";
import type { Lines } from "../types";

const meme = inARow(
    [
        "I can also trade and take",
        "And if takes, I take",
        "If takes, takes, takes",
        "Queen e2",
        "Queen h4",
        "G3",
        "Knight g3, check",
        "C6",
        "Queen b7",
        "Knight h1",
        "King there",
        "I don't know what's going on, I'm just gonna {move}. I don't wanna think too much.",
    ],
    { lastOnMove: true },
);

export const LINES_EN: Lines = {
    start: [
        "To arms! And quickly, the day is short.",
        "The shogun has arrived. Ready your defence.",
        "Let’s go! I’ve planned the first three moves and the twentieth.",
        "No ceremony. Show me your tactics.",
        "I play to win every battle online.",
    ],
    opening: {
        "default": {
            me: ["{opening}. Played it a thousand times, literally.", "{opening}. Let’s speed up.", "{opening}. Mine. Keep up if you can."],
            you: ["{opening}. Played it a thousand times, literally.", "{opening}. Let’s speed up.", "Your {opening}. Great, I know both sides."],
        },
        "gambit": {
            me: ["{opening}. A pawn for speed. Done deal."],
            you: ["A gambit? I accept the race."],
        },
        "defense": {
            me: ["{opening}. Hold first, counter after."],
            you: ["{opening}. Defending? I will speed up."],
        },
    },
    thinking: {
        losing: [
            "Now the battle begins.",
            "One ambush fixes this.",
            "While there are pieces, there are complications.",
            "Okay, we have a problem.",
            "This is not ideal.",
            "I need something. Anything.",
            "There has to be a trick here.",
            "We're still playing. We're still playing.",
            meme,
        ],
        winning: [
            "The siege is closed.",
            "No mercy and no hurry. Well, no mercy.",
            "Is this supposed to be difficult?",
            "I'm not even trying that hard.",
            "This is getting out of hand for you.",
            "Where's the resistance?",
            meme,
        ],
        deep: [
            "Okay, if I take, you take, I take...",
            "There's a lot going on here.",
            "Wait, wait. Let me cook.",
            "I see the whole sequence.",
            "This is getting complicated.",
            meme,
        ],
        default: [
            "Every piece has a purpose.",
            "There’s a trick here. There is, there is.",
            "If I push there, you have exactly one move.",
            "An idle piece is a sleeping soldier.",
            "Bad position? Great, more fun.",
            "Calculating at full speed.",
            "I'm calculating. Obviously.",
            "Ok, ok, ok… what about the knight?",
            "Defend? Sure. But hit back.",
            "I’ll make you choose. Over and over.",
            meme,
        ],
    },
    idle: {
        waiting: [
            "The army grows restless.",
            "Tick, tock.",
            "Let's go! Come on, come on, bring it!",
        ],
        default: [
            "Fast chess is like fencing.",
            "If the position is calm, someone will ruin it. Me.",
            "A good general defends by attacking.",
            "The best defence? Make them defend.",
            "You breathe between moves? Curious.",
        ],
    },
    me: {
        capture: {
            queen: [
                "The enemy queen has fallen! Sound the drums.",
                "Your queen surrendered to the shogunate.",
            ],
            default: [
                "{A} captured. The campaign goes on.",
                "Took {a}. Didn’t even look. Fine, I looked.",
                "Tribute received: {a}.",
            ],
        },
        check: {
            discovered: ["Attack from behind. Perfectly legal."],
            default: [
                "Check! Run.",
                "Check. More coming.",
                "Check, and see what opened behind it.",
            ],
        },
        promotion: {
            queen: ["A foot soldier became a general!"],
            default: ["{A}! The fittest general."],
        },
        fork: {
            royal: ["King and queen, in a single stroke! Legendary."],
            "3+": ["{n} enemies surrounded at once."],
            default: ["One stroke, two heads!"],
        },
        pin: ["Pinned! Nobody moves."],
        sacrifice: ["Full charge! Let some fall."],
        brilliant: [
            "THAT'S what I'm talking about!",
            "Calculated. Completely calculated.",
            "Beautiful. Absolutely beautiful.",
            "That's why we play chess.",
        ],
        default: [
            "Your turn. Find the only move.",
            "Solve this one.",
            "The clock is a weapon too.",
            "Advance!",
            "Looks harmless, doesn’t it?",
            "Next problem coming up.",
        ],
    },
    you: {
        capture: {
            queen: ["No queen, all the honour. And plenty of tricks."],
            default: [
                "Lost {a}. Now I get dangerous.",
                "It was bait. Maybe.",
                "Fine, one samurai fewer.",
                "Chess is a tough game.",
            ],
        },
        check: {
            discovered: ["Your ambush. Very well laid."],
            default: [
                "A fine charge.",
                "I step out and strike back.",
                "The shogun doesn’t flinch.",
                "Ok, counter-attack.",
            ],
        },
        promotion: ["{a}? Master trick or circus trick? I like both."],
        fork: ["A fork on me? Now it's personal."],
        pin: ["You tied me up. I'll chew through it."],
        sacrifice: ["Offering a soldier? Accepted, and watched."],
        unexpected: [
            "Wait, what?",
            "I didn't see that coming.",
            "Okay, that's actually interesting.",
            "Hold on. Hold on.",
            "Chat, did you see that?",
        ],
        brilliant: ["That was legendary."],
        great: ["You found the only move. Respect.", "A master stroke. I liked it."],
        blunder: ["Whoa! The wall just opened.", "That’s a gift of war.", "Are you kidding me?"],
    },
    both: {
        trade: {
            queen: ["The queens are gone. Infantry decides."],
            default: ["Hostage exchange complete."],
        },
        enPassant: ["En passant, a ninja strike."],
    },
    end: {
        win: {
            resign: ["Surrender accepted with respect."],
            default: ["Victory! Next battle?", "The field is ours. Good fight."],
        },
        lose: [
            "I fell with honour. Rematch, quickly.",
            "You beat the shogun. Note the date.",
            "I literally don't care. Rematch.",
        ],
        draw: {
            stalemate: ["Surrounded, no moves, still unbeaten."],
            default: ["A truce. This time."],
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
