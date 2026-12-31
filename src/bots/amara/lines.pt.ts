import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: ["Boa tarde. A palavra é sua.", "Vamos aos fatos."],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Ofereço um acordo: um peão pela pressão."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito. Prova espontânea, aceito examinar."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Minha defesa é preliminar."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Cautela. Não vai bastar descansar."]),
            when({ who: "bot" }, ["{opening}. Registrado nos autos."]),
            when({ who: "player" }, ["{opening}. Vejamos se a tese se sustenta."]),
        ),
        thinking: [
            "Abrimos a sessão. Escolha as palavras com cuidado.",
            "Primeiras peças, primeiros argumentos.",
        ],
        idle: [
            "Toda abertura é uma declaração inicial. A sua está registrada.",
        ],
        waiting: [
            "Consultando os autos? Fique à vontade.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Há uma peça sua sem defesa. A acusação agradece."]),
            any([
                "Agora começa o interrogatório.",
            ]),
        ),
        idle: [
            "Pressão não é pressa. É método.",
        ],
        waiting: [
            "Responda à pergunta. Qual é o lance?",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Tenho o material e o tempo. O caso é meu."]),
            any([
                "Alegações finais. Cada peão é uma prova.",
            ]),
        ),
        idle: [
            "No final, não há recurso para peão perdido.",
        ],
        waiting: [
            "O tribunal aguarda.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Tenho o veredito. Falta só ler.",
            ]),
            when({ mating: "player" }, [
                "Objeção. Preciso reexaminar isso.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Caso quase encerrado.", "Cada casa sua agora é uma concessão."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Vou recorrer.", "Ainda não houve sentença."]),
            byDefault([
                "Qual é o seu plano? Vou indeferir.",
                "Minha pior peça pede a palavra.",
                "Sem pressa: quem tem a pressão espera.",
            ]),
        ),
        idle: ["Uma pequena vantagem, bem argumentada, basta."],
        waiting: ["O silêncio não conta a seu favor.", "Pode pensar. O prazo é seu."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Objeção.", "Menos uma casa para você.", "Com calma se condena."]),
            when({ who: "player", quality: "great" }, ["Argumento excelente. Sem réplica imediata."]),
            when({ who: "player", quality: "blunder" }, ["Isso foi uma confissão."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A dama. Testemunha principal dispensada."]),
            when({ who: "bot" }, ["{A} vai para os autos como prova.", "Fico com {a}. Sem objeções?"]),
            when({ who: "player", captured: "queen" }, ["Perdi a dama. Peço um recesso."]),
            when({ who: "player" }, ["Ponto para a outra parte.", "{a} não mudará a sentença. Espero."]),
        ),
        check: match(
            when({ who: "bot" }, ["Xeque. Responda à pergunta."]),
            when({ who: "player" }, ["O rei comparece."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Duas acusações de uma vez."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Abro mão do material, não da causa."]),
        ),
        castle: ["Rei sob custódia protetora."],
        badFork: match(
            when({ who: "player" }, ["Seu garfo não se sustenta. Indeferido."]),
            byDefault(["Garfo sem sustentação. Retiro o argumento."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Um xeque sem provas. Indeferido."]),
            byDefault(["Xeque precipitado. Que não conste nos autos."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Sem as damas, decidem os detalhes."]),
            byDefault(["Uma troca que me interessa."]),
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
    win: ["Sentença proferida. Foi um bom debate."],
    resign: ["Sentença proferida. Foi um bom debate."],
    lose: ["Você venceu a causa. Com mérito."],
    draw: ["Empate: acordo entre as partes."],
};
