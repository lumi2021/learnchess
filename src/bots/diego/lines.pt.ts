import { match, otherwise, over, under, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: ["Che, vamos jogar ou vamos fazer contabilidade?", "Aviso: eu não conto peões."],
    opening: {
        default: {
            me: ["{opening}. Aperte o cinto."],
            you: ["{opening}? Tranquilo demais, vou temperar."],
        },
        gambit: {
            me: ["{opening}! Pega o peão, não seja tímido."],
            you: ["Um gambito seu? Agora somos amigos."],
        },
        defense: {
            me: ["{opening}. Defendo só o tempo de armar o ataque."],
            you: ["{opening}? Vai construir um muro? Eu trago a marreta."],
        },
    },
    thinking: {
        winning: ["Golaço chegando.", "Isso já é festa."],
        losing: ["Material é ilusão. Quase toda.", "Ainda tem jogo até o último minuto."],
        default: [
            "Onde está o seu rei? Ah, ali.",
            "Sacrificar ou sacrificar mais?",
            "Essa diagonal está me chamando.",
        ],
    },
    idle: {
        waiting: ["Ataca, não dorme.", "O mate esfria."],
        default: ["No meu clube, quem troca damas paga o café."],
    },
    me: {
        capture: match(
            when({ piece: "queen", by: "pawn" }, ["Um peão! Um humilde peão levou a dama!"]),
            when({ piece: ["rook", "queen"], clock: under(20_000) }, ["Sem tempo para comemorar! Joga, joga!"]),
            when({ piece: "queen", material: over(500) }, ["Agora é só festa. Nem sei perder essa."]),
            when({ piece: "queen" }, ["La dama! Que noite."]),
            when({ when: (f) => f.plies < 16 }, ["Mal começou e já estou levando {a}!"]),
            otherwise(["{a} é meu, por enquanto.", "Até eu aceito presente."]),
        ),
        check: match(
            when({ piece: ["rook", "queen"] }, ["Jaque, e ainda levo {a}!"]),
            when({ by: "pawn" }, ["Xeque de peão. Isso é humilhante, né?"]),
            otherwise(["Jaque!", "Xeque, e tem mais de onde veio."]),
        ),
        fork: ["Dois de uma vez, como um bom drible."],
        sacrifice: ["Toma, é seu. O ataque é meu."],
        default: ["Pimenta.", "Mais um no ataque.", "Olha que bonito."],
    },
    you: {
        capture: {
            queen: ["Não! Ela não! Agora é drama."],
            default: ["Peça a mais, peça a menos.", "Bem, {a} estava atrapalhando mesmo."],
        },
        check: ["Meu rei gosta de passear."],
        great: ["Uh! Esse eu aplaudo."],
        blunder: ["Ay, ay, ay. Isso não se faz com você mesmo."],
    },
    both: {
        castle: ["Roque. Está ficando sério, ou chato."],
        trade: {
            queen: ["Sem damas? Que triste."],
            default: ["Trocas, trocas… eu queria fogo."],
        },
    },
    end: {
        win: ["Gol! Obrigado pelo jogo."],
        lose: ["Me pegou. Revanche, sempre revanche."],
        draw: ["Empate com esse fogo todo? Injusto."],
    },
};
