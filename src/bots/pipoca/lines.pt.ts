import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "oii! bora? eu treinei ontem (um pouco)",
        "peraí que eu tô arrumando as peças… pronto!",
        "o cavalo anda em L, né? só confirmando",
        "se eu ganhar você finge que não deixou, tá?",
    ],
    opening: {
        "default": {
            me: ["isso tem nome? \"{opening}\"? chique", "olha, saiu um tal de \"{opening}\" sem querer", "eu fiz um tal de \"{opening}\"! palmas pra mim"],
            you: ["isso tem nome? \"{opening}\"? chique", "olha, saiu um tal de \"{opening}\" sem querer", "você fez \"{opening}\"? foi querendo?"],
        },
        "gambit": {
            me: ["dei um peão! chama \"{opening}\", juro"],
            you: ["de graça? o peão? oba"],
        },
        "defense": {
            me: ["\"{opening}\". tô me protegendo, olha que adulto"],
            you: ["\"{opening}\"... você tá com medo de mim?"],
        },
    },
    thinking: {
        winning: ["eu tô… ganhando? é isso?", "vou contar pra todo mundo", "mãe, olha"],
        losing: ["tá tudo sob controle (não tá)", "ainda dá. né?", "vou fingir que era o plano"],
        default: [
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
        ],
    },
    idle: {
        waiting: ["dormiu?", "pode demorar, eu também demoro… mentira", "tô aqui ó 👋"],
        default: [
            "você joga há muito tempo?",
            "meu nome é Pipoca porque eu pulo. o cavalo também",
            "tô com fome",
            "o bispo só anda torto, coitado",
            "quando eu crescer quero ser a dama",
            "esse tabuleiro é bem quadrado",
        ],
    },
    me: {
        capture: {
            queen: [
                "A DAMA?? eu peguei a DAMA?? alguém tira print",
                "gente. a sua dama. comigo. tô tremendo",
            ],
            default: [
                "PEGUEI {a}!",
                "posso ficar com {a}? já fiquei",
                "opa, {a} tava dando sopa",
                "nhac",
            ],
        },
        check: {
            discovered: ["xeque de surpresa! até eu me surpreendi"],
            default: ["XEQUE!! adoro falar isso", "xeque! (é xeque mesmo, né?)", "xeeeque"],
        },
        promotion: {
            queen: ["meu peãozinho virou gente grande!"],
            default: ["escolhi {a}! porque é fofo"],
        },
        fork: {
            royal: ["REI E DAMA DE UMA VEZ!! eu nem sabia que dava!"],
            "3+": ["{n} peças!! contei duas vezes: {n}!!"],
            default: ["olha! duas de uma vez!! isso tem nome, né? garfo!"],
        },
        pin: ["grudei sua peça! ela não pode sair (eu acho)"],
        sacrifice: ["toma, é de presente. (é sacrifício, aprendi a palavra)"],
        default: [
            "pronto!",
            "acho que foi bom",
            "não olha assim, eu quis fazer isso",
            "sua vez!",
            "fui",
            "depois eu penso no porquê",
        ],
    },
    you: {
        capture: {
            queen: ["minha rainha… 😭", "não vale, eu tava usando ela"],
            default: [
                "ei! de onde saiu isso?",
                "ah não, {a} não…",
                "eu nem tinha visto essa peça aí",
                "tudo bem. tudo bem. eu tenho outras",
            ],
        },
        check: {
            discovered: ["de onde veio esse xeque?? tava escondido!"],
            default: [
                "aaa meu rei",
                "corre reizinho",
                "calma, calma, pra onde ele pode ir?",
                "isso é permitido??",
            ],
        },
        promotion: {
            queen: ["ei, isso é trapaça com etiqueta", "o peão virou dama?? pode isso??"],
            default: ["ué, pode escolher {a}?? ninguém me contou"],
        },
        fork: ["ei, uma peça atacando duas?? escolhe uma só"],
        pin: ["minha peça tá grudada. alguém tem um solvente"],
        sacrifice: ["você me deu uma peça de propósito? desconfiado"],
        brilliant: ["isso foi tão lindo que eu quero bater palma"],
        great: ["uau. me ensina?", "isso foi muito bonito, não gostei", "como que você viu isso"],
        blunder: ["ué, pode me dar assim?", "acho que você errou… ou é armadilha?", "obrigado??"],
    },
    both: {
        castle: ["o rei pulou a torre!! que mágica é essa", "roque! aprendi essa semana"],
        trade: {
            queen: ["tchau damas. agora ninguém manda em ninguém"],
            default: ["troca justa! eu acho. contei nos dedos"],
        },
        enPassant: ["en passant!! eu juro que existe!"],
    },
    end: {
        win: {
            resign: ["já vai? então eu ganhei! ganhei, né?"],
            default: [
                "GANHEI!! GANHEI DE VERDADE",
                "foi sorte… MAS GANHEI",
                "vou emoldurar essa partida",
            ],
        },
        lose: [
            "boa! na próxima eu olho o outro lado do tabuleiro",
            "aff. mais uma?",
            "perdi, mas peguei umas peças, viu",
        ],
        draw: {
            stalemate: ["afogamento? mas não tem água nenhuma"],
            default: ["empate é meio ganhar", "ninguém ganhou, todo mundo lancha"],
        },
    },
};
