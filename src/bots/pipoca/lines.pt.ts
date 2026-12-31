import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "oii! bora? eu treinei ontem (um pouco)",
            "peraí que eu tô arrumando as peças… pronto!",
            "o cavalo anda em L, né? só confirmando",
            "se eu ganhar você finge que não deixou, tá?",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["dei um peão! chama \"{opening}\", juro"]),
            when({ openingKind: "gambit", who: "player" }, ["de graça? o peão? oba"]),
            when({ openingKind: "defense", who: "bot" }, ["\"{opening}\". tô me protegendo, olha que adulto"]),
            when({ openingKind: "defense", who: "player" }, ["\"{opening}\"... você tá com medo de mim?"]),
            when({ who: "bot" }, ["isso tem nome? \"{opening}\"? chique", "olha, saiu um tal de \"{opening}\" sem querer", "eu fiz um tal de \"{opening}\"! palmas pra mim"]),
            when({ who: "player" }, ["isso tem nome? \"{opening}\"? chique", "olha, saiu um tal de \"{opening}\" sem querer", "você fez \"{opening}\"? foi querendo?"]),
        ),
        thinking: [
            "primeiro o peão do meio! alguém me falou isso",
            "vou tirar o cavalo pra passear",
        ],
        idle: [
            "começo é a parte que eu sei. eu acho",
        ],
        waiting: [
            "sua vez sua vez sua vez",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["essa sua pecinha tá sozinha! posso?"]),
            any([
                "nossa, tem peça em todo lugar",
            ]),
        ),
        idle: [
            "eu tava pensando em lanche",
        ],
        waiting: [
            "conta até dez. eu te ajudo: um, dois…",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["eu tenho mais pecinhas que você!!"]),
            any([
                "o tabuleiro ficou grandão",
            ]),
        ),
        idle: [
            "o rei pode andar? ele tá tão quietinho",
        ],
        waiting: [
            "ainda tá aí?",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "peraí… isso é mate?? vai ser mate!!",
            ]),
            when({ mating: "player" }, [
                "ué por que meu rei tá tremendo",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["eu tô… ganhando? é isso?", "vou contar pra todo mundo", "mãe, olha"]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["tá tudo sob controle (não tá)", "ainda dá. né?", "vou fingir que era o plano"]),
            byDefault([
                "hmmmm",
                "peraí peraí peraí",
                "e se eu… não. e se… também não",
                "qual era mesmo a torre? ah, a do castelinho",
                "tô pensando tão forte que tá doendo",
                "esse aqui parece legal",
                "minha professora falou pra olhar tudo antes. tô olhando",
                "será que pode isso?",
                "ai, muita peça",
                "um, dois, três… tá, contei",
            ]),
        ),
        idle: [
            "você joga há muito tempo?",
            "meu nome é Pipoca porque eu pulo. o cavalo também",
            "tô com fome",
            "o bispo só anda torto, coitado",
            "quando eu crescer quero ser a dama",
            "esse tabuleiro é bem quadrado",
        ],
        waiting: ["dormiu?", "pode demorar, eu também demoro… mentira", "tô aqui ó 👋"],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "pronto!",
                "acho que foi bom",
                "não olha assim, eu quis fazer isso",
                "sua vez!",
                "fui",
                "depois eu penso no porquê",
            ]),
            when({ who: "player", quality: "brilliant" }, ["isso foi tão lindo que eu quero bater palma"]),
            when({ who: "player", quality: "great" }, ["uau. me ensina?", "isso foi muito bonito, não gostei", "como que você viu isso"]),
            when({ who: "player", quality: "blunder" }, ["ué, pode me dar assim?", "acho que você errou… ou é armadilha?", "obrigado??"]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "A DAMA?? eu peguei a DAMA?? alguém tira print",
                "gente. a sua dama. comigo. tô tremendo",
            ]),
            when({ who: "bot" }, [
                "PEGUEI {a}!",
                "posso ficar com {a}? já fiquei",
                "opa, {a} tava dando sopa",
                "nhac",
            ]),
            when({ who: "player", captured: "queen" }, ["minha rainha… 😭", "não vale, eu tava usando ela"]),
            when({ who: "player" }, [
                "ei! de onde saiu isso?",
                "ah não, {a} não…",
                "eu nem tinha visto essa peça aí",
                "tudo bem. tudo bem. eu tenho outras",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["xeque de surpresa! até eu me surpreendi"]),
            when({ who: "bot" }, ["XEQUE!! adoro falar isso", "xeque! (é xeque mesmo, né?)", "xeeeque"]),
            when({ who: "player", discovered: true }, ["de onde veio esse xeque?? tava escondido!"]),
            when({ who: "player" }, [
                "aaa meu rei",
                "corre reizinho",
                "calma, calma, pra onde ele pode ir?",
                "isso é permitido??",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["REI E DAMA DE UMA VEZ!! eu nem sabia que dava!"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças!! contei duas vezes: {n}!!"]),
            when({ who: "bot" }, ["olha! duas de uma vez!! isso tem nome, né? garfo!"]),
            when({ who: "player" }, ["ei, uma peça atacando duas?? escolhe uma só"]),
        ),
        pin: match(
            when({ who: "bot" }, ["grudei sua peça! ela não pode sair (eu acho)"]),
            when({ who: "player" }, ["minha peça tá grudada. alguém tem um solvente"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["toma, é de presente. (é sacrifício, aprendi a palavra)"]),
            when({ who: "player" }, ["você me deu uma peça de propósito? desconfiado"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["meu peãozinho virou gente grande!"]),
            when({ who: "bot" }, ["escolhi {a}! porque é fofo"]),
            when({ who: "player", piece: "queen" }, ["ei, isso é trapaça com etiqueta", "o peão virou dama?? pode isso??"]),
            when({ who: "player" }, ["ué, pode escolher {a}?? ninguém me contou"]),
        ),
        castle: match(
            when({ who: "player" }, ["você também sabe o pulo do rei!"]),
            byDefault(["roque! aprendi essa semana"]),
            any(["o rei pulou a torre!! que mágica é essa"]),
        ),
        badFork: match(
            when({ who: "player" }, ["isso era um garfo? eu nem precisei chorar!"]),
            byDefault(["meu garfo quebrou!! era de plástico?"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["você gritou xeque e deixou a peça de presente!!"]),
            byDefault(["xeque! ...ei, devolve minha peça"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["tchau damas. agora ninguém manda em ninguém"]),
            byDefault(["troca justa! eu acho. contei nos dedos"]),
        ),
        enPassant: ["en passant!! eu juro que existe!"],
    },
    win: [
        "GANHEI!! GANHEI DE VERDADE",
        "foi sorte… MAS GANHEI",
        "vou emoldurar essa partida",
    ],
    resign: ["já vai? então eu ganhei! ganhei, né?"],
    lose: [
        "boa! na próxima eu olho o outro lado do tabuleiro",
        "aff. mais uma?",
        "perdi, mas peguei umas peças, viu",
    ],
    draw: match(
        when({ stalemate: true }, ["afogamento? mas não tem água nenhuma"]),
        byDefault(["empate é meio ganhar", "ninguém ganhou, todo mundo lancha"]),
    ),
};
