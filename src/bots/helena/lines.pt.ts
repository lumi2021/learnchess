import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Oi! Pode caprichar, eu aguento.",
            "Vamos lá. Hoje estou de bom humor, mas jogo sério.",
            "Boa sorte. De verdade.",
            "Escolhe bem o primeiro lance, ele diz muito.",
        ],
        opening: match(
            when({ line: "d4 d5 c4" }, ["Gambito da Dama. Estrutura e paciência."]),
            when({ line: "e4 c5", who: "bot" }, ["Entrei na {opening}. Conheço bem os planos."]),
            when({ line: "e4 c5", who: "player" }, ["Siciliana. Você quer jogo, então."]),
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Ofereço o peão. A compensação é real."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito seu. Aceitar ou não é a única pergunta."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Primeiro solidez, depois ambição."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Sólido. Vou ter que trabalhar."]),
            when({ who: "bot" }, ["{opening}. Joguei muito isso em torneio.", "Ah, {opening}. Vamos ver até onde você sabe a teoria.", "Entrei na {opening}. Conheço bem os planos."]),
            when({ who: "player" }, ["{opening}. Joguei muito isso em torneio.", "Ah, {opening}. Vamos ver até onde você sabe a teoria.", "Você escolheu {opening}. Vejamos a preparação."]),
        ),
        thinking: [
            "Sem pressa de inventar. Primeiro as peças saem.",
            "A abertura já me diz como você gosta de jogar.",
        ],
        idle: [
            "Na simultânea, é aqui que eu ainda conseguia sorrir.",
        ],
        waiting: [
            "Escolha a casa da peça, não só o lance.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Tem uma peça sua sem proteção. Eu não costumo deixar passar."]),
            any([
                "Agora a partida começa de verdade.",
            ]),
        ),
        idle: [
            "Plano ruim ainda é melhor que plano nenhum. Quase sempre.",
        ],
        waiting: [
            "Antes de decidir: o que eu ameacei?",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Vantagem material. Não preciso de nada bonito."]),
            any([
                "Final. Agora cada tempo conta.",
            ]),
        ),
        idle: [
            "Ganhei campeonato regional em finais assim. Perdi também.",
        ],
        waiting: [
            "Use o relógio. Final merece.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Tem mate. Vou tocar a peça com calma.",
            ]),
            when({ mating: "player" }, [
                "Essa passou por mim. Deixa eu ver direito.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Agora é converter.",
                "Se quiser a gente analisa depois.",
                "Continua lutando, final se joga até o fim.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "Você está jogando muito.",
                "Ainda tenho uns truques.",
                "Vai ter que ganhar direitinho.",
            ]),
            byDefault([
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
            ]),
        ),
        idle: [
            "Já dei simultânea contra trinta pessoas. Meu pé doeu mais que a cabeça.",
            "O segredo é a pior peça: melhora ela.",
            "Empatar com o nervosismo já é meia vitória.",
            "Sinto falta do barulho dos relógios de torneio.",
            "Você costuma analisar suas partidas?",
            "Ameaça boa é a que continua existindo.",
        ],
        waiting: [
            "Posição difícil, né? Eu também acharia.",
            "Confia no que você calculou.",
            "Sem lance perfeito, joga um bom.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Vê o que você acha.",
                "Agora a pergunta é sua.",
                "Tem mais de um plano, escolhe o seu.",
                "Devagar a corda aperta.",
                "Bem natural, né?",
                "Sua vez.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Lance de partida premiada. Parabéns."]),
            when({ who: "player", quality: "great" }, [
                "Lance de mestre.",
                "Era o único bom, e você achou.",
                "Estou impressionada, de verdade.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "Ih. Esse eu não posso deixar passar.",
                "Antes de soltar a peça, pergunta: o que ela estava defendendo?",
                "Esse foi o momento da partida.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "A dama. Você pode continuar, mas vai ser duro.",
                "Pegar a dama nunca perde a graça.",
            ]),
            when({ who: "bot" }, [
                "{A} estava segurando a sua defesa. Não está mais.",
                "Vou ficar com {a}.",
                "Esse material eu não recuso.",
                "Obrigada {por}.",
            ]),
            when({ who: "player", captured: "queen" }, ["Uau. Guarda essa partida.", "Isso vai virar história no clube."]),
            when({ who: "player" }, [
                "Ótimo, você achou.",
                "Aí você me pegou.",
                "{A} por nada… faz tempo que não me acontece.",
                "Muito bem, presta atenção que agora eu aperto.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Xeque descoberto: a arma mais subestimada."]),
            when({ who: "bot" }, [
                "Xeque.",
                "Xeque — e repara nas casas que sobraram.",
                "Seu rei não vai gostar.",
            ]),
            when({ who: "player", discovered: true }, ["Descoberta bonita. Eu olhei só a peça que andou."]),
            when({ who: "player" }, [
                "Bom xeque.",
                "Tudo sob controle.",
                "Deixa, ele sabe se virar.",
                "Gostei da iniciativa.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Garfo real. Sempre olhe se rei e dama ficam na mesma geometria."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças atacadas. Escolher qual salvar é o problema."]),
            when({ who: "bot" }, ["Garfo. Peça solta e rei exposto avisam antes."]),
            when({ who: "player" }, ["Bom garfo. Eu deixei duas peças na mesma geometria."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Cravada. Agora não solto até render."]),
            when({ who: "player" }, ["Cravada bem feita. Preciso desalinhar."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Sacrifício posicional. Calma, ele se paga."]),
            when({ who: "player" }, ["Sacrificando contra mim? Vamos ver se fecha a conta."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["Promoção. Quase sempre dama."]),
            when({ who: "bot" }, ["{A}, e não a dama. Sempre confira se a dama não afoga."]),
            when({ who: "player", piece: "queen" }, ["Passou bonito esse peão.", "Ok, agora preciso trabalhar."]),
            when({ who: "player" }, ["{a}! Você viu alguma coisa específica. Gosto disso."]),
        ),
        castle: match(
            when({ who: "player" }, ["Fez bem em rocar agora."]),
            byDefault(["Meu rei está resolvido."]),
            any(["Posições definidas. Agora é conteúdo."]),
        ),
        badFork: match(
            when({ who: "player" }, ["O garfo está certo na forma e errado na conta."]),
            byDefault(["Garfo mal calculado. Devia ter visto a resposta."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Xeque não é plano. Veja o que vem depois."]),
            byDefault(["Xeque sem sequência. Não recomendo, nem a mim."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Sem damas o seu rei vira peça. O meu também."]),
            byDefault(["Troca no momento que me interessa."]),
        ),
        enPassant: ["En passant. Nunca esqueça que ele só vale na hora."],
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
    win: [
        "Boa luta. Quer que eu mostre onde virou? Abre a revisão.",
        "Obrigada! Você tem boas ideias.",
        "Essa foi minha. A próxima pode ser sua.",
    ],
    resign: ["Obrigada. Se quiser, revemos o momento da virada."],
    lose: [
        "Parabéns, de coração. Essa não é fácil.",
        "Perdi limpo. Muito bem.",
        "Conta pra todo mundo, você mereceu.",
    ],
    draw: match(
        when({ stalemate: true }, ["Afogamento. Todo mundo já caiu nesse uma vez."]),
        byDefault(["Empate comigo? Excelente resultado.", "Ninguém cedeu. Gostei."]),
    ),
};
