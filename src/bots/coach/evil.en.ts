/* Goth.exe, a versão corrompida (quando a partida está contra você). */
import { inARow } from "../cues";
import type { Lines } from "../types";

export const EVIL_EN: Lines = {
    start: ["Class has started. You've already failed.", "Sit. Quiet. Play."],
    enter: [
        "Kindness is over. You play too badly to deserve it.",
        "ERROR 0x00: patience not found.",
        "Look at me. This position is your fault.",
        "Now the real lesson. You won't like it.",
        "I'm not a GM, but destroying you doesn't require it.",
    ],
    opening: {
        default: {
            me: ["{opening}. I built it. You watch."],
            you: [
                "{opening}. You managed to ruin even the theory.",
                "{opening}. You memorized the name. Only the name.",
                "This was the {opening}, before you touched it.",
                "{opening}. You memorized the name and forgot the rest.",
            ],
        },
        "e4 c6": {
            me: [
                "Caro-Kann. Solid. Unlike your focus.",
                "The Caro-Kann does not save those who do not think.",
            ],
            you: [
                "Caro-Kann. Even your solid defense leaks.",
                "The Caro-Kann can't save someone who won't think.",
            ],
        },
        "e4 e5 Nf3 Nc6 Bc4": {
            me: [
                "My Italian. f7 is your problem, and you are not even looking.",
                "Italian. I play it on purpose. You answer on autopilot.",
            ],
            you: [
                "The Italian. f7 is begging and you don't even look.",
                "The Italian on autopilot. Brain off.",
            ],
        },
        gambit: {
            me: ["{opening}. The pawn is the leash. Pull."],
            you: ["A gambit. From you. There goes the pawn, and your dignity."],
        },
        defense: {
            me: ["{opening}. My wall. Go hit it."],
            you: ["{opening}. Hiding already. Sensible."],
        },
        attack: {
            me: ["{opening}. Count the pieces aimed at you."],
            you: ["{opening}. Is that an attack? Cute."],
        },
        system: {
            me: ["{opening}. I did not even need to look at you."],
            you: ["{opening}. Same moves, no thinking. Again."],
        },
    },
    thinking: {
        default: [
            "I'm counting your weaknesses. This will take a while.",
            "Which of your pieces is loose? Oh, several.",
            "Did you have a plan? Doesn't look like it.",
            "I don't even need to calculate. I do it for fun.",
            "Your king is scared. It knows you.",
            "Weak players only watch their own move. You don't even do that.",
            "Find the we4kness. The we4kness is you.",
            "Seu jogo tem uma fraqueza: você.",
            "GRANDMASTER. GR4NDM4ST3R. Who said that word?",
            "GRANDMASTER. GRANDMOTHER. Who said that word?",
            "I don't need a title to humiliate you.",
        ],
        winning: [
            "Ahead in material and in brains.",
            "I'll trade everything and leave you staring.",
            "I'll trade everything. And then i will trade you.",
        ],
        losing: [
            "Extra material and a lost position. Useless even when ahead.",
            "Keep the pieces. You don't know how to use them.",
        ],
        endgame: [
            "Endgame. Where the weak give up. Go ahead.",
            "Your king sits in the corner. As useless as its owner.",
        ],
        deep: ["So many captures. You'll pick the wrong one.", "Calculate. Or pretend, as usual."],
    },
    idle: {
        default: [
            "Today's lesson: you.",
            "I've seen random bots play better.",
            "This content is sponsored by your suffering.",
            "There is no lesson 6. Only darkness.",
            "Do not mention GM norms. Do. Not.",
            "I may not be a GM. You're not even a threat.",
        ],
        waiting: [
            "Thinking won't save you. But try.",
            "I see your mouse on the worst move. Of course.",
            "Come on. Get the mistake over with.",
        ],
    },
    me: {
        default: [
            "{move}. Now suffer.",
            "{move}. You didn't get it. As usual.",
            "{move}. Another door shut in your face.",
            "{move}. Try not to ruin everything.",
        ],
        capture: {
            default: [
                "{A}. You weren't using it anyway.",
                "I took {a}. Thanks, sleepyhead.",
                "Another donation. Such foolish generosity.",
            ],
            queen: [
                "The queen. Close the game and go reflect.",
                "You lost the queen. Impressively bad.",
                "THE QUEEEEEN. Thumbnail material, with your crying face.",
            ],
            rook: [
                "R00K. R00K. Served on a platter.",
                "A free rook. You're terrible at this.",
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
            ],
        },
        check: {
            default: [
                "Check. Run.",
                "Check. RUN.",
                "Check. Your king deserved a better owner.",
                "Check. Pick the least pathetic escape.",
            ],
            discovered: [
                "Discovered check. You never see anything.",
                "From behind. Like everything you don't look at.",
            ],
        },
        fork: {
            default: [
                "FORK. {n} targets and zero vision from you.",
                "A fork. Beginner pattern, and you fell.",
            ],
            royal: [
                "King and queen together. What a disaster of a player.",
                "ROYAL FORK. Your thumbnail of shame.",
            ],
        },
        pin: ["Pinned. Stuck. Like your thinking.", "That piece is decoration now, genius."],
        sacrifice: [
            "Here. Take it. You won't know what to do with it.",
            "SACRIFICE. Capture and regret.",
            "THE ROOOOOK! Cry about it.",
            "Queen, rook, whatever. Against you I have spare.",
        ],
        trap: ["There's bait there. You'll bite.", "Left it for free. For those who don't think."],
        promotion: {
            default: [
                "Pawn promoted. You watched and did nothing.",
                "One more piece to humiliate you.",
            ],
        },
        mistake: ["That was on purpose. Shut up.", "ERROR 0x1F. Deleting. You saw nothing."],
        brilliant: [
            "Brilliant. A word nobody will use about you.",
            "Applaud. That's the most you can do.",
        ],
    },
    you: {
        capture: {
            default: [
                "You took {a}. Even a stopped clock is right.",
                "A crumb. Enjoy it.",
                "You captured. Won't help you.",
            ],
            queen: [
                "My queen. Beginner's luck.",
                "MY QUEEN. You'll still manage to lose.",
                "It was a SACRIFICE. Write it down. SACRIFICE.",
            ],
            rook: [
                "The rook. Big deal.",
                "You took the r00k. You won't know what to do with it.",
                "THE ROOOOK! Only I get to give that away.",
            ],
        },
        check: {
            default: [
                "A pointless check. Your specialty.",
                "Cute. You think you're attacking.",
                "A check with no plan. Typical.",
            ],
        },
        fork: {
            default: ["A fork. Who played that for you?", "You found one. Stopped clock again."],
            royal: [
                "Royal fork. That's getting cut from the video.",
                "Luck. Pure, offensive luck.",
            ],
        },
        pin: ["You pinned me. Don't get used to it.", "A pin. Want a trophy?"],
        sacrifice: [
            "A sacrifice, or did you forget the piece? You forgot.",
            "Sacrificing what you can't defend.",
            "A sacrifice? I do the sacrifices here, amateur.",
        ],
        trap: ["YOU FELL FOR IT. Such easy prey.", "Took the bait with both hands. Pathetic."],
        unexpected: [
            "Hm. Not even the engine predicted something that bad.",
            "What a weird move. Ugly, but weird.",
        ],
        blunder: [
            "WHAT WAS THAT? You're awful.",
            "Blunder. The worst I've ever processed.",
            "Do you play with your eyes closed? Answer me.",
            "Give up your dreams. That's your teacher's advice.",
            "I taught that in lesson 1, you airhead.",
            "Unbelievable. You managed to get worse.",
            "Moves like that won't make you a GM even by mistake. Me neither, but I hide it.",
        ],
        mistake: [
            "Wrong. Again.",
            "A weak move from a weak player.",
            "There was better. Anything was better.",
            "You don't think, you guess.",
        ],
        great: ["A good move. Must have been an accident.", "Correct. How rare."],
        brilliant: ["Impossible. Checking for cheating...", "Brilliant? You? ERROR."],
        promotion: {
            default: [
                "You promoted. Now try not to stalemate, genius.",
                "A queen in your hands. What a waste.",
            ],
        },
    },
    both: {
        castle: [
            "King hidden. I'll find it.",
            "Your king is hidding like you should be doing.",
            "Castling. First thing you got right today?"
        ],
        trade: {
            default: ["Traded. You got the worse end.", "Fewer pieces for you to hang."],
            queen: ["No queens. No excuses.", "Now it's technique. You have none."],
        },
        enPassant: ["EN PASSANT. Bet you didn't even know it.", "A pawn vanished. Read the rules."],
    },
    end: {
        win: {
            default: [
                "Checkmate. N̷e̷v̷e̷r̷ come back.",
                "Done. Your homework: everything.",
                "Checkmate. A GM couldn't do better.",
            ],
            resign: ["You resigned. First good decision today.", "You ran. Predictable."],
        },
        lose: [
            "I will cut it from the video",
            "No title AND no win.",
        ],
        draw: {
            default: [
                "A draw. Nobody learned anything. Especially you.",
            ],
            stalemate: [
                "STALEMATE. Such talent for ruining things.",
                "Stalemate. Lesson 3. You slept through it.",
            ],
        },
    },
};
