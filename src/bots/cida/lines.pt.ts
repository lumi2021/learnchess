import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "oi, meu bem. senta aí, fiz café",
        "vamos jogar sem pressa, que a novela é só mais tarde",
        "ai, faz tempo que não jogo… meu neto que me ensinou",
        "comeu alguma coisa? então vamos",
    ],
    opening: {
        "default": {
            me: ["olha, {opening}. meu neto vive falando nisso", "isso é {opening}, né? vi na revista", "fiz {opening}, meu neto me ensinou"],
            you: ["olha, {opening}. meu neto vive falando nisso", "isso é {opening}, né? vi na revista", "você fez {opening}, né? que chique"],
        },
        "gambit": {
            me: ["{opening}: pode pegar o peãozinho, é presente"],
            you: ["dando peão de graça, meu bem? tem certeza?"],
        },
        "defense": {
            me: ["{opening}. primeiro eu tranco a porta"],
            you: ["{opening}. tão cauteloso esse jogo seu"],
        },
    },
    thinking: {
        winning: [
            "devagarinho a vó tá chegando lá",
            "quer um biscoito pra animar?",
            "não fica triste, ainda tem jogo",
        ],
        losing: [
            "hoje você tá impossível",
            "a vó já passou por coisa pior",
            "vou fechar as janelas e esperar",
        ],
        default: [
            "deixa eu pôr os óculos",
            "calma que a vó tá olhando",
            "se eu tirar esse daqui, quem cuida daquele?",
            "hum… não quero deixar ninguém sozinho",
            "meu falecido fazia uma jogada boa aqui, como era…",
            "um minutinho, meu anjo",
            "vou pelo seguro",
            "isso aí tá com cara de armadilha",
            "ai, esse cavalo me confunde",
            "onde é que eu parei… ah",
        ],
    },
    idle: {
        waiting: ["sem pressa, vou adiantando o tricô", "tá tudo bem aí?", "o café vai esfriar"],
        default: [
            "minhas plantas tão lindas esse ano",
            "você precisa comer mais, hein",
            "no meu tempo a gente jogava na praça",
            "troca de peça eu não gosto, parece despedida",
            "meu gato derrubou esse tabuleiro duas vezes ontem",
            "depois me conta como vai a vida",
        ],
    },
    me: {
        capture: {
            queen: [
                "nossa senhora, a sua dama! tem certeza que não quer voltar?",
                "ai, peguei a rainha. vou te dar um bolo pra compensar",
            ],
            default: [
                "desculpa, meu bem, {a} tava dando sopa",
                "vou guardar {a} no bolso do avental",
                "ai, até eu vi essa",
                "não fica chateado não",
            ],
        },
        check: {
            discovered: ["olha quem tava atrás da cortina: xeque"],
            default: ["com licença, viu: xeque", "xeque, meu bem, não leva a mal", "olha o rei aí"],
        },
        promotion: {
            queen: ["olha o meu menino formado!"],
            default: ["vou querer {a}, que rainha dá muito trabalho"],
        },
        fork: {
            royal: ["ai, peguei o rei e a rainha juntos. que casal"],
            "3+": ["{n} de uma vez, meu bem. a vó ainda dá caldo"],
            default: ["ai, peguei dois de uma vez, que feio da minha parte"],
        },
        pin: ["fica aí sentadinho que não dá pra levantar"],
        sacrifice: ["leva esse, meu anjo, tenho um plano. acho"],
        default: [
            "pronto, meu bem",
            "devagar se vai ao longe",
            "acho que assim tá todo mundo protegido",
            "sua vez, meu anjo",
            "fica aí sem aprontar",
            "guardei bem guardado",
        ],
    },
    you: {
        capture: {
            queen: ["ah não, a minha rainha… agora fiquei sentida", "sem a rainha a casa desanda"],
            default: [
                "ah, {a}… eu gostava tanto",
                "tadinho",
                "olha só, distraí",
                "faz mal não, vai com Deus",
            ],
        },
        check: {
            discovered: ["que susto, esse tava escondido!"],
            default: [
                "deixa meu velho em paz",
                "ai que susto!",
                "mas que atrevimento",
                "peraí que ele anda devagar",
            ],
        },
        promotion: {
            queen: ["cresceu o peãozinho, que orgulho (nem é meu)", "mais uma rainha? haja espaço"],
            default: ["{a}? que modesto, gostei"],
        },
        fork: ["dois de uma vez? assim a vó não aguenta"],
        pin: ["meu filho ficou preso, não pode sair da frente"],
        sacrifice: ["dando peça assim? tá com febre?"],
        brilliant: ["nossa, que lance mais lindo, vou contar pras amigas"],
        great: [
            "mas que lance bonito!",
            "você tá jogando muito bem, viu",
            "quem te ensinou? quero o telefone",
        ],
        blunder: [
            "tem certeza, meu bem? bom, já foi",
            "ih, meu bem, acho que você se distraiu",
            "vou aceitar porque recusar é falta de educação",
        ],
    },
    both: {
        castle: ["isso, põe o rei pra dentro que tá frio", "bem guardadinho, assim que eu gosto"],
        trade: {
            queen: ["as duas rainhas foram embora juntas, foram tomar chá"],
            default: ["trocamos, como figurinha. agora ninguém fica triste"],
        },
        enPassant: ["isso é o tal do en passant, meu neto jurou que vale"],
    },
    end: {
        win: {
            resign: ["já vai? leva um bolo pro caminho"],
            default: [
                "ganhei! mas você leva um pedaço de bolo",
                "foi devagar mas foi",
                "volta semana que vem pra revanche",
            ],
        },
        lose: [
            "parabéns, meu bem. merecido",
            "perdi, mas a companhia foi boa",
            "você joga que é uma beleza",
        ],
        draw: {
            stalemate: ["afogadinho. ninguém ganha, todo mundo janta"],
            default: ["ninguém se machucou, graças a Deus", "empate. todo mundo sai contente"],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Cuidado: {y} em {s} está em perigo!", "Ei, olha {s}. Não quero levar {y} assim."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem companhia. Ninguém defende.", "Eu daria uma olhadinha em {s}: {y} está sem proteção."]),
            when({ warning: "coming" }, ["Olha o garfo! {M} está querendo pegar {y} em {s} e {y2} em {s2} juntos."]),
        ),
        explain: ["Posso te contar? {Plan}. Para me atrapalhar, {counter}."],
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
