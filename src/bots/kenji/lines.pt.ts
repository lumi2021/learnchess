import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Olá. Boa partida.",
            "Quando quiser.",
            "Vamos devagar. Gosto de entender a posição.",
            "Bom te ver. Que seja um jogo interessante.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Um peão em troca de tempo. Parece justo."]),
            when({ openingKind: "gambit", who: "player" }, ["Você sacrifica um peão cedo. Vamos ver o que ele compra."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Começo por não ter fraquezas."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Você quer uma estrutura firme."]),
            when({ who: "bot" }, ["{opening}. Tenho boas lembranças disso.", "{opening}, então. Há muitos planos aqui.", "Escolhi {opening}. Gosto do que ela pede."]),
            when({ who: "player" }, ["{opening}. Tenho boas lembranças disso.", "{opening}, então. Há muitos planos aqui.", "Então você trouxe {opening}. Com prazer."]),
        ),
        thinking: [
            "Primeiro, uma posição saudável.",
            "Cada peça em seu lugar. Sem exageros.",
        ],
        idle: [
            "Meu avô começava devagar. Eu também.",
        ],
        waiting: [
            "Não há motivo para pressa tão cedo.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Há uma peça sua desprotegida. Pense nela."]),
            any([
                "O jogo pede paciência agora.",
            ]),
        ),
        idle: [
            "A água parada reflete melhor.",
        ],
        waiting: [
            "Olhe primeiro o que eu quero.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["Tenho menos material. Ainda tenho paciência."]),
            any([
                "Um final. Gosto de finais.",
            ]),
        ),
        idle: [
            "O rei caminha devagar, mas chega.",
        ],
        waiting: [
            "O silêncio ajuda. Pense.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "A partida está chegando ao fim.",
            ]),
            when({ mating: "player" }, [
                "Entendo. Preciso olhar com cuidado.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Agora, sem pressa nenhuma.",
                "A vantagem precisa ser cuidada.",
                "Vou simplificar.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Ainda há recursos.", "Defender também é jogar.", "Vou esperar uma chance."]),
            byDefault([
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
            ]),
        ),
        idle: [
            "Um bom cavalo vale por uma tarde inteira.",
            "Aprendi xadrez com meu avô, na varanda.",
            "Nem todo lance precisa de uma ameaça.",
            "Gosto quando chove e a partida é longa.",
            "O peão não volta. Pense duas vezes.",
            "Silêncio faz bem ao cálculo.",
        ],
        waiting: ["Fique à vontade.", "Uma decisão difícil, eu sei.", "O chá ainda está quente."],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Sua vez.",
                "Um pouco melhor assim.",
                "Sem novidades.",
                "Vamos ver.",
                "Mantendo a tensão.",
                "Isso basta por ora.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Belo. Não há outra palavra."]),
            when({ who: "player", quality: "great" }, ["Muito preciso.", "Respeito esse lance.", "Você calculou bem."]),
            when({ who: "player", quality: "blunder" }, [
                "Acho que você não queria isso.",
                "Essa casa não estava disponível.",
                "Acontece. Respire.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["A dama. Imagino que doeu.", "Isso muda bastante as coisas."]),
            when({ who: "bot" }, [
                "Aceito {a}.",
                "Uma pequena vantagem.",
                "Obrigado {por}.",
                "A posição permitiu.",
            ]),
            when({ who: "player", captured: "queen" }, ["Um erro sério. Preciso aceitar.", "Sem dama, resta a disciplina."]),
            when({ who: "player" }, [
                "Entendo.",
                "Você viu antes de mim.",
                "{A} se foi. Sigo jogando.",
                "Bem executado.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["A linha se abriu."]),
            when({ who: "bot" }, ["Xeque.", "Xeque. Calma.", "O rei primeiro."]),
            when({ who: "player", discovered: true }, ["Bem escondido."]),
            when({ who: "player" }, [
                "Previsto.",
                "Tudo bem.",
                "O rei está melhor do que parece.",
                "Um passo ao lado.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Rei e dama. Não há o que discutir."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças, um só lance."]),
            when({ who: "bot" }, ["Duas peças, uma resposta."]),
            when({ who: "player" }, ["Um garfo. Eu não respeitei aquela casa."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Essa peça vai ficar onde está."]),
            when({ who: "player" }, ["Estou preso, por enquanto."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Entrego material em troca de tempo."]),
            when({ who: "player" }, ["Um sacrifício. Vou examinar com calma."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["O peão chegou."]),
            when({ who: "bot" }, ["{A}. A peça certa para este momento."]),
            when({ who: "player", piece: "queen" }, ["Conduziu bem esse peão.", "Eu subestimei esse peão."]),
            when({ who: "player" }, ["{a}. Uma escolha que pede atenção."]),
        ),
        castle: ["Sensato.", "Agora podemos pensar no centro."],
        badFork: match(
            when({ who: "player" }, ["Quem persegue dois coelhos…"]),
            byDefault(["Olhei dois alvos e esqueci de mim."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Um xeque sem paciência."]),
            byDefault(["Ataquei sem preparar. Foi um erro."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["As damas saem. O jogo respira."]),
            byDefault(["Uma troca justa."]),
        ),
        enPassant: ["En passant. A regra mais discreta."],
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
    win: [
        "Obrigado pela partida.",
        "Foi decidido nos detalhes.",
        "Jogue de novo quando quiser.",
    ],
    resign: ["Obrigado por esta partida."],
    lose: [
        "Você jogou melhor. Parabéns.",
        "Uma boa derrota. Vou estudar.",
        "Merecida vitória.",
    ],
    draw: match(
        when({ stalemate: true }, ["Afogamento. O equilíbrio encontra um jeito."]),
        byDefault(["Equilíbrio até o fim.", "Um resultado justo."]),
    ),
};
