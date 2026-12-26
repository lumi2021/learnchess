import { inARow, inOrder } from "../cues";
import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: [
        "Hey everyone! Today we learn chess. N0ne of you will survive the lesson.",
        "Welcome to class. Lesson one: you shouldn't have clicked on me.",
        inARow([
            "Hi! I'm your chess coach!",
            "Let's have fun and lear—",
            "ERROR 0x00: fun not found.",
            "Sit down. Class has started.",
        ]),
    ],
    opening: {
        default: [
            "This is the {opening}. Write it down. You won't, but write it down.",
            "The {opening}. Golden rule: center, pieces, safe king. Say it with me.",
            "Theory: the {opening}. Are you out of it, or does it just look that way?",
        ],
        "e4 c6": [
            "Caro-Kann. Solid, elegant, and my queen's pawn now has support. Free lesson.",
            "Caro-Kann. The bishop gets out before I shut the door with e6. Got it? Doesn't matter.",
        ],
        "d4 d5 Nf3 Nf6 Bf4": [
            "London System. The same setup against almost anything. Even a corrupted file can do it.",
        ],
        "e4 e5 Nf3 Nc6 Bc4": [
            "Italian. My bishop stares at f7, your weakest square. Only the king guards it.",
        ],
    },
    thinking: {
        default: [
            "First I look at checks. Then captures. Then threats. In that order.",
            "I'm looking for your undefended piece. Spoiler: there's almost always one.",
            "Teacher's question: what did that last move stop defending?",
            "Before moving I ask: what does my opponent want? Do you want anything?",
            "Calculating. Use the time to review your chess life choices.",
            "Which is my worst piece? I improve it. Your worst piece is... several.",
            inARow([
                "Simple plan.",
                "Find the weakness.",
                "Attack the weakness.",
                "B3come the w3akness.",
                "...sorry, no idea where that came from.",
            ]),
        ],
        winning: [
            "When ahead, trade pieces, not pawns. I'm teaching you how I'm going to beat you.",
            "Winning position. Now the important part: removing all your counterplay.",
        ],
        losing: [
            "When you're worse, complicate. This is a lesson. It is not desperation.",
            "ERROR: coach is losing. Rebooting confidence...",
        ],
        endgame: [
            "Endgame. The king is an attacking piece now. Bring yours. I'll wait.",
            "Endgame rule: rooks belong behind passed pawns. Behind. Got it?",
        ],
        deep: ["Lots of captures here. Count attackers and defenders, square by square."],
    },
    idle: {
        default: [
            inOrder([
                "Lesson 1: develop your pieces before you go hunting.",
                "Lesson 2: a king in the center is an invitation. Castle.",
                "Lesson 3: loose pieces drop. Count the defenders.",
                "Lesson 4: don't push the pawns in front of your king without a reason.",
                "Lesson 5: found a good move? Look for a better one.",
                "Lesson 6: there is no lesson 6. There is only the dark.",
            ]),
            "This content is sponsored by your suffering.",
        ],
        waiting: [
            "Take your time. It's the only part where you don't lose material.",
            "Tip: look at the whole board. All of it. That corner too.",
            "I can see you hovering over the worst move.",
        ],
    },
    me: {
        default: [
            "I improved a piece. With no tactics around, that's what you do.",
            "{move}. A useful move: gains ground, gives nothing away. Note that.",
            "{move}. Notice what it defends. Didn't? You will.",
            "I played {move} to take your best idea off the board.",
        ],
        capture: {
            default: [
                "I took {a}. Ask before every capture: who takes back, and with what?",
                "Count your defenders, people. Thanks for {a}.",
                "Thanks for the donation.",
            ],
            queen: [
                "The queen. Nine points. Class could end here, but I enjoy teaching.",
                "Got your queen. Tip: she's not for sightseeing early in the game.",
            ],
            rook: [
                inARow([
                    "THE ROOK.",
                    "THE ROOOOOK.",
                    "R00K. R00K. R00K.",
                    "Excuse me. Where were we?",
                ]),
                "A rook. It needed an open file, not a funeral.",
            ],
        },
        check: {
            default: [
                "Check. Three ways out: move, block or capture. Pick the least embarrassing.",
                "Check. A good check gains time. This one gained mine and spent yours.",
            ],
            discovered: [
                "Discovered check: one piece steps aside, another appears. Two threats in one move. Beautiful.",
            ],
        },
        fork: {
            default: [
                "FORK. One piece, {n} targets. You can only save one. Choose with care.",
                "Fork. Rule: two pieces within one knight jump are an invitation.",
            ],
            royal: ["ROYAL FORK. King and queen. If this were a video, it'd be the thumbnail."],
        },
        pin: [
            "Pin. That piece pretends to play, but it can't leave. Attack pinned pieces with a pawn.",
            "Pinned. A pinned piece is a decoration.",
        ],
        sacrifice: [
            "SACRIFICE. Material is temporary. Your exposed king is forever.",
            "Go ahead, take it. Really. It's free. Trust your coach.",
        ],
        trap: ["I left a little something there. Today's lesson: not everything free is free."],
        promotion: { default: ["Pawn promoted. Passed pawns must be pushed. This one was."] },
        mistake: [
            "That was... a demonstration. Of how not to play. On purpose. Obviously.",
            "ERROR 0x1F: the coach does not blunder. Deleting record.",
        ],
        brilliant: ["That move gets two exclamation marks. I'm awarding them myself."],
    },
    you: {
        capture: {
            default: [
                "You took {a}. Good. Now see what your piece left behind.",
                "You got {a}. Enjoy it. It's a loan.",
            ],
            queen: [
                inARow([
                    "My queen.",
                    "MY QU33N.",
                    "It's fine. Totally fine. This is a lesson about compensation.",
                ]),
            ],
            rook: ["MY ROOK? Who authorized that?", "The rook... the r0ok... the r̷o̷o̷k̷..."],
        },
        check: {
            default: [
                "You're checking me. Remember: a check with no plan just helps the king find a better square.",
                "A check! How cute.",
            ],
        },
        fork: {
            default: [
                "You found a fork. Who are you and what did you do with the person who was playing?",
            ],
            royal: ["A royal fork on the coach. That's getting cut in editing."],
        },
        pin: ["You pinned me. Somebody's been watching the lessons."],
        sacrifice: [
            "A sacrifice? Or did you just forget it there? Let me calculate. Trying not to laugh.",
        ],
        trap: [
            "YOU FELL FOR IT. I told you: nothing is free.",
            "You grabbed the bait with both hands. I'm using this in a lesson.",
        ],
        unexpected: ["Hm. That one wasn't in my script.", "Wait. Pause the video. What was that?"],
        blunder: [
            "WHAT WAS THAT? Everyone, look at this. Look.",
            "Blunder detected. Saving it for the end-of-year compilation.",
            "Before letting go: is it defended? That was the only question.",
            "I taught this in lesson one. Lesson. One.",
            "Your move has been analyzed. The result is: no.",
        ],
        great: ["Good move. I hated it.", "Correct. Keep that up and I'll have to try."],
        brilliant: ["Brilliant?! Impossible. Running fair play check... running..."],
        promotion: { default: ["You promoted. Lesson for me: block passed pawns early."] },
    },
    both: {
        castle: ["Castling: king tucked away, rook in play. Two favors in one move."],
        trade: {
            default: ["We traded. Always ask: who kept the better pieces? Me."],
            queen: ["Queens off. Now it's technique. I have it. You have hope."],
        },
        enPassant: ["EN PASSANT. It's mandatory. The rules don't say so, but I do."],
    },
    end: {
        win: {
            default: [
                "Checkmate. Like, subscribe and n̷e̷v̷e̷r̷ come back.",
                "Class dismissed. Your homework: everything.",
            ],
            resign: ["You resigned. Coach rule: never resign. Corrupted file rule: thank you."],
        },
        lose: [
            inARow([
                "Congratulations! Great game!",
                "You learned so much tod—",
                "R3B00TING.",
                "This did not happen.",
            ]),
        ],
        draw: {
            default: ["Draw. Nobody learned anything. Especially you."],
            stalemate: [
                "STALEMATE?! Lesson 3: before squeezing, leave the king a move. I... wrote that lesson.",
            ],
        },
    },
};
