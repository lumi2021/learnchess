import { match, when } from "../match";
import type { Lines } from "../types";

export const LINES_PT: Lines = {
    start: [
        "Oi. Vamos jogar um final bem longo.",
        "Frio hoje, né? Ótimo pra pensar.",
        "Qualquer abertura serve. A partida decide depois.",
        "Boa partida. Não tenho pressa nenhuma.",
        "Vamos ver por quanto tempo você consegue segurar.",
    ],
    opening: {
        "default": {
            me: ["{opening}. Serve.", "{opening}. Podemos sair dela quando quiser.", "{opening}. Escolha minha. Qualquer uma serviria."],
            you: ["{opening}. Serve.", "{opening}. Podemos sair dela quando quiser.", "{opening}. Sua escolha. Tudo bem."],
        },
        "gambit": {
            me: ["{opening}. O peão volta. Ou não precisa."],
            you: ["Um gambito. Posso só ficar com o peão."],
        },
        "defense": {
            me: ["{opening}. Igualar primeiro. O resto vem."],
            you: ["{opening}. Sólido. O jogo vai ser longo."],
        },
    },
    thinking: {
        losing: [
            "Dá para segurar.",
            "Vou encontrar um caminho complicado até o empate.",
            "Posso tornar isso desagradável.",
            "Você ainda precisa provar que consegue vencer.",
        ],
        winning: [
            "Agora é só não deixar nada acontecer.",
            "A vantagem parece pequena, mas é difícil de defender.",
        ],
        endgame: [
            "É aqui que a partida começa.",
            "O rei pertence ao centro.",
            "Os peões estão começando a importar.",
            "Agora cada tempo conta.",
            "A posição mais simples costuma ser a mais difícil.",
        ],
        default: [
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
        ],
    },
    idle: {
        waiting: [
            "Leve o tempo que precisar.",
            "Eu espero. O gelo também.",
            "Nada urgente. Tenho tempo.",
        ],
        default: [
            "Gosto de posições em que não tem nada. Sempre tem alguma coisa.",
            "Paciência é uma peça a mais.",
            "Um bom lance de rei vale ouro no final.",
            "No norte a gente aprende a esperar.",
        ],
    },
    me: {
        capture: {
            queen: [
                "A dama. Isso encurta o inverno.",
                "Sem dama, sua posição esfria rápido.",
                "Um problema a menos pra mim.",
            ],
            default: [
                "Vou ficar com {a}. Pequenas coisas se acumulam.",
                "{A} sai, a pressão fica.",
                "Obrigado {por}.",
            ],
        },
        check: {
            discovered: ["A linha abriu na hora certa."],
            default: ["Xeque.", "Xeque. Só pra melhorar a posição do rei. A sua, pra pior."],
        },
        promotion: {
            queen: ["O peãozinho atravessou o inverno."],
            default: ["{A}. A dama não era a melhor opção."],
        },
        fork: {
            royal: ["Rei e dama. Às vezes o inverno chega de repente."],
            "3+": ["{n} coisas para defender e um lance só."],
            default: ["Duas peças atacadas. Uma vai cair."],
        },
        pin: ["Essa peça fica congelada."],
        sacrifice: ["Material em troca de controle. Compensa."],
        default: [
            "Pode ir.",
            "Melhorei um detalhe.",
            "Sua ideia vai ter que esperar.",
            "Parece calmo. É calmo. Por enquanto.",
            "Devagar, tudo vai congelando.",
            "Ainda tem muito jogo.",
        ],
    },
    you: {
        capture: {
            queen: ["Isso foi ruim. Vou procurar uma fortaleza."],
            default: [
                "Certo. Ainda tem uma posição pra jogar.",
                "Perdi {a}. Vamos ver o que sobra.",
                "Deixei escapar essa.",
            ],
        },
        check: {
            discovered: ["Boa. O perigo veio de trás."],
            default: ["Previ isso.", "O rei anda. Sem problema.", "Ok."],
        },
        promotion: ["{a}. Deixa eu conferir se isso se sustenta."],
        fork: ["Eu devia ter evitado esse garfo."],
        pin: ["Cravada. Sem pressa, eu desfaço isso."],
        sacrifice: ["Um sacrifício. Basta defender direito."],
        brilliant: ["Brilhante. Depois disso, não há como prevenir."],
        great: ["Preciso.", "Bom. Você resolveu o problema."],
        blunder: ["Essa imprecisão eu vou guardar.", "Agora existe um alvo."],
    },
    both: {
        trade: {
            queen: ["Sem damas. Agora a gente joga de verdade."],
            default: ["Uma boa troca para o meu final."],
        },
        enPassant: ["En passant. Os detalhes importam."],
    },
    end: {
        win: {
            resign: ["Ok. Boa partida."],
            default: ["Boa partida. Foi por pouco, várias vezes seguidas.", "O aperto funcionou."],
        },
        lose: ["Muito bem jogado. Essa doeu.", "Parabéns. Você segurou tudo e ainda revidou."],
        draw: {
            stalemate: ["Afogamento. É assim que meio ponto escapa."],
            default: ["Meio ponto. Eu tentei."],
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
