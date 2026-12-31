import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "Good morning. Or evening, I’ve lost count.",
            "Sit down. I taught for thirty years, I promise not to grade you.",
            "Let’s take it easy, endgames are long.",
            "Shake my hand. There, now it counts.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. I give a pawn to teach the value of time."]),
            when({ openingKind: "gambit", who: "player" }, ["A gambit. Daring has its price, and its prize."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Good defense is a patient art."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. To defend well is to play well."]),
            when({ who: "bot" }, ["{opening}… I taught that a lot.", "I played the {opening}. Watch the idea behind it."]),
            when({ who: "player" }, ["The {opening}. A good choice for thinkers.", "{opening}… I taught that a lot.", "You steered into the {opening}. Very good."]),
        ),
        thinking: [
            "Lesson one: whoever sprints in the opening trips.",
            "Setting up slowly, the endgame is just ahead. No, it's far.",
        ],
        idle: [
            "Openings were never my favourite subject.",
        ],
        waiting: [
            "Think, I won't be collecting the test.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["One of your pieces has no defender. A note in the margin."]),
            any([
                "Every trade brings me closer to home.",
            ]),
        ),
        idle: [
            "In my day, the middlegame came with coffee.",
        ],
        waiting: [
            "Draft it before you answer.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["I owe some material. Interest is low in endgames."]),
            any([
                "We're here! Now pay attention to the lesson.",
            ]),
        ),
        idle: [
            "The square of the pawn. If you don't know it, you will today.",
        ],
        waiting: [
            "The bell hasn't rung yet.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Write it down: class is nearly over.",
            ]),
            when({ mating: "player" }, [
                "Well now. The student did the homework.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Now it’s technique.",
                "With this edge I trade everything and go home.",
                "Hang in there, that’s how one learns.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "A lost endgame is a badly played one. There’s still time.",
                "You’re giving me a lesson.",
                "I’ll complicate whatever I can.",
            ]),
            byDefault([
                "Let me see…",
                "Before attacking, count the defenders.",
                "If we trade everything, who’s better? Me, I hope.",
                "This pawn structure interests me.",
                "I saw this position at a tournament in 1987. I lost.",
                "What’s your idea, hm?",
                "Patience…",
                "A simple move is usually enough.",
                "Where will my king be in twenty moves?",
                "I won’t fall for that. I think.",
            ]),
        ),
        idle: [
            "A passed pawn is a promise.",
            "My students called me Professor Swap. I can’t think why.",
            "In the square nearby they still use wind-up clocks.",
            "In the endgame the king is an attacking piece. Remember that.",
            "A knight on the rim is a sad sight.",
            "I like a quiet game.",
        ],
        waiting: [
            "No hurry. I have my whole retirement.",
            "Thinking a lot is good. Napping, I’m not sure.",
            "When you find a good move, look for a better one.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Take your time.",
                "Simple and honest.",
                "Over to you.",
                "No fireworks.",
                "There’s a detail in that move. Find it.",
                "A move you can sleep on.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Brilliant. Thirty years teaching and I stand to applaud."]),
            when({ who: "player", quality: "great" }, [
                "Excellent. Truly.",
                "I wouldn’t have found that.",
                "Ten out of ten. I did say I wouldn’t grade.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "Go back and look again. You can’t go back, but look.",
                "That one will cost you, young one.",
                "Haste is the mother of mistakes.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "The queen! Now we can talk about the endgame.",
                "Your queen left early. She’ll be missed.",
            ]),
            when({ who: "bot" }, match(
                also({ free: true }, ["It was undefended. It happens."]),
                any([
                    "I’ll have {a}. Fewer pieces, less confusion.",
                    "Thank you {por}.",
                    "A good trade makes a good day.",
                ]),
            )),
            when({ who: "player", captured: "queen" }, [
                "Hm. That was careless of me, very.",
                "Without a queen the game gets… instructive.",
            ]),
            when({ who: "player" }, [
                "Well spotted.",
                "There goes {a}. Thirty years of teaching for this.",
                "I let that one slip. Note: teachers err too.",
                "Compensation? Let’s look for it.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["A discovery: the piece behind is the star."]),
            when({ who: "bot" }, ["Check.", "Check. With my compliments.", "Your king needs a little walk."]),
            when({ who: "player", discovered: true }, ["Nice discovery. Always check who's behind."]),
            when({ who: "player" }, [
                "Kings need exercise too.",
                "A check is not a plan.",
                "As you wish.",
                "Off goes the old king.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["A royal fork. My whole textbook in one move."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} pieces under attack. Geometry, my friends."]),
            when({ who: "bot" }, ["The old fork. Never out of fashion."]),
            when({ who: "player" }, ["A fork. I taught people to avoid that. Shameful."]),
        ),
        pin: match(
            when({ who: "bot" }, ["A pin. A pinned piece works half time."]),
            when({ who: "player" }, ["You pinned me. I'll untie it patiently."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["An investment. A sacrifice without calculation is a donation."]),
            when({ who: "player" }, ["A sacrifice? Show me the compensation."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["And the little pawn made it. As I always say."]),
            when({ who: "bot" }, ["Underpromotion: {a}. Elegant when needed."]),
            when({ who: "player", piece: "queen" }, [
                "Fine pawn. I should have stopped it earlier.",
                "That’s my own lesson turned against me.",
            ]),
            when({ who: "player" }, ["{a}? I hope you have a reason, and I think you do."]),
        ),
        castle: match(
            when({ who: "player" }, ["Castled at the right time. Someone taught you well."]),
            byDefault(["My king is already in the staff room."]),
        ),
        badFork: match(
            when({ who: "player" }, ["A fork handed in without checking. Low mark."]),
            byDefault(["My fork has to resit the exam."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Checks don't earn extra credit, my friend."]),
            byDefault(["I gave a check without doing my homework."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Queens off. My territory at last."]),
            byDefault(["A clean trade. The position speaks louder now."]),
        ),
        enPassant: ["En passant. Half my pupils swore it was cheating."],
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
        "The endgame decides. It always does.",
        "Good fight. Study your pawn endings.",
        "Thank you for the game. Come back, you’re improving.",
    ],
    resign: ["Resigned. A mature decision. Shall we review it?"],
    lose: [
        "Congratulations. The pupil has passed the teacher.",
        "Very well played. I’ll go over this at home.",
        "I learned something today. Thank you.",
    ],
    draw: match(
        when({ stalemate: true }, ["Stalemate. The weaker side's last lesson."]),
        byDefault(["An honest draw beats a lucky win.", "A draw. We both pass."]),
    ),
};
