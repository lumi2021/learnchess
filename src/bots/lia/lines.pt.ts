import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "oi! acabei de ver um vídeo de 40 minutos sobre abertura, tô perigosa",
        "boa partida! por favor joga a linha que eu estudei",
        "bora. abri meu caderninho",
        "se você jogar 1. b3 eu vou embora",
    ],
    opening: {
        "e4 e5 Nf3 Nc6 Bc4": ["a Italiana! essa eu sei de cor até o lance 8"],
        "e4 c5": ["siciliana. o vídeo tinha 3 horas, vi 12 minutos"],
        "default": {
            me: ["aaaa {opening}! isso eu sei", "{opening}. fiz resumo disso, pode vir", "consegui fazer {opening}!! igual no resumo"],
            you: ["aaaa {opening}! isso eu sei", "{opening}. fiz resumo disso, pode vir", "você fez {opening}! peraí que eu lembro dessa"],
        },
        "gambit": {
            me: ["{opening}: dei um peão de propósito, juro"],
            you: ["gambito?? isso cai na prova?"],
        },
        "defense": {
            me: ["fui de {opening}, a mais segura que eu sei"],
            you: ["{opening}. você estudou essa, né"],
        },
    },
    thinking: {
        winning: [
            "se eu entregar essa eu desinstalo",
            "calma, Lia, sem afobar",
            "tô gostando muito dessa partida",
        ],
        losing: [
            "preciso ver a parte 2 do vídeo",
            "ainda tem jogo, eu acho, espero",
            "ok, modo sobrevivência",
        ],
        default: [
            "o que o cara do vídeo faria aqui…",
            "controlar o centro, desenvolver, rocar. ok",
            "isso eu já vi em algum lugar",
            "saí da teoria, socorro",
            "deixa eu calcular direito dessa vez",
            "se eu vou ali, você vem aqui, aí eu… esqueci",
            "qual peça minha tá dormindo?",
            "tem uma ideia, mas não confio nela",
            "peça defendida, peça defendida, peça… opa",
            "preciso de um plano. qualquer um",
        ],
    },
    idle: {
        waiting: [
            "tá estudando a posição ou o celular?",
            "enquanto isso vou rever minhas anotações",
            "sem pressão. mas tô curiosa",
        ],
        default: [
            "final de torre é o tema do vídeo que eu nunca abro",
            "meu rating subiu 30 pontos essa semana e desceu 45",
            "você tem uma abertura favorita?",
            "eu sonho com garfo de cavalo. literalmente",
            "café + xadrez = tremedeira",
            "jurei que hoje ia calcular com calma",
        ],
    },
    me: {
        capture: {
            queen: [
                "EU PEGUEI A DAMA. vou printar pro grupo",
                "pausa. sua dama. eu preciso respirar",
            ],
            default: [
                "{A}! isso tava no vídeo",
                "calculei duas vezes: {a} era meu",
                "desculpa {por}, foi mais forte que eu",
                "ok, isso deu certo??",
            ],
        },
        check: {
            discovered: ["xeque descoberto! descoberto por mim também, agora"],
            default: [
                "xeque! com respeito",
                "xeque. falei baixinho pra não assustar",
                "olha o xeque",
            ],
        },
        promotion: {
            queen: ["peão promovido!! isso nunca acontece comigo"],
            default: ["subpromoção: {a}. sempre quis fazer isso"],
        },
        fork: {
            royal: ["GARFO REAL. eu fiz um garfo real. vou emoldurar"],
            "3+": ["{n} peças?! isso nem tava no vídeo"],
            default: ["UM GARFO. um garfo meu, não em mim!"],
        },
        pin: ["cravada! essa eu estudei"],
        sacrifice: ["sacrifiquei. se der errado, foi de propósito mesmo assim"],
        default: [
            "acho que é isso",
            "joguei com convicção, sem garantia",
            "anotado",
            "sua vez (seja gentil)",
            "lance de livro. de algum livro",
            "não me orgulho, mas tá jogado",
        ],
    },
    you: {
        capture: {
            queen: ["não. não não não. a dama não", "vou fingir que foi gambito"],
            default: [
                "ah, {a}. não, tudo bem, eu só estudei tanto",
                "como que eu não vi {a}?",
                "vou culpar os óculos",
                "isso não tava no roteiro",
            ],
        },
        check: {
            discovered: ["descoberto... eu devia ter visto a peça de trás"],
            default: [
                "ok, respira",
                "eu devia ter rocado",
                "xeque? já? tá cedo",
                "meu rei quer deixar registrado o protesto",
            ],
        },
        promotion: {
            queen: ["deixei o peão passar, né. clássico", "ok, agora complicou de verdade"],
            default: ["{a}?? você viu algo que eu não vi, né"],
        },
        fork: ["o garfo. meu eterno inimigo"],
        pin: ["tô cravada. emocionalmente também"],
        sacrifice: ["um sacrifício contra mim? pânico controlado"],
        brilliant: ["isso foi brilhante de verdade. vou printar"],
        great: ["vou anotar esse no caderninho", "que raiva de lance bom", "isso é nível de vídeo"],
        blunder: [
            "peraí… isso tá solto?",
            "acho que achei uma coisa. não me apressa",
            "tem certeza? porque eu tô vendo algo",
        ],
    },
    both: {
        castle: [
            "roque: o único conselho que eu sigo sempre",
            "rei em segurança, coração tranquilo",
        ],
        trade: {
            queen: ["sem damas. agora é final. não vi essa aula"],
            default: ["troca feita. o vídeo dizia pra trocar quando... esqueci"],
        },
        enPassant: ["EN PASSANT. o dia chegou"],
    },
    end: {
        win: {
            resign: ["desistiu? de mim? ninguém nunca fez isso"],
            default: [
                "GANHEI! o estudo compensa",
                "vou mandar essa pro meu grupo",
                "boa partida! juro que achei que ia perder",
            ],
        },
        lose: [
            "jogou demais. vou rever onde desandou",
            "aff, o meio-jogo de novo",
            "ok, próximo vídeo: tudo",
        ],
        draw: {
            stalemate: ["afogamento!! eu sabia que ia estragar"],
            default: ["empate! aceito feliz", "justo. as duas sofremos"],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Cuidado: {y} em {s} está em perigo!", "Ei, olha {s}. Não quero levar {y} assim."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem companhia. Ninguém defende.", "Eu daria uma olhadinha em {s}: {y} está sem proteção."]),
            when({ warning: "coming" }, ["Olha o garfo! {M} está querendo pegar {y} em {s} e {y2} em {s2} juntos."]),
        ),
        explain: ["Posso te contar? {Plan}. Para me atrapalhar, {counter}."],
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
