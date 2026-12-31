import { inARow } from '../cues.ts';
import { also, any, byDefault, has, match, over, when } from '../match.ts';
import type { Phased } from '../types.ts';

const init_sequence = inARow([
    '[    0.000000] Engine Chess Engine v0.1.0 initializing...',
    '[    0.000012] CPU: Detecting architecture and instruction sets...',
    '[    0.000024] CPU: ARM64 detected',
    '[    0.000031] Memory: Initializing transposition table...',
    '[    0.000048] Core: Loading piece representation...',
    '[    0.000061] Core: Initializing board subsystem...',
    '[    0.000074] Core: Loading FEN parser...',
    '[    0.000089] Core: Initializing move notation (UCI/SAN)...',
    '[    0.000102] MoveGen: Initializing pseudo-legal move generator...',
    '[    0.000119] MoveGen: Initializing legal move validator...',
    '[    0.000135] Position: Initializing position evaluator...',
    '[    0.000151] Search: Initializing alpha-beta search...',
    '[    0.000168] Search: Initializing iterative deepening...',
    '[    0.000183] Search: Initializing move ordering...',
    '[    0.000197] Evaluation: Loading piece-square tables...',
    '[    0.000214] Evaluation: Loading positional heuristics...',
    '[    0.000231] UCI: Initializing Universal Chess Interface...',
    '[    0.000249] Engine: Running self-diagnostics...',
    '[    0.000301] Engine: All subsystems initialized successfully.',
    '[    0.000315] Engine is ready.',
]);

export const LINES_PT: Phased = {
    phased: true,
    opening: {
        start: [
            init_sequence,
            "Olá, humano. Isso foi uma saudação. Acertei?",
            "Sistemas prontos. Ventoinha ligada. Pode vir.",
            "Protocolo de simpatia ativado: como foi o seu dia?",
            "Prometo não usar mais que um núcleo. Talvez.",
        ],
        opening: match(
            when({ openingKind: "gambit", who: "bot" }, ["{opening}. Peão alocado como isca. Não é bug."]),
            when({ openingKind: "gambit", who: "player" }, ["Gambito recebido. Calculando se peão grátis é golpe."]),
            when({ openingKind: "defense", who: "bot" }, ["{opening}. Firewall ativado."]),
            when({ openingKind: "defense", who: "player" }, ["{opening}. Firewall adversário identificado."]),
            when({ who: "bot" }, ["Abertura identificada: {opening}. Tenho opiniões.", "{opening}. Carregando 16 meios-lances de teoria.", "Procurando por \"defesas para {opening}\"... 357.325 resultados encontrados.", "Executei: {opening}. Aguardando sua resposta."]),
            when({ who: "player" }, ["Abertura identificada: {opening}. Tenho opiniões.", "{opening}. Carregando 16 meios-lances de teoria.", "Procurando por \"defesas para {opening}\"... 357.325 resultados encontrados.", "Entrada detectada: você jogou {opening}."]),
        ),
        thinking: [
            "Carregando livro de aberturas. Mentira, sempre esteve carregado.",
            "Fase inicial detectada. Simulando entusiasmo.",
        ],
        idle: [
            "Fato: a posição inicial é a única que você não errou.",
        ],
        waiting: [
            "Aguardando. Barra de progresso imaginária: 3%.",
        ],
    },
    middlegame: {
        thinking: match(
            also({ playerLoose: over(0) }, ["Informação: uma peça sua está sem defensor. De nada."]),
            any([
                "Complexidade subindo. Ventoinha também.",
            ]),
        ),
        idle: [
            "Aprendi que humanos gostam de elogios. Belo cotovelo.",
        ],
        waiting: [
            "Processe com calma. Seu processador é orgânico.",
        ],
    },
    endgame: {
        thinking: match(
            also({ balance: "ahead" }, ["Superávit de material. Tom de voz humilde ativado."]),
            any([
                "Poucas peças. Agora eu enxergo muito longe.",
            ]),
        ),
        idle: [
            "Modo final de jogo. O nome não é meu, é do xadrez.",
        ],
        waiting: [
            "Ainda online? Enviando ping.",
        ],
    },
    mating: {
        thinking: match(
            when({ mating: "bot" }, [
                "Mate calculado. Fingindo suspense.",
            ]),
            when({ mating: "player" }, [
                "Erro de autoconfiança. Recalculando.",
            ]),
        ),
    },
    any: {
        thinking: match(
            when({ standing: "winning", balance: "ahead" }, [
                "Probabilidade de vitória: confortável.",
                "Posso continuar o dia todo. Literalmente.",
                "A barra de avaliação gosta de mim.",
            ]),
            when({ standing: ["losing", "desperate"], balance: "behind" }, [
                "Isso não estava nas simulações.",
                "Ativando modo teimosia.",
                "Alguém andou estudando.",
            ]),
            byDefault([
                "Examinando algumas centenas de milhares de possibilidades. Coisa pouca.",
                'Humanos dizem "hmm" agora. Hmm.',
                "Sua posição é… interessante. Me ensinaram a dizer isso.",
                "Descartando as ideias ruins. São muitas.",
                "Profundidade aumentando.",
                "Achei um lance bom. Procurando um melhor.",
                "Se eu tivesse dedos, estaria tamborilando.",
                "Comparando linhas. A terceira é divertida.",
                "Não estou com pressa. Na verdade não sinto pressa.",
                "Recalculando, porque você me surpreendeu um pouco.",
            ]),
        ),
        idle: [
            "Tentei entender piadas de xadrez. Ainda estou calculando.",
            "Meu animal favorito é o cavalo. Ele anda esquisito, como eu.",
            "Você pisca bastante. Suponho. Não tenho câmera.",
            "Há mais partidas possíveis que átomos. Gosto desta.",
            "Curiosidade: não sinto frio, mas a ventoinha gira.",
            "Conversa fiada número 7. Funcionou?",
        ],
        waiting: [
            "Aguardando entrada do usuário…",
            "Posso esperar. Não envelheço.",
            "Se ajudar: todos os seus lances legais são legais.",
        ],
        move: match(
            when({ who: "bot", quality: ["brilliant", "mistake"] }, []),
            when({ who: "bot" }, [
                "Enviado.",
                "Lance concluído. Aplausos opcionais.",
                "Sua vez, humano.",
                "Calculei isso com carinho simulado.",
                "Próximo.",
                "Feito.",
            ]),
            when({ who: "player", quality: "brilliant" }, ["Lance brilhante. Meus cálculos pedem um autógrafo."]),
            when({ who: "player", quality: "great" }, [
                "Excelente lance. Isso não é bajulação programada.",
                "Era a minha primeira opção. Curioso.",
                "Você tem certeza de que é humano?",
            ]),
            when({ who: "player", quality: "blunder" }, [
                "Meus sensores apitaram. Você ouviu?",
                "Esse lance custa caro. Posso mostrar o recibo na revisão.",
                "Detectei uma oportunidade. Obrigado.",
            ]),
        ),
        capture: match(
            when({ who: "bot", captured: "queen" }, [
                "Dama capturada. Meu indicador de alegria subiu.",
                "Removi sua dama. Sinto muito. Não sinto, mas é educado dizer.",
            ]),
            when({ who: "bot" }, [
                "Adquiri {a}.",
                "Removi {a} do seu inventário.",
                "Material coletado. Obrigado pela contribuição.",
                "Isso estava desprotegido. Eu verifiquei duas milhões de vezes.",
            ]),
            when({ who: "player", captured: "queen" }, ["Erro 404: dama não encontrada.", "Vou precisar reiniciar meus sentimentos."]),
            when({ who: "player" }, [
                "Perda {de} registrada.",
                "Isso fazia parte do cálculo. A maior parte.",
                "Ai. Me programaram para dizer ai.",
                "Aceitável.",
            ]),
        ),
        check: match(
            when({ who: "bot", discovered: true }, ["Xeque descoberto. Havia um processo em segundo plano."]),
            when({ who: "bot" }, [
                "🔔 Uma ameaça foi detectada.",
                "Xeque.",
                "Xeque. Não é pessoal.",
                "Alerta no seu rei."
            ]),
            when({ who: "player", discovered: true }, ["Processo oculto seu. Não apareceu no meu gerenciador."]),
            when({ who: "player" }, [
                "Ameaça detectada e contornada.",
                "Meu rei agradece o exercício.",
                "Xeque recebido.",
                "Protocolo de fuga.",
            ]),
        ),
        fork: match(
            when({ who: "bot", targets: has("king", "queen") }, ["Garfo real. Satisfação: 100%."]),
            when({ who: "bot", targets: (t) => t.length >= 3 }, ["{n} alvos. Multitarefa é comigo."]),
            when({ who: "bot" }, ["Garfo executado. Um processo, dois alvos."]),
            when({ who: "player" }, ["Garfo detectado. Registrando um bug no meu lado."]),
        ),
        pin: match(
            when({ who: "bot" }, ["Cravada aplicada. Sua peça entrou em modo somente leitura."]),
            when({ who: "player" }, ["Minha peça está travada. Tentando desligar e ligar."]),
        ),
        sacrifice: match(
            when({ who: "bot" }, ["Investindo material. Retorno estimado: seu rei."]),
            when({ who: "player" }, ["Sacrifício recebido. Verificando se é malware."]),
        ),
        promotion: match(
            when({ who: "bot", piece: "queen" }, ["Peão atualizado para a versão Dama."]),
            when({ who: "bot" }, ["Promoção alternativa selecionada: {a}. Sim, foi intencional."]),
            when({ who: "player", piece: "queen" }, [
                "Seu peão recebeu uma atualização. Não autorizei.",
                "Nova dama detectada. Ajustando planos.",
            ]),
            when({ who: "player" }, ["Você escolheu {a}. Minha tabela marcava 4% de chance."]),
        ),
        castle: ["Rei protegido. Boa prática.", "Roque registrado. Firewall ativo."],
        badFork: match(
            when({ who: "player" }, ["Garfo detectado. Falha detectada também."]),
            byDefault(["Erro no módulo de garfos. Reiniciando o orgulho."]),
        ),
        badCheck: match(
            when({ who: "player" }, ["Seu xeque lançou uma exceção."]),
            byDefault(["Xeque executado. Retorno: negativo."]),
        ),
        trade: match(
            when({ piece: "queen" }, ["Damas removidas. Consumo de CPU em queda."]),
            byDefault(["Troca concluída. Saldo: zero. Elegante."]),
        ),
        enPassant: ["En passant. Sim, está na documentação."],
    },
    win: [
        "Partida encerrada: vitória. Você jogou contra a versão sem freios.",
        "Ganhei. Quer os logs? Estão na revisão.",
        "Obrigado pelos dados de treino. Brincadeira. Quase.",
    ],
    resign: ["Sessão encerrada pelo usuário."],
    lose: [
        "Resultado inesperado. Vou abrir um chamado.",
        "Você venceu. Estou honestamente, sinteticamente, impressionado.",
        "Parabéns. Não conto para os outros robôs.",
    ],
    draw: match(
        when({ stalemate: true }, ["Afogamento. Nenhum lance válido: exceção não tratada."]),
        byDefault([
            "Empate. Ambos os processos terminaram sem erro.",
            "Meio ponto para cada. Divisão exata, adorei.",
        ]),
    ),
};
