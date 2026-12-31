import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "oi, meu bem. senta aí, fiz café",
            "vamos jogar sem pressa, que a novela é só mais tarde",
            "ai, faz tempo que não jogo… meu neto que me ensinou",
            "comeu alguma coisa? então vamos",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}: pode pegar o peãozinho, é presente"]),
            when({ openingKind: "gambit", who: "player" }, ["dando peão de graça, meu bem? tem certeza?"]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. primeiro eu tranco a porta"]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. tão cauteloso esse jogo seu"]),
            when({ who: "bot" }, ["olha, {opening}. meu neto vive falando nisso", "isso é {opening}, né? vi na revista", "fiz {opening}, meu neto me ensinou"]),
            when({ who: "player" }, ["olha, {opening}. meu neto vive falando nisso", "isso é {opening}, né? vi na revista", "você fez {opening}, né? que chique"]),
        ),
        thinking: [
            "primeiro a gente arruma a casa, meu bem",
            "vou pôr os meninos para fora, um de cada vez",
        ],
        idle: [
            "começo de partida é igual começo de almoço: sem correria",
        ],
        waiting: [
            "pensa com calma que o feijão tá no fogo",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["seu menino tá sozinho na rua, hein"]),
            any([
                "agora tem que cuidar de todo mundo",
            ]),
        ),
        idle: [
            "enquanto a família estiver junta, tá bom",
        ],
        waiting: [
            "quer um biscoitinho enquanto pensa?",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["levaram alguns dos meus. tô de olho"]),
            any([
                "tá ficando vazia essa casa…",
            ]),
        ),
        idle: [
            "os peõezinhos cresceram, agora querem passear",
        ],
        waiting: [
            "não vai cochilar, hein",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "ai, meu bem, acho que acabou a brincadeira",
            ]),
            when({ mating: "player" }, [
                "virgem santa, cadê meus óculos?",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "devagarinho a vó tá chegando lá",
                "quer um biscoito pra animar?",
                "não fica triste, ainda tem jogo",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "hoje você tá impossível",
                "a vó já passou por coisa pior",
                "vou fechar as janelas e esperar",
            ]),
            also({ playerHas: has("knight") }, ["ai, esse cavalo me confunde"]),
            byDefault([
                "deixa eu pôr os óculos",
                "calma que a vó tá olhando",
                "se eu tirar esse daqui, quem cuida daquele?",
                "hum… não quero deixar ninguém sozinho",
                "meu falecido fazia uma jogada boa aqui, como era…",
                "um minutinho, meu anjo",
                "vou pelo seguro",
                "isso aí tá com cara de armadilha",
                "onde é que eu parei… ah",
            ]),
        ),
        idle: [
            "minhas plantas tão lindas esse ano",
            "você precisa comer mais, hein",
            "no meu tempo a gente jogava na praça",
            "troca de peça eu não gosto, parece despedida",
            "meu gato derrubou esse tabuleiro duas vezes ontem",
            "depois me conta como vai a vida",
        ],
        waiting: ["sem pressa, vou adiantando o tricô", "tá tudo bem aí?", "o café vai esfriar"],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "pronto, meu bem",
                "devagar se vai ao longe",
                "acho que assim tá todo mundo protegido",
                "sua vez, meu anjo",
                "fica aí sem aprontar",
                "guardei bem guardado",
            ]),
            when({ who: "player", quality: "brilliant" }, ["nossa, que lance mais lindo, vou contar pras amigas"]),
            when({ who: "player", quality: "great" }, [
                "mas que lance bonito!",
                "você tá jogando muito bem, viu",
                "quem te ensinou? quero o telefone",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "tem certeza, meu bem? bom, já foi",
                "ih, meu bem, acho que você se distraiu",
                "vou aceitar porque recusar é falta de educação",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "nossa senhora, a sua dama! tem certeza que não quer voltar?",
                "ai, peguei a rainha. vou te dar um bolo pra compensar",
            ]),
            when({ who: "bot" }, [
                "desculpa, meu bem, {a} tava dando sopa",
                "vou guardar {a} no bolso do avental",
                "ai, até eu vi essa",
                "não fica chateado não",
            ]),
            when({ who: "player", captured: "queen" }, ["ah não, a minha rainha… agora fiquei sentida", "sem a rainha a casa desanda"]),
            when({ who: "player" }, [
                "ah, {a}… eu gostava tanto",
                "tadinho",
                "olha só, distraí",
                "faz mal não, vai com Deus",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["olha quem tava atrás da cortina: xeque"]),
            when({ who: "bot" }, ["com licença, viu: xeque", "xeque, meu bem, não leva a mal", "olha o rei aí"]),
            when({ who: "player", discovered: true }, ["que susto, esse tava escondido!"]),
            when({ who: "player" }, [
                "deixa meu velho em paz",
                "ai que susto!",
                "mas que atrevimento",
                "peraí que ele anda devagar",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["ai, peguei o rei e a rainha juntos. que casal"]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} de uma vez, meu bem. a vó ainda dá caldo"]),
            when({ who: "bot" }, ["ai, peguei dois de uma vez, que feio da minha parte"]),
            when({ who: "player" }, ["dois de uma vez? assim a vó não aguenta"]),
        ),
        pin: match(
            when({ who: "bot" }, ["fica aí sentadinho que não dá pra levantar"]),
            when({ who: "player" }, ["meu filho ficou preso, não pode sair da frente"]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["leva esse, meu anjo, tenho um plano. acho"]),
            when({ who: "player" }, ["dando peça assim? tá com febre?"]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["olha o meu menino formado!"]),
            when({ who: "bot" }, ["vou querer {a}, que rainha dá muito trabalho"]),
            when({ who: "player", piece: "queen" }, ["cresceu o peãozinho, que orgulho (nem é meu)", "mais uma rainha? haja espaço"]),
            when({ who: "player" }, ["{a}? que modesto, gostei"]),
        ),
        castle: match(
            when({ who: "player" }, ["isso, põe o rei pra dentro que tá frio"]),
            byDefault(["pronto, meu velhinho já tá no quarto"]),
            any(["bem guardadinho, assim que eu gosto"]),
        ),
        badFork: match(
            when({ who: "player" }, ["ô meu bem, querer os dois de uma vez não deu, né"]),
            byDefault(["ai, fui pegar dois doces e derrubei o pote"]),
        ),
        badCheck: match(
            when({ who: "player" }, ["que susto você quis me dar… mas obrigada pela peça"]),
            byDefault(["dei xeque e esqueci a peça lá, que cabeça"]),
        ),
        trade: match(
            when({ piece: "queen" }, ["as duas rainhas foram embora juntas, foram tomar chá"]),
            byDefault(["trocamos, como figurinha. agora ninguém fica triste"]),
        ),
        enPassant: ["isso é o tal do en passant, meu neto jurou que vale"],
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
        "ganhei! mas você leva um pedaço de bolo",
        "foi devagar mas foi",
        "volta semana que vem pra revanche",
    ],
    resign: ["já vai? leva um bolo pro caminho"],
    lose: [
        "parabéns, meu bem. merecido",
        "perdi, mas a companhia foi boa",
        "você joga que é uma beleza",
    ],
    draw: match(
        when({ stalemate: true }, ["afogadinho. ninguém ganha, todo mundo janta"]),
        byDefault(["ninguém se machucou, graças a Deus", "empate. todo mundo sai contente"]),
    ),
};
