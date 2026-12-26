import { inARow, inOrder } from "../cues";
import type { Lines } from "../types";

const lyrics = [
    "🎵 stand still, eyes closed",
    "🎵 let the clock just tick by-y-y",
    "🎵 pin knights, loose pawns",
    "🎵 if I lose at least i tri-i-i-ed",
    "🎵 magnus, touch me (🥀)",
    "🎵 make me part of your desi-i-i-gn",
    "🎵 rooks be beside us",
    "🎵 I trade pieces for the very last TIIIIME",

    "🎵 I don't think, restless",
    "🎵 larping loud while I lose my mi-i-ind",
    "🎵 one check, no stress",
    "🎵 all my pieces left behi-i-i-nd",
    "🎵 king in the corner",
    "🎵 one pawn left and they'll still be fine",
    "🎵 lean in, let go",
    "🎵 I trade pieces for the very last TIIIIME",
];

const song_inorder = inOrder(lyrics);
const song_inrow = inARow(lyrics);

export const LINES_PT: Lines = {
    start: [
        "Quando quiser. Já vi essa partida num sonho.",
        "Só avisando: meu rating é confidencial por motivos de segurança.",
        "Treinei com um grande mestre. Ele pediu pra eu não citar o nome. Nem o país.",
        "Vou abrir com a Defesa Samuel. É de brancas? É de tudo.",
        "*ajeita os óculos* Comecemos.",
        "*pigarreia* Comecemos.",
    ],
    opening: {
        "e4 c5": ["Siciliana. Fui eu que ensinei o siciliano."],
        "e4 e5 Nf3 Nc6 Bb5": ["Ruy Lopez? Conheço o Ruy. Gente boa."],
        default: {
            me: [
                "Ah, {opening}. Fui eu que dei a ideia pro cara que inventou.",
                "{opening}, variante das 3 da manhã. Só iniciados.",
                "{opening}. Assina aqui, fui eu que joguei.",
            ],
            you: [
                "Ah, {opening}. Fui eu que dei a ideia pro cara que inventou.",
                "{opening}, variante das 3 da manhã. Só iniciados.",
                "{opening} da sua parte? Ensinei você direitinho.",
            ],
        },
        gambit: {
            me: ["{opening}. Dei o peão porque sou generoso."],
            you: ["Gambito pra cima de mim? Eu inventei o troco."],
        },
        defense: {
            me: ["{opening}. Essa muralha foi obra minha, tijolo por tijolo."],
            you: ["{opening}. Pode se trancar, eu tenho a chave."],
        },
    },
    thinking: {
        losing: [
            "Estou te deixando confiante.",
            "No meu estilo, quem está perdendo está ganhando.",
        ],
        winning: [
            "Estou vendo o cheque em {check_in} lances...",
            "Já pode abandonar. Por educação.",
        ],
        default: [
            "hm...",
            "hmm...",
            "hmmm...",
            "hmmmm...",
            "hmmmmm...",
            "hmmmmmm...",
            "hmmmmmmm...",
            "hmmmmmmmm...",
            "hmmmmmmmmm...",
            "hmmmmmmmmmm...",
            "hmmmm... posição clássica de 1847.",
            "Calculando 40 lances. Já estou no 2.",
            "*apoia o queixo na mão igual nos filmes*",
            "Isso aqui é teoria. Qual teoria? A boa.",
            "Como eu expliquei no meu livro (ainda não escrito)...",
            "O cavalo anda em... calma, é uma pergunta retórica.",
            "Vou fingir que estou olhando a ala da dama.",
            "*pigarreia*",
            song_inrow,
        ],
    },
    idle: {
        waiting: [
            "Pode pensar. Eu também finjo que penso.",
            "Demorando assim parece até que você sabe jogar.",
            "*pigarreia*",
            song_inrow,
        ],
        default: [
            "acordei ontem, vi um peão. Hoje sou mestre internacional",
            "falo en passant no café, ninguém entende. nem eu.",
            "cito o Capablanca. Não sei o que é, mas soa caro",
            "No meu clube me chamam de mestre. Quer ser o segundo membro?",
            "Já dei simultânea. Contra mim mesmo. Empatei.",
            "*pigarreia*",
            song_inorder,
        ],
    },
    me: {
        capture: {
            queen: ["A DAMA. Eu sabia. Eu sempre soube. Alguém gravou?"],
            rook: ["THE ROOOOOOOK"],
            default: [
                "{A} capturado, exatamente como planejei há onze lances.",
                "Isso se chama Gambito Reverso do Samuel. Você não conhece.",
                "peguei {a} sem querer, vou dizer que foi querendo",
                song_inorder,
            ],
        },
        check: {
            discovered: ["Xeque descoberto. Descobri agora."],
            default: [
                "Xeque. Pronuncie com respeito.",
                "Xeque! Quase mate. Em uns trinta lances.",
                "xeque... xeque... na minha cabeça já acabou",
                song_inorder,
            ],
        },
        promotion: {
            queen: ["Uma dama nova. Vou chamar de Samuela."],
            default: [
                "{A}! Porque dama é coisa de amador.",
                "Subpromoção. Palavra que eu treinei no espelho.",
                song_inorder,
            ],
        },
        fork: {
            royal: ["hihihi"],
            "3+": ["{n} peças! Meu recorde pessoal. Meu recorde era zero."],
            default: [
                "GARFO. Também conhecido como Tridente do Samuel.",
                "um garfo, dois alvos, e eu nem vi que era garfo",
                song_inorder,
            ],
        },
        pin: ["Cravada. Falo isso com sotaque russo pra ficar oficial."],
        sacrifice: [
            "Sacrifício brilhante!! (por favor, que seja brilhante)",
            "joguei a peça fora, chamei de arte. E a plateia sou eu",
            song_inorder,
        ],
        trap: ["Não repara nesse lance. Sério. Não repara."],
        default: [
            "Sua vez.",
            "Joga logo",
            "Lance de altíssimo nível. Não pergunte de qual.",
            "Zugzwang. (Aprendi essa palavra hoje.)",
            "mexi um peão, chamei de plano, e o plano é não ter plano",
            "é só mais um lance genial.",
            song_inorder,
        ],
    },
    you: {
        capture: {
            queen: ["Isso... isso também era parte do plano."],
            default: [
                "Sacrifício posicional. Profundo demais pra explicar.",
                "{a}? Eu nem queria.",
                "O mouse escorregou. Sim, eu sei que é celular.",
            ],
        },
        check: {
            discovered: ["Peça escondida é contra as regras do cavalheirismo."],
            default: [
                "Eu permiti esse xeque.",
                "Eu já tinha previsto isso, 245 jogadas atrás",
                "Meu rei está apenas caminhando estrategicamente. Chorando, mas estrategicamente.",
                "Interessante. Errado, mas interessante. (Não é errado.)",
            ],
        },
        promotion: {
            queen: ["Promover é fácil. Difícil é ter estilo."],
            default: ["{a}?? Isso nem pode. Pode? Eu sabia que podia."],
        },
        fork: {
            royal: ["Garfo no meu rei e na minha dama? Isso é assédio."],
            "3+": ["{n} peças atacadas. Todas sacrifício. Todas."],
            default: ["Isso é um garfo? Na minha terra chamam de colher."],
        },
        pin: [
            "Minha peça não está cravada. Está descansando.",
            "Quem disse que eu ia mover essa peça?",
        ],
        sacrifice: ["Sacrificar contra um mestre é coragem. Ou você viu que eu não sou."],
        trap: ["Caiu na Armadilha do Samuel! Armei sem querer..."],
        unexpected: ["O QUEEEE????", "eu nem vi"],
        brilliant: ["Esse lance é meu. Você copiou.", "Ei! Eu que ia jogar isso."],
        great: ["Muito bom. Eu te ensinei bem."],
        blunder: [
            "Sabia que você ia errar. Escrevi aqui antes (não vai ver).",
            "Armadilha do Samuel! Eu armei sem perceber.",
        ],
    },
    both: {
        castle: ["Covarde", "Roque! Sei fazer também. Acho que são duas torres de cada vez, né?"],
        trade: {
            queen: ["Sem damas. Agora é um final. Meu favorito. Como funciona?"],
            default: [
                "Troca calculada. Calculadíssima.",
                "Você me dá, eu te dou, e eu saio parecendo inteligente.",
                "Você me dá, eu te dou... lá ele.",
            ],
        },
        enPassant: ["EN PASSANT!!! MEU MOMENTO!!! Treinei a vida inteira (um dia)."],
    },
    end: {
        win: {
            resign: ["Sábia escolha. Ninguém resiste ao método Samuel."],
            default: ["ué, já acabou?", "EU VENCI"],
        },
        lose: [
            "Não valeu, vamos de novo",
            "Eu estava testando uma linha experimental. O experimento foi perder.",
        ],
        draw: [
            "Não valeu, vamos de novo",
            "Empate. Contra o meu nível, parabéns pra você. Ou pra mim.",
            "ué, já acabou?",
        ],
    },
};
