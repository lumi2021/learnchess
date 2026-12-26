import { inARow } from "../cues";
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
};
