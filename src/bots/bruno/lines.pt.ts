import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "e aí! avisando logo: eu vou pra cima",
        "joga rápido que eu não tenho paciência",
        "hoje tem sacrifício, pode anotar",
        "beleza, cadê seu rei? só pra saber",
    ],
    opening: {
        "e4 e5 f4": ["GAMBITO DO REI. melhor abertura já inventada"],
        "d4 d5": ["d4 d5… que começo mais parado"],
        "default": {
            me: ["{opening}! agora sim, sem enrolação", "{opening}. apertem os cintos", "TOMA {opening}! segura essa"],
            you: ["{opening}! agora sim, sem enrolação", "{opening}. apertem os cintos", "ah, você veio de {opening}? pode vir"],
        },
        "gambit": {
            me: ["{opening}! PEÃO DE PRESENTE, pega aí"],
            you: ["um gambito seu? agora eu respeito"],
        },
        "defense": {
            me: ["{opening}. defendendo, eu? é só pra atacar depois"],
            you: ["{opening}? vai se esconder já no começo?"],
        },
    },
    thinking: {
        winning: [
            "falta pouco, hein",
            "quer abandonar pra poupar tempo?",
            "tá gostoso de jogar essa",
        ],
        losing: [
            "quanto pior, mais eu ataco",
            "uma chance. só preciso de uma",
            "não tá morto quem dá xeque",
        ],
        default: [
            "onde que eu bato agora…",
            "tem um ataque aqui, tô sentindo",
            "se eu jogar tudo pro lado do seu rei…",
            "defender? não conheço",
            "calma que tá vindo",
            "essa peça minha tá muito parada",
            "dá pra sacrificar alguma coisa? sempre dá",
            "peraí, tô escolhendo a violência",
            "cavalo, bispo, dama… todo mundo pra frente",
            "hmm, muito quieto isso aqui",
        ],
    },
    idle: {
        waiting: [
            "tá esperando o quê? 👀",
            "joga, joga, joga",
            "enquanto você pensa eu planejo três ataques",
        ],
        default: [
            "jogar parado me dá sono",
            "no futebol eu também sou atacante",
            "roque é coisa de quem tem medo",
            "partida boa é partida curta",
            "um dia eu aprendo final. não hoje",
            "meu treinador falou pra eu defender. despedi ele",
        ],
    },
    me: {
        capture: {
            queen: ["A DAMA! acabou, pode fechar", "sua dama foi dar uma volta. sem volta"],
            default: ["{A} já era", "licença, {a} é meu", "BOOM", "limpando o caminho"],
        },
        check: {
            discovered: ["xeque surpresa, pela porta dos fundos"],
            default: ["xeque! anda, anda", "xeque. seu rei tá suando", "toc toc"],
        },
        promotion: {
            queen: ["mais uma dama pro ataque!"],
            default: ["{A}. mais uma arma no ataque"],
        },
        fork: {
            royal: ["rei e dama no mesmo golpe. ACABOU"],
            "3+": ["{n} alvos de uma vez. isso é que é ataque"],
            default: ["GARFO! escolhe quem morre"],
        },
        pin: ["fica quietinha aí que já volto pra te pegar"],
        sacrifice: ["SACRIFÍCIO! agora é que fica bom"],
        default: [
            "segura essa",
            "vai, se vira",
            "agora esquentou",
            "não pisca",
            "toma",
            "mais um passo",
        ],
    },
    you: {
        capture: {
            queen: ["ok, isso complica um pouco o ataque", "quem precisa de dama. eu. eu preciso"],
            default: [
                "relaxa, foi sacrifício. agora foi",
                "fica com {a}, eu quero é o rei",
                "ai. tá, essa eu não vi",
                "detalhe",
            ],
        },
        check: {
            discovered: ["emboscada! essa eu respeito"],
            default: [
                "ô, o atacante aqui sou eu",
                "ousado",
                "tá, já saio. e volto",
                "meu rei nem tava fazendo nada",
            ],
        },
        promotion: {
            queen: ["dama nova? mais uma pra eu caçar", "aí você forçou"],
            default: ["{a}? sem dama? que ousadia estranha"],
        },
        fork: ["tá, garfo bonito. vou morder de volta"],
        pin: ["me prendeu? eu odeio ficar parado"],
        sacrifice: ["sacrificou em cima de mim? eu que faço isso aqui"],
        brilliant: ["ok. essa foi absurda. me ensina depois"],
        great: ["tá… essa doeu", "boa. odiei", "ok, você sabe o que tá fazendo"],
        blunder: ["ih, abriu a porteira", "presente? aceito", "essa você vai querer de volta"],
    },
    both: {
        castle: ["se escondeu, é? eu vou aí", "roque não te salva"],
        trade: {
            queen: ["sem damas? agora eu vou ter que pensar. droga"],
            default: ["troquei. menos conversa, mais espaço pra atacar"],
        },
        enPassant: ["en passant, passou levou"],
    },
    end: {
        win: {
            resign: ["já largou? eu nem tinha começado"],
            default: [
                "FALEI. pra cima deles",
                "ataque nunca falha (quando dá certo)",
                "revanche quando quiser, campeão",
            ],
        },
        lose: [
            'fui com tudo. o problema foi o "tudo"',
            "bem defendido, confesso",
            "de novo. agora eu ataco mais",
        ],
        draw: {
            stalemate: ["afogado?! eu tava ATACANDO"],
            default: ["empate? que coisa sem graça", "ninguém caiu. quero outra"],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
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
};
