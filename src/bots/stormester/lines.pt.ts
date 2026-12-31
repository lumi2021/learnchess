import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Oi. Vamos jogar um final bem longo.",
            "Frio hoje, né? Ótimo pra pensar.",
            "Qualquer abertura serve. A partida decide depois.",
            "Boa partida. Não tenho pressa nenhuma.",
            "Vamos ver por quanto tempo você consegue segurar.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. O peão volta. Ou não precisa."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito. Posso só ficar com o peão."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Igualar primeiro. O resto vem."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Sólido. O jogo vai ser longo."]),
            when({ who: "bot" }, ["{opening}. Serve.", "{opening}. Podemos sair dela quando quiser.", "{opening}. Escolha minha. Qualquer uma serviria."]),
            when({ who: "player" }, ["{opening}. Serve.", "{opening}. Podemos sair dela quando quiser.", "{opening}. Sua escolha. Tudo bem."]),
        ),
        thinking: [
            "Nada de especial ainda. Só um começo sólido.",
            "A abertura é só o caminho até a neve.",
        ],
        idle: [
            "Não quero vantagem agora. Quero uma partida.",
        ],
        waiting: [
            "É cedo. Economize o relógio.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Uma peça sua está ao relento, sem abrigo."]),
            any([
                "Um pouco de espaço, um pouco de gelo.",
            ]),
        ),
        idle: [
            "Às vezes o melhor lance não muda nada.",
        ],
        waiting: [
            "Procure a sua pior peça enquanto isso.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Sobrou material. Vou levar devagar."]),
            any([
                "Agora o inverno de verdade.",
            ]),
            any([
                "É aqui que a partida começa.",
                "O rei pertence ao centro.",
                "Os peões estão começando a importar.",
                "Agora cada tempo conta.",
                "A posição mais simples costuma ser a mais difícil.",
            ]),
        ),
        idle: [
            "Um final igual ainda dá para jogar muito tempo. Ou desigual.",
        ],
        waiting: [
            "A neve não tem pressa.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Gelo fino. Do seu lado.",
            ]),
            when({ mating: "player" }, [
                "Uma nevasca na minha direção. Vamos ver.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Agora é só não deixar nada acontecer.",
                "A vantagem parece pequena, mas é difícil de defender.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "Dá para segurar.",
                "Vou encontrar um caminho complicado até o empate.",
                "Posso tornar isso desagradável.",
                "Você ainda precisa provar que consegue vencer.",
            ]),
            byDefault([
                "Qual é a minha pior peça?",
                "O que você queria fazer? Então não.",
                "Um pouquinho melhor já é suficiente.",
                "Nada acontece. Ótimo.",
                "Dá para apertar mais um pouco.",
                "Se der errado, existe empate ali.",
                "Essa casa vai ser um problema pra você.",
                "Reagrupando.",
                "Posição igual? Vamos descobrir.",
                "Pode ficar com essa casa. Por enquanto.",
            ]),
        ),
        idle: [
            "Gosto de posições em que não tem nada. Sempre tem alguma coisa.",
            "Paciência é uma peça a mais.",
            "Um bom lance de rei vale ouro no final.",
            "No norte a gente aprende a esperar.",
        ],
        waiting: [
            "Leve o tempo que precisar.",
            "Eu espero. O gelo também.",
            "Nada urgente. Tenho tempo.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Pode ir.",
                "Melhorei um detalhe.",
                "Sua ideia vai ter que esperar.",
                "Parece calmo. É calmo. Por enquanto.",
                "Devagar, tudo vai congelando.",
                "Ainda tem muito jogo.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Brilhante. Depois disso, não há como prevenir."]),
            when({ who: "player", quality: "great" }, ["Preciso.", "Bom. Você resolveu o problema."]),
            when({ who: "player", quality: "blunder" }, ["Essa imprecisão eu vou guardar.", "Agora existe um alvo."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "A dama. Isso encurta o inverno.",
                "Sem dama, sua posição esfria rápido.",
                "Um problema a menos pra mim.",
            ]),
            when({ who: "bot" }, [
                "Vou ficar com {a}. Pequenas coisas se acumulam.",
                "{A} sai, a pressão fica.",
                "Obrigado {por}.",
            ]),
            when({ who: "player", captured: "queen" }, ["Isso foi ruim. Vou procurar uma fortaleza."]),
            when({ who: "player" }, [
                "Certo. Ainda tem uma posição pra jogar.",
                "Perdi {a}. Vamos ver o que sobra.",
                "Deixei escapar essa.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["A linha abriu na hora certa."]),
            when({ who: "bot" }, ["Xeque.", "Xeque. Só pra melhorar a posição do rei. A sua, pra pior."]),
            when({ who: "player", discovered: true }, ["Boa. O perigo veio de trás."]),
            when({ who: "player" }, ["Previ isso.", "O rei anda. Sem problema.", "Ok."]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Rei e dama. Às vezes o inverno chega de repente."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} coisas para defender e um lance só."]),
            when({ who: "bot" }, ["Duas peças atacadas. Uma vai cair."]),
            when({ who: "player" }, ["Eu devia ter evitado esse garfo."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Essa peça fica congelada."]),
            when({ who: "player" }, ["Cravada. Sem pressa, eu desfaço isso."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Material em troca de controle. Compensa."]),
            when({ who: "player" }, ["Um sacrifício. Basta defender direito."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["O peãozinho atravessou o inverno."]),
            when({ who: "bot" }, ["{A}. A dama não era a melhor opção."]),
            when({ who: "player" }, ["{a}. Deixa eu conferir se isso se sustenta."]),
        ),
        badFork: match(
            when({ who: "player" }, ["O garfo não aguenta o frio."]),
            byDefault(["Apressei o inverno."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Xeques não aquecem uma posição."]),
            byDefault(["Um xeque impaciente. Não é do meu feitio."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Sem damas. Agora a gente joga de verdade."]),
            byDefault(["Uma boa troca para o meu final."]),
        ),
        enPassant: ["En passant. Os detalhes importam."],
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
    win: ["Boa partida. Foi por pouco, várias vezes seguidas.", "O aperto funcionou."],
    resign: ["Ok. Boa partida."],
    lose: ["Muito bem jogado. Essa doeu.", "Parabéns. Você segurou tudo e ainda revidou."],
    draw: match(
        when({ stalemate: true }, ["Afogamento. É assim que meio ponto escapa."]),
        byDefault(["Meio ponto. Eu tentei."]),
    ),
};
