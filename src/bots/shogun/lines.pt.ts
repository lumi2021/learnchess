import { inARow } from "../cues";
import { match, when } from "../match";
import type { Lines } from "../types";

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

export const LINES_PT: Lines = {
    start: [
        "Às armas! E rápido, que o dia é curto.",
        "O shogun chegou. Prepare sua defesa.",
        "Bora! Já pensei nos três primeiros lances e no vigésimo.",
        "Sem cerimônia. Quero ver sua tática.",
        "Eu jogo para vencer todas as batalhas online.",
    ],
    opening: {
        "default": {
            me: ["{opening}. Joguei mil vezes, literalmente.", "{opening}. Bora acelerar.", "{opening}. Minha. Acompanha se conseguir."],
            you: ["{opening}. Joguei mil vezes, literalmente.", "{opening}. Bora acelerar.", "{opening} sua. Ótimo, conheço os dois lados."],
        },
        "gambit": {
            me: ["{opening}. Peão por velocidade. Negócio fechado."],
            you: ["Gambito? Aceito a correria."],
        },
        "defense": {
            me: ["{opening}. Seguro primeiro, contra-ataco depois."],
            you: ["{opening}. Defendendo? Vou acelerar."],
        },
    },
    thinking: {
        losing: [
            "É agora que a batalha começa.",
            "Uma cilada resolve isso.",
            "Enquanto houver peças, haverá complicações.",
            "Ok, temos um problema.",
            "Isso não é nada bom.",
            "Preciso de alguma coisa. Qualquer coisa.",
            "Tem que haver algum truque aqui.",
            "Ainda estamos jogando. Ainda estamos jogando.",
        ],
        winning: [
            "Cerco fechado.",
            "Sem piedade e sem pressa. Bom, sem piedade.",
            "Era pra ser difícil?",
            "Nem estou me esforçando tanto.",
            "Isso está ficando complicado pra você.",
            "Cadê a resistência?",
            meme,
        ],
        deep: [
            "Tá, se eu capturo, você captura, eu capturo...",
            "Tem muita coisa acontecendo aqui.",
            "Calma, calma. Deixa eu cozinhar.",
            "Estou vendo a sequência inteira.",
            "Isso está ficando complicado.",
            meme,
        ],
        default: [
            "Cada peça tem seu propósito.",
            "Tem um truque aqui. Tem, tem, tem.",
            "Se eu avançar ali, você só tem um lance.",
            "Peça parada é soldado dormindo.",
            "Posição ruim? Ótimo, mais diversão.",
            "Calculando em velocidade máxima.",
            "Estou calculando. Obviamente.",
            "Ok, ok, ok… e se o cavalo?",
            "Defender? Claro. Mas revidando.",
            "Vou te fazer escolher. Uma vez atrás da outra.",
            meme,
        ],
    },
    idle: {
        waiting: [
            "O exército está ficando impaciente.",
            "Tic, tac.",
            "Bora! Vamos, vamos, manda ver!",
        ],
        default: [
            "Xadrez rápido é como esgrima.",
            "Se a posição está calma, alguém vai estragar. Eu.",
            "Um bom general defende atacando.",
            "A melhor defesa? Fazer o outro se defender.",
            "Você respira entre os lances? Curioso.",
        ],
    },
    me: {
        capture: {
            queen: ["A dama inimiga caiu! Toquem os tambores.", "Sua dama se rendeu ao shogunato."],
            default: [
                "{A} capturado. A campanha continua.",
                "Levei {a}. Nem parei pra olhar. Mentira, olhei.",
                "Tributo recebido: {a}.",
            ],
        },
        check: {
            discovered: ["Ataque pelas costas. Perfeitamente legal."],
            default: ["Xeque! Corre.", "Xeque. Vem mais.", "Xeque, e olha o que abriu atrás."],
        },
        promotion: {
            queen: ["Um ashigaru virou general!"],
            default: ["{A}! O general mais adequado."],
        },
        fork: {
            royal: ["O rei e a dama, num golpe só! Lendário."],
            "3+": ["{n} inimigos cercados de uma vez."],
            default: ["Um golpe, duas cabeças!"],
        },
        pin: ["Cravado! Ninguém sai do lugar."],
        sacrifice: ["Carga total! Que caiam alguns."],
        brilliant: [
            "É DISSO QUE EU ESTOU FALANDO!",
            "Calculado. Completamente calculado.",
            "Lindo. Simplesmente lindo.",
            "É por isso que jogamos xadrez.",
        ],
        default: [
            "Sua vez. Encontre o único lance.",
            "Resolve essa.",
            "O relógio também é uma arma.",
            "Avante!",
            "Parece inofensivo, né?",
            "Próximo problema a caminho.",
        ],
    },
    you: {
        capture: {
            queen: ["Sem dama, mas com toda a honra. E muitos truques."],
            default: [
                "Perdi {a}. Agora fiquei perigoso.",
                "Era uma isca. Talvez.",
                "Tudo bem, um samurai a menos.",
                "Xadrez é um jogo difícil.",
            ],
        },
        check: {
            discovered: ["Sua emboscada. Muito bem montada."],
            default: [
                "Bela investida.",
                "Já saio e já contra-ataco.",
                "O shogun não treme.",
                "Ok, contra-ataque.",
            ],
        },
        promotion: ["{a}? Truque de mestre ou de circo? Gosto dos dois."],
        fork: ["Garfo em mim? Agora é pessoal."],
        pin: ["Você me amarrou. Vou me soltar com os dentes."],
        sacrifice: ["Ofereceu um soldado? Aceito, e fico de olho."],
        unexpected: [
            "Opa, quê?",
            "Não vi essa chegando.",
            "Ok, isso é interessante de verdade.",
            "Pera, pera.",
            "CHAT, VOCÊS VIRAM ISSO?",
        ],
        brilliant: ["Isso foi lendário."],
        great: ["Achou o único lance. Respeito.", "Golpe de mestre. Gostei."],
        blunder: [
            "Eita! A muralha abriu.",
            "Isso aí é presente de guerra.",
            "Tá de brincadeira comigo?",
        ],
    },
    both: {
        trade: {
            queen: ["As damas saíram. A infantaria decide."],
            default: ["Troca de reféns concluída."],
        },
        enPassant: ["En passant, golpe de ninja."],
    },
    end: {
        win: {
            resign: ["Rendição aceita com respeito."],
            default: ["Vitória! Próxima batalha?", "O campo é nosso. Boa luta."],
        },
        lose: [
            "Caí com honra. Revanche, e rápido.",
            "Você venceu o shogun. Anote a data.",
            "Literalmente não me importo. Revanche.",
        ],
        draw: {
            stalemate: ["Cercado, sem lances, e ainda invicto."],
            default: ["Trégua. Desta vez."],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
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
};
