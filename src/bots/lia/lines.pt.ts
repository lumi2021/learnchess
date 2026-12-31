import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "oi! acabei de ver um vídeo de 40 minutos sobre abertura, tô perigosa",
            "boa partida! por favor joga a linha que eu estudei",
            "bora. abri meu caderninho",
            "se você jogar 1. b3 eu vou embora",
        ],
        opening: match(
            when({ line: "e4 e5 Nf3 Nc6 Bc4" }, ["a Italiana! essa eu sei de cor até o lance 8"]),
            when({ line: "e4 c5" }, ["siciliana. o vídeo tinha 3 horas, vi 12 minutos"]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}: dei um peão de propósito, juro"]),
            when({ openingKind: "gambit", who: "player" }, ["gambito?? isso cai na prova?"]),
            when({ openingKind: "defense", who: "bot" }, ["fui de {opening}, a mais segura que eu sei"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. você estudou essa, né"]),
            when({ who: "bot" }, ["aaaa {opening}! isso eu sei", "{opening}. fiz resumo disso, pode vir", "consegui fazer {opening}!! igual no resumo"]),
            when({ who: "player" }, ["aaaa {opening}! isso eu sei", "{opening}. fiz resumo disso, pode vir", "você fez {opening}! peraí que eu lembro dessa"]),
        ),
        thinking: [
            "ok, desenvolve, controla o centro, roca. ok",
            "essa parte eu vi no vídeo! acho",
        ],
        idle: [
            "você tem uma abertura favorita?",
            "até aqui tô indo bem, ninguém fala nada",
        ],
        waiting: [
            "sua vez! por favor seja um lance do vídeo",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["peraí, essa sua peça tá sem ninguém cuidando?"]),
            any([
                "o vídeo acabou aqui. agora é comigo",
            ]),
        ),
        idle: [
            "meio-jogo é a parte que ninguém explica direito",
        ],
        waiting: [
            "pensa aí, eu também tô perdida",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["tô com material a mais, não posso entregar, não posso entregar"]),
            any([
                "final. eu devia ter visto aquele vídeo",
            ]),
        ),
        idle: [
            "rei no centro, né? o cara falou isso",
        ],
        waiting: [
            "respira. eu também tô respirando",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "MEU DEUS eu achei um mate",
            ]),
            when({ mating: "player" }, [
                "socorro, não tem vídeo pra isso",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "se eu entregar essa eu desinstalo",
                "calma, Lia, sem afobar",
                "tô gostando muito dessa partida",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "preciso ver a parte 2 do vídeo",
                "ainda tem jogo, eu acho, espero",
                "ok, modo sobrevivência",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "final de torre é o tema do vídeo que eu nunca abro",
            "meu rating subiu 30 pontos essa semana e desceu 45",
            "eu sonho com garfo de cavalo. literalmente",
            "café + xadrez = tremedeira",
            "jurei que hoje ia calcular com calma",
        ],
        waiting: [
            "tá estudando a posição ou o celular?",
            "enquanto isso vou rever minhas anotações",
            "sem pressão. mas tô curiosa",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "acho que é isso",
                "joguei com convicção, sem garantia",
                "anotado",
                "sua vez (seja gentil)",
                "lance de livro. de algum livro",
                "não me orgulho, mas tá jogado",
            ]),
            when({ who: "player", quality: "brilliant" }, ["isso foi brilhante de verdade. vou printar"]),
            when({ who: "player", quality: "great" }, ["vou anotar esse no caderninho", "que raiva de lance bom", "isso é nível de vídeo"]),
            when({ who: "player", quality: "blunder" }, match(
                also({ playerLoose: over(0) }, ["peraí… isso tá solto?"]),
                any([
                    "acho que achei uma coisa. não me apressa",
                    "tem certeza? porque eu tô vendo algo",
                ]),
            )),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "EU PEGUEI A DAMA. vou printar pro grupo",
                "pausa. sua dama. eu preciso respirar",
            ]),
            when({ who: "bot" }, [
                "{A}! isso tava no vídeo",
                "calculei duas vezes antes de levar {a}",
                "desculpa {por}, foi mais forte que eu",
                "ok, isso deu certo??",
            ]),
            when({ who: "player", captured: "queen" }, ["não. não não não. a dama não", "vou fingir que foi gambito"]),
            when({ who: "player" }, [
                "ah, {a}. não, tudo bem, eu só estudei tanto",
                "como que eu não vi {a}?",
                "vou culpar os óculos",
                "isso não tava no roteiro",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["xeque descoberto! descoberto por mim também, agora"]),
            when({ who: "bot" }, [
                "xeque! com respeito",
                "xeque. falei baixinho pra não assustar",
                "olha o xeque",
            ]),
            when({ who: "player", discovered: true }, ["descoberto... eu devia ter visto a peça de trás"]),
            when({ who: "player" }, [
                "ok, respira",
                "eu devia cuidar melhor desse rei",
                "xeque? calma, deixa eu respirar",
                "meu rei quer deixar registrado o protesto",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["GARFO REAL. eu fiz um garfo real. vou emoldurar"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças?! isso nem tava no vídeo"]),
            when({ who: "bot" }, ["UM GARFO. um garfo meu, não em mim!"]),
            when({ who: "player" }, ["o garfo. meu eterno inimigo"]),
        ),
        pin: match(
            when({ who: "bot" }, ["cravada! essa eu estudei"]),
            when({ who: "player" }, ["tô cravada. emocionalmente também"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["sacrifiquei. se der errado, foi de propósito mesmo assim"]),
            when({ who: "player" }, ["um sacrifício contra mim? pânico controlado"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["peão promovido!! isso nunca acontece comigo"]),
            when({ who: "bot" }, ["subpromoção: {a}. sempre quis fazer isso"]),
            when({ who: "player", piece: "queen" }, ["deixei o peão passar, né. clássico", "ok, agora complicou de verdade"]),
            when({ who: "player" }, ["{a}?? você viu algo que eu não vi, né"]),
        ),
        castle: match(
            when({ who: "player" }, ["você rocou. eu anotei que era pra fazer isso", "ih, você roca certinho. viu o vídeo também?"]),
            byDefault(["roque: o único conselho que eu sigo sempre", "rei em segurança, coração tranquilo"]),
        ),
        badFork: match(
            when({ who: "player" }, ["ufa, achei que era garfo de verdade"]),
            byDefault(["ué, no vídeo o garfo funcionava"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["um xeque de presente? eu aceito"]),
            byDefault(["xeque! não, pera, desfaz… não dá, né"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["sem damas. agora é final. não vi essa aula"]),
            byDefault(["troca feita. o vídeo dizia pra trocar quando... esqueci"]),
        ),
        enPassant: ["EN PASSANT. o dia chegou"],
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
    win: [
        "GANHEI! o estudo compensa",
        "vou mandar essa pro meu grupo",
        "boa partida! juro que achei que ia perder",
    ],
    resign: ["desistiu? de mim? ninguém nunca fez isso"],
    lose: [
        "jogou demais. vou rever onde desandou",
        "aff, o meio-jogo de novo",
        "ok, próximo vídeo: tudo",
    ],
    draw: match(
        when({ stalemate: true }, ["afogamento!! eu sabia que ia estragar"]),
        byDefault(["empate! aceito feliz", "justo. as duas sofremos"]),
    ),
};
