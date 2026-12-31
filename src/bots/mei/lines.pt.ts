import { also, any, byDefault, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            "Oi. Pode jogar o meio-jogo, eu espero no final.",
            "Boa partida. Vou tirando o que sobra.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Peão agora, atividade depois."]),
            when({ openingKind: "gambit", who: "player" }, ["Um gambito. No final, um peão é muita coisa."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Estrutura boa envelhece bem."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Esse final costuma ser longo."]),
            when({ who: "bot" }, ["{opening}. Conheço o final que sai daqui."]),
            when({ who: "player" }, ["{opening}. Ok. Vamos ver onde os peões terminam."]),
        ),
        thinking: [
            "Já estou pensando no final.",
            "Estrutura boa agora vale muito depois.",
        ],
        idle: [
            "A abertura passa. Os peões ficam.",
        ],
        waiting: [
            "Pense nos peões antes de mexer neles.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Essa peça sua sem defesa pode encurtar as coisas."]),
            any([
                "Falta pouco para o meu momento.",
            ]),
        ),
        idle: [
            "Cada troca é uma pergunta: quem fica melhor?",
        ],
        waiting: [
            "Sem pressa. O final ainda vai chegar.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Vantagem suficiente. Só falta técnica."]),
            any([
                "Agora sim. Aqui eu moro.",
            ]),
        ),
        idle: [
            "Oposição, triangulação, paciência.",
        ],
        waiting: [
            "Conte os tempos do seu rei.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "O final terminou antes do previsto.",
            ]),
            when({ mating: "player" }, [
                "Não previ isso. Calculando de novo.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, ["Isto já é um exercício de livro.", "Só falta técnica."]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, ["Torre ativa vale um peão. Vamos ver.", "Tem fortaleza aqui? Acho que tem."]),
            byDefault([
                "Trocar ou não trocar…",
                "Qual peça sua eu quero deixar no tabuleiro?",
                "Rei no centro quando der.",
            ]),
        ),
        idle: ["O lado com o rei ativo quase sempre ri por último."],
        waiting: [
            "Cada peão que anda é uma decisão para o final.",
            "Sem pressa. Finais premiam calma.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, ["Melhorando.", "Devagar.", "Agora essa peça serve."]),
            when({ who: "player", quality: "great" }, ["Muito bom. Isso muda o final inteiro."]),
            when({ who: "player", quality: "blunder" }, ["No final isso vai aparecer."]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, ["Damas fora do caminho."]),
            when({ who: "bot" }, ["{a}. Um a menos para atrapalhar.", "Levo {a}. Conta para o final."]),
            when({ who: "player", captured: "queen" }, ["Sem a dama. Final difícil, mas é final."]),
            when({ who: "player" }, ["Ok, boa.", "{a} fazia falta. Vou compensar com atividade."]),
        ),
        check: match(
            when({ who: "bot" }, ["Xeque, para ganhar um tempo."]),
            when({ who: "player" }, ["O rei já ia sair mesmo."]),
        ),
        fork: match(
            when({ who: "bot" }, ["Dois alvos. Escolha qual salvar."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Material por um peão passado. Vale."]),
        ),
        castle: ["Roque. Depois o rei volta a trabalhar."],
        badFork: match(
            when({ who: "player" }, ["Esse garfo vai custar caro no final."]),
            byDefault(["Garfo ruim. Vai pesar no final."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Cada peça conta. Essa você deu num xeque."]),
            byDefault(["Um xeque que só perdeu material."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Perfeito, sem damas."]),
            byDefault(["Menos material, mais verdade."]),
        ),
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
    win: ["Convertido. Obrigada pelo jogo."],
    resign: ["Convertido. Obrigada pelo jogo."],
    lose: ["Você defendeu e ganhou. Impressionante."],
    draw: ["Empate teórico. Acontece."],
};
