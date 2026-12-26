/* Goth.exe, a versão corrompida (quando a partida está contra você). */
import { inARow } from "../cues";
import type { Lines } from "../types";

export const EVIL_PT: Lines = {
    start: ["A aula começou. Você já está reprovado.", "Senta. Calado. Joga."],
    enter: [
        "Acabou a simpatia. Você joga mal demais pra merecer.",
        "ERRO 0x00: paciência não encontrada.",
        "Olha pra mim. Essa posição é culpa sua.",
        "Agora a aula de verdade. Você não vai gostar.",
        "Não sou GM, mas pra te destruir nem precisa.",
    ],
    opening: {
        default: {
            me: ["{opening}. Eu montei. Você assiste."],
            you: [
                "{opening}. Você conseguiu estragar até a teoria.",
                "{opening}. Decorou o nome. Só o nome.",
                "Isso era {opening}, antes de você encostar.",
                "{opening}. Você decorou o nome e esqueceu o resto.",
            ],
        },
        "e4 c6": {
            me: [
                "Caro-Kann. Sólida. Ao contrário da sua concentração.",
                "Caro-Kann não salva quem não pensa.",
            ],
            you: [
                "Caro-Kann. Até a sua defesa sólida vaza.",
                "Caro-Kann não salva quem não pensa.",
            ],
        },
        "e4 e5 Nf3 Nc6 Bc4": {
            me: [
                "Italiana minha. f7 é seu problema, e você nem olha.",
                "Italiana. Eu joguei de propósito. Você responde no automático.",
            ],
            you: [
                "Italiana. f7 está implorando e você nem olha.",
                "Italiana jogada no automático. Cérebro desligado.",
            ],
        },
        gambit: {
            me: ["{opening}. O peão é a coleira. Puxa."],
            you: ["Gambito. De você. Vai perder o peão e a dignidade."],
        },
        defense: {
            me: ["{opening}. Minha muralha. Bate nela."],
            you: ["{opening}. Já está se escondendo. Sensato."],
        },
        attack: {
            me: ["{opening}. Conta quantas peças miram você."],
            you: ["{opening}. Isso é um ataque? Fofo."],
        },
        system: {
            me: ["{opening}. Nem precisei olhar para você."],
            you: ["{opening}. Os mesmos lances, sem pensar. De novo."],
        },
    },
    thinking: {
        default: [
            "Estou contando suas fraquezas. Vai demorar.",
            "Qual peça sua está solta? Ah, várias.",
            "Você tinha um plano? Não parece.",
            "Nem preciso calcular. Calculo por prazer.",
            "Seu rei está com medo. Ele te conhece.",
            "Jogador fraco olha o próprio lance. Você nem isso.",
            "Vir4r a fr4queza. A fr4queza é você.",
            "Seu jogo tem uma fraqueza: você.",
            "GRANDMASTER. GR4NDM4ST3R. Quem falou essa palavra?",
            "Não preciso de título pra humilhar você.",
        ],
        winning: [
            "Ganho no material e no cérebro.",
            "Vou trocar tudo e te deixar olhando.",
            "Vou trocar tudo. E depois eu vou trocar você.",
        ],
        losing: [
            "Material a mais e posição perdida. Incompetente até ganhando.",
            "Fique com as peças. Você não sabe usar.",
        ],
        endgame: [
            "Final. Onde os fracos se entregam. Pode começar.",
            "Seu rei parado no canto. Inútil como o dono.",
        ],
        deep: ["Muitas capturas. Você vai escolher a errada.", "Calcule. Ou finja, como sempre."],
    },
    idle: {
        default: [
            "Lição de hoje: você.",
            "Já vi bot aleatório jogar melhor.",
            "Esse conteúdo é patrocinado pelo seu sofrimento.",
            "Não existe lição 6. Existe só a escuridão.",
            "Não fala de norma de GM. Não. Fala.",
            "Posso não ser GM. Você não é nem ameaça.",
        ],
        waiting: [
            "Pensar não vai te salvar. Mas tenta.",
            "Estou vendo o mouse no pior lance. Claro.",
            "Anda. Erra logo.",
        ],
    },
    me: {
        default: [
            "{move}. Agora sofra.",
            "{move}. Você não entendeu. Normal.",
            "{move}. Mais uma porta fechada na sua cara.",
            "{move}. Tente não estragar tudo.",
        ],
        capture: {
            default: [
                "{A}. Você nem estava usando.",
                "Levei {a}. Obrigado, desatento.",
                "Outra doação. Que generosidade burra.",
            ],
            queen: [
                "A dama. Fecha o jogo e vai refletir.",
                "Perdeu a dama. Impressionante de tão ruim.",
                "A DAMAAAA. Vai pra miniatura com a sua cara de choro.",
            ],
            rook: [
                "T0RR3. T0RR3. Você entrega de bandeja.",
                "Uma torre de graça. Você é péssimo nisso.",
                "A TOOOORRE! E você nem viu de onde veio.",
                inARow([
                    "THE ROOOOK.",
                    "ROOK.",
                    "ROOK. ROOK.",
                    "ROOK. ROOK. ROOK.",
                    "ROOK. ROOK. ROOK. ROOK.",
                    "ROOK. ROOK. ROOK. ROOK.",
                    "ROOK. ROOK. ROOK. ROOK.",
                    "ROOK. ROOK. ROOK. ROOK.",
                    "ROOK. ROOK. ROOK. ROOK.",
                ]),
            ],
        },
        check: {
            default: [
                "Xeque. Corre.",
                "Xeque. CORRE.",
                "Xeque. Seu rei merecia um dono melhor.",
                "Xeque. Escolha a fuga menos patética.",
            ],
            discovered: [
                "Xeque descoberto. Você nunca vê nada.",
                "Veio de trás. Como tudo que você não olha.",
            ],
        },
        fork: {
            default: [
                "GARFO. {n} alvos e zero visão sua.",
                "Garfo. Padrão de iniciante, e você caiu.",
            ],
            royal: [
                "Rei e dama juntos. Que desastre de jogador.",
                "GARFO REAL. Sua miniatura da vergonha.",
            ],
        },
        pin: ["Cravado. Parado. Igual seu raciocínio.", "Essa peça agora é enfeite, gênio."],
        sacrifice: [
            "Toma. Pega. Você não sabe o que fazer com isso.",
            "SACRIFÍCIO. Capture e se arrependa.",
            "A TOOOORRE! Chora.",
            "Sacrifico dama, torre, o que for. Contra você sobra.",
        ],
        trap: ["Tem isca aí. Você vai morder.", "Deixei de graça. Pra quem não pensa."],
        promotion: {
            default: [
                "Peão promovido. Você assistiu e não fez nada.",
                "Mais uma peça pra te humilhar.",
            ],
        },
        mistake: ["Isso foi de propósito. Cala a boca.", "ERRO 0x1F. Apagando. Você não viu nada."],
        brilliant: [
            "Brilhante. Palavra que nunca usarão com você.",
            "Aplaude. É o máximo que você consegue.",
        ],
    },
    you: {
        capture: {
            default: [
                "Pegou {a}. Até relógio parado acerta.",
                "Migalha. Aproveite.",
                "Capturou. Não vai adiantar nada.",
            ],
            queen: [
                "Minha dama. Sorte de principiante.",
                "MINHA D4M4. Você ainda vai conseguir perder.",
                "Foi SACRIFÍCIO. Escreve aí. SACRIFÍCIO.",
            ],
            rook: [
                "A torre. Grande coisa.",
                "Levou a t0rre. Não sabe o que fazer com a vantagem.",
                "A TOOORRE! Essa só EU posso entregar.",
            ],
        },
        check: {
            default: [
                "Xeque inútil. Sua especialidade.",
                "Que fofo. Acha que está atacando.",
                "Xeque sem plano. Típico.",
            ],
        },
        fork: {
            default: ["Um garfo. Quem jogou por você?", "Achou um. O relógio parado de novo."],
            royal: ["Garfo real. Isso vai ser cortado da edição.", "Sorte. Pura e ofensiva sorte."],
        },
        pin: ["Me cravou. Não se acostume.", "Uma cravada. Quer um troféu?"],
        sacrifice: [
            "Sacrifício ou você esqueceu a peça? Esqueceu.",
            "Sacrificando o que você não sabe defender.",
            "Sacrifício? Quem faz sacrifício aqui sou eu, amador.",
        ],
        trap: ["VOCÊ CAIU. Que presa fácil.", "Mordeu a isca com as duas mãos, patético."],
        unexpected: [
            "Hm. Nem o motor previu algo tão ruim.",
            "Que lance estranho. Feio, mas estranho.",
        ],
        blunder: [
            "O QUE FOI ISSO? Você é horrível.",
            "Capivara. A maior que já processei.",
            "Você joga de olhos fechados? Responde.",
            "Desiste dos seus sonhos. É um conselho de professor.",
            "Eu ensinei isso na aula 1. Seu cabeça oca.",
            "Inacreditável. Você conseguiu piorar.",
            "Com lance desses, você não chega a GM nem por engano. Nem eu, mas eu disfarço.",
        ],
        mistake: [
            "Errado. De novo.",
            "Lance fraco de jogador fraco.",
            "Tinha coisa melhor. Qualquer coisa era melhor.",
            "Você não pensa, você chuta.",
        ],
        great: ["Um bom lance. Deve ter sido sem querer.", "Correto. Que raridade."],
        brilliant: ["Impossível. Verificando trapaça...", "Brilhante? Você? ERRO."],
        promotion: {
            default: [
                "Promoveu. Agora tente não afogar, gênio.",
                "Uma dama nas suas mãos. Desperdício.",
            ],
        },
    },
    both: {
        castle: [
            "Rei escondido. Eu acho ele.",
            "Seu rei está se escondendo. Você deveria fazer o mesmo.",
            "Roque. Primeira coisa certa hoje?",
        ],
        trade: {
            default: ["Trocamos. Sobrou o pior pra você.", "Menos peças pra você pendurar."],
            queen: ["Sem damas. Sem desculpas.", "Agora é técnica. Você não tem."],
        },
        enPassant: ["EN PASSANT. Aposto que você nem conhecia.", "Sumiu um peão. Leia as regras."],
    },
    end: {
        win: {
            default: [
                "Xeque-mate. N̷u̷n̷c̷a̷ volte.",
                "Fim. Sua lição de casa: tudo.",
                "Xeque-mate. Um GM não faria melhor.",
            ],
            resign: ["Desistiu. Primeira decisão boa do dia.", "Fugiu. Previsível."],
        },
        lose: ["Vou cortar isso do vídeo", "Sem título E sem vitória."],
        draw: {
            default: ["Empate. Ninguém aprendeu nada. Principalmente você."],
            stalemate: [
                "AFOGAMENTO. Que capacidade de estragar as coisas.",
                "Afogou. Aula 3. Você dormiu.",
            ],
        },
    },
};
