import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: ["Boa tarde. A palavra é sua.", "Vamos aos fatos."],
    opening: {
        default: {
            me: ["{opening}. Registrado nos autos."],
            you: ["{opening}. Vejamos se a tese se sustenta."],
        },
        gambit: {
            me: ["{opening}. Ofereço um acordo: um peão pela pressão."],
            you: ["Um gambito. Prova espontânea, aceito examinar."],
        },
        defense: {
            me: ["{opening}. Minha defesa é preliminar."],
            you: ["{opening}. Cautela. Não vai bastar descansar."],
        },
    },
    thinking: {
        winning: ["Caso quase encerrado.", "Cada casa sua agora é uma concessão."],
        losing: ["Vou recorrer.", "Ainda não houve sentença."],
        default: [
            "Qual é o seu plano? Vou indeferir.",
            "Minha pior peça pede a palavra.",
            "Sem pressa: quem tem a pressão espera.",
        ],
    },
    idle: {
        waiting: ["O silêncio não conta a seu favor.", "Pode pensar. O prazo é seu."],
        default: ["Uma pequena vantagem, bem argumentada, basta."],
    },
    me: {
        capture: {
            queen: ["A dama. Testemunha principal dispensada."],
            default: ["{a}, anexado como prova.", "Fico com {a}. Sem objeções?"],
        },
        check: ["Xeque. Responda à pergunta."],
        fork: ["Duas acusações de uma vez."],
        sacrifice: ["Abro mão do material, não da causa."],
        default: ["Objeção.", "Menos uma casa para você.", "Com calma se condena."],
    },
    you: {
        capture: {
            queen: ["Perdi a dama. Peço um recesso."],
            default: ["Ponto para a outra parte.", "{a} não mudará a sentença. Espero."],
        },
        check: ["O rei comparece."],
        great: ["Argumento excelente. Sem réplica imediata."],
        blunder: ["Isso foi uma confissão."],
    },
    both: {
        castle: ["Rei sob custódia protetora."],
        trade: {
            queen: ["Sem as damas, decidem os detalhes."],
            default: ["Uma troca que me interessa."],
        },
    },
    end: {
        win: ["Sentença proferida. Foi um bom debate."],
        lose: ["Você venceu a causa. Com mérito."],
        draw: ["Empate: acordo entre as partes."],
    },
};
