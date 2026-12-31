import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Hi! Give it your best, I can take it.",
            "Here we go. I’m in a good mood, but I play seriously.",
            "Good luck. I mean it.",
            "Pick your first move well, it says a lot.",
        ],
        opening: match(
            when({ line: "d4 d5 c4" }, ["Queen’s Gambit. Structure and patience."]),
            when({ line: "e4 c5", who: "bot" }, ["I went into the {opening}. I know the plans well."]),
            when({ line: "e4 c5", who: "player" }, ["The Sicilian. So you want a fight."]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. I offer the pawn. The compensation is real."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit from you. Whether to accept is the only question."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Solidity first, ambition later."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Solid. I will have to work."]),
            when({ who: "bot" }, ["{opening}. I played this a lot in tournaments.", "Ah, the {opening}. Let’s see how far you know it.", "I went into the {opening}. I know the plans well."]),
            when({ who: "player" }, ["{opening}. I played this a lot in tournaments.", "Ah, the {opening}. Let’s see how far you know it.", "You chose the {opening}. Let's see your preparation."]),
        ),
        thinking: [
            "No rush to get creative. Pieces come out first.",
            "The opening already tells me how you like to play.",
        ],
        idle: [
            "In simuls, this is when I could still smile.",
        ],
        waiting: [
            "Choose the piece's square, not just the move.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your pieces is unprotected. I don't usually let that slide."]),
            any([
                "Now the game really begins.",
            ]),
        ),
        idle: [
            "A bad plan still beats no plan. Almost always.",
        ],
        waiting: [
            "Before you decide: what did I threaten?",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["A material edge. I don't need anything pretty."]),
            any([
                "Endgame. Every tempo counts now.",
            ]),
        ),
        idle: [
            "I won a regional title in endings like this. Lost some too.",
        ],
        waiting: [
            "Use your clock. Endgames deserve it.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "There's a mate. I'll touch the piece calmly.",
            ]),
            when({ mating: "player" }, [
                "That one got past me. Let me look properly.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Now to convert.",
                "We can go over it later if you like.",
                "Keep fighting, endgames are played to the end.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "You’re playing very well.",
                "I’ve still got a few tricks.",
                "You’ll have to win it properly.",
            ]),
            byDefault([
                "Let me be careful here.",
                "You’ve built a good idea, I’ll respect it.",
                "There’s a move order that works better…",
                "First I remove your counterplay.",
                "I’ve played this one. I think I know the way.",
                "Where is your piece with no job?",
                "I don’t need to win right now.",
                "Calculating to the end of the line.",
                "Curious. Few people play that.",
                "One moment, checking a detail.",
            ]),
        ),
        idle: [
            "I once played thirty people at once. My feet hurt more than my head.",
            "The secret is your worst piece: improve it.",
            "Beating your nerves is half the game.",
            "I miss the sound of tournament clocks.",
            "Do you usually analyse your games?",
            "A good threat is one that keeps existing.",
        ],
        waiting: [
            "Tough position, isn’t it? I’d think so too.",
            "Trust your calculation.",
            "No perfect move? Play a good one.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "See what you make of it.",
                "Now the question is yours.",
                "More than one plan here, pick yours.",
                "The rope tightens slowly.",
                "Very natural, isn’t it?",
                "Your turn.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["A prize-game move. Congratulations."]),
            when({ who: "player", quality: "great" }, [
                "A master’s move.",
                "It was the only good one, and you found it.",
                "I’m honestly impressed.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "Oh. I can’t let that one go.",
                "Before you move a piece, ask what it was defending.",
                "That was the moment of the game.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "The queen. You can carry on, but it’ll be tough.",
                "Taking a queen never gets old.",
            ]),
            when({ who: "bot" }, [
                "{A} was holding your defence together. Not any more.",
                "I’ll keep {a}.",
                "I don’t turn down material like that.",
                "Thank you {por}.",
            ]),
            when({ who: "player", captured: "queen" }, ["Wow. Save this game.", "They’ll talk about this at the club."]),
            when({ who: "player" }, [
                "Great, you found it.",
                "You got me there.",
                "{A} for nothing… that hasn’t happened in a while.",
                "Well done, now watch, I’ll press.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Discovered check: the most underrated weapon."]),
            when({ who: "bot" }, [
                "Check.",
                "Check — and look at the squares left.",
                "Your king won’t like this.",
            ]),
            when({ who: "player", discovered: true }, ["Lovely discovery. I only watched the piece that moved."]),
            when({ who: "player" }, [
                "Good check.",
                "All under control.",
                "Leave him, he can manage.",
                "I like the initiative.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Royal fork. Always check whether king and queen share a geometry."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces attacked. Choosing which to save is the problem."]),
            when({ who: "bot" }, ["Fork. Loose pieces and open kings give warning."]),
            when({ who: "player" }, ["Good fork. I left two pieces on the same geometry."]),
        ),
        pin: match(
            when({ who: "bot" }, ["A pin. I won't let go until it pays."]),
            when({ who: "player" }, ["A well-made pin. I need to step off the line."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["A positional sacrifice. Relax, it pays off."]),
            when({ who: "player" }, ["Sacrificing against me? Let's see if it adds up."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["Promotion. Nearly always a queen."]),
            when({ who: "bot" }, ["{A}, not the queen. Always check the queen doesn't stalemate."]),
            when({ who: "player", piece: "queen" }, ["That pawn got through nicely.", "Ok, now I have to work."]),
            when({ who: "player" }, ["{a}! You saw something specific. I like that."]),
        ),
        castle: match(
            when({ who: "player" }, ["Good time to castle."]),
            byDefault(["My king is settled."]),
            any(["Positions set. Now for the substance."]),
        ),
        badFork: match(
            when({ who: "player" }, ["The fork looks right and counts wrong."]),
            byDefault(["A badly calculated fork. I should have seen the reply."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["A check isn't a plan. Look at what comes after."]),
            byDefault(["A check with no follow-up. I don't recommend it, even to myself."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Without queens your king becomes a piece. So does mine."]),
            byDefault(["A trade at the moment that suits me."]),
        ),
        enPassant: ["En passant. Remember it's now or never."],
        warn: match(
            when({ warning: "attacked" }, ["Careful: {y} on {s} is under attack. Defend it, move it, or find something bigger.", "Before your own plan, look at {s}: {y} is attacked."]),
            when({ warning: "loose" }, ["{Y} on {s} has no defender. Loose pieces invite tactics.", "Notice: nothing protects {y} on {s}."]),
            when({ warning: "coming" }, ["If you do nothing, {m} can hit {y} on {s} and {y2} on {s2} at once. Find that square before I do."]),
        ),
        explain: ["Quick lesson: {plan}. To break it, {counter}.", "I’ll be open with you: {plan}. The remedy: {counter}."],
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
        "Good fight. Want to see where it turned? Open the review.",
        "Thank you! You have good ideas.",
        "This one was mine. The next could be yours.",
    ],
    resign: ["Thank you. We can go over the turning point if you like."],
    lose: [
        "Congratulations, truly. That’s not easy.",
        "A clean loss. Very well done.",
        "Tell everyone, you earned it.",
    ],
    draw: match(
        when({ stalemate: true }, ["Stalemate. Everyone's fallen for it once."]),
        byDefault(["A draw with me? Excellent result.", "Neither gave way. I liked that."]),
    ),
};
