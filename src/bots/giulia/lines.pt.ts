import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Ciao! Primeiro você senta, depois a gente joga.",
            "Fiz um café. Pode começar quando quiser.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Peguei emprestado um peão. Não, dei. Dei um peão."]),
            when({ openingKind: "gambit", who: "player" }, ["Me dando peão? Você come pouco, é isso."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Porta trancada, janela fechada."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Cuidadoso. Gosto disso num jovem."]),
            when({ who: "bot" }, ["{opening}. Como meu marido jogava."]),
            when({ who: "player" }, ["{opening}? Que moderno.", "Ah, {opening}. Essa eu já vi na televisão."]),
        ),
        thinking: [
            "Primeiro o bispo olha para f7, como o meu marido ensinou.",
            "Devagar, a gente está só pondo a mesa.",
        ],
        idle: [
            "Toda boa partida começa como um bom molho: sem pressa.",
        ],
        waiting: [
            "Quer um cannoli enquanto escolhe?",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Caro, você esqueceu uma peça. Eu conheço isso."]),
            any([
                "Agora o molho começa a ferver.",
            ]),
        ),
        idle: [
            "Cadê meus óculos? Ah, na minha cabeça.",
        ],
        waiting: [
            "Pensa, pensa. Ninguém vai embora antes da sobremesa.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Guardei mais peças que você. Coisa de dona de casa."]),
            any([
                "Sobrou pouca gente na mesa.",
            ]),
        ),
        idle: [
            "No final o rei levanta da poltrona.",
        ],
        waiting: [
            "Mangia alguma coisa, está pensando muito.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Ai, que pena. Acabou o jantar.",
            ]),
            when({ mating: "player" }, [
                "Mamma mia, meu rei!",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Está indo bem demais, vou até fazer um bolo.",
                "Se quiser desistir, tem lanche na cozinha.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Mamma mia.", "Já criei quatro filhos, não vou desistir por causa disso."]),
            byDefault([
                "Primeiro o rei dormindo, depois o resto.",
                "Onde foi que eu pus o meu cavalo?",
                "Um momentinho…",
            ]),
        ),
        idle: ["Na minha cidade se joga na praça até escurecer."],
        waiting: ["Come alguma coisa enquanto pensa.", "Sem pressa, o molho demora mais que isso."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Pronto.", "Sua vez, querido.", "Devagarinho se chega."]),
            when({ who: "player", quality: "great" }, ["Que lance bonito. Puxou a quem?"]),
            when({ who: "player", quality: "blunder" }, ["Ih, querido. Tem certeza de que comeu hoje?"]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A rainha! Vai para o aparador."]),
            when({ who: "bot" }, ["Vou guardar {a} para você não perder.", "Com licença, {a}."]),
            when({ who: "player", captured: "queen" }, ["Minha rainha! E justo hoje."]),
            when({ who: "player" }, ["Pode ficar, eu tinha duas. Não tinha?", "Ai, {a}…"]),
        ),
        check: match(
            when({ who: "bot" }, ["Xeque, meu bem."]),
            when({ who: "player" }, ["Xeque na vovó? Que coragem."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Olha só, pus a mesa para dois."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Dei de presente. Ou esqueci ali. Você nunca vai saber."]),
        ),
        castle: ["Roque. Rei na cama, com cobertor."],
        badFork: match(
            when({ who: "player" }, ["Dois de uma vez, querido? Assim cai tudo."]),
            byDefault(["Fui servir dois pratos e caiu a travessa."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Que visita apressada. Deixou até a peça."]),
            byDefault(["Bati na porta e esqueci a bolsa lá."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["As duas rainhas foram conversar lá fora."]),
            byDefault(["Uma para você, uma para mim."]),
        ),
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
    win: ["Ganhei! Agora come."],
    resign: ["Ganhei! Agora come."],
    lose: ["Muito bem! Vou contar para a vizinha."],
    draw: ["Empate. Ninguém chora, todo mundo janta."],
};
