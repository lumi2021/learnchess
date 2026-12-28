import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "oi. só um aviso: peça solta não dura comigo",
        "preparada? eu resolvi 200 táticas hoje cedo",
        "vamos ver como você defende",
        "joga o que quiser. eu gosto de bagunça",
    ],
    opening: {
        "default": {
            me: ["{opening}. vamos ver quem conhece melhor", "deu {opening}. conhece as armadilhas?", "fui de {opening}. olho nas armadilhas"],
            you: ["{opening}. vamos ver quem conhece melhor", "deu {opening}. conhece as armadilhas?", "você foi de {opening}. espero que saiba o porquê"],
        },
        "gambit": {
            me: ["{opening}. o peão está aí. a pegadinha também"],
            you: ["seu gambito. eu aceito desafio"],
        },
        "defense": {
            me: ["{opening}. defendo agora, tático depois"],
            you: ["{opening}. defesa ainda deixa buraco"],
        },
    },
    thinking: {
        winning: [
            "agora é só não me empolgar",
            "tá ficando curto pra você",
            "vou finalizar com estilo",
        ],
        losing: [
            "uma tática e o jogo vira",
            "não relaxa, eu mordo acuada",
            "tá, preciso de um milagre tático",
        ],
        default: [
            "tem tática aqui, sempre tem",
            "seu rei e sua dama na mesma diagonal… interessante",
            "se o cavalo pular ali…",
            "calculando. não interrompe",
            "xeque, captura, ameaça. nessa ordem",
            "essa peça sua tá defendida só uma vez, né",
            "quase. falta um tempo",
            "e se eu entregar a torre? não… talvez",
            "você deixou isso de propósito?",
            "gostei dessa posição",
        ],
    },
    idle: {
        waiting: [
            "tá procurando o meu erro? boa sorte",
            "o relógio não tem dó",
            "quanto mais você pensa, mais eu vejo",
        ],
        default: [
            "cravada é a coisa mais linda do xadrez",
            "resolvo táticas no ônibus, já passei do ponto duas vezes",
            "final é tática com pouca gente",
            "bispo mau é só um bispo incompreendido",
            "quantos lances você calcula de cabeça?",
            "silêncio demais antes de um sacrifício",
        ],
    },
    me: {
        capture: {
            queen: [
                "e lá se foi a dama. o resto é formalidade",
                "garfo, cravada ou distração, não importa: a dama é minha",
            ],
            default: [
                "{A} caiu. já tinha visto fazia três lances",
                "valeu {por}",
                "cravada, puxada, pronto",
                "peça solta, peça minha",
            ],
        },
        check: {
            discovered: ["descoberto. duas ameaças pelo preço de uma"],
            default: [
                "xeque, e tem continuação",
                "xeque. escolhe bem a casa",
                "primeiro de uma série",
            ],
        },
        promotion: {
            queen: ["dama nova. agora é mate rápido"],
            default: ["{a}, porque a dama não dava o mesmo golpe"],
        },
        fork: {
            royal: ["garfo real. meu lance favorito no universo"],
            "3+": ["{n} peças penduradas num cavalo só. lindo"],
            default: ["garfo. minha palavra favorita"],
        },
        pin: ["cravada. agora eu empilho em cima"],
        sacrifice: ["material é detalhe. olha as linhas abrindo"],
        default: [
            "vê se acha a ameaça",
            "sua vez. olha com carinho",
            "tem pegadinha",
            "preparando terreno",
            "esse é quieto, mas morde",
            "vai em frente",
        ],
    },
    you: {
        capture: {
            queen: ["errei a conta. feio", "ok, sem dama. sobra o orgulho e dois cavalos"],
            default: [
                "tá, {a}. mas olha o que vem agora",
                "isso eu não calculei",
                "bem achado, sério",
                "troquei {a} por iniciativa. é o que eu vou dizer",
            ],
        },
        check: {
            discovered: ["descoberta limpa. essa eu queria ter feito"],
            default: [
                "xeque bonito, sem futuro",
                "ok, saindo",
                "você também calcula, hein",
                "já esperava",
            ],
        },
        promotion: {
            queen: ["deixei passar. imperdoável", "ok, corrida de damas"],
            default: ["{a}? hm. procurando a armadilha"],
        },
        fork: ["tá, esse garfo foi bom. anotei"],
        pin: ["cravada em mim? procuro o contragolpe"],
        sacrifice: ["sacrifício? adoro. vou achar o furo"],
        brilliant: ["brilhante. de verdade. fiquei com inveja"],
        great: ["não vi essa. de verdade", "boa defesa. irritante", "ok, você é um perigo"],
        blunder: [
            "ah… isso tem um garfo, sabia?",
            "não era aí",
            "você viu o que eu vi? acho que não",
        ],
    },
    both: {
        castle: ["rocou pro lado que eu queria", "agora eu sei onde mirar"],
        trade: {
            queen: ["sem damas, a tática continua"],
            default: ["troca calculada. a que sobra é a minha melhor"],
        },
        enPassant: ["en passant tático, o mais raro"],
    },
    end: {
        win: {
            resign: ["abandonou antes do melhor lance"],
            default: [
                "tática resolve",
                "boa partida. revê o lance em que a peça ficou solta",
                "mais uma? você dá jogo",
            ],
        },
        lose: ["fui com sede demais", "mereceu. vou rever meu cálculo", "revanche. agora."],
        draw: {
            stalemate: ["afogado. a tática mais cruel que existe"],
            default: ["faltou um tempo. só um", "empate, mas foi divertido"],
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
