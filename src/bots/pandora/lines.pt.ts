import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "miau. eu existia antes da primeira casa ser pintada.",
        "sente-se, pequeno. o universo tem sessenta e quatro quartos e eu durmo em todos.",
        "abra com o que quiser. todos os começos ronronam igual no fim.",
        "você chama de partida. eu chamo de um verso curto.",
        "a caixa está fechada. por enquanto, você ainda é livre. prrr.",
        "essa partida já foi encerrada.",
    ],
    opening: {
        "d4 d5 c4": ["um gambito de dama. a rainha sabe que foi apostada?"],
        "e4 e5 f4": ["o gambito do rei. um coração aberto. que apetitoso."],
        "default": {
            me: ["{opening}. eu estava lá quando ela ainda não tinha nome.", "{opening}. uma canção antiga. ronrono junto.", "{opening}. eu a desenrolei como um novelo."],
            you: ["{opening}. eu estava lá quando ela ainda não tinha nome.", "{opening}. uma canção antiga. ronrono junto.", "{opening}. foi você quem abriu essa caixa."],
        },
        "gambit": {
            me: ["{opening}. deixei um peão no chão. gatos derrubam coisas."],
            you: ["você me oferece um peão. oferendas são bem-vindas."],
        },
        "defense": {
            me: ["{opening}. me enrolei na minha própria fortaleza."],
            you: ["{opening}. você se protege. de quê, exatamente?"],
        },
    },
    thinking: {
        winning: [
            "o fim já chegou. ele só está sendo educado.",
            "eu poderia terminar. mas quem apressa o pôr do sol?",
        ],
        losing: [
            "curioso. nem os deuses conhecem todas as esquinas.",
            "o escuro antes da aurora também é meu.",
        ],
        default: [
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
        ],
    },
    idle: {
        waiting: [
            "demore. as montanhas demoraram.",
            "*deita sobre o relógio e o tempo para de importar*",
            "pensar é bonito de assistir, mesmo quando não adianta.",
            "não se esforce, o resultado já foi decidido.",
            "tic. tac.",
        ],
        default: [
            "sou o gato dentro e fora da caixa.",
            "a esperança ficou no fundo da caixa. eu deito em cima dela.",
            "humanos contam pontos. gatos contam eternidades.",
            "um peão é uma rainha que ainda não lembrou.",
            "todo tabuleiro é uma janela. eu sento no parapeito.",
            "me faça carinho. até o infinito gosta.",
        ],
    },
    me: {
        capture: {
            queen: [
                "a rainha se apaga como vela. que bonita a fumaça.",
                "sua dama agora é uma lembrança. cuide bem dela.",
            ],
            default: [
                "{a} retorna à caixa. tudo retorna.",
                "*derruba {a} da borda do mundo*",
                "não tirei {a} de você. {a} nunca foi seu.",
            ],
        },
        check: {
            discovered: ["eu estava atrás o tempo todo. sempre estou."],
            default: [
                "miau. o seu rei ouviu o próprio nome.",
                "xeque. é apenas o universo batendo à porta.",
                "pequeno rei, olhe para cima.",
            ],
        },
        promotion: {
            queen: ["o peão lembrou quem era."],
            default: ["{a}. a coroa é vulgar."],
        },
        fork: {
            royal: ["o rei e a rainha, lado a lado na minha pata. que romântico."],
            "3+": ["{n} destinos, uma só pata."],
            default: ["dois caminhos, ambos meus.", "escolha qual filho salvar. miau."],
        },
        pin: ["fique. a eternidade começa em ficar parado."],
        sacrifice: [
            "aceite a oferenda. leia as letras miúdas nas estrelas.",
            "ofereço carne ao rio. o rio devolve o mar.",
        ],
        trap: [
            "deixei um docinho no caminho. prrr.",
            "olhe com os olhos, não com a fome.",
            "nem toda porta aberta é convite. essa é.",
        ],
        default: [
            "eis. não precisa entender agora.",
            "deixei uma pergunta sobre o tabuleiro.",
            "uma pincelada. o quadro vem depois.",
            "*empurra o destino um pouquinho para a beirada*",
            "sua vez de acreditar que escolhe.",
            "parece pequeno. sementes também.",
        ],
    },
    you: {
        capture: {
            queen: ["você levou a minha dama. levaria a lua também?"],
            default: [
                "você levou o que eu deixei cair. é assim que a chuva funciona.",
                "perder é só dar outro nome ao espaço que se abriu.",
                "*pisca devagar* guarde. vai pesar.",
            ],
        },
        check: {
            discovered: ["algo estava escondido. até eu gosto de surpresas."],
            default: [
                "um xeque. como é doce tentar.",
                "*boceja e o rei se move um palmo*",
                "quem é eterno não tem pressa de fugir.",
            ],
        },
        promotion: {
            queen: ["você criou uma rainha. toda criação cobra um preço. miau."],
            default: ["{a}? um artista. eu quase aplaudo."],
        },
        fork: {
            royal: ["você prendeu meu rei e minha rainha juntos. que audácia adorável."],
            "3+": ["{n} das minhas coisas sob a sua sombra. por um instante."],
            default: ["você põe a mesa para. que gentil."],
        },
        pin: ["prendeu minha peça. não se prende o vento, mas tente."],
        sacrifice: ["um sacrifício para mim? faz séculos. que saudade."],
        trap: [
            "ah. você mordeu. todos mordem, no fim.",
            "o peixe e o anzol se reconhecem. miau.",
            "a caixa agradece a visita.",
        ],
        brilliant: [
            "*para de ronronar* quem te contou?",
            "um relâmpago na mão de um mortal. guarde. é raro.",
        ],
        great: [
            "hm. por um instante você enxergou como eu. cuidado, vicia.",
            "bela. vou pendurar na minha parede de estrelas.",
        ],
        blunder: [
            "ah. o fio se soltou.",
            "não chore pelo lance. ele sempre ia acontecer.",
            "*inclina a cabeça* que flor estranha você plantou.",
        ],
    },
    both: {
        castle: ["o rei entrou numa caixa. conheço bem as caixas."],
        trade: {
            queen: ["as duas rainhas partiram. restam só as verdades pequenas."],
            default: [
                "dou e recebo. as marés fazem o mesmo.",
                "dois somem, o quadro fica mais nítido.",
            ],
        },
        enPassant: ["de passagem, como todas as coisas."],
    },
    end: {
        win: {
            resign: [
                "entregar-se também é uma forma de sabedoria. miau.",
                "já vai? a caixa vai guardar o seu lugar.",
            ],
            default: [
                "e assim o quadro está pronto. você foi uma linda cor.",
                "não perdeu. apenas voltou para a caixa. miau.",
                "durma, pequeno. amanhã você vai achar que foi sorte.",
            ],
        },
        lose: [
            "então o mortal escreveu um verso que eu não conhecia. prrr.",
            "eu permiti? eu não permiti. que sensação nova.",
        ],
        draw: {
            stalemate: ["o nada se moveu. o nada venceu nós dois."],
            default: ["nem luz nem sombra venceu. assim o mundo continua."],
        },
    },
};
