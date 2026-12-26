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
};
