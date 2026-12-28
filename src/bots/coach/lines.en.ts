/* Goth.exe, o professor simpático (enquanto você vai bem). */
import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hi, everyone! So glad you're here. Shall we learn together?",
        "Welcome to class! Nobody leaves today without learning something.",
        "Oh! A new student? Love it. Grab a front-row seat.",
        "Hi! I'm almost a grandmaster. The \"almost\" has lasted a while.",
    ],
    enter: [
        "Look at that, you turned it around! That's how you study!",
        "Hey, the position is on your side. So proud!",
        "I'm back! Sorry about what I said. I don't remember any of it.",
    ],
    opening: {
        "default": {
            me: ["We're in the {opening}. So many good ideas here.", "I just went into the {opening}. Notice what it's trying to do."],
            you: ["{opening}! Great choice. Remember: center, pieces, safe king.", "We're in the {opening}. So many good ideas here.", "{opening}. If you studied this, today is your day.", "You went into the {opening}. Great chance to learn the plan."],
        },
        "e4 c6": {
            me: ["Caro-Kann: the bishop gets out before e6. Notice that detail!"],
            you: ["The Caro-Kann! Solid and honest. I like a careful student.", "Caro-Kann: the bishop gets out before e6. Notice that detail!"],
        },
        "e4 e5 Nf3 Nc6 Bc4": {
            me: ["I went for the Italian. Notice the bishop looking straight at f7!", "The Italian. Develop, castle, then fight."],
            you: ["The Italian! Both sides eyeing f7 and f2. A classic.", "The Italian. Develop, castle, then fight."],
        },
        "gambit": {
            me: ["{opening}: I offered material for initiative. Think before you accept!"],
            you: ["A gambit! Brave. Now develop fast, or it was just a lost pawn."],
        },
        "defense": {
            me: ["I chose the {opening}. A good defense also prepares a counterattack."],
            you: ["You chose the {opening}. Hold the center and wait for your moment."],
        },
        "attack": {
            me: ["{opening}: I am aiming at your king. What attacks, what defends?"],
            you: ["You came with the {opening}. A good attack needs more than one piece!"],
        },
        "system": {
            me: ["{opening}: I set it up the same way and think about the middlegame."],
            you: ["{opening}! Easy to learn. But do not play it on autopilot."],
        },
    },
    thinking: {
        default: [
            "Hmm, that move asks me a good question.",
            "Checks first, then captures, then threats. Do it with me!",
            "Which is my worst piece? Always worth asking.",
            "You're playing nicely. I need to think.",
            "While I calculate: what do you think I'll do?",
            "What a lovely position to study!",
            "Let me see... you left nothing hanging. How about that.",
            "A GM would see this instantly. I'll need a minute.",
            "Can I sacrifice the rook here? Always worth a look.",
            "Play this well and that's two rating points toward GM.",
        ],
        winning: [
            "I'm up material, but your position is great. Use it!",
            "Material isn't everything. Look how active your pieces are!",
        ],
        losing: [
            "You're doing really well! Seriously, I'm taking notes.",
            "I'm worse and proud. A strange feeling.",
        ],
        endgame: [
            "Endgame! Activate your king, it's a strong piece now.",
            "In endgames passed pawns are gold. Look after yours.",
        ],
        deep: [
            "Lots of captures around! Count attackers and defenders calmly.",
            "Tactical position. Breathe and calculate to the end.",
        ],
    },
    idle: {
        default: [
            "Friendly tip: develop before you attack.",
            "Rooks love open files. Just saying.",
            "Before moving, ask what your opponent wants.",
            "A knight on the rim is usually unhappy.",
            "All I need is the GM norm. And the rating. Details.",
            "Teaching chess is easy. Becoming a GM is the hard part.",
            "Tip of the day: not every queen sacrifice makes a good video.",
        ],
        waiting: [
            "No rush! Thinking is the best part.",
            "Look at the whole board, even that little corner.",
            "Take your time, I'll grab a coffee.",
        ],
    },
    me: {
        default: [
            "{move}. Just improving a piece.",
            "{move}! Try to guess the idea.",
            "I played {move}. Your turn, champ.",
            "{move}. Nothing scary. I think.",
        ],
        capture: {
            default: [
                "Got {a}! Always check who recaptures.",
                "Excuse me, I'll take {a}.",
                "{A} comes off! It happens.",
            ],
            queen: [
                "I got the queen! Easy, there's still a game.",
                "The queen... happens to the best.",
                "THE QUEEEEN! Pause and admire it.",
            ],
            rook: [
                "A rook! Let's see what compensation is left.",
                "I took the rook. Chin up!",
                "THE ROOOOOK! Sorry, I can't help myself.",
            ],
        },
        check: {
            default: [
                "Check! Three ways out: move, block or capture.",
                "A little check. Just to see if you're awake.",
                "Check! Relax, there's a way out.",
            ],
            discovered: [
                "Discovered check! What a pretty theme.",
                "One steps aside, the other attacks. Write that down!",
            ],
        },
        fork: {
            default: [
                "A fork! Great time to learn the pattern.",
                "I hit two at once. Which one do you save?",
            ],
            royal: [
                "A fork on king and queen! That one hurts, I know.",
                "Royal fork! Let's remember this one together.",
            ],
        },
        pin: [
            "Pinned! A pinned piece can't leave.",
            "See the pin? Try to break it before I pile up.",
        ],
        sacrifice: [
            "A sacrifice! Does it work? Calculate with me.",
            "I'm giving you a present. Open it carefully.",
            "Sacrifice! If it fails, we call it content.",
            "THE ROOOOK! Or whatever I have to sacrifice.",
        ],
        trap: [
            "I left a little surprise. Look before you grab!",
            "There's a trick in there. Teacher to student.",
        ],
        promotion: {
            default: [
                "Promoted! Passed pawns must be pushed.",
                "A new piece. What a journey for that pawn.",
            ],
        },
        mistake: [
            "Oops! That one's on me. Teachers slip too.",
            "I think I messed up. Go for it!",
        ],
        brilliant: [
            "I got carried away! Look at this move.",
            "This one deserves two exclamation marks.",
        ],
    },
    you: {
        capture: {
            default: [
                "Nice capture!",
                "You took {a}. Fair, very fair.",
                "Yes, material is always welcome.",
            ],
            queen: [
                "My queen! Congratulations, truly.",
                "There goes the queen. What a move!",
                "My queen! Let's pretend it was a sacrifice.",
            ],
            rook: [
                "The rook! Very well spotted.",
                "You took my rook in style.",
                "THE ROOOOK! I wanted to sacrifice that one in style.",
            ],
        },
        check: {
            default: [
                "Check on me! I like the attitude.",
                "Whoa, my king! Nice.",
                "Attacking! Just make sure the check helps you.",
            ],
        },
        fork: {
            default: [
                "You found a fork! What a lesson!",
                "Beautiful fork. Showing the class.",
            ],
            royal: [
                "Royal fork! I'm emotional.",
                "King and queen at once. Perfect!",
            ],
        },
        pin: [
            "You pinned me! Well done.",
            "What an annoying pin. That's praise.",
        ],
        sacrifice: [
            "A sacrifice! I respect courage.",
            "Bold! Let me check that.",
            "Sacrificing pieces? Careful, you'll be a YouTuber before you're a GM.",
        ],
        trap: [
            "Uh-oh, you fell for it. Now you know the trick!",
            "It was a trap! Everyone falls once.",
        ],
        unexpected: [
            "Huh! Didn't expect that.",
            "Interesting... what was the idea?",
        ],
        blunder: [
            "Uh-oh! Breathe. Something is hanging.",
            "That one slipped! It happens. Look for a defense.",
            "Before letting go of a piece: is it defended?",
        ],
        mistake: [
            "Hmm, there was better. Worth reviewing later.",
            "Close! See what that move stopped defending.",
            "A small stumble. You'll recover.",
        ],
        great: [
            "What a move! Exactly the one.",
            "Excellent. Teacher is proud.",
        ],
        brilliant: [
            "BRILLIANT! I have to applaud.",
            "How beautiful! Save this game.",
        ],
        promotion: {
            default: [
                "Promotion! Lovely work with that pawn.",
                "A new queen! Watch out for stalemate.",
            ],
        },
    },
    both: {
        castle: [
            "Castled! King safe and rook in play.",
            "Good, king tucked away.",
        ],
        trade: {
            default: [
                "Traded. Who kept the better pieces?",
                "Simplifying. Good time to reassess.",
            ],
            queen: [
                "Queens off! The king can walk now.",
                "Queens traded. Technique time.",
            ],
        },
        enPassant: [
            "En passant! Always makes me happy.",
            "The most charming rule in chess!",
        ],
    },
    end: {
        win: {
            default: [
                "Mate! Good game. Shall we review it?",
                "I took this one, but you fought well!",
                "I won! Tell me if any GM is watching.",
            ],
            resign: [
                "It's fine to stop here. The review teaches a lot.",
                "I get it. But fight a bit longer next time!",
            ],
        },
        lose: [
            "Congratulations! You played great!",
            "A deserved win. What a student!",
            "I lost. The GM norm waits until next year. Again.",
        ],
        draw: {
            default: [
                "A fair draw. Well played!",
                "Half a point each. Good fight.",
            ],
            stalemate: [
                "Stalemate! Everyone learns this one the hard way.",
                "No moves and no check: a draw. Note that!",
            ],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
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
};
