import { match, when } from "../match";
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
