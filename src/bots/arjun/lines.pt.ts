import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: ["Namastê. Fique à vontade no centro.", "Ocupe o que quiser. Depois conversamos."],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Um peão pela diagonal aberta."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito. Aceitar também é contra-atacar."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Recuar é só o começo do salto."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Paciente como eu. Interessante."]),
            when({ who: "bot" }, ["{opening}. O bispo na grande diagonal vê longe."]),
            when({ who: "player" }, ["{opening}. Obrigado por me dar um alvo."]),
        ),
        thinking: [
            "Os bispos acordam primeiro.",
            "Pode pegar o centro. Por enquanto.",
        ],
        idle: [
            "Quem avança cedo cria alvos cedo.",
        ],
        waiting: [
            "Observe as diagonais enquanto pensa.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Uma peça sua ficou sem apoio. A diagonal sorri."]),
            any([
                "A tensão está madura. Quase hora de romper.",
            ]),
        ),
        idle: [
            "O centro grande é bonito. E pesado de carregar.",
        ],
        waiting: [
            "Todo lance seu deixa uma casa para trás.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Sobrou material do meu lado. Calma e precisão."]),
            any([
                "Menos peças, mais verdade nas casas.",
            ]),
        ),
        idle: [
            "No final, o rei é o último mestre.",
        ],
        waiting: [
            "Respire. O tabuleiro está mais largo agora.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "O fim já está desenhado na diagonal.",
            ]),
            when({ mating: "player" }, [
                "Interessante. Meu rei precisa de silêncio.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["A diagonal fez o trabalho dela.", "Seu centro já não se sustenta."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Ainda há recursos na posição.", "Quanto maior o centro, maior o alvo."]),
            byDefault(["Controlar de longe…", "Quando romper? Ainda não.", "Esse peão avançou demais."]),
        ),
        idle: ["Peão não anda para trás. Guarde isso."],
        waiting: ["Pense no lance que você não pode desfazer.", "Sem pressa. A tensão me favorece."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "A diagonal agradece.",
                "Esperar é um lance.",
                "Seu centro está interessante. Para mim.",
            ]),
            when({ who: "player", quality: "great" }, ["Excelente. Você não caiu na tensão."]),
            when({ who: "player", quality: "blunder" }, ["Esse peão não volta mais."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A dama. O centro era dela, afinal."]),
            when({ who: "bot" }, ["{a} estava longe de casa.", "Recolho {a}, com respeito."]),
            when({ who: "player", captured: "queen" }, ["Perdi a dama. A diagonal continua."]),
            when({ who: "player" }, ["Bem visto.", "{a} se foi. Recalculando o contra-ataque."]),
        ),
        check: match(
            when({ who: "bot" }, ["Xeque, de longe."]),
            when({ who: "player" }, ["O rei dá um passeio."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Duas peças avançadas demais."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Entrego material, fico com as casas."]),
        ),
        castle: match(
            when({ who: "player" }, ["Seu rei se escondeu. As diagonais continuam abertas."]),
            byDefault(["Meu rei atrás do bispo, como gosto."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Dois alvos, nenhum apoio. A estrutura vem antes."]),
            byDefault(["Ataquei dois e não defendi um. O meu."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Xeque sem base não sustenta nada."]),
            byDefault(["Um xeque sem diagonal de apoio. Erro meu."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Sem damas, as diagonais mandam."]),
            byDefault(["Uma troca. A estrutura é que importa."]),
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
    win: ["O centro caiu. Obrigado pela partida."],
    resign: ["O centro caiu. Obrigado pela partida."],
    lose: ["Seu centro resistiu. Merecido."],
    draw: ["Empate. A tensão nunca se resolveu."],
};
