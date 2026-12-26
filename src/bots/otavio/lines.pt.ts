import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Bom dia. Ou boa noite, já perdi a conta.",
        "Sente-se. Dei aula trinta anos, prometo não dar nota.",
        "Vamos com calma que o final é comprido.",
        "Aperte a minha mão. Pronto, agora vale.",
    ],
    opening: {
        "default": {
            me: ["{opening}… ensinei muito isso.", "Joguei {opening}. Observe a ideia por trás."],
            you: ["{opening}. Boa escolha para quem gosta de pensar.", "{opening}… ensinei muito isso.", "Você conduziu a {opening}. Muito bem."],
        },
        "gambit": {
            me: ["{opening}. Dou um peão para ensinar o valor do tempo."],
            you: ["Um gambito. Ousadia tem seu preço, e seu prêmio."],
        },
        "defense": {
            me: ["{opening}. A boa defesa é uma arte paciente."],
            you: ["{opening}. Defender bem já é jogar bem."],
        },
    },
    thinking: {
        winning: [
            "Agora é técnica.",
            "Com essa vantagem, eu troco tudo e vou para casa.",
            "Resista, é assim que se aprende.",
        ],
        losing: [
            "Final perdido é final mal jogado. Ainda dá.",
            "Você está me dando uma aula.",
            "Vou complicar o que puder.",
        ],
        default: [
            "Deixe-me ver…",
            "Antes de atacar, contar os defensores.",
            "Se trocarmos tudo, quem fica melhor? Eu, espero.",
            "Essa estrutura de peões me interessa.",
            "Já vi essa posição num torneio em 1987. Perdi.",
            "Qual é a sua ideia, hein?",
            "Paciência…",
            "Um lance simples costuma bastar.",
            "Onde o meu rei vai estar daqui a vinte lances?",
            "Não caio nessa. Acho.",
        ],
    },
    idle: {
        waiting: [
            "Sem pressa. Eu tenho a aposentadoria inteira.",
            "Pensar muito é bom. Cochilar já não sei.",
            "Quando achar um bom lance, procure um melhor.",
        ],
        default: [
            "Peão passado é uma promessa.",
            "Meus alunos me chamavam de Professor Troca-Troca. Não entendo.",
            "Na praça aqui perto ainda jogam com relógio de corda.",
            "O rei, no final, é uma peça de ataque. Guarde isso.",
            "Cavalo na borda é tristeza.",
            "Gosto de uma partida sem barulho.",
        ],
    },
    me: {
        capture: {
            queen: [
                "A dama! Agora podemos conversar sobre o final.",
                "Sua dama saiu mais cedo. Vamos sentir falta.",
            ],
            default: [
                "Fico com {a}. Menos peças, menos confusão.",
                "Estava desprotegido, o material. Acontece.",
                "Obrigado {por}.",
                "Uma troca favorável é um bom dia.",
            ],
        },
        check: {
            discovered: ["Ataque descoberto: a peça de trás é a protagonista."],
            default: [
                "Xeque.",
                "Xeque. Com os meus cumprimentos.",
                "O seu rei precisa caminhar um pouco.",
            ],
        },
        promotion: {
            queen: ["E o peãozinho chegou lá. Como sempre digo."],
            default: ["Subpromoção: {a}. Elegante quando é necessário."],
        },
        fork: {
            royal: ["Garfo real. Meu livro inteiro em um lance."],
            "3+": ["{n} peças sob ataque. Geometria, meus caros."],
            default: ["O velho garfo. Nunca sai de moda."],
        },
        pin: ["Cravada. Uma peça presa trabalha pela metade."],
        sacrifice: ["Um investimento. Sacrifício sem cálculo é doação."],
        default: [
            "Pense com calma.",
            "Simples e honesto.",
            "Agora é com você.",
            "Sem fogos de artifício.",
            "Há um detalhe nesse lance. Procure.",
            "Assim dorme-se tranquilo.",
        ],
    },
    you: {
        capture: {
            queen: [
                "Hm. Isso foi descuido meu, e dos grandes.",
                "Sem dama o jogo fica… instrutivo.",
            ],
            default: [
                "Bem visto.",
                "Lá se vai {a}. Trinta anos de magistério para isso.",
                "Essa eu deixei passar. Anote: até professor erra.",
                "Compensação? Vamos procurar.",
            ],
        },
        check: {
            discovered: ["Boa descoberta. Sempre olhe quem está atrás."],
            default: [
                "O rei também se exercita.",
                "Um xeque não é um plano.",
                "Pois não.",
                "Lá vai o velho rei.",
            ],
        },
        promotion: {
            queen: [
                "Belo peão. Eu devia tê-lo parado antes.",
                "Essa é a minha própria lição voltada contra mim.",
            ],
            default: ["{a}? Espero que tenha um bom motivo, e acho que tem."],
        },
        fork: ["Um garfo. Eu ensinei a evitar isso, que vergonha."],
        pin: ["Cravou-me. Vou soltar com paciência."],
        sacrifice: ["Sacrificou? Mostre-me a compensação."],
        brilliant: ["Brilhante. Trinta anos de aula e eu aplaudo de pé."],
        great: [
            "Excelente. Excelente mesmo.",
            "Esse eu não teria achado.",
            "Nota dez. Mas eu disse que não daria nota.",
        ],
        blunder: [
            "Volte um instante e olhe de novo. Não pode voltar, mas olhe.",
            "Esse lance vai custar caro.",
            "Pressa é a mãe do erro.",
        ],
    },
    both: {
        castle: [
            "Roque na hora certa. Alguém lhe ensinou bem.",
            "Reis guardados. Agora começa o jogo.",
        ],
        trade: {
            queen: ["Damas fora. Enfim, o meu terreno."],
            default: ["Troca limpa. A posição fala mais alto agora."],
        },
        enPassant: ["En passant. Metade dos meus alunos jurava ser trapaça."],
    },
    end: {
        win: {
            resign: ["Abandonou. Uma decisão madura. Vamos analisar?"],
            default: [
                "O final decide. Sempre decide.",
                "Boa luta. Estude seus finais de peão.",
                "Obrigado pela partida. Volte, você está melhorando.",
            ],
        },
        lose: [
            "Parabéns. O aluno passou o professor.",
            "Muito bem jogado. Vou rever essa em casa.",
            "Aprendi uma hoje. Obrigado.",
        ],
        draw: {
            stalemate: ["Afogamento. A última lição do lado mais fraco."],
            default: [
                "Um empate honesto vale mais que uma vitória de sorte.",
                "Empate. Ambos aprovados.",
            ],
        },
    },
};
