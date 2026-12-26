import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Olá. Boa partida.",
        "Quando quiser.",
        "Vamos devagar. Gosto de entender a posição.",
        "Bom te ver. Que seja um jogo interessante.",
    ],
    opening: {
        "default": {
            me: ["{opening}. Tenho boas lembranças disso.", "{opening}, então. Há muitos planos aqui.", "Escolhi {opening}. Gosto do que ela pede."],
            you: ["{opening}. Tenho boas lembranças disso.", "{opening}, então. Há muitos planos aqui.", "Então você trouxe {opening}. Com prazer."],
        },
        "gambit": {
            me: ["{opening}. Um peão em troca de tempo. Parece justo."],
            you: ["Você sacrifica um peão cedo. Vamos ver o que ele compra."],
        },
        "defense": {
            me: ["{opening}. Começo por não ter fraquezas."],
            you: ["{opening}. Você quer uma estrutura firme."],
        },
    },
    thinking: {
        winning: [
            "Agora, sem pressa nenhuma.",
            "A vantagem precisa ser cuidada.",
            "Vou simplificar.",
        ],
        losing: ["Ainda há recursos.", "Defender também é jogar.", "Vou esperar uma chance."],
        default: [
            "Um momento.",
            "Qual é a pior peça que eu tenho?",
            "O que você quer fazer? Primeiro isso.",
            "Sem pressa para abrir a posição.",
            "A casa fraca é aquela ali.",
            "Melhorar, depois atacar.",
            "Há dois bons lances. Difícil.",
            "Se nada é urgente, respiro.",
            "Interessante escolha a sua.",
            "Peça por peça.",
        ],
    },
    idle: {
        waiting: ["Fique à vontade.", "Uma decisão difícil, eu sei.", "O chá ainda está quente."],
        default: [
            "Um bom cavalo vale por uma tarde inteira.",
            "Aprendi xadrez com meu avô, na varanda.",
            "Nem todo lance precisa de uma ameaça.",
            "Gosto quando chove e a partida é longa.",
            "O peão não volta. Pense duas vezes.",
            "Silêncio faz bem ao cálculo.",
        ],
    },
    me: {
        capture: {
            queen: ["A dama. Imagino que doeu.", "Isso muda bastante as coisas."],
            default: [
                "Aceito {a}.",
                "Uma pequena vantagem.",
                "Obrigado {por}.",
                "A posição permitiu.",
            ],
        },
        check: {
            discovered: ["A linha se abriu."],
            default: ["Xeque.", "Xeque. Calma.", "O rei primeiro."],
        },
        promotion: {
            queen: ["O peão chegou."],
            default: ["{A}. A peça certa para este momento."],
        },
        fork: {
            royal: ["Rei e dama. Não há o que discutir."],
            "3+": ["{n} peças, um só lance."],
            default: ["Duas peças, uma resposta."],
        },
        pin: ["Essa peça vai ficar onde está."],
        sacrifice: ["Entrego material em troca de tempo."],
        default: [
            "Sua vez.",
            "Um pouco melhor assim.",
            "Sem novidades.",
            "Vamos ver.",
            "Mantendo a tensão.",
            "Isso basta por ora.",
        ],
    },
    you: {
        capture: {
            queen: ["Um erro sério. Preciso aceitar.", "Sem dama, resta a disciplina."],
            default: [
                "Entendo.",
                "Você viu antes de mim.",
                "{A} se foi. Sigo jogando.",
                "Bem executado.",
            ],
        },
        check: {
            discovered: ["Bem escondido."],
            default: [
                "Previsto.",
                "Tudo bem.",
                "O rei está melhor do que parece.",
                "Um passo ao lado.",
            ],
        },
        promotion: {
            queen: ["Conduziu bem esse peão.", "Eu subestimei esse peão."],
            default: ["{a}. Uma escolha que pede atenção."],
        },
        fork: ["Um garfo. Eu não respeitei aquela casa."],
        pin: ["Estou preso, por enquanto."],
        sacrifice: ["Um sacrifício. Vou examinar com calma."],
        brilliant: ["Belo. Não há outra palavra."],
        great: ["Muito preciso.", "Respeito esse lance.", "Você calculou bem."],
        blunder: [
            "Acho que você não queria isso.",
            "Essa casa não estava disponível.",
            "Acontece. Respire.",
        ],
    },
    both: {
        castle: ["Sensato.", "Agora podemos pensar no centro."],
        trade: {
            queen: ["As damas saem. O jogo respira."],
            default: ["Uma troca justa."],
        },
        enPassant: ["En passant. A regra mais discreta."],
    },
    end: {
        win: {
            resign: ["Obrigado por esta partida."],
            default: [
                "Obrigado pela partida.",
                "Foi decidido nos detalhes.",
                "Jogue de novo quando quiser.",
            ],
        },
        lose: [
            "Você jogou melhor. Parabéns.",
            "Uma boa derrota. Vou estudar.",
            "Merecida vitória.",
        ],
        draw: {
            stalemate: ["Afogamento. O equilíbrio encontra um jeito."],
            default: ["Equilíbrio até o fim.", "Um resultado justo."],
        },
    },
};
