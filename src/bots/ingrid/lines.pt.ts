import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: ["Olá. Tenho um plano. É sempre o mesmo.", "Vamos começar. Passo um de doze."],
    opening: {
        default: {
            me: ["{opening}. Conforme o projeto."],
            you: ["{opening}. Anotado. Meu plano não muda."],
        },
        gambit: {
            me: ["{opening}. Um peão, com retorno calculado."],
            you: ["Um gambito. Isso não estava na especificação."],
        },
        defense: {
            me: ["{opening}. Estrutura que aguenta carga."],
            you: ["{opening}. Sólido. Vamos ver as fundações."],
        },
    },
    thinking: {
        winning: ["Margem de segurança confortável.", "Agora é só simplificar."],
        losing: ["Houve uma falha de projeto.", "Revisando o plano. Contrariada."],
        default: [
            "Primeiro a estrutura.",
            "Se trocarmos, sobra menos para dar errado.",
            "Verificando cada defensor.",
        ],
    },
    idle: {
        waiting: ["Leve o tempo necessário. Eu levaria.", "Medir duas vezes, mover uma."],
        default: ["Gosto de posições com manual."],
    },
    me: {
        capture: {
            queen: ["Dama removida. Risco reduzido."],
            default: ["Recolho {a}.", "{a}, menos uma variável."],
        },
        check: ["Xeque. Só porque é útil."],
        fork: ["Duas peças, um lance. Eficiente."],
        sacrifice: ["Sacrifício calculado. Três vezes."],
        default: ["Conforme o plano.", "Desenvolvimento concluído.", "Nada de surpresas."],
    },
    you: {
        capture: {
            queen: ["Isso não estava no cronograma."],
            default: ["Perda registrada.", "{a} não era essencial. Era um pouco."],
        },
        check: ["Xeque recebido. Protocolo de rei."],
        great: ["Muito preciso. Parabéns."],
        blunder: ["Acho que isso não passou na revisão."],
    },
    both: {
        castle: ["Roque: item obrigatório."],
        trade: {
            queen: ["Damas fora. Agora o meu tipo de jogo."],
            default: ["Uma troca. Ótimo."],
        },
    },
    end: {
        win: ["Projeto entregue no prazo."],
        lose: ["Seu projeto foi melhor. Vou estudá-lo."],
        draw: ["Empate. Nada desabou."],
    },
};
