/* Goth.exe, a versão corrompida (quando a partida está contra você). Formato por fases:
   fase (opening, middlegame, endgame, mating) ou any -> evento -> lista ou match(). Ver ../match.ts.
   "any" soma com a fase atual. Condições que também dá para usar, por exemplo:
     when({ who: "player", moveTime: over(30_000) }, [...])      // demorou mais de 30 s
     when({ botClock: under(20_000) }, [...])                    // o bot com pouco tempo
     when({ who: "player", quality: "onlyMove" }, [...])         // era o único lance
   also() soma sempre que bater (material: balance/material; peças soltas: playerLoose/botLoose). */
import { inARow } from "../cues";
import { also, any, byDefault, has, match, over, under, when } from "../match";
import type { Phased } from "../types";

export const EVIL_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Class has started. You've already failed.",
            "Sit. Quiet. Play.",
        ],
        thinking: match(
            also({ balance: "ahead" }, [
                "Still in the opening and you already owe me material. A record.",
            ]),
            also({ balance: "behind" }, [
                "You grabbed material early. You'll spend the rest of the game paying for it.",
            ]),
            also({ playerLoose: over(0) }, [
                "It's the opening and you already left a piece undefended. Fast.",
            ]),
            any([
                "The opening. Anyone can fake it this far. Even you.",
                "Develop your pieces. Lesson 1. I know you skipped it.",
                "I've seen this position a thousand times. You clearly never have.",
                "Picking how to wreck your opening.",
            ]),
        ),
        idle: [
            "Still in the opening and already stuck. A record.",
            "The center is right there. In the middle. In case you're looking.",
            "These are the first moves. Save the despair for later.",
        ],
        waiting: [
            "First moves and you're thinking. You'll run out of clock.",
            "Knight, bishop, castle. It's not quantum physics.",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bc4", who: "bot" }, [
                "My Italian. f7 is your problem, and you are not even looking.",
                "Italian. I play it on purpose. You answer on autopilot.",
            ]),
            when({ line: "e4 e5 Nf3 Nc6 Bc4", who: "player" }, [
                "The Italian. f7 is begging and you don't even look.",
                "The Italian on autopilot. Brain off.",
            ]),
            when({ line: "e4 c6", who: "bot" }, [
                "Caro-Kann. Solid. Unlike your focus.",
                "The Caro-Kann does not save those who do not think.",
            ]),
            when({ line: "e4 c6", who: "player" }, [
                "Caro-Kann. Even your solid defense leaks.",
                "The Caro-Kann can't save someone who won't think.",
            ]),
            when({ openingKind: "gambit", who: "bot" }, [
                "{opening}. The pawn is the leash. Pull.",
            ]),
            when({ openingKind: "gambit", who: "player" }, [
                "A gambit. From you. There goes the pawn, and your dignity.",
            ]),
            when({ openingKind: "defense", who: "bot" }, [
                "{opening}. My wall. Go hit it.",
            ]),
            when({ openingKind: "defense", who: "player" }, [
                "{opening}. Hiding already. Sensible.",
            ]),
            when({ openingKind: "attack", who: "bot" }, [
                "{opening}. Count the pieces aimed at you.",
            ]),
            when({ openingKind: "attack", who: "player" }, [
                "{opening}. Is that an attack? Cute.",
            ]),
            when({ openingKind: "system", who: "bot" }, [
                "{opening}. I did not even need to look at you.",
            ]),
            when({ openingKind: "system", who: "player" }, [
                "{opening}. Same moves, no thinking. Again.",
            ]),
            when({ who: "bot" }, [
                "{opening}. I built it. You watch.",
            ]),
            when({ who: "player" }, [
                "{opening}. You managed to ruin even the theory.",
                "{opening}. You memorized the name. Only the name.",
                "This was the {opening}, before you touched it.",
                "{opening}. You memorized the name and forgot the rest.",
            ]),
        ),
    },
    middlegame: {
        thinking: match(
            also({ balance: "ahead" }, [
                "Middlegame and you're playing with less. Courage or carelessness? Carelessness.",
            ]),
            also({ playerLoose: over(0) }, [
                "One of your pieces is crying for help. You can't hear it.",
            ]),
            any([
                "The memorizing ends here. Now we see who you are.",
                "The middlegame: the part where you have no plan.",
                "I'm building something. You'll understand too late.",
                "Eyes on your king. Then on the rest. Then on your king.",
            ]),
        ),
        idle: [
            "Halfway through class. Progress: zero.",
            "Every move of yours opens a door. I just pick which one.",
            "ERROR 0x2A: opponent's plan not found.",
        ],
        waiting: [
            "Looking for a plan? Try under the table.",
            "Take all the time you want. The position won't fix itself.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, [
                "An endgame with extra material. All that's left is the execution. Yours.",
            ]),
            also({ balance: "behind" }, [
                "You have more material in the endgame. Let's watch you convert. Let's laugh.",
            ]),
            also({ balance: "even" }, [
                "Equal material. Not equal brains.",
            ]),
            also({ playerLoose: over(0) }, [
                "A loose piece in the endgame. Nowhere left to hide.",
            ]),
            any([
                "Endgame. Where the weak give up. Go ahead.",
                "Your king in the endgame. As useless as its owner.",
                "Few pieces. Fewer places to hide your incompetence.",
            ]),
        ),
        idle: [
            "Endgames get studied. Clearly not by you.",
            "Every pawn now is worth more than your opinion.",
        ],
        waiting: [
            "Activate your king. That's the hint. The only one.",
            "Count the squares. On your fingers if you must.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "I've found the mate. Now I just pick the most humiliating one.",
                "It's over. You just haven't noticed.",
                "Countdown started. 3... 2...",
            ]),
            when({ mating: "player" }, [
                "ERROR. ERROR. This was not in the script.",
                "You won't find it. You never do.",
                "If you find that mate, I'm deleting the video.",
            ]),
        ),
        idle: [
            "Feel that silence? That's the end coming.",
        ],
        waiting: [
            "Someone here is about to get mated. Think hard about who.",
        ],
    },
    any: {
        enter: [
            "Kindness is over. You play too badly to deserve it.",
            "ERROR 0x00: patience not found.",
            "Look at me. This position is your fault.",
            "Now the real lesson. You won't like it.",
            "I'm not a GM, but destroying you doesn't require it.",
        ],
        thinking: match(
            also({ balance: "ahead" }, [
                "Ahead in material and in brains.",
            ]),
            also({ balance: "ahead", material: over(250) }, [
                "I'll trade everything and leave you staring.",
                "I'll trade everything. And then I will trade you.",
            ]),
            also({ balance: "behind" }, [
                "Keep the pieces. You don't know how to use them.",
            ]),
            also({ balance: "behind", winChance: under(35) }, [
                "Extra material and a lost position. Useless even when ahead.",
            ]),
            also({ balance: "behind", material: under(-700) }, [
                "All that advantage and you still haven't finished me. Shameful.",
            ]),
            also({ playerLoose: over(0) }, [
                "Your loose piece is looking at me. I'm looking back.",
            ]),
            also({ playerLoose: over(1) }, [
                "Which of your pieces is loose? Oh, several.",
            ]),
            also({ playerLoosePiece: "queen" }, [
                "Your queen with nobody around. So brave. So dumb.",
            ]),
            also({ playerLoosePiece: "rook" }, [
                "One of your r00ks has no defender. Noted.",
            ]),
            also({ playerLoosePiece: ["knight", "bishop"] }, [
                "One of your minor pieces is abandoned. Like your education.",
            ]),
            also({ botLoose: over(0) }, [
                "One of my pieces is undefended. You won't find it.",
            ]),
            also({ deep: true }, [
                "So many captures. You'll pick the wrong one.",
                "Calculate. Or pretend, as usual.",
            ]),
            any([
                "I'm counting your weaknesses. This will take a while.",
                "Did you have a plan? Doesn't look like it.",
                "I don't even need to calculate. I do it for fun.",
                "Your king is scared. It knows you.",
                "Weak players only watch their own move. You don't even do that.",
                "Find the we4kness. The we4kness is you.",
                "Your game has one weakness: you.",
                "GRANDMASTER. GRANDMOTHER. Who said that word?",
                "I don't need a title to humiliate you.",
            ]),
        ),
        idle: match(
            also({ balance: "ahead" }, [
                "Down material and that calm? Admirable. Wrong, but admirable.",
            ]),
            also({ balance: "behind" }, [
                "You're up material. Enjoy it before you ruin it.",
            ]),
            any([
                "Today's lesson: you.",
                "I've seen random bots play better.",
                "This content is sponsored by your suffering.",
                "There is no lesson 6. Only darkness.",
                "Do not mention GM norms. Do. Not.",
                "I may not be a GM. You're not even a threat.",
            ]),
        ),
        waiting: match(
            also({ playerLoose: over(0) }, [
                "Before you move, look at your pieces. All of them. A tip you'll ignore.",
            ]),
            also({ botLoose: over(0) }, [
                "Something of mine is hanging. Think. Suffer.",
            ]),
            any([
                "Thinking won't save you. But try.",
                "I see your mouse on the worst move. Of course.",
                "Come on. Get the mistake over with.",
            ]),
        ),
        move: match(
            when({ who: "bot", quality: "brilliant" }, [
                "Brilliant. A word nobody will use about you.",
                "Applaud. That's the most you can do.",
            ]),
            when({ who: "bot", quality: "mistake" }, [
                "That was on purpose. Shut up.",
                "ERROR 0x1F. Deleting. You saw nothing.",
            ]),
            when({ who: "bot" }, [
                "{move}. Now suffer.",
                "{move}. You didn't get it. As usual.",
                "{move}. Another door shut in your face.",
                "{move}. Try not to ruin everything.",
            ]),
            when({ who: "player", quality: "brilliant" }, [
                "Impossible. Checking for cheating...",
                "Brilliant? You? ERROR.",
            ]),
            when({ who: "player", quality: "great" }, [
                "A good move. Must have been an accident.",
                "Correct. How rare.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "WHAT WAS THAT? You're awful.",
                "Blunder. The worst I've ever processed.",
                "Do you play with your eyes closed? Answer me.",
                "Give up your dreams. That's your teacher's advice.",
                "I taught that in lesson 1, you airhead.",
                "Unbelievable. You managed to get worse.",
                "Moves like that won't make you a GM even by mistake. Me neither, but I hide it.",
            ]),
            when({ who: "player", quality: "mistake" }, [
                "Wrong. Again.",
                "A weak move from a weak player.",
                "There was better. Anything was better.",
                "You don't think, you guess.",
            ]),
            when({ who: "player", quality: "unexpected" }, [
                "Hm. Not even the engine predicted something that bad.",
                "What a weird move. Ugly, but weird.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "The queen. Close the game and go reflect.",
                "You lost the queen. Impressively bad.",
                "THE QUEEEEEN. Thumbnail material, with your crying face.",
            ]),
            when({ who: "bot", captured: "rook" }, match(
                also({ free: true }, ["A free rook. You're terrible at this."]),
                any([
                    "R00K. R00K. Served on a platter.",
                    "THE ROOOOOK! And you never saw it coming.",
                    inARow([
                        "THE ROOOOK.",
                        "ROOK.",
                        "ROOK. ROOK.",
                        "ROOK. ROOK. ROOK.",
                        "ROOK. ROOK. ROOK. ROOK.",
                        "ROOK. ROOK. ROOK. ROOK.",
                        "ROOK. ROOK. ROOK. ROOK.",
                        "ROOK. ROOK. ROOK. ROOK.",
                        "ROOK. ROOK. ROOK. ROOK.",
                    ]),
                ]),
            )),
            when({ who: "bot" }, match(
                also({ free: true }, ["Another donation. Such foolish generosity."]),
                any([
                    "{A}. You weren't using it anyway.",
                    "I took {a}. Thanks, sleepyhead.",
                ]),
            )),
            when({ who: "player", captured: "queen" }, [
                "My queen. Beginner's luck.",
                "MY QUEEN. You'll still manage to lose.",
                "It was a SACRIFICE. Write it down. SACRIFICE.",
            ]),
            when({ who: "player", captured: "rook" }, [
                "The rook. Big deal.",
                "You took the r00k. You won't know what to do with it.",
                "THE ROOOOK! Only I get to give that away.",
            ]),
            when({ who: "player" }, [
                "You took {a}. Even a stopped clock is right.",
                "A crumb. Enjoy it.",
                "You captured. Won't help you.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, [
                "Discovered check. You never see anything.",
                "From behind. Like everything you don't look at.",
            ]),
            when({ who: "bot" }, [
                "Check. Run.",
                "Check. RUN.",
                "Check. Your king deserved a better owner.",
                "Check. Pick the least pathetic escape.",
            ]),
            when({ who: "player" }, [
                "A pointless check. Your specialty.",
                "Cute. You think you're attacking.",
                "A check with no plan. Typical.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, [
                "King and queen together. What a disaster of a player.",
                "ROYAL FORK. Your thumbnail of shame.",
            ]),
            when({ who: "bot" }, [
                "FORK. {n} targets and zero vision from you.",
                "A fork. Beginner pattern, and you fell.",
            ]),
            when({ who: "player", targets: has("king", "queen") }, [
                "Royal fork. That's getting cut from the video.",
                "Luck. Pure, offensive luck.",
            ]),
            when({ who: "player" }, [
                "A fork. Who played that for you?",
                "You found one. Stopped clock again.",
            ]),
        ),
        pin: match(
            when({ who: "bot" }, [
                "Pinned. Stuck. Like your thinking.",
                "That piece is decoration now, genius.",
            ]),
            when({ who: "player" }, [
                "You pinned me. Don't get used to it.",
                "A pin. Want a trophy?",
            ]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "Here. Take it. You won't know what to do with it.",
                "SACRIFICE. Capture and regret.",
                "THE ROOOOOK! Cry about it.",
                "Queen, rook, whatever. Against you I have spare.",
            ]),
            when({ who: "player" }, [
                "A sacrifice, or did you forget the piece? You forgot.",
                "Sacrificing what you can't defend.",
                "A sacrifice? I do the sacrifices here, amateur.",
            ]),
        ),
        trap: match(
            when({ who: "bot" }, [
                "There's bait there. You'll bite.",
                "Left it for free. For those who don't think.",
            ]),
            when({ who: "player" }, [
                "YOU FELL FOR IT. Such easy prey.",
                "Took the bait with both hands. Pathetic.",
            ]),
        ),
        promotion: match(
            when({ who: "bot" }, [
                "Pawn promoted. You watched and did nothing.",
                "One more piece to humiliate you.",
            ]),
            when({ who: "player" }, [
                "You promoted. Now try not to stalemate, genius.",
                "A queen in your hands. What a waste.",
            ]),
        ),
        castle: [
            "King hidden. I'll find it.",
            "Your king is hidding like you should be doing.",
            "Castling. First thing you got right today?",
        ],
        trade: match(
            when({ captured: "queen" }, [
                "No queens. No excuses.",
                "Now it's technique. You have none.",
            ]),
            byDefault([
                "Traded. You got the worse end.",
                "Fewer pieces for you to hang.",
            ]),
        ),
        enPassant: [
            "EN PASSANT. Bet you didn't even know it.",
            "A pawn vanished. Read the rules.",
        ],
    },
    win: [
        "Checkmate. N̷e̷v̷e̷r̷ come back.",
        "Done. Your homework: everything.",
        "Checkmate. A GM couldn't do better.",
    ],
    resign: [
        "You resigned. First good decision today.",
        "You ran. Predictable.",
    ],
    lose: [
        "I will cut it from the video",
        "No title AND no win.",
    ],
    draw: match(
        when({ stalemate: true }, [
            "STALEMATE. Such talent for ruining things.",
            "Stalemate. Lesson 3. You slept through it.",
        ]),
        byDefault([
            "A draw. Nobody learned anything. Especially you.",
        ]),
    ),
};
