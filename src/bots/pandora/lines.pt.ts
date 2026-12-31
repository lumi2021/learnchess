import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "miau. eu existia antes da primeira casa ser pintada.",
            "sente-se, pequeno. o universo tem sessenta e quatro quartos e eu durmo em todos.",
            "abra com o que quiser. todos os começos ronronam igual no fim.",
            "você chama de partida. eu chamo de um verso curto.",
            "a caixa está fechada. por enquanto, você ainda é livre. prrr.",
            "essa partida já foi encerrada.",
        ],
        opening: match(
            when({ line: "d4 d5 c4" }, ["um gambito de dama. a rainha sabe que foi apostada?"]),
            when({ line: "e4 e5 f4" }, ["o gambito do rei. um coração aberto. que apetitoso."]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. deixei um peão no chão. gatos derrubam coisas."]),
            when({ openingKind: "gambit", who: "player" }, ["você me oferece um peão. oferendas são bem-vindas."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. me enrolei na minha própria fortaleza."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. você se protege. de quê, exatamente?"]),
            when({ who: "bot" }, ["{opening}. eu estava lá quando ela ainda não tinha nome.", "{opening}. uma canção antiga. ronrono junto.", "{opening}. eu a desenrolei como um novelo."]),
            when({ who: "player" }, ["{opening}. eu estava lá quando ela ainda não tinha nome.", "{opening}. uma canção antiga. ronrono junto.", "{opening}. foi você quem abriu essa caixa."]),
        ),
        thinking: [
            "*empurra um peão com a pata, sem olhar*",
            "todo universo começa arrumadinho. eu resolvo isso.",
        ],
        idle: [
            "os primeiros lances são os que o tempo mais repete. e menos entende.",
        ],
        waiting: [
            "escolha. as outras escolhas vão dormir comigo.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["uma coisinha sua ficou sozinha na beira da mesa."]),
            any([
                "o novelo embaraçou. que delícia.",
            ]),
        ),
        idle: [
            "*derruba uma possibilidade da prateleira*",
        ],
        waiting: [
            "entre o seu pensamento e a sua mão cabe um império.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["eu guardei mais brinquedos. prrr."]),
            any([
                "restam poucos. eles sussurram mais alto.",
            ]),
        ),
        idle: [
            "no fim, todo rei sai para passear sozinho.",
        ],
        waiting: [
            "a noite é comprida. eu enxergo nela.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "a caixa está quase aberta. não olhe.",
            ]),
            when({ mating: "player" }, [
                "*orelhas para trás* uma das minhas vidas acaba de ser mencionada.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "o fim já chegou. ele só está sendo educado.",
                "eu poderia terminar. mas quem apressa o pôr do sol?",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "curioso. nem os deuses conhecem todas as esquinas.",
                "o escuro antes da aurora também é meu.",
            ]),
            byDefault([
                "o silêncio entre dois lances é onde eu moro.",
                "consigo ouvir os gritos da sua mente perturbada.",
                "*lambe a pata enquanto impérios caem*",
                "vejo mil tabuleiros. em um deles você sorri.",
                "o tempo é um novelo. puxo um fio.",
                "*olha fixamente para um canto onde não há nada. há.*",
                "pintar é escolher o que fica em branco.",
                "toda peça sonha que anda sozinha.",
                "a noite é preta, o dia é branco, e eu sou laranja.",
                "o que você chama de erro eu chamo de porta.",
                "prrrrr… as estrelas também calculam.",
            ]),
        ),
        idle: [
            "sou o gato dentro e fora da caixa.",
            "a esperança ficou no fundo da caixa. eu deito em cima dela.",
            "humanos contam pontos. gatos contam eternidades.",
            "um peão é uma rainha que ainda não lembrou.",
            "todo tabuleiro é uma janela. eu sento no parapeito.",
            "me faça carinho. até o infinito gosta.",
        ],
        waiting: [
            "demore. as montanhas demoraram.",
            "*deita sobre o relógio e o tempo para de importar*",
            "pensar é bonito de assistir, mesmo quando não adianta.",
            "não se esforce, o resultado já foi decidido.",
            "tic. tac.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "eis. não precisa entender agora.",
                "deixei uma pergunta sobre o tabuleiro.",
                "uma pincelada. o quadro vem depois.",
                "*empurra o destino um pouquinho para a beirada*",
                "sua vez de acreditar que escolhe.",
                "parece pequeno. sementes também.",
            ]),
            when({ who: "player", quality: "brilliant" }, [
                "*para de ronronar* quem te contou?",
                "um relâmpago na mão de um mortal. guarde. é raro.",
            ]),
            when({ who: "player", quality: "great" }, [
                "hm. por um instante você enxergou como eu. cuidado, vicia.",
                "bela. vou pendurar na minha parede de estrelas.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "ah. o fio se soltou.",
                "não chore pelo lance. ele sempre ia acontecer.",
                "*inclina a cabeça* que flor estranha você plantou.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "a rainha se apaga como vela. que bonita a fumaça.",
                "sua dama agora é uma lembrança. cuide bem dela.",
            ]),
            when({ who: "bot" }, [
                "{a} retorna à caixa. tudo retorna.",
                "*derruba {a} da borda do mundo*",
                "não tirei {a} de você. só devolvi ao silêncio.",
            ]),
            when({ who: "player", captured: "queen" }, ["você levou a minha dama. levaria a lua também?"]),
            when({ who: "player" }, [
                "você levou o que eu deixei cair. é assim que a chuva funciona.",
                "perder é só dar outro nome ao espaço que se abriu.",
                "*pisca devagar* guarde. vai pesar.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["eu estava atrás o tempo todo. sempre estou."]),
            when({ who: "bot" }, [
                "miau. o seu rei ouviu o próprio nome.",
                "xeque. é apenas o universo batendo à porta.",
                "pequeno rei, olhe para cima.",
            ]),
            when({ who: "player", discovered: true }, ["algo estava escondido. até eu gosto de surpresas."]),
            when({ who: "player" }, [
                "um xeque. como é doce tentar.",
                "*boceja e o rei se move um palmo*",
                "quem é eterno não tem pressa de fugir.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["o rei e a rainha, lado a lado na minha pata. que romântico."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} destinos, uma só pata."]),
            when({ who: "bot" }, ["dois caminhos, ambos meus.", "escolha qual filho salvar. miau."]),
            when({ who: "player", targets: has("king", "queen") }, ["você prendeu meu rei e minha rainha juntos. que audácia adorável."]),
            when({ who: "player", targets: (t) => t.length >= 3 }, ["{n} das minhas coisas sob a sua sombra. por um instante."]),
            when({ who: "player" }, ["você põe a mesa para. que gentil."]),
        ),
        pin: match(
            when({ who: "bot" }, ["fique. a eternidade começa em ficar parado."]),
            when({ who: "player" }, ["prendeu minha peça. não se prende o vento, mas tente."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "aceite a oferenda. leia as letras miúdas nas estrelas.",
                "ofereço carne ao rio. o rio devolve o mar.",
            ]),
            when({ who: "player" }, ["um sacrifício para mim? faz séculos. que saudade."]),
        ),
        trap: match(
            when({ who: "bot" }, [
                "deixei um docinho no caminho. prrr.",
                "olhe com os olhos, não com a fome.",
                "nem toda porta aberta é convite. essa é.",
            ]),
            when({ who: "player" }, [
                "ah. você mordeu. todos mordem, no fim.",
                "o peixe e o anzol se reconhecem. miau.",
                "a caixa agradece a visita.",
            ]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["o peão lembrou quem era."]),
            when({ who: "bot" }, ["{a}. a coroa é vulgar."]),
            when({ who: "player", piece: "queen" }, ["você criou uma rainha. toda criação cobra um preço. miau."]),
            when({ who: "player" }, ["{a}? um artista. eu quase aplaudo."]),
        ),
        castle: ["o rei entrou numa caixa. conheço bem as caixas."],
        badFork: match(
            when({ who: "player" }, ["quem tenta segurar duas luas deixa cair a própria mão."]),
            byDefault(["*estende a pata para dois pássaros. ambos riem.*"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["um grito no escuro. o escuro agradece a oferenda."]),
            byDefault(["bati à porta do rei. deixei lá um pedaço de mim."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["as duas rainhas partiram. restam só as verdades pequenas."]),
            byDefault([
                "dou e recebo. as marés fazem o mesmo.",
                "dois somem, o quadro fica mais nítido.",
            ]),
        ),
        enPassant: ["de passagem, como todas as coisas."],
        warn: match(
            when({ warning: "attacked" }, ["Miau. Alguém está olhando fixo para {s}…"]),
            when({ warning: "loose" }, ["Coisas soltas na beirada da mesa caem. {s}, por exemplo."]),
            when({ warning: "coming" }, ["Duas presas, um pulo: {s} e {s2}. Ronron."]),
        ),
        explain: ["Miau… {plan}. Um gato esperto diria: {counter}."],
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
    win: [
        "e assim o quadro está pronto. você foi uma linda cor.",
        "não perdeu. apenas voltou para a caixa. miau.",
        "durma, pequeno. amanhã você vai achar que foi sorte.",
    ],
    resign: [
        "entregar-se também é uma forma de sabedoria. miau.",
        "já vai? a caixa vai guardar o seu lugar.",
    ],
    lose: [
        "então o mortal escreveu um verso que eu não conhecia. prrr.",
        "eu permiti? eu não permiti. que sensação nova.",
    ],
    draw: match(
        when({ stalemate: true }, ["o nada se moveu. o nada venceu nós dois."]),
        byDefault(["nem luz nem sombra venceu. assim o mundo continua."]),
    ),
};
