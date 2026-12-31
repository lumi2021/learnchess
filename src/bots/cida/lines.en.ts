import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_EN: Phased = {
    phased: true,
    opening: {
        start: [
            "hello, dear. sit down, i made coffee",
            "no rushing, my soap opera isn’t on till later",
            "oh, it’s been a while… my grandson taught me",
            "have you eaten? then let’s begin",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}: take the little pawn, it is a gift"]),
            when({ openingKind: "gambit", who: "player" }, ["giving pawns away, dear? are you sure?"]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. first I lock the door"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. what a careful game you play"]),
            when({ who: "bot" }, ["look, the {opening}. my grandson never stops about it", "this is the {opening}, isn’t it? i read it in a magazine", "I did the {opening}, my grandson taught me"]),
            when({ who: "player" }, ["look, the {opening}. my grandson never stops about it", "this is the {opening}, isn’t it? i read it in a magazine", "you did the {opening}, didn't you? how fancy"]),
        ),
        thinking: [
            "first we tidy up the house, dear",
            "i'll send the kids out, one at a time",
        ],
        idle: [
            "the start of a game is like the start of lunch: no rushing",
        ],
        waiting: [
            "take your time, the beans are on the stove",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["your little one is out on the street alone"]),
            any([
                "now i have to look after everybody",
            ]),
        ),
        idle: [
            "as long as the family's together, we're fine",
        ],
        waiting: [
            "want a biscuit while you think?",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["some of mine were taken. i've got my eye on you"]),
            any([
                "this house is getting empty…",
            ]),
        ),
        idle: [
            "the little pawns grew up and want to go out",
        ],
        waiting: [
            "don't you doze off now",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "oh dear, i think playtime's over",
            ]),
            when({ mating: "player" }, [
                "goodness me, where are my glasses?",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "little by little granny’s getting there",
                "a biscuit to cheer you up?",
                "don’t be sad, it’s not over",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "you’re unstoppable today",
                "granny’s been through worse",
                "i’ll shut the windows and wait",
            ]),
            also({ playerHas: has("knight") }, ["oh, this knight confuses me"]),
            byDefault([
                "let me put my glasses on",
                "hold on, granny’s looking",
                "if i move this one, who looks after that one?",
                "hmm… i don’t want to leave anyone alone",
                "my late husband had a good move here, what was it…",
                "one minute, sweetheart",
                "i’ll play it safe",
                "that looks like a trap to me",
                "where was i… ah",
            ]),
        ),
        idle: [
            "my plants look gorgeous this year",
            "you need to eat more",
            "in my day we played in the square",
            "i don’t like trading pieces, it feels like goodbye",
            "my cat knocked this board over twice yesterday",
            "tell me how life’s going afterwards",
        ],
        waiting: [
            "no hurry, i’ll get on with my knitting",
            "everything all right?",
            "the coffee’s getting cold",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "there you go, dear",
                "slow and steady",
                "i think everyone’s protected now",
                "your turn, love",
                "you stay there nice and quiet",
                "tucked away safe",
            ]),
            when({ who: "player", quality: "brilliant" }, ["my, what a gorgeous move, i'll tell the girls"]),
            when({ who: "player", quality: "great" }, [
                "what a lovely move!",
                "you’re playing very well",
                "who taught you? i want their number",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "are you sure, dear? well, too late",
                "oh love, i think you got distracted",
                "i’ll take it, refusing would be rude",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "goodness, your queen! sure you don’t want it back?",
                "oh, i took the queen. i’ll bake you a cake to make up for it",
            ]),
            when({ who: "bot" }, [
                "sorry, dear, {a} was just lying about",
                "i’ll keep {a} in my apron pocket",
                "even i saw that one",
                "now don’t be upset",
            ]),
            when({ who: "player", captured: "queen" }, ["oh no, my queen… now i’m hurt", "without the queen the house falls apart"]),
            when({ who: "player" }, [
                "oh, {a}… i was so fond of it",
                "poor thing",
                "look at that, i got distracted",
                "never mind, off you go",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["look who was behind the curtain: check"]),
            when({ who: "bot" }, ["excuse me: check", "check, dear, nothing personal", "mind your king"]),
            when({ who: "player", discovered: true }, ["goodness, that one was hiding!"]),
            when({ who: "player" }, [
                "leave my old man alone",
                "oh, you gave me a fright!",
                "cheeky child",
                "wait, he walks slowly",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["oh, i caught the king and queen together. what a couple"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} at once, dear. granny’s still got it"]),
            when({ who: "bot" }, ["oh, i caught two at once, how rude of me"]),
            when({ who: "player" }, ["two at once? granny can't take it"]),
        ),
        pin: match(
            when({ who: "bot" }, ["sit tight, you can't get up"]),
            when({ who: "player" }, ["my boy is stuck, he can't move out of the way"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["take this one, love, i have a plan. i think"]),
            when({ who: "player" }, ["giving pieces away? are you feverish?"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["look, my boy graduated!"]),
            when({ who: "bot" }, ["i'll take {a}, queens are a lot of work"]),
            when({ who: "player", piece: "queen" }, [
                "that little pawn grew up, i’m proud (and it isn’t even mine)",
                "another queen? where will we put her",
            ]),
            when({ who: "player" }, ["{a}? how modest, i like it"]),
        ),
        castle: match(
            when({ who: "player" }, ["that’s it, bring the king in from the cold"]),
            byDefault(["there, my old man is in his room now"]),
            any(["nicely tucked in, just how i like it"]),
        ),
        badFork: match(
            when({ who: "player" }, ["oh sweetie, wanting both at once didn't work out, did it"]),
            byDefault(["oh dear, i reached for two sweets and dropped the jar"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["you tried to scare me… but thank you for the piece"]),
            byDefault(["i gave check and left my piece there, silly me"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["both queens left together for tea"]),
            byDefault(["we swapped, like stickers. nobody's sad now"]),
        ),
        enPassant: ["that's en passant, my grandson swore it counts"],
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
    win: [
        "i won! but you still get cake",
        "slowly, but we got there",
        "come back next week for a rematch",
    ],
    resign: ["leaving? take some cake with you"],
    lose: [
        "well done, dear. you earned it",
        "i lost, but the company was lovely",
        "you play beautifully",
    ],
    draw: match(
        when({ stalemate: true }, ["stalemate. nobody wins, everyone gets dinner"]),
        byDefault(["nobody got hurt, thank goodness", "a draw. everyone goes home happy"]),
    ),
};
