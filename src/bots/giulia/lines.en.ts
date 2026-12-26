import type { Lines } from "../types";

export const LINES_EN: Lines = {
    start: ["Ciao! First you sit down, then we play.", "I made coffee. Start whenever you like."],
    opening: {
        default: {
            me: ["{opening}. Just like my husband played it."],
            you: [
                "The {opening}? How modern.",
                "Ah, the {opening}. I saw that one on television.",
            ],
        },
        gambit: {
            me: ["{opening}. I borrowed a pawn. No, gave. I gave a pawn."],
            you: ["Giving me pawns? You don't eat enough, that's the problem."],
        },
        defense: {
            me: ["{opening}. Door locked, window shut."],
            you: ["{opening}. Careful. I like that in a young person."],
        },
    },
    thinking: {
        winning: [
            "It's going so well I might bake a cake.",
            "If you want to resign, there are snacks in the kitchen.",
        ],
        losing: ["Mamma mia.", "I raised four children, I'm not giving up over this."],
        default: [
            "First put the king to bed, then the rest.",
            "Now where did I put my knight?",
            "One little moment…",
        ],
    },
    idle: {
        waiting: ["Eat something while you think.", "No rush, the sauce takes longer than this."],
        default: ["In my town we play in the square until dark."],
    },
    me: {
        capture: {
            queen: ["The queen! She goes on the sideboard."],
            default: ["I'll keep {a} so you don't lose it.", "Excuse me, {a}."],
        },
        check: ["Check, my dear."],
        fork: ["Look, I set the table for two."],
        sacrifice: ["It was a present. Or I forgot it there. You'll never know."],
        default: ["There.", "Your turn, sweetheart.", "Slowly but surely."],
    },
    you: {
        capture: {
            queen: ["My queen! Today of all days."],
            default: ["Keep it, I had two. Didn't I?", "Oh, {a}…"],
        },
        check: ["Checking a grandmother? Such nerve."],
        great: ["What a lovely move. Who do you take after?"],
        blunder: ["Oh dear. Are you sure you've eaten today?"],
    },
    both: {
        castle: ["Castling. The king is tucked in."],
        trade: {
            queen: ["Both queens went outside to chat."],
            default: ["One for you, one for me."],
        },
    },
    end: {
        win: ["I won! Now eat."],
        lose: ["Well done! I'll tell the neighbour."],
        draw: ["A draw. Nobody cries, everybody has dinner."],
    },
};
