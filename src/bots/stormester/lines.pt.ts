import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Oi. Vamos jogar um final bem longo.",
        "Frio hoje, né? Ótimo pra pensar.",
        "Qualquer abertura serve. A partida decide depois.",
        "Boa partida. Não tenho pressa nenhuma.",
        "Vamos ver por quanto tempo você consegue segurar.",
    ],
    opening: {
        "default": {
            me: ["{opening}. Serve.", "{opening}. Podemos sair dela quando quiser.", "{opening}. Escolha minha. Qualquer uma serviria."],
            you: ["{opening}. Serve.", "{opening}. Podemos sair dela quando quiser.", "{opening}. Sua escolha. Tudo bem."],
        },
        "gambit": {
            me: ["{opening}. O peão volta. Ou não precisa."],
            you: ["Um gambito. Posso só ficar com o peão."],
        },
        "defense": {
            me: ["{opening}. Igualar primeiro. O resto vem."],
            you: ["{opening}. Sólido. O jogo vai ser longo."],
        },
    },
    thinking: {
        losing: [
            "Dá para segurar.",
            "Vou encontrar um caminho complicado até o empate.",
            "Posso tornar isso desagradável.",
            "Você ainda precisa provar que consegue vencer.",
        ],
        winning: [
            "Agora é só não deixar nada acontecer.",
            "A vantagem parece pequena, mas é difícil de defender.",
        ],
        endgame: [
            "É aqui que a partida começa.",
            "O rei pertence ao centro.",
            "Os peões estão começando a importar.",
            "Agora cada tempo conta.",
            "A posição mais simples costuma ser a mais difícil.",
        ],
        default: [
            "Qual é a minha pior peça?",
            "O que você queria fazer? Então não.",
            "Um pouquinho melhor já é suficiente.",
            "Nada acontece. Ótimo.",
            "Dá para apertar mais um pouco.",
            "Se der errado, existe empate ali.",
            "Essa casa vai ser um problema pra você.",
            "Reagrupando.",
            "Posição igual? Vamos descobrir.",
            "Pode ficar com essa casa. Por enquanto.",
        ],
    },
    idle: {
        waiting: [
            "Leve o tempo que precisar.",
            "Eu espero. O gelo também.",
            "Nada urgente. Tenho tempo.",
        ],
        default: [
            "Gosto de posições em que não tem nada. Sempre tem alguma coisa.",
            "Paciência é uma peça a mais.",
            "Um bom lance de rei vale ouro no final.",
            "No norte a gente aprende a esperar.",
        ],
    },
    me: {
        capture: {
            queen: [
                "A dama. Isso encurta o inverno.",
                "Sem dama, sua posição esfria rápido.",
                "Um problema a menos pra mim.",
            ],
            default: [
                "Vou ficar com {a}. Pequenas coisas se acumulam.",
                "{A} sai, a pressão fica.",
                "Obrigado {por}.",
            ],
        },
        check: {
            discovered: ["A linha abriu na hora certa."],
            default: ["Xeque.", "Xeque. Só pra melhorar a posição do rei. A sua, pra pior."],
        },
        promotion: {
            queen: ["O peãozinho atravessou o inverno."],
            default: ["{A}. A dama não era a melhor opção."],
        },
        fork: {
            royal: ["Rei e dama. Às vezes o inverno chega de repente."],
            "3+": ["{n} coisas para defender e um lance só."],
            default: ["Duas peças atacadas. Uma vai cair."],
        },
        pin: ["Essa peça fica congelada."],
        sacrifice: ["Material em troca de controle. Compensa."],
        default: [
            "Pode ir.",
            "Melhorei um detalhe.",
            "Sua ideia vai ter que esperar.",
            "Parece calmo. É calmo. Por enquanto.",
            "Devagar, tudo vai congelando.",
            "Ainda tem muito jogo.",
        ],
    },
    you: {
        capture: {
            queen: ["Isso foi ruim. Vou procurar uma fortaleza."],
            default: [
                "Certo. Ainda tem uma posição pra jogar.",
                "Perdi {a}. Vamos ver o que sobra.",
                "Deixei escapar essa.",
            ],
        },
        check: {
            discovered: ["Boa. O perigo veio de trás."],
            default: ["Previ isso.", "O rei anda. Sem problema.", "Ok."],
        },
        promotion: ["{a}. Deixa eu conferir se isso se sustenta."],
        fork: ["Eu devia ter evitado esse garfo."],
        pin: ["Cravada. Sem pressa, eu desfaço isso."],
        sacrifice: ["Um sacrifício. Basta defender direito."],
        brilliant: ["Brilhante. Depois disso, não há como prevenir."],
        great: ["Preciso.", "Bom. Você resolveu o problema."],
        blunder: ["Essa imprecisão eu vou guardar.", "Agora existe um alvo."],
    },
    both: {
        trade: {
            queen: ["Sem damas. Agora a gente joga de verdade."],
            default: ["Uma boa troca para o meu final."],
        },
        enPassant: ["En passant. Os detalhes importam."],
    },
    end: {
        win: {
            resign: ["Ok. Boa partida."],
            default: ["Boa partida. Foi por pouco, várias vezes seguidas.", "O aperto funcionou."],
        },
        lose: ["Muito bem jogado. Essa doeu.", "Parabéns. Você segurou tudo e ainda revidou."],
        draw: {
            stalemate: ["Afogamento. É assim que meio ponto escapa."],
            default: ["Meio ponto. Eu tentei."],
        },
    },
};
