/* Evil Coach, a versão corrompida (quando a partida está contra você). Formato por fases:
   fase (opening, middlegame, endgame, mating) ou any -> evento -> lista ou match(). Ver ../match.ts.
   "any" soma com a fase atual. Condições que também dá para usar, por exemplo:
     when({ who: "player", moveTime: over(30_000) }, [...])      // demorou mais de 30 s
     when({ botClock: under(20_000) }, [...])                    // o bot com pouco tempo
     when({ who: "player", quality: "onlyMove" }, [...])         // era o único lance
   also() soma sempre que bater (material: balance/material; peças soltas: playerLoose/botLoose). */
import { inARow } from '../cues.ts';
import { also, any, byDefault, has, match, over, under, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const EVIL_PT: Phased = {
    phased: true,
    opening: {
        warn: match(
            also({ warning: "attacked" }, [
                "Nem saiu da abertura e {s} já está pegando fogo. Parabéns.",
            ]),
            also({ warning: "loose" }, [
                "Três lances de partida e já tem peça largada. Recorde mundial de ruindade.",
            ]),
        ),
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
        warn: match(
            also({ warning: "attacked" }, [
                "Muita peça no tabuleiro, pouco cérebro na cadeira. Olha {s}.",
            ]),
        ),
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
        warn: match(
            also({ warning: "attacked" }, [
                "No final você só precisava cuidar de {s}. Só isso.",
            ]),
            also({ warning: "loose" }, [
                "É final, tem quatro peças no tabuleiro, e você ainda esquece a de {s}.",
            ]),
            also({ warning: "coming" }, [
                "Garfo no final: {s} e {s2}. É assim que sonhos morrem.",
            ]),
        ),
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
        castle: match(
            when({ who: "player" }, ["Rei escondido. Eu acho ele.", "Seu rei está se escondendo. Você deveria fazer o mesmo.", "Roque. Primeira coisa certa hoje?"]),
            byDefault(["Meu rei está guardado. O seu eu vou buscar.", "Rocado. Tenta chegar aqui."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Um garfo que espeta você mesmo. Genial.", "Isso era um garfo? Que vergonha."]),
            byDefault(["Calculei errado. Aproveite, não vai acontecer de novo."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Xeque! E lá se foi a peça. Palmas.", "Dar xeque não é jogar xadrez, gênio."]),
            byDefault(["Um xeque de graça. Considere esmola."]),
        ),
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
        warn: match(
            also({ warning: "attacked" }, [
                "{Y} em {s} vai cair e você olhando para o outro lado. Gênio.",
                "Alô? {s}. Tem alguém em casa nessa cabeça?",
                "Estou mirando {s} e você nem piscou. Que reflexo de porta.",
                "Vou levar {y}. Fica aí pensando no lanche.",
                "ERRO 0x40: o usuário não percebeu o ataque em {s}. De novo.",
            ]),
            also({ warning: "attacked", piece: "queen" }, [
                "SUA DAMA. {s}. Até uma capivara teria visto.",
                "A dama em {s}, abandonada. Você cuida de tudo assim?",
            ]),
            also({ warning: "attacked", piece: "rook" }, [
                "A torre em {s} está esperando eu passar. Obrigado, incompetente.",
                "T0RR3 em {s}. Entrega a domicílio.",
            ]),
            also({ warning: "attacked", piece: "knight" }, [
                "Seu cavalo em {s} vai morrer de tédio. Ou na minha mão.",
                "O cavalo em {s} pula em L. L de quê? De você perdendo.",
            ]),
            also({ warning: "attacked", piece: "bishop" }, [
                "O bispo em {s} vai rezar. Você devia rezar junto.",
                "Bispo em {s}, na minha mira. Você nem lembrava dele.",
            ]),
            also({ warning: "attacked", piece: "pawn" }, [
                "Vou comer o peão de {s}. Migalha, como o seu talento.",
            ]),
            also({ warning: "attacked", by: "pawn" }, [
                "Um PEÃO está ameaçando {y}. Um peão. Que humilhação.",
            ]),
            also({ warning: "loose" }, [
                "{Y} em {s} sem ninguém protegendo. Igual ao seu raciocínio.",
                "Largou {y} em {s} e foi embora. Seu quarto também é assim?",
                "Aula 4: não se larga peça. Olha {s}. Você faltou na aula 4.",
                "{s}. Só vou dizer isso. Se não entender, o problema é pior do que eu pensava.",
            ]),
            also({ warning: "loose", piece: "queen" }, [
                "Sua dama em {s} está se sentindo sozinha. Como você no ranking.",
            ]),
            also({ warning: "loose", piece: "rook" }, [
                "Torre sem guarda em {s}. Você distribui material por caridade?",
            ]),
            also({ warning: "loose", piece: "knight" }, [
                "Um cavalo órfão em {s}. Nem o dono quer saber dele.",
            ]),
            also({ warning: "loose", piece: "bishop" }, [
                "Bispo pelado em {s}. Que vergonha alheia.",
            ]),
            also({ warning: "coming" }, [
                "{s} e {s2}. Um lance meu, duas humilhações suas.",
                "Você alinhou {y} e {y2} para mim. Que aluno prestativo. Que aluno burro.",
                "Vem um garfo. Você não vai achar a casa. Você nunca acha nada.",
                "{M} está ansioso para visitar você. Dica: {s} e {s2}. Última dica da sua vida.",
            ]),
            also({ warning: "coming", by: "knight" }, [
                "Cavalo chegando em {s} e {s2}. Aprende o L ou chora.",
            ]),
        ),
        explain: [
            "Vou desenhar porque você não entende: {plan}. Se ainda tiver um neurônio, a sua tarefa é {counter}.",
            "Meu plano: {plan}. Você poderia {counter}. Mas não vai.",
            "Até conto, porque contra você não faz diferença: {plan}. O que um jogador de verdade faria? {Counter}.",
            "Presta atenção, capivara: {plan}. A saída seria {counter}. Seria.",
            "ERRO: excesso de vantagem. Vazando plano: {plan}. Remendo possível: {counter}.",
        ],
        plan: match(
            when({ idea: "kingAttack" }, [
                "vou arrombar a casa do seu rei",
                "seu rei é o convidado de honra do meu massacre",
                "tudo meu está indo atrás do seu rei, coitado",
            ]),
            when({ idea: "storm" }, [
                "meus peões vão passar por cima da casinha do seu rei",
                "vou derrubar o seu muro peão por peão",
                "uma avalanche de peões, e você embaixo",
            ]),
            when({ idea: "passer" }, [
                "o peão de {s} vai virar dama e você vai aplaudir",
                "meu peãozinho em {s} joga melhor que você e vai até o fim",
                "vou empurrar o peão de {s} enquanto você olha com essa cara",
            ]),
            when({ idea: "outpost" }, [
                "vou estacionar em {s} e morar na sua cabeça sem pagar aluguel",
                "a casa {s} agora é minha, você nem lembrava que existia",
                "um monstro em {s}, olhando feio para todo o seu exército",
            ]),
            when({ idea: "file" }, [
                "a coluna {f} é minha rodovia até a sua vergonha",
                "vou descer pela coluna {f} como um elevador sem freio",
                "a coluna {f} está aberta e você não vai nem notar",
            ]),
            when({ idea: "fianchetto" }, [
                "meu bispo em {s} é um sniper, e você anda pela rua assobiando",
                "o bispo de {s} vigia a diagonal inteira, coisa que você não sabe fazer",
                "deixa o centro para você brincar, o bispo de {s} cobra depois",
            ]),
            when({ idea: "break" }, [
                "vou rasgar o seu centro no meio",
                "tem uma explosão de peões chegando e você sem capacete",
                "vou abrir o jogo, porque em posição aberta sua ruindade brilha mais",
            ]),
            when({ idea: "weakPawn" }, [
                "aquele peão coitado em {s} é o retrato do seu jogo, e vou buscá-lo",
                "vou torturar o peão de {s} até você desistir",
                "o peão de {s} está doente, e a doença é o dono",
            ]),
            when({ idea: "develop" }, [
                "minhas peças já estão na festa e as suas ainda escolhendo roupa",
                "vou desenvolver tudo enquanto você mexe o mesmo cavalo sete vezes",
                "vou te atropelar antes das suas peças acordarem",
            ]),
        ),
        counter: match(
            when({ method: "tradeAttacker" }, [
                "trocar os meus atacantes, coisa que até você consegue",
                "se livrar de uma peça minha perto do seu rei, se souber como se troca",
                "fazer umas trocas ali em vez de fazer pose",
            ]),
            when({ method: "addDefender" }, [
                "chamar alguém para cuidar do rei, já que você não cuida",
                "trazer uma peça de volta, essa que está de férias",
                "parar de atacar o vento e defender a própria casa",
            ]),
            when({ method: "centre" }, [
                "bater no centro, palavra que você deveria pesquisar",
                "mexer um peão do meio em vez de entrar em pânico na ala",
                "responder no meio, se o seu cérebro carregar a tempo",
            ]),
            when({ method: "blockade" }, [
                "sentar uma peça na frente do peão, sentar você sabe",
                "travar o peão, do jeito que você trava quando pensa",
                "pôr um obstáculo na frente, além da sua própria ruindade",
            ]),
            when({ method: "attackPasser" }, [
                "atacar o peão antes que ele passe na sua cara",
                "ir para cima desse peão, se tiver coragem",
                "juntar peças contra o peão, mais de uma, sei que é difícil",
            ]),
            when({ method: "evict" }, [
                "enxotar a minha peça com um peão, esse objeto pequeno e redondo",
                "achar o peão que me expulsa, boa sorte na busca",
                "parar de me deixar morar aí de graça e avançar um peão",
            ]),
            when({ method: "tradeIt" }, [
                "trocar a minha peça, antes que ela pague IPTU aí",
                "oferecer uma troca naquela casa, se souber contar até dois",
                "brigar pela casa em vez de chorar por ela",
            ]),
            when({ method: "contest" }, [
                "pôr uma torre na coluna, aquelas que ficam paradas no canto",
                "disputar a coluna, se as suas torres ainda respiram",
                "enfrentar na coluna em vez de fugir como sempre",
            ]),
            when({ method: "tradeGuard" }, [
                "trocar o meu bispo, o único aqui com talento além de mim",
                "tirar o bispo do jogo, já que me vencer você não tira",
                "caçar o bispo, se você conseguir achá-lo na diagonal",
            ]),
            when({ method: "pryShield" }, [
                "atacar com o peão da ponta, aquele que você esquece que existe",
                "meter o peão da torre no meu abrigo, se tiver estômago",
                "abrir a lateral, coisa que nunca passou pela sua cabeça",
            ]),
            when({ method: "holdCentre" }, [
                "segurar o centro, com as duas mãos se precisar",
                "pôr um peão de apoio antes que tudo desabe",
                "reforçar o meio, onde o seu jogo desmorona primeiro",
            ]),
            when({ method: "defendPawn" }, [
                "proteger o coitado do peão, alguém precisa gostar dele",
                "arrumar um defensor, você que não defende nem a própria opinião",
                "cuidar desse peão antes que eu o adote",
            ]),
            when({ method: "strikeCentre" }, [
                "avançar um peão central, a aula 1 que você dormiu",
                "disputar o centro em vez de enfeitar a beirada",
                "botar um peão no meio, não dói, juro",
            ]),
            when({ method: "develop" }, [
                "tirar as peças de casa, elas não vão sozinhas",
                "desenvolver em vez de passear com a dama",
                "acordar o seu exército, já passou do meio-dia",
            ]),
        ),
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
