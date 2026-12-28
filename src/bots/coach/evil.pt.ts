/* Goth.exe, a versão corrompida (quando a partida está contra você). Formato por fases:
   fase (opening, middlegame, endgame, mating) ou any -> evento -> lista ou match(). Ver ../match.ts.
   "any" soma com a fase atual. Condições que também dá para usar, por exemplo:
     when({ who: "player", moveTime: over(30_000) }, [...])      // demorou mais de 30 s
     when({ botClock: under(20_000) }, [...])                    // o bot com pouco tempo
     when({ who: "player", quality: "onlyMove" }, [...])         // era o único lance
   also() soma sempre que bater (material: balance/material; peças soltas: playerLoose/botLoose). */
import { inARow } from "../cues";
import { also, any, byDefault, has, match, over, under, when } from "../match";
import type { Phased } from "../types";

export const EVIL_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "A aula começou. Você já está reprovado.",
            "Senta. Calado. Joga.",
        ],
        thinking: match(
            also({ balance: "ahead" }, [
                "Ainda na abertura e você já me deve material. Recorde.",
            ]),
            also({ balance: "behind" }, [
                "Pegou material cedo. Vai gastar o resto da partida pagando.",
            ]),
            also({ playerLoose: over(0) }, [
                "Abertura e você já largou peça sem defesa. Rápido.",
            ]),
            any([
                "Abertura. Até aqui qualquer um finge que sabe. Até você.",
                "Desenvolva as peças. Aula 1. Eu sei que você faltou.",
                "Já vi essa posição mil vezes. Você, pelo visto, nenhuma.",
                "Estou escolhendo como estragar a sua abertura.",
            ]),
        ),
        idle: [
            "Ainda na abertura e já travou. Recorde.",
            "O centro está ali. No meio. Caso você esteja procurando.",
            "São os primeiros lances. Guarde o desespero pra depois.",
        ],
        waiting: [
            "Primeiros lances e você pensando. Vai faltar relógio.",
            "Cavalo, bispo, roque. Não é física quântica.",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bc4", who: "bot" }, [
                "Italiana minha. f7 é seu problema, e você nem olha.",
                "Italiana. Eu joguei de propósito. Você responde no automático.",
            ]),
            when({ line: "e4 e5 Nf3 Nc6 Bc4", who: "player" }, [
                "Italiana. f7 está implorando e você nem olha.",
                "Italiana jogada no automático. Cérebro desligado.",
            ]),
            when({ line: "e4 c6", who: "bot" }, [
                "Caro-Kann. Sólida. Ao contrário da sua concentração.",
                "Caro-Kann não salva quem não pensa.",
            ]),
            when({ line: "e4 c6", who: "player" }, [
                "Caro-Kann. Até a sua defesa sólida vaza.",
                "Caro-Kann não salva quem não pensa.",
            ]),
            when({ openingKind: "gambit", who: "bot" }, [
                "{opening}. O peão é a coleira. Puxa.",
            ]),
            when({ openingKind: "gambit", who: "player" }, [
                "Gambito. De você. Vai perder o peão e a dignidade.",
            ]),
            when({ openingKind: "defense", who: "bot" }, [
                "{opening}. Minha muralha. Bate nela.",
            ]),
            when({ openingKind: "defense", who: "player" }, [
                "{opening}. Já está se escondendo. Sensato.",
            ]),
            when({ openingKind: "attack", who: "bot" }, [
                "{opening}. Conta quantas peças miram você.",
            ]),
            when({ openingKind: "attack", who: "player" }, [
                "{opening}. Isso é um ataque? Fofo.",
            ]),
            when({ openingKind: "system", who: "bot" }, [
                "{opening}. Nem precisei olhar para você.",
            ]),
            when({ openingKind: "system", who: "player" }, [
                "{opening}. Os mesmos lances, sem pensar. De novo.",
            ]),
            when({ who: "bot" }, [
                "{opening}. Eu montei. Você assiste.",
            ]),
            when({ who: "player" }, [
                "{opening}. Você conseguiu estragar até a teoria.",
                "{opening}. Decorou o nome. Só o nome.",
                "Isso era {opening}, antes de você encostar.",
                "{opening}. Você decorou o nome e esqueceu o resto.",
            ]),
        ),
    },
    middlegame: {
        thinking: match(
            also({ balance: "ahead" }, [
                "Meio-jogo e você jogando com menos. Coragem ou descuido? Descuido.",
            ]),
            also({ playerLoose: over(0) }, [
                "Uma peça sua está pedindo socorro. Você não ouve.",
            ]),
            any([
                "Agora acaba a decoreba. Agora aparece quem você é.",
                "Meio-jogo: a parte em que você não tem plano.",
                "Estou montando uma coisa. Você vai entender tarde.",
                "Olho no seu rei. Depois no resto. Depois no seu rei.",
            ]),
        ),
        idle: [
            "Metade da aula. Aproveitamento: zero.",
            "Cada lance seu abre uma porta. Eu só escolho qual.",
            "ERRO 0x2A: plano do adversário não localizado.",
        ],
        waiting: [
            "Procurando um plano? Tenta embaixo da mesa.",
            "Demora o quanto quiser. A posição não melhora sozinha.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, [
                "Final com material a mais. Agora é só execução. A sua.",
            ]),
            also({ balance: "behind" }, [
                "Você tem mais material no final. Vamos ver você converter. Vamos rir.",
            ]),
            also({ balance: "even" }, [
                "Material igual. Cérebros, não.",
            ]),
            also({ playerLoose: over(0) }, [
                "Peça solta no final. Nem sobrou onde se esconder.",
            ]),
            any([
                "Final. Onde os fracos se entregam. Pode começar.",
                "Seu rei no final. Inútil como o dono.",
                "Poucas peças. Menos lugares pra esconder sua incompetência.",
            ]),
        ),
        idle: [
            "Final se estuda. Você claramente não.",
            "Cada peão agora vale mais que a sua opinião.",
        ],
        waiting: [
            "Ative o rei. É a dica. A única.",
            "Conta as casas. Com os dedos, se precisar.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Já achei o mate. Agora é só escolher o mais humilhante.",
                "Acabou. Só falta você perceber.",
                "Contagem regressiva iniciada. 3... 2...",
            ]),
            when({ mating: "player" }, [
                "ERRO. ERRO. Isso não estava no roteiro.",
                "Você não vai achar. Você nunca acha.",
                "Se você achar esse mate, eu apago o vídeo.",
            ]),
        ),
        idle: [
            "Sente esse silêncio? É o fim chegando.",
        ],
        waiting: [
            "Alguém aqui está prestes a levar mate. Pensa bem quem.",
        ],
    },
    any: {
        enter: [
            "Acabou a simpatia. Você joga mal demais pra merecer.",
            "ERRO 0x00: paciência não encontrada.",
            "Olha pra mim. Essa posição é culpa sua.",
            "Agora a aula de verdade. Você não vai gostar.",
            "Não sou GM, mas pra te destruir nem precisa.",
        ],
        thinking: match(
            also({ balance: "ahead" }, [
                "Ganho no material e no cérebro.",
            ]),
            also({ balance: "ahead", material: over(250) }, [
                "Vou trocar tudo e te deixar olhando.",
                "Vou trocar tudo. E depois eu vou trocar você.",
            ]),
            also({ balance: "behind" }, [
                "Fique com as peças. Você não sabe usar.",
            ]),
            also({ balance: "behind", winChance: under(35) }, [
                "Material a mais e posição perdida. Incompetente até ganhando.",
            ]),
            also({ balance: "behind", material: under(-700) }, [
                "Tanta vantagem e ainda não acabou comigo. Vergonha.",
            ]),
            also({ playerLoose: over(0) }, [
                "Sua peça solta está me olhando. Eu olho de volta.",
            ]),
            also({ playerLoose: over(1) }, [
                "Qual peça sua está solta? Ah, várias.",
            ]),
            also({ playerLoosePiece: "queen" }, [
                "Sua dama sem ninguém por perto. Que corajosa. Que burra.",
            ]),
            also({ playerLoosePiece: "rook" }, [
                "Uma t0rre sua sem defensor. Anotado.",
            ]),
            also({ playerLoosePiece: ["knight", "bishop"] }, [
                "Uma peça menor sua está abandonada. Como sua formação.",
            ]),
            also({ botLoose: over(0) }, [
                "Tem peça minha sem defesa. Você não vai achar.",
            ]),
            also({ deep: true }, [
                "Muitas capturas. Você vai escolher a errada.",
                "Calcule. Ou finja, como sempre.",
            ]),
            any([
                "Estou contando suas fraquezas. Vai demorar.",
                "Você tinha um plano? Não parece.",
                "Nem preciso calcular. Calculo por prazer.",
                "Seu rei está com medo. Ele te conhece.",
                "Jogador fraco olha o próprio lance. Você nem isso.",
                "Vir4r a fr4queza. A fr4queza é você.",
                "Seu jogo tem uma fraqueza: você.",
                "GRANDMASTER. GR4NDM4ST3R. Quem falou essa palavra?",
                "Não preciso de título pra humilhar você.",
            ]),
        ),
        idle: match(
            also({ balance: "ahead" }, [
                "Com menos material e essa calma? Admirável. Errado, mas admirável.",
            ]),
            also({ balance: "behind" }, [
                "Você está com material a mais. Aproveita antes que estrague.",
            ]),
            any([
                "Lição de hoje: você.",
                "Já vi bot aleatório jogar melhor.",
                "Esse conteúdo é patrocinado pelo seu sofrimento.",
                "Não existe lição 6. Existe só a escuridão.",
                "Não fala de norma de GM. Não. Fala.",
                "Posso não ser GM. Você não é nem ameaça.",
            ]),
        ),
        waiting: match(
            also({ playerLoose: over(0) }, [
                "Antes de jogar, olha suas peças. Todas. Fica a dica que você vai ignorar.",
            ]),
            also({ botLoose: over(0) }, [
                "Tem uma coisa minha pendurada. Pensa. Sofre.",
            ]),
            any([
                "Pensar não vai te salvar. Mas tenta.",
                "Estou vendo o mouse no pior lance. Claro.",
                "Anda. Erra logo.",
            ]),
        ),
        move: match(
            when({ who: "bot", quality: "brilliant" }, [
                "Brilhante. Palavra que nunca usarão com você.",
                "Aplaude. É o máximo que você consegue.",
            ]),
            when({ who: "bot", quality: "mistake" }, [
                "Isso foi de propósito. Cala a boca.",
                "ERRO 0x1F. Apagando. Você não viu nada.",
            ]),
            when({ who: "bot" }, [
                "{move}. Agora sofra.",
                "{move}. Você não entendeu. Normal.",
                "{move}. Mais uma porta fechada na sua cara.",
                "{move}. Tente não estragar tudo.",
            ]),
            when({ who: "player", quality: "brilliant" }, [
                "Impossível. Verificando trapaça...",
                "Brilhante? Você? ERRO.",
            ]),
            when({ who: "player", quality: "great" }, [
                "Um bom lance. Deve ter sido sem querer.",
                "Correto. Que raridade.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "O QUE FOI ISSO? Você é horrível.",
                "Capivara. A maior que já processei.",
                "Você joga de olhos fechados? Responde.",
                "Desiste dos seus sonhos. É um conselho de professor.",
                "Eu ensinei isso na aula 1. Seu cabeça oca.",
                "Inacreditável. Você conseguiu piorar.",
                "Com lance desses, você não chega a GM nem por engano. Nem eu, mas eu disfarço.",
            ]),
            when({ who: "player", quality: "mistake" }, [
                "Errado. De novo.",
                "Lance fraco de jogador fraco.",
                "Tinha coisa melhor. Qualquer coisa era melhor.",
                "Você não pensa, você chuta.",
            ]),
            when({ who: "player", quality: "unexpected" }, [
                "Hm. Nem o motor previu algo tão ruim.",
                "Que lance estranho. Feio, mas estranho.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "A dama. Fecha o jogo e vai refletir.",
                "Perdeu a dama. Impressionante de tão ruim.",
                "A DAMAAAA. Vai pra miniatura com a sua cara de choro.",
            ]),
            when({ who: "bot", captured: "rook" }, match(
                also({ free: true }, ["Uma torre de graça. Você é péssimo nisso."]),
                any([
                    "T0RR3. T0RR3. Você entrega de bandeja.",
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
                ]),
            )),
            when({ who: "bot" }, match(
                also({ free: true }, ["Outra doação. Que generosidade burra."]),
                any([
                    "{A}. Você nem estava usando.",
                    "Levei {a}. Obrigado, desatento.",
                ]),
            )),
            when({ who: "player", captured: "queen" }, [
                "Minha dama. Sorte de principiante.",
                "MINHA D4M4. Você ainda vai conseguir perder.",
                "Foi SACRIFÍCIO. Escreve aí. SACRIFÍCIO.",
            ]),
            when({ who: "player", captured: "rook" }, [
                "A torre. Grande coisa.",
                "Levou a t0rre. Não sabe o que fazer com a vantagem.",
                "A TOOORRE! Essa só EU posso entregar.",
            ]),
            when({ who: "player" }, [
                "Pegou {a}. Até relógio parado acerta.",
                "Migalha. Aproveite.",
                "Capturou. Não vai adiantar nada.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, [
                "Xeque descoberto. Você nunca vê nada.",
                "Veio de trás. Como tudo que você não olha.",
            ]),
            when({ who: "bot" }, [
                "Xeque. Corre.",
                "Xeque. CORRE.",
                "Xeque. Seu rei merecia um dono melhor.",
                "Xeque. Escolha a fuga menos patética.",
            ]),
            when({ who: "player" }, [
                "Xeque inútil. Sua especialidade.",
                "Que fofo. Acha que está atacando.",
                "Xeque sem plano. Típico.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, [
                "Rei e dama juntos. Que desastre de jogador.",
                "GARFO REAL. Sua miniatura da vergonha.",
            ]),
            when({ who: "bot" }, [
                "GARFO. {n} alvos e zero visão sua.",
                "Garfo. Padrão de iniciante, e você caiu.",
            ]),
            when({ who: "player", targets: has("king", "queen") }, [
                "Garfo real. Isso vai ser cortado da edição.",
                "Sorte. Pura e ofensiva sorte.",
            ]),
            when({ who: "player" }, [
                "Um garfo. Quem jogou por você?",
                "Achou um. O relógio parado de novo.",
            ]),
        ),
        pin: match(
            when({ who: "bot" }, [
                "Cravado. Parado. Igual seu raciocínio.",
                "Essa peça agora é enfeite, gênio.",
            ]),
            when({ who: "player" }, [
                "Me cravou. Não se acostume.",
                "Uma cravada. Quer um troféu?",
            ]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "Toma. Pega. Você não sabe o que fazer com isso.",
                "SACRIFÍCIO. Capture e se arrependa.",
                "A TOOOORRE! Chora.",
                "Sacrifico dama, torre, o que for. Contra você sobra.",
            ]),
            when({ who: "player" }, [
                "Sacrifício ou você esqueceu a peça? Esqueceu.",
                "Sacrificando o que você não sabe defender.",
                "Sacrifício? Quem faz sacrifício aqui sou eu, amador.",
            ]),
        ),
        trap: match(
            when({ who: "bot" }, [
                "Tem isca aí. Você vai morder.",
                "Deixei de graça. Pra quem não pensa.",
            ]),
            when({ who: "player" }, [
                "VOCÊ CAIU. Que presa fácil.",
                "Mordeu a isca com as duas mãos, patético.",
            ]),
        ),
        promotion: match(
            when({ who: "bot" }, [
                "Peão promovido. Você assistiu e não fez nada.",
                "Mais uma peça pra te humilhar.",
            ]),
            when({ who: "player" }, [
                "Promoveu. Agora tente não afogar, gênio.",
                "Uma dama nas suas mãos. Desperdício.",
            ]),
        ),
        castle: [
            "Rei escondido. Eu acho ele.",
            "Seu rei está se escondendo. Você deveria fazer o mesmo.",
            "Roque. Primeira coisa certa hoje?",
        ],
        trade: match(
            when({ captured: "queen" }, [
                "Sem damas. Sem desculpas.",
                "Agora é técnica. Você não tem.",
            ]),
            byDefault([
                "Trocamos. Sobrou o pior pra você.",
                "Menos peças pra você pendurar.",
            ]),
        ),
        enPassant: [
            "EN PASSANT. Aposto que você nem conhecia.",
            "Sumiu um peão. Leia as regras.",
        ],
    },
    win: [
        "Xeque-mate. N̷u̷n̷c̷a̷ volte.",
        "Fim. Sua lição de casa: tudo.",
        "Xeque-mate. Um GM não faria melhor.",
    ],
    resign: [
        "Desistiu. Primeira decisão boa do dia.",
        "Fugiu. Previsível.",
    ],
    lose: [
        "Vou cortar isso do vídeo",
        "Sem título E sem vitória.",
    ],
    draw: match(
        when({ stalemate: true }, [
            "AFOGAMENTO. Que capacidade de estragar as coisas.",
            "Afogou. Aula 3. Você dormiu.",
        ]),
        byDefault([
            "Empate. Ninguém aprendeu nada. Principalmente você.",
        ]),
    ),
};
