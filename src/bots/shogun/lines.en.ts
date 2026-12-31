import { inARow } from '../cues.ts';
import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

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

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "To arms! And quickly, the day is short.",
            "The shogun has arrived. Ready your defence.",
            "Let’s go! I’ve planned the first three moves and the twentieth.",
            "No ceremony. Show me your tactics.",
            "I play to win every battle online.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. A pawn for speed. Done deal."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit? I accept the race."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Hold first, counter after."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Defending? I will speed up."]),
            when({ who: "bot" }, ["{opening}. Played it a thousand times, literally.", "{opening}. Let’s speed up.", "{opening}. Mine. Keep up if you can."]),
            when({ who: "player" }, ["{opening}. Played it a thousand times, literally.", "{opening}. Let’s speed up.", "Your {opening}. Great, I know both sides."]),
        ),
        thinking: [
            "Army on the march! Knights first.",
            "Deploying the troops. Quickly.",
        ],
        idle: [
            "War begins before the first blow.",
        ],
        waiting: [
            "Have your generals decided?",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your soldiers has no escort."]),
            any([
                "The battlefield is open. Just how I like it.",
            ]),
        ),
        idle: [
            "Initiative is a sword. You don't keep it sheathed.",
        ],
        waiting: [
            "Decide, the enemy won't wait!",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["I'm outnumbered. All the better."]),
            any([
                "The last warriors. Bring it on.",
            ]),
        ),
        idle: [
            "Every pawn is a samurai with a dream.",
        ],
        waiting: [
            "Tick, tock. The field is empty, and so is my patience.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "The final blow is ready!",
            ]),
            when({ mating: "player" }, [
                "My castle is besieged. Interesting!",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "The siege is closed.",
                "No mercy and no hurry. Well, no mercy.",
                "Is this supposed to be difficult?",
                "I'm not even trying that hard.",
                "This is getting out of hand for you.",
                "Where's the resistance?",
                meme,
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "Now the battle begins.",
                "One ambush fixes this.",
                "While there are pieces, there are complications.",
                "Okay, we have a problem.",
                "This is not ideal.",
                "I need something. Anything.",
                "There has to be a trick here.",
                "We're still playing. We're still playing.",
                meme,
            ]),
            when({ deep: true }, [
                "Okay, if I take, you take, I take...",
                "There's a lot going on here.",
                "Wait, wait. Let me cook.",
                "I see the whole sequence.",
                "This is getting complicated.",
                meme,
            ]),
            also({ botHas: has("knight") }, ["Ok, ok, ok… what about the knight?"]),
            byDefault([
                "Every piece has a purpose.",
                "There’s a trick here. There is, there is.",
                "If I push there, you have exactly one move.",
                "An idle piece is a sleeping soldier.",
                "Bad position? Great, more fun.",
                "Calculating at full speed.",
                "I'm calculating. Obviously.",
                "Defend? Sure. But hit back.",
                "I’ll make you choose. Over and over.",
                meme,
            ]),
        ),
        idle: [
            "Fast chess is like fencing.",
            "If the position is calm, someone will ruin it. Me.",
            "A good general defends by attacking.",
            "The best defence? Make them defend.",
            "You breathe between moves? Curious.",
        ],
        waiting: [
            "The army grows restless.",
            "Tick, tock.",
            "Let's go! Come on, come on, bring it!",
        ],
        move: match(
            when({ who: "bot", quality: "brilliant" }, [
                "THAT'S what I'm talking about!",
                "Calculated. Completely calculated.",
                "Beautiful. Absolutely beautiful.",
                "That's why we play chess.",
            ]),
            when({ who: "bot", quality: "mistake" }, []),
            when({ who: "bot" }, [
                "Your turn. Find the only move.",
                "Solve this one.",
                "The clock is a weapon too.",
                "Advance!",
                "Looks harmless, doesn’t it?",
                "Next problem coming up.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["That was legendary."]),
            when({ who: "player", quality: "great" }, ["You found the only move. Respect.", "A master stroke. I liked it."]),
            when({ who: "player", quality: "blunder" }, ["Whoa! The wall just opened.", "That’s a gift of war.", "Are you kidding me?"]),
            when({ who: "player", quality: "unexpected" }, [
                "Wait, what?",
                "I didn't see that coming.",
                "Okay, that's actually interesting.",
                "Hold on. Hold on.",
                "Chat, did you see that?",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "The enemy queen has fallen! Sound the drums.",
                "Your queen surrendered to the shogunate.",
            ]),
            when({ who: "bot" }, [
                "{A} captured. The campaign goes on.",
                "Took {a}. Didn’t even look. Fine, I looked.",
                "Tribute received: {a}.",
            ]),
            when({ who: "player", captured: "queen" }, ["No queen, all the honour. And plenty of tricks."]),
            when({ who: "player" }, [
                "Lost {a}. Now I get dangerous.",
                "It was bait. Maybe.",
                "Fine, one samurai fewer.",
                "Chess is a tough game.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Attack from behind. Perfectly legal."]),
            when({ who: "bot" }, [
                "Check! Run.",
                "Check. More coming.",
                "Check, and see what opened behind it.",
            ]),
            when({ who: "player", discovered: true }, ["Your ambush. Very well laid."]),
            when({ who: "player" }, [
                "A fine charge.",
                "I step out and strike back.",
                "The shogun doesn’t flinch.",
                "Ok, counter-attack.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["King and queen, in a single stroke! Legendary."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} enemies surrounded at once."]),
            when({ who: "bot" }, ["One stroke, two heads!"]),
            when({ who: "player" }, ["A fork on me? Now it's personal."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Pinned! Nobody moves."]),
            when({ who: "player" }, ["You tied me up. I'll chew through it."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Full charge! Let some fall."]),
            when({ who: "player" }, ["Offering a soldier? Accepted, and watched."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["A foot soldier became a general!"]),
            when({ who: "bot" }, ["{A}! The fittest general."]),
            when({ who: "player" }, ["{a}? Master trick or circus trick? I like both."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Your ambush ambushed itself."]),
            byDefault(["Ambush failed! No retreat. Some regret."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["An attack with no rearguard! Thanks for the soldier."]),
            byDefault(["A reckless charge. The general takes the blame."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["The queens are gone. Infantry decides."]),
            byDefault(["Hostage exchange complete."]),
        ),
        enPassant: ["En passant, a ninja strike."],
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
    win: ["Victory! Next battle?", "The field is ours. Good fight."],
    resign: ["Surrender accepted with respect."],
    lose: [
        "I fell with honour. Rematch, quickly.",
        "You beat the shogun. Note the date.",
        "I literally don't care. Rematch.",
    ],
    draw: match(
        when({ stalemate: true }, ["Surrounded, no moves, still unbeaten."]),
        byDefault(["A truce. This time."]),
    ),
};
