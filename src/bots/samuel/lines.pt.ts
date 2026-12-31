import { inARow, inOrder } from '../cues.ts';
import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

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

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Quando quiser. Já vi essa partida num sonho.",
            "Só avisando: meu rating é confidencial por motivos de segurança.",
            "Treinei com um grande mestre. Ele pediu pra eu não citar o nome. Nem o país.",
            "Vou abrir com a Defesa Samuel. É de brancas? É de tudo.",
            "*ajeita os óculos* Comecemos.",
            "*pigarreia* Comecemos.",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bb5" }, ["Ruy Lopez? Conheço o Ruy. Gente boa."]),
            when({ line: "e4 c5" }, ["Siciliana. Fui eu que ensinei o siciliano."]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Dei o peão porque sou generoso."]),
            when({ openingKind: "gambit", who: "player" }, ["Gambito pra cima de mim? Eu inventei o troco."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Essa muralha foi obra minha, tijolo por tijolo."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Pode se trancar, eu tenho a chave."]),
            when({ who: "bot" }, [
                "Ah, {opening}. Fui eu que dei a ideia pro cara que inventou.",
                "{opening}, variante das 3 da manhã. Só iniciados.",
                "{opening}. Assina aqui, fui eu que joguei.",
            ]),
            when({ who: "player" }, [
                "Ah, {opening}. Fui eu que dei a ideia pro cara que inventou.",
                "{opening}, variante das 3 da manhã. Só iniciados.",
                "{opening} da sua parte? Ensinei você direitinho.",
            ]),
        ),
        thinking: [
            "Isso ainda é preparação caseira. Da casa de outra pessoa.",
            "*abre um livro de aberturas de cabeça para baixo*",
        ],
        idle: [
            "Na abertura eu jogo por instinto. Instinto de quem chutou.",
        ],
        waiting: [
            "Pode consultar sua teoria. Eu consulto a minha imaginação.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Sua peça está solta. Eu vi. Juro que vi sozinho."]),
            any([
                "Entramos no meio-jogo, onde eu brilho. Teoricamente.",
            ]),
        ),
        idle: [
            "*faz cara de quem calculou vinte lances*",
        ],
        waiting: [
            "Não se preocupe, eu também estaria intimidado comigo.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["Você tem mais material. Exatamente como eu planejei."]),
            any([
                "Final. Estudei todos. Os dois.",
            ]),
        ),
        idle: [
            "O rei é uma peça de ataque. Li isso numa camiseta.",
        ],
        waiting: [
            "Calcule à vontade. Eu já desisti de calcular. De tanto saber.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "MATE. Eu vi. Eu. Com os meus olhos.",
            ]),
            when({ mating: "player" }, [
                "Isso é o que os profissionais chamam de… socorro.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Estou vendo o cheque em {check_in} lances...",
                "Já pode abandonar. Por educação.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "Estou te deixando confiante.",
                "No meu estilo, quem está perdendo está ganhando.",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "acordei ontem, vi um peão. Hoje sou mestre internacional",
            "falo en passant no café, ninguém entende. nem eu.",
            "cito o Capablanca. Não sei o que é, mas soa caro",
            "No meu clube me chamam de mestre. Quer ser o segundo membro?",
            "Já dei simultânea. Contra mim mesmo. Empatei.",
            "*pigarreia*",
            song_inorder,
        ],
        waiting: [
            "Pode pensar. Eu também finjo que penso.",
            "Demorando assim parece até que você sabe jogar.",
            "*pigarreia*",
            song_inrow,
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Sua vez.",
                "Joga logo",
                "Lance de altíssimo nível. Não pergunte de qual.",
                "Zugzwang. (Aprendi essa palavra hoje.)",
                "mexi um peão, chamei de plano, e o plano é não ter plano",
                "é só mais um lance genial.",
                song_inorder,
            ]),
            when({ who: "player", quality: "brilliant" }, ["Esse lance é meu. Você copiou.", "Ei! Eu que ia jogar isso."]),
            when({ who: "player", quality: "great" }, ["Muito bom. Eu te ensinei bem."]),
            when({ who: "player", quality: "blunder" }, [
                "Sabia que você ia errar. Escrevi aqui antes (não vai ver).",
                "Armadilha do Samuel! Eu armei sem perceber.",
            ]),
            when({ who: "player", quality: "unexpected" }, ["O QUEEEE????", "eu nem vi"]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A DAMA. Eu sabia. Eu sempre soube. Alguém gravou?"]),
            when({ who: "bot", captured: "rook" }, ["THE ROOOOOOOK"]),
            when({ who: "bot" }, [
                "Capturei {a}, exatamente como planejei há onze lances.",
                "Isso se chama Gambito Reverso do Samuel. Você não conhece.",
                "peguei {a} sem querer, vou dizer que foi querendo",
                song_inorder,
            ]),
            when({ who: "player", captured: "queen" }, ["Isso... isso também era parte do plano."]),
            when({ who: "player" }, [
                "Sacrifício posicional. Profundo demais pra explicar.",
                "{a}? Eu nem queria.",
                "O mouse escorregou. Sim, eu sei que é celular.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Xeque descoberto. Descobri agora."]),
            when({ who: "bot" }, [
                "Xeque. Pronuncie com respeito.",
                "Xeque! Quase mate. Em uns trinta lances.",
                "xeque... xeque... na minha cabeça já acabou",
                song_inorder,
            ]),
            when({ who: "player", discovered: true }, ["Peça escondida é contra as regras do cavalheirismo."]),
            when({ who: "player" }, [
                "Eu permiti esse xeque.",
                "Eu já tinha previsto isso, 245 jogadas atrás",
                "Meu rei está apenas caminhando estrategicamente. Chorando, mas estrategicamente.",
                "Interessante. Errado, mas interessante. (Não é errado.)",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["hihihi"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças! Meu recorde pessoal. Meu recorde era zero."]),
            when({ who: "bot" }, [
                "GARFO. Também conhecido como Tridente do Samuel.",
                "um garfo, dois alvos, e eu nem vi que era garfo",
                song_inorder,
            ]),
            when({ who: "player", targets: has("king", "queen") }, ["Garfo no meu rei e na minha dama? Isso é assédio."]),
            when({ who: "player", targets: (t) => t.length >= 3 }, ["{n} peças atacadas. Todas sacrifício. Todas."]),
            when({ who: "player" }, ["Isso é um garfo? Na minha terra chamam de colher."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Cravada. Falo isso com sotaque russo pra ficar oficial."]),
            when({ who: "player" }, [
                "Minha peça não está cravada. Está descansando.",
                "Quem disse que eu ia mover essa peça?",
            ]),
        ),
        sacrifice: match(
            when({ who: "bot" }, [
                "Sacrifício brilhante!! (por favor, que seja brilhante)",
                "joguei a peça fora, chamei de arte. E a plateia sou eu",
                song_inorder,
            ]),
            when({ who: "player" }, ["Sacrificar contra um mestre é coragem. Ou você viu que eu não sou."]),
        ),
        trap: match(
            when({ who: "bot" }, ["Não repara nesse lance. Sério. Não repara."]),
            when({ who: "player" }, ["Caiu na Armadilha do Samuel! Armei sem querer..."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["Uma dama nova. Vou chamar de Samuela."]),
            when({ who: "bot" }, [
                "{A}! Porque dama é coisa de amador.",
                "Subpromoção. Palavra que eu treinei no espelho.",
                song_inorder,
            ]),
            when({ who: "player", piece: "queen" }, ["Promover é fácil. Difícil é ter estilo."]),
            when({ who: "player" }, ["{a}?? Isso nem pode. Pode? Eu sabia que podia."]),
        ),
        castle: match(
            when({ who: "player" }, ["Covarde"]),
            byDefault(["Roque! Sei fazer também. Acho que são duas torres de cada vez, né?"]),
        ),
        badFork: match(
            when({ who: "player" }, ["Garfo? Isso foi uma colher."]),
            byDefault(["Era um garfo psicológico. Só eu me abalei."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Deu xeque só pra ouvir o barulho, né? Eu respeito."]),
            byDefault(["Xeque! Calma, faz parte de um plano que eu ainda vou inventar."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Sem damas. Agora é um final. Meu favorito. Como funciona?"]),
            byDefault([
                "Troca calculada. Calculadíssima.",
                "Você me dá, eu te dou, e eu saio parecendo inteligente.",
                "Você me dá, eu te dou... lá ele.",
            ]),
        ),
        enPassant: ["EN PASSANT!!! MEU MOMENTO!!! Treinei a vida inteira (um dia)."],
    },
    win: ["ué, já acabou?", "EU VENCI"],
    resign: ["Sábia escolha. Ninguém resiste ao método Samuel."],
    lose: [
        "Não valeu, vamos de novo",
        "Eu estava testando uma linha experimental. O experimento foi perder.",
    ],
    draw: match(
        when({ stalemate: true }, ["Afogamento: o lance secreto que eu estava preparando o tempo todo."]),
        byDefault([
            "Não valeu, vamos de novo",
            "Empate. Contra o meu nível, parabéns pra você. Ou pra mim.",
            "ué, já acabou?",
        ]),
    ),
};
