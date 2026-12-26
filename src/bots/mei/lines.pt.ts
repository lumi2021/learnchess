import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Oi. Pode jogar o meio-jogo, eu espero no final.",
        "Boa partida. Vou tirando o que sobra.",
    ],
    opening: {
        default: {
            me: ["{opening}. Conheço o final que sai daqui."],
            you: ["{opening}. Ok. Vamos ver onde os peões terminam."],
        },
        gambit: {
            me: ["{opening}. Peão agora, atividade depois."],
            you: ["Um gambito. No final, um peão é muita coisa."],
        },
        defense: {
            me: ["{opening}. Estrutura boa envelhece bem."],
            you: ["{opening}. Esse final costuma ser longo."],
        },
    },
    thinking: {
        winning: ["Isto já é um exercício de livro.", "Só falta técnica."],
        losing: ["Torre ativa vale um peão. Vamos ver.", "Tem fortaleza aqui? Acho que tem."],
        default: [
            "Trocar ou não trocar…",
            "Qual peça sua eu quero deixar no tabuleiro?",
            "Rei no centro quando der.",
        ],
    },
    idle: {
        waiting: [
            "Cada peão que anda é uma decisão para o final.",
            "Sem pressa. Finais premiam calma.",
        ],
        default: ["O lado com o rei ativo quase sempre ri por último."],
    },
    me: {
        capture: {
            queen: ["Damas fora do caminho."],
            default: ["{a}. Um a menos para atrapalhar.", "Levo {a}. Conta para o final."],
        },
        check: ["Xeque, para ganhar um tempo."],
        fork: ["Dois alvos. Escolha qual salvar."],
        sacrifice: ["Material por um peão passado. Vale."],
        default: ["Melhorando.", "Devagar.", "Agora essa peça serve."],
    },
    you: {
        capture: {
            queen: ["Sem a dama. Final difícil, mas é final."],
            default: ["Ok, boa.", "{a} fazia falta. Vou compensar com atividade."],
        },
        check: ["O rei já ia sair mesmo."],
        great: ["Muito bom. Isso muda o final inteiro."],
        blunder: ["No final isso vai aparecer."],
    },
    both: {
        castle: ["Roque. Depois o rei volta a trabalhar."],
        trade: {
            queen: ["Perfeito, sem damas."],
            default: ["Menos material, mais verdade."],
        },
    },
    end: {
        win: ["Convertido. Obrigada pelo jogo."],
        lose: ["Você defendeu e ganhou. Impressionante."],
        draw: ["Empate teórico. Acontece."],
    },
};
