import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "oi. só um aviso: peça solta não dura comigo",
            "preparada? eu resolvi 200 táticas hoje cedo",
            "vamos ver como você defende",
            "joga o que quiser. eu gosto de bagunça",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. o peão está aí. a pegadinha também"]),
            when({ openingKind: "gambit", who: "player" }, ["seu gambito. eu aceito desafio"]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. defendo agora, tático depois"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. defesa ainda deixa buraco"]),
            when({ who: "bot" }, ["{opening}. vamos ver quem conhece melhor", "deu {opening}. conhece as armadilhas?", "fui de {opening}. olho nas armadilhas"]),
            when({ who: "player" }, ["{opening}. vamos ver quem conhece melhor", "deu {opening}. conhece as armadilhas?", "você foi de {opening}. espero que saiba o porquê"]),
        ),
        thinking: [
            "desenvolvendo com um olho nas diagonais",
            "toda tática começa com uma peça bem colocada",
        ],
        idle: [
            "abertura é só o aquecimento das táticas",
        ],
        waiting: [
            "vai, me dá um alvo",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["peça solta detectada. anotada. desejada"]),
            any([
                "agora sim. tabuleiro cheio de possibilidades",
            ]),
        ),
        idle: [
            "cavalo no centro é um garfo esperando acontecer",
        ],
        waiting: [
            "confere os xeques antes de soltar",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["tô com menos material. ainda tenho truques"]),
            any([
                "menos peças, táticas mais afiadas",
            ]),
        ),
        idle: [
            "peão passado também dá tática",
        ],
        waiting: [
            "calcula até o fim, eu vou calcular",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "mate na posição. o melhor tema de todos",
            ]),
            when({ mating: "player" }, [
                "eita. agora sou eu o problema a resolver",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "agora é só não me empolgar",
                "tá ficando curto pra você",
                "vou finalizar com estilo",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "uma tática e o jogo vira",
                "não relaxa, eu mordo acuada",
                "tá, preciso de um milagre tático",
            ]),
            byDefault(match(
                also({ royalDiagonal: true }, ["seu rei e sua dama na mesma diagonal… interessante"]),
                also({ botHas: has("knight") }, ["se o cavalo pular ali…"]),
                also({ botHas: has("rook") }, ["e se eu entregar a torre? não… talvez"]),
                any([
                    "tem tática aqui, sempre tem",
                    "calculando. não interrompe",
                    "xeque, captura, ameaça. nessa ordem",
                    "essa peça sua tá defendida só uma vez, né",
                    "quase. falta um tempo",
                    "você deixou isso de propósito?",
                    "gostei dessa posição",
                ]),
            )),
        ),
        idle: [
            "cravada é a coisa mais linda do xadrez",
            "resolvo táticas no ônibus, já passei do ponto duas vezes",
            "final é tática com pouca gente",
            "bispo mau é só um bispo incompreendido",
            "quantos lances você calcula de cabeça?",
            "silêncio demais antes de um sacrifício",
        ],
        waiting: [
            "tá procurando o meu erro? boa sorte",
            "o relógio não tem dó",
            "quanto mais você pensa, mais eu vejo",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "vê se acha a ameaça",
                "sua vez. olha com carinho",
                "tem pegadinha",
                "preparando terreno",
                "esse é quieto, mas morde",
                "vai em frente",
            ]),
            when({ who: "player", quality: "brilliant" }, ["brilhante. de verdade. fiquei com inveja"]),
            when({ who: "player", quality: "great" }, ["não vi essa. de verdade", "boa defesa. irritante", "ok, você é um perigo"]),
            when({ who: "player", quality: "blunder" }, [
                "ah… isso tem um garfo, sabia?",
                "não era aí",
                "você viu o que eu vi? acho que não",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "e lá se foi a dama. o resto é formalidade",
                "garfo, cravada ou distração, não importa: a dama é minha",
            ]),
            when({ who: "bot" }, match(
                also({ free: true }, ["peça solta, peça minha"]),
                any([
                    "{A} caiu. já tinha visto fazia três lances",
                    "valeu {por}",
                    "cravada, puxada, pronto",
                ]),
            )),
            when({ who: "player", captured: "queen" }, ["errei a conta. feio", "ok, sem dama. sobra o orgulho e dois cavalos"]),
            when({ who: "player" }, [
                "tá, {a}. mas olha o que vem agora",
                "isso eu não calculei",
                "bem achado, sério",
                "troquei {a} por iniciativa. é o que eu vou dizer",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["descoberto. duas ameaças pelo preço de uma"]),
            when({ who: "bot" }, [
                "xeque, e tem continuação",
                "xeque. escolhe bem a casa",
                "primeiro de uma série",
            ]),
            when({ who: "player", discovered: true }, ["descoberta limpa. essa eu queria ter feito"]),
            when({ who: "player" }, [
                "xeque bonito, sem futuro",
                "ok, saindo",
                "você também calcula, hein",
                "já esperava",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["garfo real. meu lance favorito no universo"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças penduradas num cavalo só. lindo"]),
            when({ who: "bot" }, ["garfo. minha palavra favorita"]),
            when({ who: "player" }, ["tá, esse garfo foi bom. anotei"]),
        ),
        pin: match(
            when({ who: "bot" }, ["cravada. agora eu empilho em cima"]),
            when({ who: "player" }, ["cravada em mim? procuro o contragolpe"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["material é detalhe. olha as linhas abrindo"]),
            when({ who: "player" }, ["sacrifício? adoro. vou achar o furo"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["dama nova. agora é mate rápido"]),
            when({ who: "bot" }, ["{a}, porque a dama não dava o mesmo golpe"]),
            when({ who: "player", piece: "queen" }, ["deixei passar. imperdoável", "ok, corrida de damas"]),
            when({ who: "player" }, ["{a}? hm. procurando a armadilha"]),
        ),
        castle: match(
            when({ who: "player" }, ["rocou pro lado que eu queria", "agora eu sei onde mirar"]),
            byDefault(["meu rei sai de cena. a festa é do outro lado", "rei guardado, hora da tática"]),
        ),
        badFork: match(
            when({ who: "player" }, ["quase um garfo. quase"]),
            byDefault(["ok, essa tática só existia na minha cabeça"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["xeque sem continuação é presente"]),
            byDefault(["xeque afoito. eu sei, eu sei"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["sem damas, a tática continua"]),
            byDefault(["troca calculada. a que sobra é a minha melhor"]),
        ),
        enPassant: ["en passant tático, o mais raro"],
        warn: match(
            when({ warning: "attacked" }, ["Vai deixar {y} em {s} aí? Por mim tudo bem.", "{Y} em {s}. Só avisando que eu vi."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem guarda. Que coragem."]),
            when({ warning: "coming" }, ["{M} tem um encontro duplo marcado com {y} em {s} e {y2} em {s2}. Tente desmarcar."]),
        ),
        explain: ["Meu plano: {plan}. Quer me parar? {Counter}. Boa sorte.", "Nem vou esconder: {plan}. Só se você for capaz: {counter}."],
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
        "tática resolve",
        "boa partida. revê o lance em que a peça ficou solta",
        "mais uma? você dá jogo",
    ],
    resign: ["abandonou antes do melhor lance"],
    lose: ["fui com sede demais", "mereceu. vou rever meu cálculo", "revanche. agora."],
    draw: match(
        when({ stalemate: true }, ["afogado. a tática mais cruel que existe"]),
        byDefault(["faltou um tempo. só um", "empate, mas foi divertido"]),
    ),
};
