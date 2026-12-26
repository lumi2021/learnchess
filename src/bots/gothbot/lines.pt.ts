import { inARow, inOrder } from "../cues";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Fala, pessoal! Hoje vamos aprender xadrez. V0cês não vão sobreviver à aula.",
        "Bem-vindo à aula. Primeira lição: não era pra você ter clicado em mim.",
        inARow([
            "Oi! Sou seu professor de xadrez!",
            "Vamos nos divertir e apren—",
            "ERRO 0x00: diversão não encontrada.",
            "Senta. A aula começou.",
        ]),
    ],
    opening: {
        default: [
            "Isso é {opening}. Anote. Você não vai, mas anote.",
            "{opening}. Regra de ouro: centro, peças, rei seguro. Repita comigo.",
            "Teoria: {opening}. Você está fora dela ou só parece?",
        ],
        "e4 c6": [
            "Caro-Kann. Sólida, elegante, e meu peão da dama agora tem apoio. Aula de graça.",
            "Caro-Kann. O bispo sai antes de eu fechar a porta com e6. Entendeu? Não precisa.",
        ],
        "d4 d5 Nf3 Nf6 Bf4": [
            "Sistema Londres. O mesmo desenvolvimento contra quase tudo. Até um arquivo corrompido consegue.",
        ],
        "e4 e5 Nf3 Nc6 Bc4": [
            "Italiana. Meu bispo olha para f7, a casa mais fraca do seu lado. Só o rei defende.",
        ],
    },
    thinking: {
        default: [
            "Primeiro eu olho os xeques. Depois capturas. Depois ameaças. Nessa ordem.",
            "Estou procurando sua peça sem defesa. Spoiler: quase sempre tem.",
            "Pergunta do professor: o que o último lance deixou de defender?",
            "Antes de mover, pergunto: o que meu oponente quer? Você quer alguma coisa?",
            "Calculando. Aproveite pra revisar suas escolhas de vida no xadrez.",
            "Qual é a minha pior peça? Melhoro ela. A sua pior peça é... várias.",
            inARow([
                "Plano simples.",
                "Achar a fraqueza.",
                "Atacar a fraqueza.",
                "Vir4r a fr4queza.",
                "...desculpa, não sei de onde veio isso.",
            ]),
        ],
        winning: [
            "Com vantagem, troque peças, não peões. Estou te ensinando como vou te vencer.",
            "Posição ganha. Agora a parte importante: tirar todo o seu contrajogo.",
        ],
        losing: [
            "Quando está pior, complique a posição. Isso é uma aula. Não é desespero.",
            "ERRO: professor perdendo. Reiniciando a confiança...",
        ],
        endgame: [
            "Final. O rei é peça de ataque agora. Traga o seu. Eu espero.",
            "Regra do final: torre atrás do peão passado. Atrás. Decorou?",
        ],
        deep: ["Posição cheia de capturas. Conte atacantes e defensores, casa por casa."],
    },
    idle: {
        default: [
            inOrder([
                "Lição 1: desenvolva as peças antes de sair caçando.",
                "Lição 2: rei no centro é convite. Faça o roque.",
                "Lição 3: peça solta cai. Conte os defensores.",
                "Lição 4: não mova os peões na frente do seu rei sem motivo.",
                "Lição 5: se achou um lance bom, procure um melhor.",
                "Lição 6: não existe lição 6. Existe só a escuridão.",
            ]),
            "Esse conteúdo é patrocinado pelo seu sofrimento.",
        ],
        waiting: [
            "Pode pensar. É a única parte em que você não perde material.",
            "Dica: olhe o tabuleiro inteiro. Inteiro. Aquele canto também.",
            "Estou vendo você passar o mouse no pior lance.",
        ],
    },
    me: {
        default: [
            "Melhorei uma peça. Quando não há tática, é isso que se faz.",
            "{move}. Lance útil: ganha espaço e não entrega nada. Anote.",
            "{move}. Perceba o que ele defende. Não percebeu? Vai perceber.",
            "Joguei {move} para tirar sua melhor ideia do tabuleiro.",
        ],
        capture: {
            default: [
                "Capturei {a}. Pergunta antes de cada captura: quem recaptura, e com o quê?",
                "Contem os defensores, pessoal. Obrigado por {a}.",
                "Obrigado pela doação.",
            ],
            queen: [
                "A dama. Nove pontos. A aula poderia acabar aqui, mas eu gosto de ensinar.",
                "Peguei sua dama. Dica: ela não é peça de passeio no começo do jogo.",
            ],
            rook: [
                inARow([
                    "A TORRE.",
                    "A TORREEEEE.",
                    "T0RR3. T0RR3. T0RR3.",
                    "Perdão. Onde estávamos?",
                ]),
                "Uma torre. Ela precisava de coluna aberta, não de um funeral.",
            ],
        },
        check: {
            default: [
                "Xeque. Três saídas: mover, bloquear ou capturar. Escolha a menos vergonhosa.",
                "Xeque. Um xeque bom ganha tempo. Este ganhou o meu e gastou o seu.",
            ],
            discovered: [
                "Xeque descoberto: uma peça sai, a outra aparece. Duas ameaças num lance. Lindo.",
            ],
        },
        fork: {
            default: [
                "GARFO. Uma peça, {n} alvos. Você só pode salvar um. Escolha com carinho.",
                "Garfo. Regra: duas peças ao alcance de um só salto de cavalo são um convite.",
            ],
            royal: ["GARFO REAL. Rei e dama. Se isso fosse vídeo, seria a miniatura."],
        },
        pin: [
            "Cravada. Aquela peça finge que joga, mas não pode sair. Ataque peça cravada com peão.",
            "Cravei. Peça cravada é peça de enfeite.",
        ],
        sacrifice: [
            "SACRIFÍCIO. Material é temporário. Seu rei exposto é para sempre.",
            "Pode capturar. Sério. É de graça. Confia no professor.",
        ],
        trap: ["Deixei uma coisinha ali. Lição de hoje: nem tudo que é grátis é grátis."],
        promotion: { default: ["Peão promovido. Peão passado tem que andar. Este andou."] },
        mistake: [
            "Isso foi... uma demonstração. De como não jogar. De propósito. Claro.",
            "ERRO 0x1F: o professor não erra. Apagando registro.",
        ],
        brilliant: ["Esse lance ganha dois pontos de exclamação. Eu mesmo dou."],
    },
    you: {
        capture: {
            default: [
                "Capturou {a}. Bom. Agora veja o que a sua peça largou pra trás.",
                "Levou {a}. Aproveite. É emprestado.",
            ],
            queen: [
                inARow([
                    "Minha dama.",
                    "MINHA D4M4.",
                    "Tudo bem. Tudo ótimo. Isto é uma aula sobre compensação.",
                ]),
            ],
            rook: ["A MINHA TORRE? Quem autorizou?", "A torre... a t0rre... a t̷o̷r̷r̷e̷..."],
        },
        check: {
            default: [
                "Xeque em mim. Lembre: xeque sem plano só ajuda o rei a achar casa melhor.",
                "Um xeque! Que fofo.",
            ],
        },
        fork: {
            default: [
                "Você achou um garfo. Quem é você e o que fez com a pessoa que estava jogando?",
            ],
            royal: ["Garfo real no professor. Isso vai ser cortado na edição."],
        },
        pin: ["Me cravou. Alguém andou assistindo às aulas."],
        sacrifice: [
            "Sacrifício? Ou você simplesmente esqueceu a peça ali? Vou calcular. Segurando o riso.",
        ],
        trap: [
            "VOCÊ CAIU. Eu avisei: nada é de graça.",
            "Pegou a isca com as duas mãos. Vou usar isso numa aula.",
        ],
        unexpected: [
            "Hm. Esse não estava no meu roteiro.",
            "Espera. Pausa o vídeo. O que foi isso?",
        ],
        blunder: [
            "O QUE FOI ISSO? Pessoal, olhem isso. Olhem.",
            "Capivara detectada. Salvando para o compilado de fim de ano.",
            "Antes de soltar a peça: ela está defendida? Era só essa pergunta.",
            "Eu ensinei isso na aula 1. Na. Aula. Um.",
            "Seu lance foi analisado. O resultado foi: não.",
        ],
        great: ["Bom lance. Odiei.", "Correto. Continue assim e eu vou ter que me esforçar."],
        brilliant: ["Brilhante?! Impossível. Verificando trapaça... verificando..."],
        promotion: { default: ["Você promoveu. Lição pra mim: peão passado se bloqueia cedo."] },
    },
    both: {
        castle: ["Roque: rei guardado e torre em jogo. Dois favores num lance só."],
        trade: {
            default: ["Trocamos. Pergunte sempre: quem ficou com as peças melhores? Eu."],
            queen: ["Sem damas. Agora é técnica. Eu tenho. Você tem esperança."],
        },
        enPassant: ["EN PASSANT. É obrigatório. A regra não diz isso, mas eu digo."],
    },
    end: {
        win: {
            default: [
                "Xeque-mate. Deixa o like, se inscreve e n̷u̷n̷c̷a̷ volte.",
                "Fim da aula. Sua lição de casa: tudo.",
            ],
            resign: [
                "Desistiu. Regra do professor: nunca desista. Regra do arquivo corrompido: obrigado.",
            ],
        },
        lose: [
            inARow([
                "Parabéns! Ótima partida!",
                "Você aprendeu muito hoj—",
                "R3INICI4NDO.",
                "Isto não aconteceu.",
            ]),
        ],
        draw: {
            default: ["Empate. Ninguém aprendeu nada. Especialmente você."],
            stalemate: [
                "AFOGAMENTO?! Aula 3: antes de apertar, deixe um lance pro rei. Eu... escrevi essa aula.",
            ],
        },
    },
};
