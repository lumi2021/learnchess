import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Oi! Pode caprichar, eu aguento.",
        "Vamos lá. Hoje estou de bom humor, mas jogo sério.",
        "Boa sorte. De verdade.",
        "Escolhe bem o primeiro lance, ele diz muito.",
    ],
    opening: {
        "e4 c5": {
            me: ["Entrei na {opening}. Conheço bem os planos."],
            you: ["Siciliana. Você quer jogo, então."],
        },
        "d4 d5 c4": ["Gambito da Dama. Estrutura e paciência."],
        "default": {
            me: ["{opening}. Joguei muito isso em torneio.", "Ah, {opening}. Vamos ver até onde você sabe a teoria.", "Entrei na {opening}. Conheço bem os planos."],
            you: ["{opening}. Joguei muito isso em torneio.", "Ah, {opening}. Vamos ver até onde você sabe a teoria.", "Você escolheu {opening}. Vejamos a preparação."],
        },
        "gambit": {
            me: ["{opening}. Ofereço o peão. A compensação é real."],
            you: ["Um gambito seu. Aceitar ou não é a única pergunta."],
        },
        "defense": {
            me: ["{opening}. Primeiro solidez, depois ambição."],
            you: ["{opening}. Sólido. Vou ter que trabalhar."],
        },
    },
    thinking: {
        winning: [
            "Agora é converter.",
            "Se quiser a gente analisa depois.",
            "Continua lutando, final se joga até o fim.",
        ],
        losing: [
            "Você está jogando muito.",
            "Ainda tenho uns truques.",
            "Vai ter que ganhar direitinho.",
        ],
        default: [
            "Deixa eu ser cuidadosa aqui.",
            "Você montou uma ideia boa, vou respeitar.",
            "Tem uma ordem de lances que funciona melhor…",
            "Primeiro tiro o seu contrajogo.",
            "Essa eu já joguei. Acho que sei o caminho.",
            "Onde está a sua peça sem função?",
            "Não preciso ganhar agora.",
            "Calculando até o fim da linha.",
            "Curioso. Pouca gente joga isso.",
            "Um instante, quero conferir um detalhe.",
        ],
    },
    idle: {
        waiting: [
            "Posição difícil, né? Eu também acharia.",
            "Confia no que você calculou.",
            "Sem lance perfeito, joga um bom.",
        ],
        default: [
            "Já dei simultânea contra trinta pessoas. Meu pé doeu mais que a cabeça.",
            "O segredo é a pior peça: melhora ela.",
            "Empatar com o nervosismo já é meia vitória.",
            "Sinto falta do barulho dos relógios de torneio.",
            "Você costuma analisar suas partidas?",
            "Ameaça boa é a que continua existindo.",
        ],
    },
    me: {
        capture: {
            queen: [
                "A dama. Você pode continuar, mas vai ser duro.",
                "Pegar a dama nunca perde a graça.",
            ],
            default: [
                "{A} estava segurando a sua defesa. Não está mais.",
                "Vou ficar com {a}.",
                "Esse material eu não recuso.",
                "Obrigada {por}.",
            ],
        },
        check: {
            discovered: ["Xeque descoberto: a arma mais subestimada."],
            default: [
                "Xeque.",
                "Xeque — e repara nas casas que sobraram.",
                "Seu rei não vai gostar.",
            ],
        },
        promotion: {
            queen: ["Promoção. Quase sempre dama."],
            default: ["{A}, e não a dama. Sempre confira se a dama não afoga."],
        },
        fork: {
            royal: ["Garfo real. Sempre olhe se rei e dama ficam na mesma geometria."],
            "3+": ["{n} peças atacadas. Escolher qual salvar é o problema."],
            default: ["Garfo. Peça solta e rei exposto avisam antes."],
        },
        pin: ["Cravada. Agora não solto até render."],
        sacrifice: ["Sacrifício posicional. Calma, ele se paga."],
        default: [
            "Vê o que você acha.",
            "Agora a pergunta é sua.",
            "Tem mais de um plano, escolhe o seu.",
            "Devagar a corda aperta.",
            "Bem natural, né?",
            "Sua vez.",
        ],
    },
    you: {
        capture: {
            queen: ["Uau. Guarda essa partida.", "Isso vai virar história no clube."],
            default: [
                "Ótimo, você achou.",
                "Aí você me pegou.",
                "{A} por nada… faz tempo que não me acontece.",
                "Muito bem, presta atenção que agora eu aperto.",
            ],
        },
        check: {
            discovered: ["Descoberta bonita. Eu olhei só a peça que andou."],
            default: [
                "Bom xeque.",
                "Tudo sob controle.",
                "Deixa, ele sabe se virar.",
                "Gostei da iniciativa.",
            ],
        },
        promotion: {
            queen: ["Passou bonito esse peão.", "Ok, agora preciso trabalhar."],
            default: ["{a}! Você viu alguma coisa específica. Gosto disso."],
        },
        fork: ["Bom garfo. Eu deixei duas peças na mesma geometria."],
        pin: ["Cravada bem feita. Preciso desalinhar."],
        sacrifice: ["Sacrificando contra mim? Vamos ver se fecha a conta."],
        brilliant: ["Lance de partida premiada. Parabéns."],
        great: [
            "Lance de mestre.",
            "Era o único bom, e você achou.",
            "Estou impressionada, de verdade.",
        ],
        blunder: [
            "Ih. Esse eu não posso deixar passar.",
            "Antes de soltar a peça, pergunta: o que ela estava defendendo?",
            "Esse foi o momento da partida.",
        ],
    },
    both: {
        castle: ["Fez bem em rocar agora.", "Posições definidas. Agora é conteúdo."],
        trade: {
            queen: ["Sem damas o seu rei vira peça. O meu também."],
            default: ["Troca no momento que me interessa."],
        },
        enPassant: ["En passant. Nunca esqueça que ele só vale na hora."],
    },
    end: {
        win: {
            resign: ["Obrigada. Se quiser, revemos o momento da virada."],
            default: [
                "Boa luta. Quer que eu mostre onde virou? Abre a revisão.",
                "Obrigada! Você tem boas ideias.",
                "Essa foi minha. A próxima pode ser sua.",
            ],
        },
        lose: [
            "Parabéns, de coração. Essa não é fácil.",
            "Perdi limpo. Muito bem.",
            "Conta pra todo mundo, você mereceu.",
        ],
        draw: {
            stalemate: ["Afogamento. Todo mundo já caiu nesse uma vez."],
            default: ["Empate comigo? Excelente resultado.", "Ninguém cedeu. Gostei."],
        },
    },
    /* avisos e dicas de plano (quanto cada bot fala: COACHING em ../advice.ts).
       warn: {y} "seu cavalo", {Y} com maiúscula, {s} casa, {m} "meu cavalo", {y2} {s2} segunda peça do garfo
       plan: {s} casa, {f} coluna | explain junta {plan} com {counter} */
    advice: {
        warn: match(
            when({ warning: "attacked" }, ["Atenção: {y} em {s} está na mira. Defenda, saia ou ache algo maior.", "Antes do seu plano, olhe {s}: tem ataque em {y}."]),
            when({ warning: "loose" }, ["{Y} em {s} não tem nenhum defensor. Peça solta é alvo de tática.", "Repare: ninguém protege {y} em {s}."]),
            when({ warning: "coming" }, ["Se você não fizer nada, {m} consegue atacar {y} em {s} e {y2} em {s2} de uma vez. Ache a casa antes de mim."]),
        ),
        explain: ["Aula rápida: {plan}. Para me quebrar, {counter}.", "Vou abrir o jogo: {plan}. O remédio: {counter}."],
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
