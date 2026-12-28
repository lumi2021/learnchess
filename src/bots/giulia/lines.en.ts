import { match, when } from "../match";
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
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Careful: {y} on {s} is in danger!", "Hey, look at {s}. I don’t want to take {y} like that."]),
            when({ warning: "loose" }, ["{Y} on {s} is all alone. Nothing defends it.", "I’d take a peek at {s}: {y} has no protection."]),
            when({ warning: "coming" }, ["Watch the fork! {M} wants {y} on {s} and {y2} on {s2} together."]),
        ),
        explain: ["Can I tell you? {Plan}. To get in my way, {counter}."],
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
