import { match, when } from "../match";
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
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Cuidado: {y} em {s} está em perigo!", "Ei, olha {s}. Não quero levar {y} assim."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem companhia. Ninguém defende.", "Eu daria uma olhadinha em {s}: {y} está sem proteção."]),
            when({ warning: "coming" }, ["Olha o garfo! {M} está querendo pegar {y} em {s} e {y2} em {s2} juntos."]),
        ),
        explain: ["Posso te contar? {Plan}. Para me atrapalhar, {counter}."],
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
