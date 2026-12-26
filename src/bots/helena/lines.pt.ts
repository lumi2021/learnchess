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
};
