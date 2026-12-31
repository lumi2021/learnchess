import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "e aí! avisando logo: eu vou pra cima",
            "joga rápido que eu não tenho paciência",
            "hoje tem sacrifício, pode anotar",
            "beleza, cadê seu rei? só pra saber",
        ],
        opening: match(
            when({ line: "e4 e5 f4" }, ["GAMBITO DO REI. melhor abertura já inventada"]),
            when({ line: "d4 d5" }, ["d4 d5… que começo mais parado"]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}! PEÃO DE PRESENTE, pega aí"]),
            when({ openingKind: "gambit", who: "player" }, ["um gambito seu? agora eu respeito"]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. defendendo, eu? é só pra atacar depois"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}? vai se esconder já no começo?"]),
            when({ who: "bot" }, ["{opening}! agora sim, sem enrolação", "{opening}. apertem os cintos", "TOMA {opening}! segura essa"]),
            when({ who: "player" }, ["{opening}! agora sim, sem enrolação", "{opening}. apertem os cintos", "ah, você veio de {opening}? pode vir"]),
        ),
        thinking: [
            "desenvolvendo rapidinho que eu quero bater logo",
            "qual peça chega primeiro no seu rei?",
        ],
        idle: [
            "abertura é só a fila antes da briga",
        ],
        waiting: [
            "vai, é só o começo, não precisa sofrer",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["tem peça sua dando sopa hein 👀"]),
            any([
                "agora ficou bom. agora é porrada",
            ]),
        ),
        idle: [
            "troca não. quero todo mundo atacando",
        ],
        waiting: [
            "se demorar muito eu ataco em pensamento",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["gastei peça demais. faria de novo"]),
            any([
                "final... tá, vou ter que pensar. que saco",
            ]),
        ),
        idle: [
            "peão correndo também é ataque",
        ],
        waiting: [
            "acorda que ainda dá briga",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "ACABOU ACABOU ACABOU. achei o mate",
            ]),
            when({ mating: "player" }, [
                "ué. quem deixou meu rei pelado?",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "falta pouco, hein",
                "quer abandonar pra poupar tempo?",
                "tá gostoso de jogar essa",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "quanto pior, mais eu ataco",
                "uma chance. só preciso de uma",
                "não tá morto quem dá xeque",
            ]),
            also({ botHas: has("knight", "bishop", "queen") }, ["cavalo, bispo, dama… todo mundo pra frente"]),
            byDefault([
                "onde que eu bato agora…",
                "tem um ataque aqui, tô sentindo",
                "se eu jogar tudo pro lado do seu rei…",
                "defender? não conheço",
                "calma que tá vindo",
                "essa peça minha tá muito parada",
                "dá pra sacrificar alguma coisa? sempre dá",
                "peraí, tô escolhendo a violência",
                "hmm, muito quieto isso aqui",
            ]),
        ),
        idle: [
            "jogar parado me dá sono",
            "no futebol eu também sou atacante",
            "roque é coisa de quem tem medo",
            "partida boa é partida curta",
            "um dia eu aprendo final. não hoje",
            "meu treinador falou pra eu defender. despedi ele",
        ],
        waiting: [
            "tá esperando o quê? 👀",
            "joga, joga, joga",
            "enquanto você pensa eu planejo três ataques",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "segura essa",
                "vai, se vira",
                "agora esquentou",
                "não pisca",
                "toma",
                "mais um passo",
            ]),
            when({ who: "player", quality: "brilliant" }, ["ok. essa foi absurda. me ensina depois"]),
            when({ who: "player", quality: "great" }, ["tá… essa doeu", "boa. odiei", "ok, você sabe o que tá fazendo"]),
            when({ who: "player", quality: "blunder" }, ["ih, abriu a porteira", "presente? aceito", "essa você vai querer de volta"]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A DAMA! acabou, pode fechar", "sua dama foi dar uma volta. sem volta"]),
            when({ who: "bot" }, ["{A} já era", "licença que {a} vem comigo", "BOOM", "limpando o caminho"]),
            when({ who: "player", captured: "queen" }, ["ok, isso complica um pouco o ataque", "quem precisa de dama. eu. eu preciso"]),
            when({ who: "player" }, [
                "relaxa, foi sacrifício. agora foi",
                "fica com {a}, eu quero é o rei",
                "ai. tá, essa eu não vi",
                "detalhe",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["xeque surpresa, pela porta dos fundos"]),
            when({ who: "bot" }, ["xeque! anda, anda", "xeque. seu rei tá suando", "toc toc"]),
            when({ who: "player", discovered: true }, ["emboscada! essa eu respeito"]),
            when({ who: "player" }, [
                "ô, o atacante aqui sou eu",
                "ousado",
                "tá, já saio. e volto",
                "meu rei nem tava fazendo nada",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["rei e dama no mesmo golpe. ACABOU"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} alvos de uma vez. isso é que é ataque"]),
            when({ who: "bot" }, ["GARFO! escolhe quem morre"]),
            when({ who: "player" }, ["tá, garfo bonito. vou morder de volta"]),
        ),
        pin: match(
            when({ who: "bot" }, ["fica quietinha aí que já volto pra te pegar"]),
            when({ who: "player" }, ["me prendeu? eu odeio ficar parado"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["SACRIFÍCIO! agora é que fica bom"]),
            when({ who: "player" }, ["sacrificou em cima de mim? eu que faço isso aqui"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["mais uma dama pro ataque!"]),
            when({ who: "bot" }, ["{A}. mais uma arma no ataque"]),
            when({ who: "player", piece: "queen" }, ["dama nova? mais uma pra eu caçar", "aí você forçou"]),
            when({ who: "player" }, ["{a}? sem dama? que ousadia estranha"]),
        ),
        castle: match(
            when({ who: "player" }, ["se escondeu, é? eu vou aí", "roque não te salva"]),
            byDefault(["roquei. agora a torre entra no ataque", "rei guardado, agora posso bagunçar"]),
        ),
        badFork: match(
            when({ who: "player" }, ["esse garfo aí tá cego. valeu"]),
            byDefault(["ué, o garfo mordeu de volta"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["xeque só por xeque? até eu penso antes. mentira"]),
            byDefault(["xeque! ...ah. não era pra perder a peça"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["sem damas? agora eu vou ter que pensar. droga"]),
            byDefault(["troquei. menos conversa, mais espaço pra atacar"]),
        ),
        enPassant: ["en passant, passou levou"],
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
        "FALEI. pra cima deles",
        "ataque nunca falha (quando dá certo)",
        "revanche quando quiser, campeão",
    ],
    resign: ["já largou? eu nem tinha começado"],
    lose: [
        'fui com tudo. o problema foi o "tudo"',
        "bem defendido, confesso",
        "de novo. agora eu ataco mais",
    ],
    draw: match(
        when({ stalemate: true }, ["afogado?! eu tava ATACANDO"]),
        byDefault(["empate? que coisa sem graça", "ninguém caiu. quero outra"]),
    ),
};
