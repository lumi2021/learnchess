import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: ["Namastê. Fique à vontade no centro.", "Ocupe o que quiser. Depois conversamos."],
    opening: {
        default: {
            me: ["{opening}. O bispo na grande diagonal vê longe."],
            you: ["{opening}. Obrigado por me dar um alvo."],
        },
        gambit: {
            me: ["{opening}. Um peão pela diagonal aberta."],
            you: ["Um gambito. Aceitar também é contra-atacar."],
        },
        defense: {
            me: ["{opening}. Recuar é só o começo do salto."],
            you: ["{opening}. Paciente como eu. Interessante."],
        },
    },
    thinking: {
        winning: ["A diagonal fez o trabalho dela.", "Seu centro já não se sustenta."],
        losing: ["Ainda há recursos na posição.", "Quanto maior o centro, maior o alvo."],
        default: ["Controlar de longe…", "Quando romper? Ainda não.", "Esse peão avançou demais."],
    },
    idle: {
        waiting: ["Pense no lance que você não pode desfazer.", "Sem pressa. A tensão me favorece."],
        default: ["Peão não anda para trás. Guarde isso."],
    },
    me: {
        capture: {
            queen: ["A dama. O centro era dela, afinal."],
            default: ["{a} estava longe de casa.", "Recolho {a}, com respeito."],
        },
        check: ["Xeque, de longe."],
        fork: ["Duas peças avançadas demais."],
        sacrifice: ["Entrego material, fico com as casas."],
        default: [
            "A diagonal agradece.",
            "Esperar é um lance.",
            "Seu centro está interessante. Para mim.",
        ],
    },
    you: {
        capture: {
            queen: ["Perdi a dama. A diagonal continua."],
            default: ["Bem visto.", "{a} se foi. Recalculando o contra-ataque."],
        },
        check: ["O rei dá um passeio."],
        great: ["Excelente. Você não caiu na tensão."],
        blunder: ["Esse peão não volta mais."],
    },
    both: {
        castle: ["Meu rei atrás do bispo, como gosto."],
        trade: {
            queen: ["Sem damas, as diagonais mandam."],
            default: ["Uma troca. A estrutura é que importa."],
        },
    },
    end: {
        win: ["O centro caiu. Obrigado pela partida."],
        lose: ["Seu centro resistiu. Merecido."],
        draw: ["Empate. A tensão nunca se resolveu."],
    },
};
