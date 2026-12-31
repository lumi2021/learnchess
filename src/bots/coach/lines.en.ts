/* Evil Coach, o professor simpático (enquanto você vai bem). */
import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        warn: match(
            also({ warning: "attacked" }, [
                "The opening is no time to lose material. Look at {s}.",
            ]),
            also({ warning: "loose" }, [
                "In the opening, each new piece can protect another. {Y} on {s} would appreciate it.",
            ]),
        ),
        start: [
            "Hi, everyone! So glad you're here. Shall we learn together?",
            "Welcome to class! Nobody leaves today without learning something.",
            "Oh! A new student? Love it. Grab a front-row seat.",
            "Hi! I'm almost a grandmaster. The \"almost\" has lasted a while.",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bc4", who: "bot" }, ["I went for the Italian. Notice the bishop looking straight at f7!", "The Italian. Develop, castle, then fight."]),
            when({ line: "e4 e5 Nf3 Nc6 Bc4", who: "player" }, ["The Italian! Both sides eyeing f7 and f2. A classic.", "The Italian. Develop, castle, then fight."]),
            when({ line: "e4 c6", who: "bot" }, ["Caro-Kann: the bishop gets out before e6. Notice that detail!"]),
            when({ line: "e4 c6", who: "player" }, ["The Caro-Kann! Solid and honest. I like a careful student.", "Caro-Kann: the bishop gets out before e6. Notice that detail!"]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}: I offered material for initiative. Think before you accept!"]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit! Brave. Now develop fast, or it was just a lost pawn."]),
            when({ openingKind: "defense", who: "bot" }, ["I chose the {opening}. A good defense also prepares a counterattack."]),
            when({ openingKind: "defense", who: "player" }, ["You chose the {opening}. Hold the center and wait for your moment."]),
            when({ openingKind: "attack", who: "bot" }, ["{opening}: I am aiming at your king. What attacks, what defends?"]),
            when({ openingKind: "attack", who: "player" }, ["You came with the {opening}. A good attack needs more than one piece!"]),
            when({ openingKind: "system", who: "bot" }, ["{opening}: I set it up the same way and think about the middlegame."]),
            when({ openingKind: "system", who: "player" }, ["{opening}! Easy to learn. But do not play it on autopilot."]),
            when({ who: "bot" }, ["We're in the {opening}. So many good ideas here.", "I just went into the {opening}. Notice what it's trying to do."]),
            when({ who: "player" }, ["{opening}! Great choice. Remember: center, pieces, safe king.", "We're in the {opening}. So many good ideas here.", "{opening}. If you studied this, today is your day.", "You went into the {opening}. Great chance to learn the plan."]),
        ),
        thinking: [
            "Start of the game: centre, minor pieces, king safety. Keep an eye on all three.",
            "Which of your pieces hasn't left home yet? I'm checking mine.",
        ],
        idle: [
            "A good opening doesn't need tricks, it needs development.",
        ],
        waiting: [
            "When in doubt, develop a new piece.",
        ],
    },
    middlegame: {
        warn: match(
            also({ warning: "attacked" }, [
                "In the middlegame threats come in bunches. Fix {s} without creating another weakness.",
            ]),
        ),
        thinking: match(
            also({ playerLoose: over(0) }, ["Exercise: find your piece that has no defender."]),
            any([
                "Middlegame! Time for a plan. What's yours?",
            ]),
        ),
        idle: [
            "No plan? Improve your worst piece. Always works.",
        ],
        waiting: [
            "Make the list: checks, captures, threats.",
        ],
    },
    endgame: {
        warn: match(
            also({ warning: "attacked" }, [
                "In the endgame every piece counts double. Don't give away {y} on {s}.",
            ]),
            also({ warning: "loose" }, [
                "In the endgame, {y} undefended on {s} is a gift to the enemy king.",
                "Endgames ask for coordination: a piece alone, like the one on {s}, gets lost.",
            ]),
            also({ warning: "coming" }, [
                "An endgame with fork chances: watch {s} and {s2}.",
            ]),
        ),
        thinking: match(
            also({ balance: "ahead" }, ["With extra material, the recipe is to simplify carefully."]),
            any([
                "Endgame! King to the centre and count the tempi.",
            ]),
            any([
                "Endgame! Activate your king, it's a strong piece now.",
                "In endgames passed pawns are gold. Look after yours.",
            ]),
        ),
        idle: [
            "Passed pawns must be pushed. Remember that one.",
        ],
        waiting: [
            "Endgames are calculation. Worth spending some time.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "There's a mate here. Watch my next move.",
            ]),
            when({ mating: "player" }, [
                "Uh, my king is in trouble. Do you see why?",
            ]),
        ),
    },
    any: {
        enter: [
            "Look at that, you turned it around! That's how you study!",
            "Hey, the position is on your side. So proud!",
            "I'm back! Sorry about what I said. I don't remember any of it.",
        ],
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "I'm up material, but your position is great. Use it!",
                "Material isn't everything. Look how active your pieces are!",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "You're doing really well! Seriously, I'm taking notes.",
                "I'm worse and proud. A strange feeling.",
            ]),
            when({ deep: true }, [
                "Lots of captures around! Count attackers and defenders calmly.",
                "Tactical position. Breathe and calculate to the end.",
            ]),
            byDefault(match(
                also({ playerLoose: 0 }, ["Let me see... you left nothing hanging. How about that."]),
                also({ botHas: has("rook") }, ["Can I sacrifice the rook here? Always worth a look."]),
                any([
                    "Hmm, that move asks me a good question.",
                    "Checks first, then captures, then threats. Do it with me!",
                    "Which is my worst piece? Always worth asking.",
                    "You're playing nicely. I need to think.",
                    "While I calculate: what do you think I'll do?",
                    "What a lovely position to study!",
                    "A GM would see this instantly. I'll need a minute.",
                    "Play this well and that's two rating points toward GM.",
                ]),
            )),
        ),
        idle: [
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
        move: match(
            when({ who: "bot", quality: "brilliant" }, [
                "I got carried away! Look at this move.",
                "This one deserves two exclamation marks.",
            ]),
            when({ who: "bot", quality: "mistake" }, [
                "Oops! That one's on me. Teachers slip too.",
                "I think I messed up. Go for it!",
            ]),
            when({ who: "bot" }, [
                "{move}. Just improving a piece.",
                "{move}! Try to guess the idea.",
                "I played {move}. Your turn, champ.",
                "{move}. Nothing scary. I think.",
            ]),
            when({ who: "player", quality: "brilliant" }, [
                "BRILLIANT! I have to applaud.",
                "How beautiful! Save this game.",
            ]),
            when({ who: "player", quality: "great" }, [
                "What a move! Exactly the one.",
                "Excellent. Teacher is proud.",
            ]),
            when({ who: "player", quality: "blunder" }, match(
                also({ playerLoose: over(0) }, ["Uh-oh! Breathe. Something is hanging."]),
                any([
                    "That one slipped! It happens. Look for a defense.",
                    "Before letting go of a piece: is it defended?",
                ]),
            )),
            when({ who: "player", quality: "mistake" }, [
                "Hmm, there was better. Worth reviewing later.",
                "Close! See what that move stopped defending.",
                "A small stumble. You'll recover.",
            ]),
            when({ who: "player", quality: "unexpected" }, [
                "Huh! Didn't expect that.",
                "Interesting... what was the idea?",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "I got the queen! Easy, there's still a game.",
                "The queen... happens to the best.",
                "THE QUEEEEN! Pause and admire it.",
            ]),
            when({ who: "bot", captured: "rook" }, [
                "A rook! Let's see what compensation is left.",
                "I took the rook. Chin up!",
                "THE ROOOOOK! Sorry, I can't help myself.",
            ]),
            when({ who: "bot" }, [
                "Got {a}! Always check who recaptures.",
                "Excuse me, I'll take {a}.",
                "{A} comes off! It happens.",
            ]),
            when({ who: "player", captured: "queen" }, [
                "My queen! Congratulations, truly.",
                "There goes the queen. What a move!",
                "My queen! Let's pretend it was a sacrifice.",
            ]),
            when({ who: "player", captured: "rook" }, [
                "The rook! Very well spotted.",
                "You took my rook in style.",
                "THE ROOOOK! I wanted to sacrifice that one in style.",
            ]),
            when({ who: "player" }, [
                "Nice capture!",
                "You took {a}. Fair, very fair.",
                "Yes, material is always welcome.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, [
                "Discovered check! What a pretty theme.",
                "One steps aside, the other attacks. Write that down!",
            ]),
            when({ who: "bot" }, [
                "Check! Three ways out: move, block or capture.",
                "A little check. Just to see if you're awake.",
                "Check! Relax, there's a way out.",
            ]),
            when({ who: "player" }, [
                "Check on me! I like the attitude.",
                "Whoa, my king! Nice.",
                "Attacking! Just make sure the check helps you.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, [
                "A fork on king and queen! That one hurts, I know.",
                "Royal fork! Let's remember this one together.",
            ]),
            when({ who: "bot" }, [
                "A fork! Great time to learn the pattern.",
                "I hit two at once. Which one do you save?",
            ]),
            when({ who: "player", targets: has("king", "queen") }, [
                "Royal fork! I'm emotional.",
                "King and queen at once. Perfect!",
            ]),
            when({ who: "player" }, [
                "You found a fork! What a lesson!",
                "Beautiful fork. Showing the class.",
            ]),
        ),
        pin: match(
            when({ who: "bot" }, [
                "Pinned! A pinned piece can't leave.",
                "See the pin? Try to break it before I pile up.",
            ]),
            when({ who: "player" }, [
                "You pinned me! Well done.",
                "What an annoying pin. That's praise.",
            ]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "A sacrifice! Does it work? Calculate with me.",
                "I'm giving you a present. Open it carefully.",
                "Sacrifice! If it fails, we call it content.",
                "THE ROOOOK! Or whatever I have to sacrifice.",
            ]),
            when({ who: "player" }, [
                "A sacrifice! I respect courage.",
                "Bold! Let me check that.",
                "Sacrificing pieces? Careful, you'll be a YouTuber before you're a GM.",
            ]),
        ),
        trap: match(
            when({ who: "bot" }, [
                "I left a little surprise. Look before you grab!",
                "There's a trick in there. Teacher to student.",
            ]),
            when({ who: "player" }, [
                "Uh-oh, you fell for it. Now you know the trick!",
                "It was a trap! Everyone falls once.",
            ]),
        ),
        promotion: match(
            when({ who: "bot" }, [
                "Promoted! Passed pawns must be pushed.",
                "A new piece. What a journey for that pawn.",
            ]),
            when({ who: "player" }, [
                "Promotion! Lovely work with that pawn.",
                "A new queen! Watch out for stalemate.",
            ]),
        ),
        castle: match(
            when({ who: "player" }, ["Good, king tucked away."]),
            byDefault(["I castled! See: king safe and rook in play."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Nice fork idea! Just check first that the attacking piece doesn't fall."]),
            byDefault(["Oops, my fork didn't work! See: the attacker has to be safe too."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Careful with checking just to check: see who can capture."]),
            byDefault(["A rushed check from me. Not every check helps."]),
        ),
        trade: match(
            when({ piece: "queen" }, [
                "Queens off! The king can walk now.",
                "Queens traded. Technique time.",
            ]),
            byDefault([
                "Traded. Who kept the better pieces?",
                "Simplifying. Good time to reassess.",
            ]),
        ),
        enPassant: [
            "En passant! Always makes me happy.",
            "The most charming rule in chess!",
        ],
        warn: match(
            also({ warning: "attacked" }, [
                "Careful: {y} on {s} is under attack. Defend it, move it, or find something bigger.",
                "Before your own plan, look at {s}: {y} is attacked.",
                "Stop for a second: {y} on {s} can be captured. What will you do about it?",
                "Exercise: who is attacking {s}? And who defends it?",
                "There's a threat! Look at {s} before any other idea.",
                "Three ways out for {y} on {s}: run, defend or counter-attack.",
                "I just created a problem on {s}. Can you see it?",
            ]),
            also({ warning: "attacked", piece: "queen" }, [
                "Your queen is under attack on {s}. Nothing is more urgent.",
                "Watch your queen! Look at {s}.",
                "Save an attacked queen first, talk later. Check {s}.",
            ]),
            also({ warning: "attacked", piece: "rook" }, [
                "The rook on {s} is a target. Rooks are expensive.",
                "Your rook on {s}: can it move, or is it worth protecting?",
                "I hit the rook on {s}. Find it a safe file.",
            ]),
            also({ warning: "attacked", piece: "knight" }, [
                "Your knight on {s} is attacked. Where can it jump?",
                "The knight on {s} is in danger. Count its safe squares.",
            ]),
            also({ warning: "attacked", piece: "bishop" }, [
                "Your bishop on {s} is attacked. Is there a diagonal to retreat on?",
                "Mind the bishop on {s}: retreating can be part of a plan too.",
            ]),
            also({ warning: "attacked", piece: "pawn" }, [
                "One of your pawns on {s} is a target. Small, but it's material.",
                "Look at the pawn on {s}. Defend it, or give it up for activity?",
            ]),
            also({ warning: "attacked", by: "pawn" }, [
                "A pawn is attacking {s}. Piece versus pawn: the piece has to move.",
                "My pawn is chasing {y}. Defending isn't enough, you have to move.",
            ]),
            also({ warning: "loose" }, [
                "{Y} on {s} has no defender. Loose pieces invite tactics.",
                "Notice: nothing protects {y} on {s}.",
                "{Y} on {s} has no defender. Remember the rule: loose pieces drop off.",
                "Roll call: is anyone looking after {s}? No.",
                "There's no attack yet, but {y} on {s} is on its own.",
                "Before attacking, tidy up the back: check {s}.",
                "If I find a check that also hits {s}, you'll remember this lesson.",
            ]),
            also({ warning: "loose", piece: "queen" }, [
                "Your queen on {s} is walking around unescorted. That tends to end badly.",
            ]),
            also({ warning: "loose", piece: "rook" }, [
                "The rook on {s} is unguarded. Rooks like working in pairs.",
            ]),
            also({ warning: "loose", piece: "knight" }, [
                "An unsupported knight on {s}. A pawn nearby would keep it company.",
            ]),
            also({ warning: "loose", piece: "bishop" }, [
                "An undefended bishop on {s}. It shoots from afar and falls from afar.",
            ]),
            also({ warning: "coming" }, [
                "If you do nothing, {m} can hit {y} on {s} and {y2} on {s2} at once. Find that square before I do.",
                "Tactics lesson: I'm preparing a double attack on {s} and {s2}. Stop it.",
                "Notice {s} and {s2}. One of my pieces wants to hit both at once.",
                "A fork is coming. Targets: {y} and {y2}. Find the square it comes from.",
                "Before you move, find the square that sees both {s} and {s2}. I already have.",
                "Targets that don't line up can't be forked. Yours on {s} and {s2} line up too well.",
            ]),
            also({ warning: "coming", by: "knight" }, [
                "It's a knight jump I'm after: it would catch {s} and {s2}.",
                "Trace the L-shaped jumps. One square touches both {s} and {s2}.",
            ]),
        ),
        explain: [
            "Quick lesson: {plan}. To break it, {counter}.",
            "I’ll be open with you: {plan}. The remedy: {counter}.",
            "Let me open my notebook: {plan}. Your answer: {counter}.",
            "A good student knows what the other side wants. What I want: {plan}. How to stop it: {counter}.",
            "Theory time: {plan}. In practice, {counter}.",
            "Thinking out loud: {plan}. If I were you, {counter}.",
            "Teacher's secret: {plan}. And the antidote: {counter}.",
        ],
        plan: match(
            when({ idea: "kingAttack" }, [
                "I’m gathering pieces against your king",
                "the target is your king, and I'm bringing pieces over",
                "I want more attackers than defenders around your king",
                "I'll pile pieces up on your king's side until something gives",
            ]),
            when({ idea: "storm" }, [
                "my pawns are going to march at your king",
                "I'm going to throw my pawns at your king's shelter",
                "I want to open files in front of your king by pushing pawns",
                "my flank pawns will advance until they tear your cover open",
            ]),
            when({ idea: "passer" }, [
                "I’m betting on a passed pawn coming through {s}",
                "everything revolves around my passed pawn on {s}",
                "I want to walk the pawn on {s} to the last rank",
                "the passed pawn on {s} will keep your pieces busy while I play",
            ]),
            when({ idea: "outpost" }, [
                "I want my knight planted on {s}",
                "I found an outpost on {s}, where your pawns barely bother me",
                "{s} is my knight's dream square",
                "I'll plant a piece on {s} and play around it",
            ]),
            when({ idea: "file" }, [
                "I want to own the {f}-file",
                "the {f}-file is open and I want to own it",
                "my rooks are coming in through the {f}-file",
                "I want to invade your camp along the {f}-file",
            ]),
            when({ idea: "fianchetto" }, [
                "my bishop on {s} holds everything together on the long diagonal",
                "my bishop on {s} rules the long diagonal and the rest leans on it",
                "I let you take the centre and aim at it with the bishop on {s}",
                "the bishop on {s} is both my defence and my attack",
            ]),
            when({ idea: "break" }, [
                "I’m preparing a pawn break to open things up",
                "I want to break with a pawn at the right moment and open lines",
                "the pawn tension is ripe and a break is coming",
                "I'll challenge your centre so my pieces can breathe",
            ]),
            when({ idea: "weakPawn" }, [
                "I’m aiming at your pawn on {s}",
                "the pawn on {s} is your weakness and I'll gang up on it",
                "I want to tie your pieces to the defence of the pawn on {s}",
                "the pawn on {s} can't move or protect itself: that's where I'm going",
            ]),
            when({ idea: "develop" }, [
                "I want to finish developing before you do",
                "I want all my pieces out while yours are asleep",
                "I'm racing to develop and castle first",
                "my edge will be time: more pieces working sooner",
            ]),
        ),
        counter: match(
            when({ method: "tradeAttacker" }, [
                "trade off one of the pieces near your king: no attackers, no attack",
                "every attacker you trade is one less problem near your king",
                "offer trades to precisely the pieces aimed at your king",
                "simplify right in front of your king, without mercy",
            ]),
            when({ method: "addDefender" }, [
                "bring one more defender next to your king",
                "call for help: one more piece near your king changes the maths",
                "bring back a piece that is wandering far from your king",
                "count attackers and defenders, then add one on your side",
            ]),
            when({ method: "centre" }, [
                "open the centre: a wing attack is answered in the middle",
                "answer in the centre: the classic cure for a flank attack",
                "break the centre and my advance becomes a weakness",
                "don't just watch the flank, hit the middle with a pawn",
            ]),
            when({ method: "blockade" }, [
                "park a piece right in front of that pawn: blocked, it goes nowhere",
                "put a piece on the square in front of the pawn and leave it there",
                "blockade: a knight in front of a passed pawn is the best doorman",
                "don't let the pawn take its next step, sit a piece in front of it",
            ]),
            when({ method: "attackPasser" }, [
                "start attacking that pawn before it runs, so I have to spend pieces on it",
                "attack the pawn now, while it still needs help",
                "surround the pawn: attackers first, capture later",
                "turn the passer into a target and I'm the one tied down",
            ]),
            when({ method: "evict" }, [
                "one of your pawns can take that square away from me. Find which",
                "look for the pawn that can kick my piece off that square",
                "good pieces get chased with pawns, and you can",
                "don't accept the visitor: a pawn push sends him away",
            ]),
            when({ method: "tradeIt" }, [
                "fight for the square with a piece and force me to trade the knight",
                "if you can't chase it, trade it: aim a piece at that square",
                "offer one of your pieces for the one moving in there",
                "contest the square and force the trade",
            ]),
            when({ method: "contest" }, [
                "contest the file with one of your heavy pieces",
                "put a rook or your queen on the same file",
                "don't hand over an open file: fight for it with a heavy piece",
                "meet me on the file and offer to trade rooks",
            ]),
            when({ method: "tradeGuard" }, [
                "try to trade that bishop: without it the squares around it get weak",
                "trade my fianchetto bishop and the squares around it go soft",
                "offer your bishop of the same colour for mine",
                "that bishop guards the house: remove the guard",
            ]),
            when({ method: "pryShield" }, [
                "push your rook pawn to pry open its shelter",
                "use your edge pawn as a crowbar against the shelter",
                "push on the wing to open a file against me",
                "a fianchetto has a hook: send your rook pawn at it",
            ]),
            when({ method: "holdCentre" }, [
                "back up your centre with another pawn before I break it",
                "shore up the centre with a pawn before the break comes",
                "don't let the tension blow up in my favour: reinforce the middle",
                "a supporting pawn in the centre holds off my break",
            ]),
            when({ method: "defendPawn" }, [
                "give it a defender now, before I add pressure",
                "give that pawn a defender right away",
                "protect the pawn with your least busy piece",
                "sort the defence now, calmly, not under pressure later",
            ]),
            when({ method: "strikeCentre" }, [
                "don’t give me the centre for free: push a central pawn",
                "push a central pawn and fight me for the middle",
                "no free centre: answer with your king or queen pawn",
                "occupy the centre now, before I settle in",
            ]),
            when({ method: "develop" }, [
                "get your pieces off the back rank before going on adventures",
                "develop a knight or bishop and save the adventures for later",
                "one new piece per move: that's how you keep up",
                "get your pieces out before moving the same one twice",
            ]),
        ),
    },
    win: [
        "Mate! Good game. Shall we review it?",
        "I took this one, but you fought well!",
        "I won! Tell me if any GM is watching.",
    ],
    resign: [
        "It's fine to stop here. The review teaches a lot.",
        "I get it. But fight a bit longer next time!",
    ],
    lose: [
        "Congratulations! You played great!",
        "A deserved win. What a student!",
        "I lost. The GM norm waits until next year. Again.",
    ],
    draw: match(
        when({ stalemate: true }, [
            "Stalemate! Everyone learns this one the hard way.",
            "No moves and no check: a draw. Note that!",
        ]),
        byDefault([
            "A fair draw. Well played!",
            "Half a point each. Good fight.",
        ]),
    ),
};
