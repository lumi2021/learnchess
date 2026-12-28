import { match, when } from "../match";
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
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Há um ataque contra {y} em {s}."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem defesa."]),
            when({ warning: "coming" }, ["Existe um garfo possível em {y} ({s}) e {y2} ({s2})."]),
        ),
        explain: ["{Plan}. A resposta: {counter}."],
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
