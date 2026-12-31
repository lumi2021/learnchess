import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: ["Olá. Tenho um plano. É sempre o mesmo.", "Vamos começar. Passo um de doze."],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Um peão, com retorno calculado."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito. Isso não estava na especificação."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Estrutura que aguenta carga."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Sólido. Vamos ver as fundações."]),
            when({ who: "bot" }, ["{opening}. Conforme o projeto."]),
            when({ who: "player" }, ["{opening}. Anotado. Meu plano não muda."]),
        ),
        thinking: [
            "Passo dois: repetir o passo um.",
            "A montagem segue o manual.",
        ],
        idle: [
            "A estrutura não depende do que você faz. Quase.",
        ],
        waiting: [
            "Sem pressa. O cronograma tem folga.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Detectei uma peça sua sem suporte. Falha de projeto."]),
            any([
                "Fundação pronta. Agora os andares.",
            ]),
        ),
        idle: [
            "Risco calculado ainda é risco. Recuso.",
        ],
        waiting: [
            "Revise as cargas antes de mover.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Excedente de material registrado. Simplificar."]),
            any([
                "Fase de acabamento.",
            ]),
        ),
        idle: [
            "Poucas peças. Poucas variáveis. Ótimo.",
        ],
        waiting: [
            "Inspecione cada casa. Eu aguardo.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Sequência final localizada. Executando.",
            ]),
            when({ mating: "player" }, [
                "Alerta estrutural no meu rei.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Margem de segurança confortável.", "Agora é só simplificar."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Houve uma falha de projeto.", "Revisando o plano. Contrariada."]),
            byDefault([
                "Primeiro a estrutura.",
                "Se trocarmos, sobra menos para dar errado.",
                "Verificando cada defensor.",
            ]),
        ),
        idle: ["Gosto de posições com manual."],
        waiting: ["Leve o tempo necessário. Eu levaria.", "Medir duas vezes, mover uma."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Conforme o plano.", "Desenvolvimento concluído.", "Nada de surpresas."]),
            when({ who: "player", quality: "great" }, ["Muito preciso. Parabéns."]),
            when({ who: "player", quality: "blunder" }, ["Acho que isso não passou na revisão."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["Dama removida. Risco reduzido."]),
            when({ who: "bot" }, ["Recolho {a}.", "{a}, menos uma variável."]),
            when({ who: "player", captured: "queen" }, ["Isso não estava no cronograma."]),
            when({ who: "player" }, ["Perda registrada.", "{a} não era essencial. Era um pouco."]),
        ),
        check: match(
            when({ who: "bot" }, ["Xeque. Só porque é útil."]),
            when({ who: "player" }, ["Xeque recebido. Protocolo de rei."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Duas peças, um lance. Eficiente."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Sacrifício calculado. Três vezes."]),
        ),
        castle: ["Roque: item obrigatório."],
        badFork: match(
            when({ who: "player" }, ["Garfo sem verificação de segurança."]),
            byDefault(["Erro de procedimento: garfo não verificado."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Um xeque desnecessário. Com custo."]),
            byDefault(["Xeque não planejado. Anotado."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Damas fora. Agora o meu tipo de jogo."]),
            byDefault(["Uma troca. Ótimo."]),
        ),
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
    win: ["Projeto entregue no prazo."],
    resign: ["Projeto entregue no prazo."],
    lose: ["Seu projeto foi melhor. Vou estudá-lo."],
    draw: ["Empate. Nada desabou."],
};
