import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Olá. Boa partida.",
        "Quando quiser.",
        "Vamos devagar. Gosto de entender a posição.",
        "Bom te ver. Que seja um jogo interessante.",
    ],
    opening: {
        "default": {
            me: ["{opening}. Tenho boas lembranças disso.", "{opening}, então. Há muitos planos aqui.", "Escolhi {opening}. Gosto do que ela pede."],
            you: ["{opening}. Tenho boas lembranças disso.", "{opening}, então. Há muitos planos aqui.", "Então você trouxe {opening}. Com prazer."],
        },
        "gambit": {
            me: ["{opening}. Um peão em troca de tempo. Parece justo."],
            you: ["Você sacrifica um peão cedo. Vamos ver o que ele compra."],
        },
        "defense": {
            me: ["{opening}. Começo por não ter fraquezas."],
            you: ["{opening}. Você quer uma estrutura firme."],
        },
    },
    thinking: {
        winning: [
            "Agora, sem pressa nenhuma.",
            "A vantagem precisa ser cuidada.",
            "Vou simplificar.",
        ],
        losing: ["Ainda há recursos.", "Defender também é jogar.", "Vou esperar uma chance."],
        default: [
            "Um momento.",
            "Qual é a pior peça que eu tenho?",
            "O que você quer fazer? Primeiro isso.",
            "Sem pressa para abrir a posição.",
            "A casa fraca é aquela ali.",
            "Melhorar, depois atacar.",
            "Há dois bons lances. Difícil.",
            "Se nada é urgente, respiro.",
            "Interessante escolha a sua.",
            "Peça por peça.",
        ],
    },
    idle: {
        waiting: ["Fique à vontade.", "Uma decisão difícil, eu sei.", "O chá ainda está quente."],
        default: [
            "Um bom cavalo vale por uma tarde inteira.",
            "Aprendi xadrez com meu avô, na varanda.",
            "Nem todo lance precisa de uma ameaça.",
            "Gosto quando chove e a partida é longa.",
            "O peão não volta. Pense duas vezes.",
            "Silêncio faz bem ao cálculo.",
        ],
    },
    me: {
        capture: {
            queen: ["A dama. Imagino que doeu.", "Isso muda bastante as coisas."],
            default: [
                "Aceito {a}.",
                "Uma pequena vantagem.",
                "Obrigado {por}.",
                "A posição permitiu.",
            ],
        },
        check: {
            discovered: ["A linha se abriu."],
            default: ["Xeque.", "Xeque. Calma.", "O rei primeiro."],
        },
        promotion: {
            queen: ["O peão chegou."],
            default: ["{A}. A peça certa para este momento."],
        },
        fork: {
            royal: ["Rei e dama. Não há o que discutir."],
            "3+": ["{n} peças, um só lance."],
            default: ["Duas peças, uma resposta."],
        },
        pin: ["Essa peça vai ficar onde está."],
        sacrifice: ["Entrego material em troca de tempo."],
        default: [
            "Sua vez.",
            "Um pouco melhor assim.",
            "Sem novidades.",
            "Vamos ver.",
            "Mantendo a tensão.",
            "Isso basta por ora.",
        ],
    },
    you: {
        capture: {
            queen: ["Um erro sério. Preciso aceitar.", "Sem dama, resta a disciplina."],
            default: [
                "Entendo.",
                "Você viu antes de mim.",
                "{A} se foi. Sigo jogando.",
                "Bem executado.",
            ],
        },
        check: {
            discovered: ["Bem escondido."],
            default: [
                "Previsto.",
                "Tudo bem.",
                "O rei está melhor do que parece.",
                "Um passo ao lado.",
            ],
        },
        promotion: {
            queen: ["Conduziu bem esse peão.", "Eu subestimei esse peão."],
            default: ["{a}. Uma escolha que pede atenção."],
        },
        fork: ["Um garfo. Eu não respeitei aquela casa."],
        pin: ["Estou preso, por enquanto."],
        sacrifice: ["Um sacrifício. Vou examinar com calma."],
        brilliant: ["Belo. Não há outra palavra."],
        great: ["Muito preciso.", "Respeito esse lance.", "Você calculou bem."],
        blunder: [
            "Acho que você não queria isso.",
            "Essa casa não estava disponível.",
            "Acontece. Respire.",
        ],
    },
    both: {
        castle: ["Sensato.", "Agora podemos pensar no centro."],
        trade: {
            queen: ["As damas saem. O jogo respira."],
            default: ["Uma troca justa."],
        },
        enPassant: ["En passant. A regra mais discreta."],
    },
    end: {
        win: {
            resign: ["Obrigado por esta partida."],
            default: [
                "Obrigado pela partida.",
                "Foi decidido nos detalhes.",
                "Jogue de novo quando quiser.",
            ],
        },
        lose: [
            "Você jogou melhor. Parabéns.",
            "Uma boa derrota. Vou estudar.",
            "Merecida vitória.",
        ],
        draw: {
            stalemate: ["Afogamento. O equilíbrio encontra um jeito."],
            default: ["Equilíbrio até o fim.", "Um resultado justo."],
        },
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
