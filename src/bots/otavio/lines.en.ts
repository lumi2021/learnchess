import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Good morning. Or evening, I’ve lost count.",
        "Sit down. I taught for thirty years, I promise not to grade you.",
        "Let’s take it easy, endgames are long.",
        "Shake my hand. There, now it counts.",
    ],
    opening: {
        "default": {
            me: ["{opening}… I taught that a lot.", "I played the {opening}. Watch the idea behind it."],
            you: ["The {opening}. A good choice for thinkers.", "{opening}… I taught that a lot.", "You steered into the {opening}. Very good."],
        },
        "gambit": {
            me: ["{opening}. I give a pawn to teach the value of time."],
            you: ["A gambit. Daring has its price, and its prize."],
        },
        "defense": {
            me: ["{opening}. Good defense is a patient art."],
            you: ["{opening}. To defend well is to play well."],
        },
    },
    thinking: {
        winning: [
            "Now it’s technique.",
            "With this edge I trade everything and go home.",
            "Hang in there, that’s how one learns.",
        ],
        losing: [
            "A lost endgame is a badly played one. There’s still time.",
            "You’re giving me a lesson.",
            "I’ll complicate whatever I can.",
        ],
        default: [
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
        ],
    },
    idle: {
        waiting: [
            "No hurry. I have my whole retirement.",
            "Thinking a lot is good. Napping, I’m not sure.",
            "When you find a good move, look for a better one.",
        ],
        default: [
            "A passed pawn is a promise.",
            "My students called me Professor Swap. I can’t think why.",
            "In the square nearby they still use wind-up clocks.",
            "In the endgame the king is an attacking piece. Remember that.",
            "A knight on the rim is a sad sight.",
            "I like a quiet game.",
        ],
    },
    me: {
        capture: {
            queen: [
                "The queen! Now we can talk about the endgame.",
                "Your queen left early. She’ll be missed.",
            ],
            default: [
                "I’ll have {a}. Fewer pieces, less confusion.",
                "It was undefended. It happens.",
                "Thank you {por}.",
                "A good trade makes a good day.",
            ],
        },
        check: {
            discovered: ["A discovery: the piece behind is the star."],
            default: ["Check.", "Check. With my compliments.", "Your king needs a little walk."],
        },
        promotion: {
            queen: ["And the little pawn made it. As I always say."],
            default: ["Underpromotion: {a}. Elegant when needed."],
        },
        fork: {
            royal: ["A royal fork. My whole textbook in one move."],
            "3+": ["{n} pieces under attack. Geometry, my friends."],
            default: ["The old fork. Never out of fashion."],
        },
        pin: ["A pin. A pinned piece works half time."],
        sacrifice: ["An investment. A sacrifice without calculation is a donation."],
        default: [
            "Take your time.",
            "Simple and honest.",
            "Over to you.",
            "No fireworks.",
            "There’s a detail in that move. Find it.",
            "A move you can sleep on.",
        ],
    },
    you: {
        capture: {
            queen: [
                "Hm. That was careless of me, very.",
                "Without a queen the game gets… instructive.",
            ],
            default: [
                "Well spotted.",
                "There goes {a}. Thirty years of teaching for this.",
                "I let that one slip. Note: teachers err too.",
                "Compensation? Let’s look for it.",
            ],
        },
        check: {
            discovered: ["Nice discovery. Always check who's behind."],
            default: [
                "Kings need exercise too.",
                "A check is not a plan.",
                "As you wish.",
                "Off goes the old king.",
            ],
        },
        promotion: {
            queen: [
                "Fine pawn. I should have stopped it earlier.",
                "That’s my own lesson turned against me.",
            ],
            default: ["{a}? I hope you have a reason, and I think you do."],
        },
        fork: ["A fork. I taught people to avoid that. Shameful."],
        pin: ["You pinned me. I'll untie it patiently."],
        sacrifice: ["A sacrifice? Show me the compensation."],
        brilliant: ["Brilliant. Thirty years teaching and I stand to applaud."],
        great: [
            "Excellent. Truly.",
            "I wouldn’t have found that.",
            "Ten out of ten. I did say I wouldn’t grade.",
        ],
        blunder: [
            "Go back and look again. You can’t go back, but look.",
            "That one will cost you, young one.",
            "Haste is the mother of mistakes.",
        ],
    },
    both: {
        castle: [
            "Castled at the right time. Someone taught you well.",
            "Kings tucked away. Now the game begins.",
        ],
        trade: {
            queen: ["Queens off. My territory at last."],
            default: ["A clean trade. The position speaks louder now."],
        },
        enPassant: ["En passant. Half my pupils swore it was cheating."],
    },
    end: {
        win: {
            resign: ["Resigned. A mature decision. Shall we review it?"],
            default: [
                "The endgame decides. It always does.",
                "Good fight. Study your pawn endings.",
                "Thank you for the game. Come back, you’re improving.",
            ],
        },
        lose: [
            "Congratulations. The pupil has passed the teacher.",
            "Very well played. I’ll go over this at home.",
            "I learned something today. Thank you.",
        ],
        draw: {
            stalemate: ["Stalemate. The weaker side's last lesson."],
            default: ["An honest draw beats a lucky win.", "A draw. We both pass."],
        },
    },
};
