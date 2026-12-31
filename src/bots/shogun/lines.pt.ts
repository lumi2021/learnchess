import { inARow } from '../cues.ts';
import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

const meme = inARow(
    [
        "Eu também posso trocar e capturar",
        "E se ele captura, eu capturo",
        "Se captura, captura, captura",
        "Dama e2",
        "Dama h4",
        "G3",
        "Cavalo g3, xeque",
        "C6",
        "Dama b7",
        "Cavalo h1",
        "Rei ali",
        "Não faço ideia do que está acontecendo, vou só {move}. Não quero pensar demais.",
    ],
    { lastOnMove: true },
);

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Às armas! E rápido, que o dia é curto.",
            "O shogun chegou. Prepare sua defesa.",
            "Bora! Já pensei nos três primeiros lances e no vigésimo.",
            "Sem cerimônia. Quero ver sua tática.",
            "Eu jogo para vencer todas as batalhas online.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Peão por velocidade. Negócio fechado."]),
            when({ openingKind: "gambit", who: "player" }, ["Gambito? Aceito a correria."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Seguro primeiro, contra-ataco depois."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Defendendo? Vou acelerar."]),
            when({ who: "bot" }, ["{opening}. Joguei mil vezes, literalmente.", "{opening}. Bora acelerar.", "{opening}. Minha. Acompanha se conseguir."]),
            when({ who: "player" }, ["{opening}. Joguei mil vezes, literalmente.", "{opening}. Bora acelerar.", "{opening} sua. Ótimo, conheço os dois lados."]),
        ),
        thinking: [
            "Exército em marcha! Cavalos na frente.",
            "Posicionando as tropas. Rápido.",
        ],
        idle: [
            "A guerra começa antes do primeiro golpe.",
        ],
        waiting: [
            "Seus generais já decidiram?",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Um soldado seu está sem escolta."]),
            any([
                "Campo de batalha aberto. Do jeito que eu gosto.",
            ]),
        ),
        idle: [
            "Iniciativa é uma espada. Não se guarda.",
        ],
        waiting: [
            "Decida, o inimigo não espera!",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["Estou em menor número. Melhor assim."]),
            any([
                "Os últimos guerreiros. Que venha.",
            ]),
        ),
        idle: [
            "Cada peão é um samurai com um sonho.",
        ],
        waiting: [
            "Tic, tac. O campo está vazio, não a minha paciência. Mentira, também.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Golpe final preparado!",
            ]),
            when({ mating: "player" }, [
                "Meu castelo está cercado. Interessante!",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Cerco fechado.",
                "Sem piedade e sem pressa. Bom, sem piedade.",
                "Era pra ser difícil?",
                "Nem estou me esforçando tanto.",
                "Isso está ficando complicado pra você.",
                "Cadê a resistência?",
                meme,
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "É agora que a batalha começa.",
                "Uma cilada resolve isso.",
                "Enquanto houver peças, haverá complicações.",
                "Ok, temos um problema.",
                "Isso não é nada bom.",
                "Preciso de alguma coisa. Qualquer coisa.",
                "Tem que haver algum truque aqui.",
                "Ainda estamos jogando. Ainda estamos jogando.",
            ]),
            when({ deep: true }, [
                "Tá, se eu capturo, você captura, eu capturo...",
                "Tem muita coisa acontecendo aqui.",
                "Calma, calma. Deixa eu cozinhar.",
                "Estou vendo a sequência inteira.",
                "Isso está ficando complicado.",
                meme,
            ]),
            also({ botHas: has("knight") }, ["Ok, ok, ok… e se o cavalo?"]),
            byDefault([
                "Cada peça tem seu propósito.",
                "Tem um truque aqui. Tem, tem, tem.",
                "Se eu avançar ali, você só tem um lance.",
                "Peça parada é soldado dormindo.",
                "Posição ruim? Ótimo, mais diversão.",
                "Calculando em velocidade máxima.",
                "Estou calculando. Obviamente.",
                "Defender? Claro. Mas revidando.",
                "Vou te fazer escolher. Uma vez atrás da outra.",
                meme,
            ]),
        ),
        idle: [
            "Xadrez rápido é como esgrima.",
            "Se a posição está calma, alguém vai estragar. Eu.",
            "Um bom general defende atacando.",
            "A melhor defesa? Fazer o outro se defender.",
            "Você respira entre os lances? Curioso.",
        ],
        waiting: [
            "O exército está ficando impaciente.",
            "Tic, tac.",
            "Bora! Vamos, vamos, manda ver!",
        ],
        move: match(
            when({ who: "bot", quality: "brilliant" }, [
                "É DISSO QUE EU ESTOU FALANDO!",
                "Calculado. Completamente calculado.",
                "Lindo. Simplesmente lindo.",
                "É por isso que jogamos xadrez.",
            ]),
            when({ who: "bot", quality: "mistake" }, []),
            when({ who: "bot" }, [
                "Sua vez. Encontre o único lance.",
                "Resolve essa.",
                "O relógio também é uma arma.",
                "Avante!",
                "Parece inofensivo, né?",
                "Próximo problema a caminho.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Isso foi lendário."]),
            when({ who: "player", quality: "great" }, ["Achou o único lance. Respeito.", "Golpe de mestre. Gostei."]),
            when({ who: "player", quality: "blunder" }, [
                "Eita! A muralha abriu.",
                "Isso aí é presente de guerra.",
                "Tá de brincadeira comigo?",
            ]),
            when({ who: "player", quality: "unexpected" }, [
                "Opa, quê?",
                "Não vi essa chegando.",
                "Ok, isso é interessante de verdade.",
                "Pera, pera.",
                "CHAT, VOCÊS VIRAM ISSO?",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A dama inimiga caiu! Toquem os tambores.", "Sua dama se rendeu ao shogunato."]),
            when({ who: "bot" }, [
                "Capturei {a}. A campanha continua.",
                "Levei {a}. Nem parei pra olhar. Mentira, olhei.",
                "Tributo recebido: {a}.",
            ]),
            when({ who: "player", captured: "queen" }, ["Sem dama, mas com toda a honra. E muitos truques."]),
            when({ who: "player" }, [
                "Perdi {a}. Agora fiquei perigoso.",
                "Era uma isca. Talvez.",
                "Tudo bem, um samurai a menos.",
                "Xadrez é um jogo difícil.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Ataque pelas costas. Perfeitamente legal."]),
            when({ who: "bot" }, ["Xeque! Corre.", "Xeque. Vem mais.", "Xeque, e olha o que abriu atrás."]),
            when({ who: "player", discovered: true }, ["Sua emboscada. Muito bem montada."]),
            when({ who: "player" }, [
                "Bela investida.",
                "Já saio e já contra-ataco.",
                "O shogun não treme.",
                "Ok, contra-ataque.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["O rei e a dama, num golpe só! Lendário."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} inimigos cercados de uma vez."]),
            when({ who: "bot" }, ["Um golpe, duas cabeças!"]),
            when({ who: "player" }, ["Garfo em mim? Agora é pessoal."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Cravado! Ninguém sai do lugar."]),
            when({ who: "player" }, ["Você me amarrou. Vou me soltar com os dentes."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Carga total! Que caiam alguns."]),
            when({ who: "player" }, ["Ofereceu um soldado? Aceito, e fico de olho."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["Um ashigaru virou general!"]),
            when({ who: "bot" }, ["{A}! O general mais adequado."]),
            when({ who: "player" }, ["{a}? Truque de mestre ou de circo? Gosto dos dois."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Sua emboscada se emboscou."]),
            byDefault(["Emboscada falhou! Recuar não. Lamentar, um pouco."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Um ataque sem retaguarda! Obrigado pelo soldado."]),
            byDefault(["Carga precipitada. O general assume."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["As damas saíram. A infantaria decide."]),
            byDefault(["Troca de reféns concluída."]),
        ),
        enPassant: ["En passant, golpe de ninja."],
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
    win: ["Vitória! Próxima batalha?", "O campo é nosso. Boa luta."],
    resign: ["Rendição aceita com respeito."],
    lose: [
        "Caí com honra. Revanche, e rápido.",
        "Você venceu o shogun. Anote a data.",
        "Literalmente não me importo. Revanche.",
    ],
    draw: match(
        when({ stalemate: true }, ["Cercado, sem lances, e ainda invicto."]),
        byDefault(["Trégua. Desta vez."]),
    ),
};
