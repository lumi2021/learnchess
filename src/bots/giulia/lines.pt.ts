import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Ciao! Primeiro você senta, depois a gente joga.",
        "Fiz um café. Pode começar quando quiser.",
    ],
    opening: {
        default: {
            me: ["{opening}. Como meu marido jogava."],
            you: ["{opening}? Que moderno.", "Ah, {opening}. Essa eu já vi na televisão."],
        },
        gambit: {
            me: ["{opening}. Peguei emprestado um peão. Não, dei. Dei um peão."],
            you: ["Me dando peão? Você come pouco, é isso."],
        },
        defense: {
            me: ["{opening}. Porta trancada, janela fechada."],
            you: ["{opening}. Cuidadoso. Gosto disso num jovem."],
        },
    },
    thinking: {
        winning: [
            "Está indo bem demais, vou até fazer um bolo.",
            "Se quiser desistir, tem lanche na cozinha.",
        ],
        losing: ["Mamma mia.", "Já criei quatro filhos, não vou desistir por causa disso."],
        default: [
            "Primeiro o rei dormindo, depois o resto.",
            "Onde foi que eu pus o meu cavalo?",
            "Um momentinho…",
        ],
    },
    idle: {
        waiting: ["Come alguma coisa enquanto pensa.", "Sem pressa, o molho demora mais que isso."],
        default: ["Na minha cidade se joga na praça até escurecer."],
    },
    me: {
        capture: {
            queen: ["A rainha! Vai para o aparador."],
            default: ["Vou guardar {a} para você não perder.", "Com licença, {a}."],
        },
        check: ["Xeque, meu bem."],
        fork: ["Olha só, pus a mesa para dois."],
        sacrifice: ["Dei de presente. Ou esqueci ali. Você nunca vai saber."],
        default: ["Pronto.", "Sua vez, querido.", "Devagarinho se chega."],
    },
    you: {
        capture: {
            queen: ["Minha rainha! E justo hoje."],
            default: ["Pode ficar, eu tinha duas. Não tinha?", "Ai, {a}…"],
        },
        check: ["Xeque na vovó? Que coragem."],
        great: ["Que lance bonito. Puxou a quem?"],
        blunder: ["Ih, querido. Tem certeza de que comeu hoje?"],
    },
    both: {
        castle: ["Roque. Rei na cama, com cobertor."],
        trade: {
            queen: ["As duas rainhas foram conversar lá fora."],
            default: ["Uma para você, uma para mim."],
        },
    },
    end: {
        win: ["Ganhei! Agora come."],
        lose: ["Muito bem! Vou contar para a vizinha."],
        draw: ["Empate. Ninguém chora, todo mundo janta."],
    },
};
