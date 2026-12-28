import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: ["Namastê. Fique à vontade no centro.", "Ocupe o que quiser. Depois conversamos."],
    opening: {
        default: {
            me: ["{opening}. O bispo na grande diagonal vê longe."],
            you: ["{opening}. Obrigado por me dar um alvo."],
        },
        gambit: {
            me: ["{opening}. Um peão pela diagonal aberta."],
            you: ["Um gambito. Aceitar também é contra-atacar."],
        },
        defense: {
            me: ["{opening}. Recuar é só o começo do salto."],
            you: ["{opening}. Paciente como eu. Interessante."],
        },
    },
    thinking: {
        winning: ["A diagonal fez o trabalho dela.", "Seu centro já não se sustenta."],
        losing: ["Ainda há recursos na posição.", "Quanto maior o centro, maior o alvo."],
        default: ["Controlar de longe…", "Quando romper? Ainda não.", "Esse peão avançou demais."],
    },
    idle: {
        waiting: ["Pense no lance que você não pode desfazer.", "Sem pressa. A tensão me favorece."],
        default: ["Peão não anda para trás. Guarde isso."],
    },
    me: {
        capture: {
            queen: ["A dama. O centro era dela, afinal."],
            default: ["{a} estava longe de casa.", "Recolho {a}, com respeito."],
        },
        check: ["Xeque, de longe."],
        fork: ["Duas peças avançadas demais."],
        sacrifice: ["Entrego material, fico com as casas."],
        default: [
            "A diagonal agradece.",
            "Esperar é um lance.",
            "Seu centro está interessante. Para mim.",
        ],
    },
    you: {
        capture: {
            queen: ["Perdi a dama. A diagonal continua."],
            default: ["Bem visto.", "{a} se foi. Recalculando o contra-ataque."],
        },
        check: ["O rei dá um passeio."],
        great: ["Excelente. Você não caiu na tensão."],
        blunder: ["Esse peão não volta mais."],
    },
    both: {
        castle: ["Meu rei atrás do bispo, como gosto."],
        trade: {
            queen: ["Sem damas, as diagonais mandam."],
            default: ["Uma troca. A estrutura é que importa."],
        },
    },
    end: {
        win: ["O centro caiu. Obrigado pela partida."],
        lose: ["Seu centro resistiu. Merecido."],
        draw: ["Empate. A tensão nunca se resolveu."],
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Há um ataque contra {y} em {s}."]),
            when({ warning: "loose" }, ["{Y} em {s} está sem defesa."]),
            when({ warning: "coming" }, ["Existe um garfo possível em {y} ({s}) e {y2} ({s2})."]),
        ),
        explain: ["{Plan}. A resposta: {counter}."],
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
