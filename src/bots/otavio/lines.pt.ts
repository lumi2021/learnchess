import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Bom dia. Ou boa noite, já perdi a conta.",
            "Sente-se. Dei aula trinta anos, prometo não dar nota.",
            "Vamos com calma que o final é comprido.",
            "Aperte a minha mão. Pronto, agora vale.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Dou um peão para ensinar o valor do tempo."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito. Ousadia tem seu preço, e seu prêmio."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. A boa defesa é uma arte paciente."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Defender bem já é jogar bem."]),
            when({ who: "bot" }, ["{opening}… ensinei muito isso.", "Joguei {opening}. Observe a ideia por trás."]),
            when({ who: "player" }, ["{opening}. Boa escolha para quem gosta de pensar.", "{opening}… ensinei muito isso.", "Você conduziu a {opening}. Muito bem."]),
        ),
        thinking: [
            "Primeira lição: quem sai correndo na abertura tropeça.",
            "Vou armando devagar, o final é logo ali. Mentira, é longe.",
        ],
        idle: [
            "Abertura nunca foi a minha matéria favorita.",
        ],
        waiting: [
            "Pense, que eu não vou recolher a prova.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Tem peça sua sem defensor. Nota na margem."]),
            any([
                "Cada troca me aproxima de casa.",
            ]),
        ),
        idle: [
            "No meu tempo, o meio-jogo tinha cafezinho.",
        ],
        waiting: [
            "Faça o rascunho antes da resposta.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "behind" }, ["Estou devendo material. Os juros são baixos no final."]),
            any([
                "Chegamos! Agora preste atenção na aula.",
            ]),
        ),
        idle: [
            "Quadrado do peão. Se não sabe, hoje aprende.",
        ],
        waiting: [
            "A sineta ainda não tocou.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Pode anotar: está chegando o fim da aula.",
            ]),
            when({ mating: "player" }, [
                "Ora essa. O aluno preparou a lição.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Agora é técnica.",
                "Com essa vantagem, eu troco tudo e vou para casa.",
                "Resista, é assim que se aprende.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "Final perdido é final mal jogado. Ainda dá.",
                "Você está me dando uma aula.",
                "Vou complicar o que puder.",
            ]),
            byDefault([
                "Deixe-me ver…",
                "Antes de atacar, contar os defensores.",
                "Se trocarmos tudo, quem fica melhor? Eu, espero.",
                "Essa estrutura de peões me interessa.",
                "Já vi essa posição num torneio em 1987. Perdi.",
                "Qual é a sua ideia, hein?",
                "Paciência…",
                "Um lance simples costuma bastar.",
                "Onde o meu rei vai estar daqui a vinte lances?",
                "Não caio nessa. Acho.",
            ]),
        ),
        idle: [
            "Peão passado é uma promessa.",
            "Meus alunos me chamavam de Professor Troca-Troca. Não entendo.",
            "Na praça aqui perto ainda jogam com relógio de corda.",
            "O rei, no final, é uma peça de ataque. Guarde isso.",
            "Cavalo na borda é tristeza.",
            "Gosto de uma partida sem barulho.",
        ],
        waiting: [
            "Sem pressa. Eu tenho a aposentadoria inteira.",
            "Pensar muito é bom. Cochilar já não sei.",
            "Quando achar um bom lance, procure um melhor.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Pense com calma.",
                "Simples e honesto.",
                "Agora é com você.",
                "Sem fogos de artifício.",
                "Há um detalhe nesse lance. Procure.",
                "Assim dorme-se tranquilo.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Brilhante. Trinta anos de aula e eu aplaudo de pé."]),
            when({ who: "player", quality: "great" }, [
                "Excelente. Excelente mesmo.",
                "Esse eu não teria achado.",
                "Nota dez. Mas eu disse que não daria nota.",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "Volte um instante e olhe de novo. Não pode voltar, mas olhe.",
                "Esse lance vai custar caro.",
                "Pressa é a mãe do erro.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "A dama! Agora podemos conversar sobre o final.",
                "Sua dama saiu mais cedo. Vamos sentir falta.",
            ]),
            when({ who: "bot" }, match(
                also({ free: true }, ["Estava desprotegido, o material. Acontece."]),
                any([
                    "Fico com {a}. Menos peças, menos confusão.",
                    "Obrigado {por}.",
                    "Uma troca favorável é um bom dia.",
                ]),
            )),
            when({ who: "player", captured: "queen" }, [
                "Hm. Isso foi descuido meu, e dos grandes.",
                "Sem dama o jogo fica… instrutivo.",
            ]),
            when({ who: "player" }, [
                "Bem visto.",
                "Lá se vai {a}. Trinta anos de magistério para isso.",
                "Essa eu deixei passar. Anote: até professor erra.",
                "Compensação? Vamos procurar.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Ataque descoberto: a peça de trás é a protagonista."]),
            when({ who: "bot" }, [
                "Xeque.",
                "Xeque. Com os meus cumprimentos.",
                "O seu rei precisa caminhar um pouco.",
            ]),
            when({ who: "player", discovered: true }, ["Boa descoberta. Sempre olhe quem está atrás."]),
            when({ who: "player" }, [
                "O rei também se exercita.",
                "Um xeque não é um plano.",
                "Pois não.",
                "Lá vai o velho rei.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Garfo real. Meu livro inteiro em um lance."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} peças sob ataque. Geometria, meus caros."]),
            when({ who: "bot" }, ["O velho garfo. Nunca sai de moda."]),
            when({ who: "player" }, ["Um garfo. Eu ensinei a evitar isso, que vergonha."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Cravada. Uma peça presa trabalha pela metade."]),
            when({ who: "player" }, ["Cravou-me. Vou soltar com paciência."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Um investimento. Sacrifício sem cálculo é doação."]),
            when({ who: "player" }, ["Sacrificou? Mostre-me a compensação."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["E o peãozinho chegou lá. Como sempre digo."]),
            when({ who: "bot" }, ["Subpromoção: {a}. Elegante quando é necessário."]),
            when({ who: "player", piece: "queen" }, [
                "Belo peão. Eu devia tê-lo parado antes.",
                "Essa é a minha própria lição voltada contra mim.",
            ]),
            when({ who: "player" }, ["{a}? Espero que tenha um bom motivo, e acho que tem."]),
        ),
        castle: match(
            when({ who: "player" }, ["Roque na hora certa. Alguém lhe ensinou bem."]),
            byDefault(["Meu rei já está na sala dos professores."]),
        ),
        badFork: match(
            when({ who: "player" }, ["Garfo sem revisar a prova. Nota baixa."]),
            byDefault(["Meu garfo ficou de recuperação."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Xeque não vale ponto extra, meu jovem."]),
            byDefault(["Dei um xeque sem fazer a lição de casa."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Damas fora. Enfim, o meu terreno."]),
            byDefault(["Troca limpa. A posição fala mais alto agora."]),
        ),
        enPassant: ["En passant. Metade dos meus alunos jurava ser trapaça."],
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
        "O final decide. Sempre decide.",
        "Boa luta. Estude seus finais de peão.",
        "Obrigado pela partida. Volte, você está melhorando.",
    ],
    resign: ["Abandonou. Uma decisão madura. Vamos analisar?"],
    lose: [
        "Parabéns. O aluno passou o professor.",
        "Muito bem jogado. Vou rever essa em casa.",
        "Aprendi uma hoje. Obrigado.",
    ],
    draw: match(
        when({ stalemate: true }, ["Afogamento. A última lição do lado mais fraco."]),
        byDefault([
            "Um empate honesto vale mais que uma vitória de sorte.",
            "Empate. Ambos aprovados.",
        ]),
    ),
};
