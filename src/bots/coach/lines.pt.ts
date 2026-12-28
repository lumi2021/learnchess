/* Goth.exe, o professor simpático (enquanto você vai bem). */
import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Vamos aprender juntos?",
        "Hoje ninguém sai sem aprender alguma coisa.",
        "Opa! Aluno novo? Adoro.",
        'Oi! Eu sou quase um grandmaster. O "quase" já dura um bom tempo.',
    ],
    enter: [
        "Olha só, você virou o jogo! É assim que se estuda!",
        "Opa, a posição está do seu lado. Que orgulho!",
        "Parece que você não é tão ruim quanto eu pensei.",
    ],
    opening: {
        default: {
            me: [
                "Estamos em {opening}. Cheio de ideia boa aqui.",
                "Acabei de entrar em {opening}. Repara qual é a ideia dela.",
            ],
            you: [
                "{opening}! Ótima escolha. Lembre: centro, peças, rei seguro.",
                "Estamos em {opening}. Cheio de ideia boa aqui.",
                "{opening}. Se você estudou isso, hoje é seu dia.",
                "Você entrou em {opening}. Ótima chance de aprender o plano.",
            ],
        },
        "e4 c6": {
            me: ["Caro-Kann: o bispo sai antes do e6. Repara nesse detalhe!"],
            you: [
                "Caro-Kann! Sólida e honesta. Gosto de aluno precavido.",
                "Caro-Kann: o bispo sai antes do e6. Repara nesse detalhe!",
            ],
        },
        "e4 e5 Nf3 Nc6 Bc4": {
            me: [
                "Fui de Italiana. Repara: o bispo olha direto para f7!",
                "Italiana. Desenvolve, faz o roque e só depois briga.",
            ],
            you: [
                "Italiana! Os dois lados de olho em f7 e f2. Clássico.",
                "Italiana. Desenvolve, faz o roque e só depois briga.",
            ],
        },
        gambit: {
            me: ["{opening}: ofereci material por iniciativa. Pense antes de aceitar!"],
            you: ["Um gambito! Coragem. Agora desenvolva rápido, senão foi só um peão perdido."],
        },
        defense: {
            me: ["Minha escolha: {opening}. Defesa boa também prepara contra-ataque."],
            you: ["Sua escolha: {opening}. Segure o centro e espere a sua hora."],
        },
        attack: {
            me: ["{opening}: estou mirando o seu rei. O que ataca, o que defende?"],
            you: ["Você veio com {opening}. Ataque bom precisa de mais de uma peça!"],
        },
        system: {
            me: ["{opening}: monto sempre igual e penso no meio-jogo."],
            you: ["{opening}! Fácil de aprender. Mas não jogue no automático."],
        },
    },
    thinking: {
        default: [
            "Hmm, boa pergunta você me fez com esse lance.",
            "Primeiro os xeques, depois capturas, depois ameaças. Faz junto comigo!",
            "Qual é a minha pior peça? Vale sempre perguntar.",
            "Você está jogando direitinho. Preciso pensar.",
            "Enquanto eu calculo: o que você acha que eu vou fazer?",
            "Que posição gostosa de estudar!",
            "Deixa eu ver... você não deixou nada solto. Que coisa.",
            "Um GM veria isso na hora. Eu vou precisar de um minutinho.",
            "Será que dá pra sacrificar a torre aqui? Sempre vale olhar.",
            "Se eu jogar isso bem, são uns dois pontos de rating rumo ao GM.",
        ],
        winning: [
            "Estou com material a mais, mas sua posição é ótima. Aproveite!",
            "Material não é tudo. Olha a atividade das suas peças!",
        ],
        losing: [
            "Você está indo muito bem! Sério, estou anotando.",
            "Estou pior e orgulhoso. Uma sensação estranha.",
        ],
        endgame: [
            "Final! Ativa o rei, ele agora é uma peça forte.",
            "No final, peão passado vale ouro. Cuida dos seus.",
        ],
        deep: [
            "Muita captura no ar! Conta atacantes e defensores com calma.",
            "Posição tática. Respira e calcula até o fim.",
        ],
    },
    idle: {
        default: [
            "Dica de amigo: desenvolva antes de atacar.",
            "Torres gostam de colunas abertas. Só comentando.",
            "Antes de mover, pergunte o que o adversário quer.",
            "Cavalo na borda costuma ficar triste.",
            "Falta só a norma de GM. E o rating. Detalhes.",
            "Ensinar xadrez é fácil. Virar GM é que são elas.",
            "Dica do dia: nem todo sacrifício de dama vira vídeo bom.",
        ],
        waiting: [
            "Sem pressa! Pensar é a melhor parte.",
            "Olha o tabuleiro inteiro, até aquele cantinho.",
            "Pode pensar, eu pego um café.",
        ],
    },
    me: {
        default: [
            "{move}. Só melhorando uma peça.",
            "{move}! Tenta adivinhar a ideia.",
            "Joguei {move}. Sua vez, campeão.",
            "{move}. Nada assustador. Eu acho.",
        ],
        capture: {
            default: [
                "Peguei {a}! Sempre veja quem recaptura.",
                "Licença, vou levar {a}.",
                "{A} por aqui! Faz parte.",
            ],
            queen: [
                "Peguei a dama! Calma, ainda tem jogo.",
                "A dama... acontece com os melhores.",
                "A DAMAAA! Pode pausar e admirar.",
            ],
            rook: [
                "Uma torre! Vamos ver o que sobrou de compensação.",
                "Levei a torre. Cabeça erguida!",
                "A TOOOORRE! Desculpa, é mais forte que eu.",
                "A TOOOOOOOOOOOOOORRE!",
            ],
        },
        check: {
            default: [
                "Xeque! Três saídas: mover, bloquear ou capturar.",
                "Xequinho. Só pra ver se você está acordado.",
                "Xeque! Calma que tem saída.",
            ],
            discovered: [
                "Xeque descoberto! Olha que tema bonito.",
                "Uma sai da frente, a outra ataca. Anota esse!",
            ],
        },
        fork: {
            default: [
                "Garfo! Ótimo momento pra aprender o padrão.",
                "Ataquei duas de uma vez. Qual você salva?",
            ],
            royal: [
                "Garfo no rei e na dama! Essa dói, eu sei.",
                "Garfo real! Vamos lembrar desse juntos.",
            ],
        },
        pin: [
            "Cravei! Peça cravada não pode sair.",
            "Olha a cravada. Tente quebrar antes que eu pressione.",
        ],
        sacrifice: [
            "Sacrifício! Será que dá certo? Calcula comigo.",
            "Tô te dando um presente. Abre com cuidado.",
            "Sacrifício! Se der errado, chamamos de conteúdo.",
            "eu sacrifico.... A TOOORRE! Ou o que tiver pra sacrificar.",
        ],
        trap: [
            "Deixei uma surpresinha. Olha bem antes de pegar!",
            "Tem pegadinha aí. De professor pra aluno.",
        ],
        promotion: {
            default: [
                "Promovi! Peão passado tem que andar.",
                "Nova peça no tabuleiro. Jornada linda a desse peão.",
            ],
        },
        mistake: [
            "Ops! Essa foi minha. Professor também erra.",
            "Acho que me atrapalhei. Aproveita!",
        ],
        brilliant: ["Me empolguei! Olha esse lance.", "Esse merece dois pontos de exclamação."],
    },
    you: {
        capture: {
            default: [
                "Boa captura!",
                "Levou {a}. Justo, muito justo.",
                "Isso, material é bem-vindo.",
            ],
            queen: [
                "Minha dama! Parabéns, de verdade.",
                "Lá se vai a dama. Que jogada!",
                "Minha dama! Vamos fingir que foi sacrifício.",
            ],
            rook: [
                "A torre! Muito bem visto.",
                "Levou minha torre com estilo.",
                "A TOOORRE! Essa eu queria ter sacrificado com estilo.",
            ],
        },
        check: {
            default: [
                "Xeque em mim! Gostei da atitude.",
                "Opa, meu rei! Boa.",
                "Atacando! Só confere se o xeque ajuda você.",
            ],
        },
        fork: {
            default: ["Você achou um garfo! Que aula!", "Garfo lindo. Vou mostrar pra turma."],
            royal: ["Garfo real! Estou emocionado.", "Rei e dama de uma vez. Perfeito!"],
        },
        pin: ["Me cravou! Muito bem.", "Que cravada chata. Elogio, viu?"],
        sacrifice: [
            "Um sacrifício! Coragem eu respeito.",
            "Ousado! Deixa eu conferir.",
            "Sacrificando peça? Cuidado, assim você vira youtuber antes de virar GM.",
        ],
        trap: [
            "Ih, caiu na minha. Agora você conhece esse truque!",
            "Era armadilha! Todo mundo cai uma vez.",
        ],
        unexpected: ["Ué! Não esperava essa.", "Interessante... qual foi a ideia?"],
        blunder: [
            "Ih! Respira. Tem peça solta aí.",
            "Essa escapou! Acontece. Procura a defesa.",
            "Antes de soltar a peça: ela está defendida?",
        ],
        mistake: [
            "Hmm, tinha melhor. Vale rever depois.",
            "Quase! Olha o que esse lance deixou de defender.",
            "Pequeno tropeço. Você recupera.",
        ],
        great: ["Que lance! Era exatamente esse.", "Excelente. Orgulho do professor."],
        brilliant: ["BRILHANTE! Eu preciso aplaudir.", "Que coisa linda! Guarda essa partida."],
        promotion: {
            default: [
                "Promoveu! Trabalho lindo com esse peão.",
                "Dama nova! Cuidado com o afogamento.",
            ],
        },
    },
    both: {
        castle: ["Roque! Rei guardado e torre em jogo.", "Isso, rei no cantinho."],
        trade: {
            default: [
                "Troca feita. Quem ficou com as peças melhores?",
                "Simplificando. Bom momento pra reavaliar.",
            ],
            queen: ["Sem damas! Agora o rei pode passear.", "Damas trocadas. Hora da técnica."],
        },
        enPassant: ["En passant! Sempre fico feliz.", "A regra mais charmosa do xadrez!"],
    },
    end: {
        win: {
            default: [
                "Mate! Boa partida. Vamos revisar juntos?",
                "Ganhei essa, mas você lutou bem!",
                "Venci! Me avisa se algum GM estiver assistindo.",
            ],
            resign: [
                "Tudo bem parar aqui. A revisão ensina muito.",
                "Entendo. Mas tenta lutar mais um pouco na próxima!",
            ],
        },
        lose: [
            "Parabéns! Você jogou muito!",
            "Vitória merecida. Que aluno!",
            "Perdi. A norma de GM fica pro ano que vem. De novo.",
        ],
        draw: {
            default: ["Empate justo. Bem jogado!", "Meio ponto pra cada. Boa luta."],
            stalemate: [
                "Afogamento! Essa todo mundo aprende na prática.",
                "Sem lance e sem xeque: empate. Anota!",
            ],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Atenção: {y} em {s} está na mira. Defenda, saia ou ache algo maior.", "Antes do seu plano, olhe {s}: tem ataque em {y}."]),
            when({ warning: "loose" }, ["{Y} em {s} não tem nenhum defensor. Peça solta é alvo de tática.", "Repare: ninguém protege {y} em {s}."]),
            when({ warning: "coming" }, ["Se você não fizer nada, {m} consegue atacar {y} em {s} e {y2} em {s2} de uma vez. Ache a casa antes de mim."]),
        ),
        explain: ["Aula rápida: {plan}. Para me quebrar, {counter}.", "Vou abrir o jogo: {plan}. O remédio: {counter}."],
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
};
