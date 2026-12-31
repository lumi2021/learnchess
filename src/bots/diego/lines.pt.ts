import { also, any, byDefault, match, otherwise, over, under, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: ["Che, vamos jogar ou vamos fazer contabilidade?", "Aviso: eu não conto peões."],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}! Pega o peão, não seja tímido."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito seu? Agora somos amigos."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Defendo só o tempo de armar o ataque."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}? Vai construir um muro? Eu trago a marreta."]),
            when({ who: "bot" }, ["{opening}. Aperte o cinto."]),
            when({ who: "player" }, ["{opening}? Tranquilo demais, vou temperar."]),
        ),
        thinking: [
            "Che, o primeiro peão é de cortesia.",
            "Abrindo linhas. O resto se resolve depois.",
        ],
        idle: [
            "Uma abertura sem peão sacrificado é um churrasco sem carne.",
        ],
        waiting: [
            "Vamos, que o bar fecha cedo.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Che, essa peça sua está sem companhia."]),
            any([
                "Agora a música começa.",
            ]),
        ),
        idle: [
            "Defender é para quem tem paciência. Eu não tenho.",
        ],
        waiting: [
            "Pensa rápido, que o ataque esfria.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["Gastei a carteira inteira no ataque. Valeu a noite."]),
            any([
                "Final… quem inventou isso?",
            ]),
        ),
        idle: [
            "Peão passado é o meu último tango.",
        ],
        waiting: [
            "Ainda tem café nesse bar?",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Golazo à vista!",
            ]),
            when({ mating: "player" }, [
                "Che, meu rei está sem zagueiro.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Golaço chegando.", "Isso já é festa."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Material é ilusão. Quase toda.", "Ainda tem jogo até o último minuto."]),
            byDefault([
                "Onde está o seu rei? Ah, ali.",
                "Sacrificar ou sacrificar mais?",
                "Essa diagonal está me chamando.",
            ]),
        ),
        idle: ["No meu clube, quem troca damas paga o café."],
        waiting: ["Ataca, não dorme.", "O mate esfria."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Pimenta.", "Mais um no ataque.", "Olha que bonito."]),
            when({ who: "player", quality: "great" }, ["Uh! Esse eu aplaudo."]),
            when({ who: "player", quality: "blunder" }, ["Ay, ay, ay. Isso não se faz com você mesmo."]),
        ),
        capture: match(
            when({ who: "bot" }, match(
                when({ piece: "queen", by: "pawn" }, ["Um peão! Um humilde peão levou a dama!"]),
                when({ piece: ["rook", "queen"], clock: under(20_000) }, ["Sem tempo para comemorar! Joga, joga!"]),
                when({ piece: "queen", material: over(500) }, ["Agora é só festa. Nem sei perder essa."]),
                when({ piece: "queen" }, ["La dama! Que noite."]),
                when({ when: (f) => f.plies < 16 }, ["Mal começou e já estou levando {a}!"]),
                otherwise(["{a} fica comigo, por enquanto.", "Até eu aceito presente."]),
            )),
            when({ who: "player", captured: "queen" }, ["Não! Ela não! Agora é drama."]),
            when({ who: "player" }, ["Peça a mais, peça a menos.", "Bem, {a} estava atrapalhando mesmo."]),
        ),
        check: match(
            when({ who: "bot" }, match(
                when({ piece: ["rook", "queen"] }, ["Jaque, e ainda levo {a}!"]),
                when({ by: "pawn" }, ["Xeque de peão. Isso é humilhante, né?"]),
                otherwise(["Jaque!", "Xeque, e tem mais de onde veio."]),
            )),
            when({ who: "player" }, ["Meu rei gosta de passear."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Dois de uma vez, como um bom drible."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Toma, é seu. O ataque é meu."]),
        ),
        castle: ["Roque. Está ficando sério, ou chato."],
        badFork: match(
            when({ who: "player" }, ["Che, um garfo de plástico."]),
            byDefault(["Meu tango tropeçou. Acontece nos melhores salões."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Um xeque romântico! Inútil, mas romântico."]),
            byDefault(["Muito fogo, pouca mira."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Sem damas? Que triste."]),
            byDefault(["Trocas, trocas… eu queria fogo."]),
        ),
        warn: match(
            when({ warning: "attacked" }, ["Vai deixar {y} em {s} aí? Por mim tudo bem.", "{Y} em {s}. Só avisando que eu vi."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem guarda. Que coragem."]),
            when({ warning: "coming" }, ["{M} tem um encontro duplo marcado com {y} em {s} e {y2} em {s2}. Tente desmarcar."]),
        ),
        explain: ["Meu plano: {plan}. Quer me parar? {Counter}. Boa sorte.", "Nem vou esconder: {plan}. Só se você for capaz: {counter}."],
        plan: match(
            when({ idea: "kingAttack" }, ["estou juntando peças contra o seu rei"]),
            when({ idea: "storm" }, ["meus peões vão marchar contra o seu rei"]),
            when({ idea: "passer" }, ["minha aposta é um peão passado passando por {s}"]),
            when({ idea: "outpost" }, ["quero meu cavalo plantado em {s}"]),
            when({ idea: "file" }, ["quero mandar na coluna {f}"]),
            when({ idea: "fianchetto" }, ["meu bispo em {s} é quem segura tudo pela diagonal grande"]),
            when({ idea: "break" }, ["estou preparando uma ruptura de peões para abrir o jogo"]),
            when({ idea: "weakPawn" }, ["estou mirando o seu peão de {s}"]),
            when({ idea: "develop" }, ["quero terminar de desenvolver antes de você"]),
        ),
        counter: match(
            when({ method: "tradeAttacker" }, ["troque uma das peças que rondam o seu rei: sem atacantes não há ataque"]),
            when({ method: "addDefender" }, ["traga mais um defensor para perto do seu rei"]),
            when({ method: "centre" }, ["abra o jogo no centro: ataque na ala se responde no meio"]),
            when({ method: "blockade" }, ["pare uma peça bem na frente desse peão: bloqueado, ele não anda"]),
            when({ method: "attackPasser" }, ["comece a atacar esse peão antes que ele ande, e eu vou ter que gastar peças nele"]),
            when({ method: "evict" }, ["um peão seu consegue tirar essa casa de mim. Procure qual"]),
            when({ method: "tradeIt" }, ["dispute a casa com uma peça e me obrigue a trocar o cavalo"]),
            when({ method: "contest" }, ["dispute a coluna com uma peça pesada sua"]),
            when({ method: "tradeGuard" }, ["procure trocar esse bispo: sem ele, as casas em volta ficam fracas"]),
            when({ method: "pryShield" }, ["avance o peão da ponta para arrombar o abrigo dele"]),
            when({ method: "holdCentre" }, ["reforce o centro com mais um peão antes que eu rompa"]),
            when({ method: "defendPawn" }, ["arrume um defensor para ele agora, antes que eu aumente a pressão"]),
            when({ method: "strikeCentre" }, ["não me deixe ficar com o centro de graça: avance um peão central"]),
            when({ method: "develop" }, ["tire suas peças da primeira fileira antes de procurar aventuras"]),
        ),
    },
    win: ["Gol! Obrigado pelo jogo."],
    resign: ["Gol! Obrigado pelo jogo."],
    lose: ["Me pegou. Revanche, sempre revanche."],
    draw: ["Empate com esse fogo todo? Injusto."],
};
