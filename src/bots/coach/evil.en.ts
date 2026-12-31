/* Evil Coach, a versão corrompida (quando a partida está contra você). Formato por fases:
   fase (opening, middlegame, endgame, mating) ou any -> evento -> lista ou match(). Ver ../match.ts.
   "any" soma com a fase atual. Condições que também dá para usar, por exemplo:
     when({ who: "player", moveTime: over(30_000) }, [...])      // demorou mais de 30 s
     when({ botClock: under(20_000) }, [...])                    // o bot com pouco tempo
     when({ who: "player", quality: "onlyMove" }, [...])         // era o único lance
   also() soma sempre que bater (material: balance/material; peças soltas: playerLoose/botLoose). */
import { inARow } from '../cues.ts';
import { also, any, byDefault, has, match, over, under, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const EVIL_EN: Phased = {
    phased: true,
    opening: {
        warn: match(
            also({ warning: "attacked" }, [
                "Not even out of the opening and {s} is already on fire. Congratulations.",
            ]),
            also({ warning: "loose" }, [
                "Barely started and there's already a piece lying around. A world record of awfulness.",
            ]),
        ),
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
        warn: match(
            also({ warning: "attacked" }, [
                "Lots of pieces on the board, not much brain in the chair. Look at {s}.",
            ]),
        ),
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
        warn: match(
            also({ warning: "attacked" }, [
                "In the endgame you only had to look after {s}. That's all.",
            ]),
            also({ warning: "loose" }, [
                "It's an endgame, there are hardly any pieces, and you still forgot the one on {s}.",
            ]),
            also({ warning: "coming" }, [
                "An endgame fork: {s} and {s2}. This is how dreams die.",
            ]),
        ),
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
        castle: match(
            when({ who: "player" }, ["King hidden. I'll find it.", "Your king is hiding. You should do the same.", "Castling. First thing you got right today?"]),
            byDefault(["My king is put away. Yours I'm coming for.", "Castled. Try getting here."]),
        ),
        badFork: match(
            when({ who: "player" }, ["A fork that stabs yourself. Brilliant.", "Was that a fork? How embarrassing."]),
            byDefault(["I miscalculated. Enjoy it, it won't happen again."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Check! And there goes your piece. Applause.", "Giving check isn't playing chess, genius."]),
            byDefault(["A free check. Call it charity."]),
        ),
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
        warn: match(
            also({ warning: "attacked" }, [
                "{Y} on {s} is about to fall and you're looking the other way. Genius.",
                "Hello? {s}. Anyone home in that head?",
                "I'm aiming at {s} and you didn't even blink. Reflexes of a door.",
                "I'm taking {y}. You keep thinking about snacks.",
                "ERROR 0x40: user failed to notice the attack on {s}. Again.",
            ]),
            also({ warning: "attacked", piece: "queen" }, [
                "YOUR QUEEN. {s}. Even a beginner's beginner would have seen it.",
                "The queen on {s}, abandoned. Is this how you look after everything?",
            ]),
            also({ warning: "attacked", piece: "rook" }, [
                "The rook on {s} is just waiting for me. Thanks, incompetent.",
                "R00K on {s}. Home delivery.",
            ]),
            also({ warning: "attacked", piece: "knight" }, [
                "Your knight on {s} will die of boredom. Or by my hand.",
                "The knight on {s} jumps in an L. L for what? For your loss.",
            ]),
            also({ warning: "attacked", piece: "bishop" }, [
                "Time for the bishop on {s} to pray. You should join him.",
                "Bishop on {s}, in my sights. You'd forgotten he existed.",
            ]),
            also({ warning: "attacked", piece: "pawn" }, [
                "I'll eat the pawn on {s}. A crumb, like your talent.",
            ]),
            also({ warning: "attacked", by: "pawn" }, [
                "A PAWN is threatening {y}. A pawn. How humiliating.",
            ]),
            also({ warning: "loose" }, [
                "{Y} on {s} with nobody protecting it. Like your reasoning.",
                "You left {y} lying around on {s}. Is your room like that too?",
                "Lesson 4: don't leave pieces hanging. Look at {s}. You skipped lesson 4.",
                "{s}. That's all I'll say. If you don't get it, it's worse than I thought.",
            ]),
            also({ warning: "loose", piece: "queen" }, [
                "Your queen on {s} feels lonely. Like you in the rankings.",
            ]),
            also({ warning: "loose", piece: "rook" }, [
                "An unguarded rook on {s}. Do you hand out material for charity?",
            ]),
            also({ warning: "loose", piece: "knight" }, [
                "An orphan knight on {s}. Not even its owner cares.",
            ]),
            also({ warning: "loose", piece: "bishop" }, [
                "A naked bishop on {s}. Secondhand embarrassment.",
            ]),
            also({ warning: "coming" }, [
                "{s} and {s2}. One move of mine, two humiliations of yours.",
                "You lined up {y} and {y2} for me. So helpful. So dumb.",
                "A fork is coming. You won't find the square. You never find anything.",
                "{M} can't wait to visit you. Hint: {s} and {s2}. Last hint of your life.",
            ]),
            also({ warning: "coming", by: "knight" }, [
                "A knight is coming for {s} and {s2}. Learn the L or cry.",
            ]),
        ),
        explain: [
            "I'll draw it for you since you don't get it: {plan}. If you have a neuron left, {counter}.",
            "My plan: {plan}. You could {counter}. But you won't.",
            "I'll even tell you, since it makes no difference against you: {plan}. What would a real player do? {Counter}.",
            "Pay attention, amateur: {plan}. The way out would be to {counter}. Would be.",
            "ERROR: advantage overflow. Leaking plan: {plan}. Possible patch: {counter}.",
        ],
        plan: match(
            when({ idea: "kingAttack" }, [
                "I'm kicking your king's door in",
                "your king is the guest of honour at my massacre",
                "everything I own is going after your poor king",
            ]),
            when({ idea: "storm" }, [
                "my pawns are going to flatten your king's little hut",
                "I'll knock your wall down pawn by pawn",
                "a pawn avalanche, with you underneath",
            ]),
            when({ idea: "passer" }, [
                "the pawn on {s} becomes a queen and you'll applaud",
                "my little pawn on {s} plays better than you and goes all the way",
                "I'll push the pawn on {s} while you stare with that face",
            ]),
            when({ idea: "outpost" }, [
                "I'll park on {s} and live in your head rent free",
                "{s} is mine now, you didn't even remember it existed",
                "a monster on {s}, glaring at your whole army",
            ]),
            when({ idea: "file" }, [
                "the {f}-file is my highway to your shame",
                "I'm coming down the {f}-file like a lift with no brakes",
                "the {f}-file is open and you won't even notice",
            ]),
            when({ idea: "fianchetto" }, [
                "my bishop on {s} is a sniper and you're strolling around whistling",
                "the bishop on {s} watches the whole diagonal, something you can't do",
                "play with the centre, the bishop on {s} collects later",
            ]),
            when({ idea: "break" }, [
                "I'm going to rip your centre in half",
                "a pawn explosion is coming and you have no helmet",
                "I'll open the game, since your awfulness shines brighter in open positions",
            ]),
            when({ idea: "weakPawn" }, [
                "that sad pawn on {s} is a portrait of your game, and I'm coming for it",
                "I'll torture the pawn on {s} until you give up",
                "the pawn on {s} is sick, and the sickness is its owner",
            ]),
            when({ idea: "develop" }, [
                "my pieces are at the party and yours are still picking outfits",
                "I'll develop everything while you move the same knight seven times",
                "I'll run you over before your pieces wake up",
            ]),
        ),
        counter: match(
            when({ method: "tradeAttacker" }, [
                "trade off my attackers, something even you can manage",
                "get rid of one of my pieces near your king, if you know how to trade",
                "make some trades over there instead of posing",
            ]),
            when({ method: "addDefender" }, [
                "call someone to look after your king, since you don't",
                "bring back that piece of yours that's on holiday",
                "stop attacking thin air and defend your own house",
            ]),
            when({ method: "centre" }, [
                "strike in the centre, a word you should look up",
                "move a middle pawn instead of panicking on the flank",
                "answer in the middle, if your brain loads in time",
            ]),
            when({ method: "blockade" }, [
                "sit a piece in front of the pawn, you know how to sit",
                "jam the pawn, the way you jam when you think",
                "put an obstacle in front of it, besides your own awfulness",
            ]),
            when({ method: "attackPasser" }, [
                "attack the pawn before it walks past your face",
                "go after that pawn, if you dare",
                "bring pieces against the pawn, more than one, I know it's hard",
            ]),
            when({ method: "evict" }, [
                "shoo my piece away with a pawn, that small round object",
                "find the pawn that kicks me out, good luck searching",
                "stop letting me live there for free and push a pawn",
            ]),
            when({ method: "tradeIt" }, [
                "trade my piece before it starts paying property tax there",
                "offer a trade on that square, if you can count to two",
                "fight for the square instead of crying about it",
            ]),
            when({ method: "contest" }, [
                "put a rook on the file, those things sitting in your corners",
                "contest the file, if your rooks are still breathing",
                "face me on the file instead of running as usual",
            ]),
            when({ method: "tradeGuard" }, [
                "trade my bishop, the only talented thing here besides me",
                "take the bishop off, since you won't be taking me down",
                "hunt the bishop, if you can find it on the diagonal",
            ]),
            when({ method: "pryShield" }, [
                "attack with your edge pawn, the one you forget exists",
                "shove your rook pawn into my shelter, if you have the stomach",
                "pry open the wing, something that never crossed your mind",
            ]),
            when({ method: "holdCentre" }, [
                "hold the centre, with both hands if you must",
                "add a supporting pawn before it all collapses",
                "reinforce the middle, where your game crumbles first",
            ]),
            when({ method: "defendPawn" }, [
                "protect the poor pawn, somebody has to love it",
                "find a defender, you who can't even defend an opinion",
                "look after that pawn before I adopt it",
            ]),
            when({ method: "strikeCentre" }, [
                "push a central pawn, the lesson 1 you slept through",
                "fight for the centre instead of decorating the edge",
                "put a pawn in the middle, it won't hurt, promise",
            ]),
            when({ method: "develop" }, [
                "get your pieces out, they won't walk by themselves",
                "develop instead of taking your queen for walks",
                "wake your army up, it's past noon",
            ]),
        ),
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
