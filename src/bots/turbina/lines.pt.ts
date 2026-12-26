import { inARow } from "../cues";
import type { Lines } from "../types";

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

export const LINES_PT: Lines = {
    start: [
        init_sequence,
        "Olá, humano. Isso foi uma saudação. Acertei?",
        "Sistemas prontos. Ventoinha ligada. Pode vir.",
        "Protocolo de simpatia ativado: como foi o seu dia?",
        "Prometo não usar mais que um núcleo. Talvez.",
    ],
    opening: {
        "default": {
            me: ["Abertura identificada: {opening}. Tenho opiniões.", "{opening}. Carregando 16 meios-lances de teoria.", "Procurando por \"defesas para {opening}\"... 357.325 resultados encontrados.", "Executei: {opening}. Aguardando sua resposta."],
            you: ["Abertura identificada: {opening}. Tenho opiniões.", "{opening}. Carregando 16 meios-lances de teoria.", "Procurando por \"defesas para {opening}\"... 357.325 resultados encontrados.", "Entrada detectada: você jogou {opening}."],
        },
        "gambit": {
            me: ["{opening}. Peão alocado como isca. Não é bug."],
            you: ["Gambito recebido. Calculando se peão grátis é golpe."],
        },
        "defense": {
            me: ["{opening}. Firewall ativado."],
            you: ["{opening}. Firewall adversário identificado."],
        },
    },
    thinking: {
        winning: [
            "Probabilidade de vitória: confortável.",
            "Posso continuar o dia todo. Literalmente.",
            "A barra de avaliação gosta de mim.",
        ],
        losing: [
            "Isso não estava nas simulações.",
            "Ativando modo teimosia.",
            "Alguém andou estudando.",
        ],
        default: [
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
        ],
    },
    idle: {
        waiting: [
            "Aguardando entrada do usuário…",
            "Posso esperar. Não envelheço.",
            "Se ajudar: todos os seus lances legais são legais.",
        ],
        default: [
            "Tentei entender piadas de xadrez. Ainda estou calculando.",
            "Meu animal favorito é o cavalo. Ele anda esquisito, como eu.",
            "Você pisca bastante. Suponho. Não tenho câmera.",
            "Há mais partidas possíveis que átomos. Gosto desta.",
            "Curiosidade: não sinto frio, mas a ventoinha gira.",
            "Conversa fiada número 7. Funcionou?",
        ],
    },
    me: {
        capture: {
            queen: [
                "Dama capturada. Meu indicador de alegria subiu.",
                "Removi sua dama. Sinto muito. Não sinto, mas é educado dizer.",
            ],
            default: [
                "Adquiri {a}.",
                "Removi {a} do seu inventário.",
                "Material coletado. Obrigado pela contribuição.",
                "Isso estava desprotegido. Eu verifiquei duas milhões de vezes.",
            ],
        },
        check: {
            discovered: ["Xeque descoberto. Havia um processo em segundo plano."],
            default: [
                "🔔 Uma ameaça foi detectada.",
                "Xeque.",
                "Xeque. Não é pessoal.",
                "Alerta no seu rei."
            ],
        },
        promotion: {
            queen: ["Peão atualizado para a versão Dama."],
            default: ["Promoção alternativa selecionada: {a}. Sim, foi intencional."],
        },
        fork: {
            royal: ["Garfo real. Satisfação: 100%."],
            "3+": ["{n} alvos. Multitarefa é comigo."],
            default: ["Garfo executado. Um processo, dois alvos."],
        },
        pin: ["Cravada aplicada. Sua peça entrou em modo somente leitura."],
        sacrifice: ["Investindo material. Retorno estimado: seu rei."],
        default: [
            "Enviado.",
            "Lance concluído. Aplausos opcionais.",
            "Sua vez, humano.",
            "Calculei isso com carinho simulado.",
            "Próximo.",
            "Feito.",
        ],
    },
    you: {
        capture: {
            queen: ["Erro 404: dama não encontrada.", "Vou precisar reiniciar meus sentimentos."],
            default: [
                "Perda {de} registrada.",
                "Isso fazia parte do cálculo. A maior parte.",
                "Ai. Me programaram para dizer ai.",
                "Aceitável.",
            ],
        },
        check: {
            discovered: ["Processo oculto seu. Não apareceu no meu gerenciador."],
            default: [
                "Ameaça detectada e contornada.",
                "Meu rei agradece o exercício.",
                "Xeque recebido.",
                "Protocolo de fuga.",
            ],
        },
        promotion: {
            queen: [
                "Seu peão recebeu uma atualização. Não autorizei.",
                "Nova dama detectada. Ajustando planos.",
            ],
            default: ["Você escolheu {a}. Minha tabela marcava 4% de chance."],
        },
        fork: ["Garfo detectado. Registrando um bug no meu lado."],
        pin: ["Minha peça está travada. Tentando desligar e ligar."],
        sacrifice: ["Sacrifício recebido. Verificando se é malware."],
        brilliant: ["Lance brilhante. Meus cálculos pedem um autógrafo."],
        great: [
            "Excelente lance. Isso não é bajulação programada.",
            "Era a minha primeira opção. Curioso.",
            "Você tem certeza de que é humano?",
        ],
        blunder: [
            "Meus sensores apitaram. Você ouviu?",
            "Esse lance custa caro. Posso mostrar o recibo na revisão.",
            "Detectei uma oportunidade. Obrigado.",
        ],
    },
    both: {
        castle: ["Rei protegido. Boa prática.", "Roque registrado. Firewall ativo."],
        trade: {
            queen: ["Damas removidas. Consumo de CPU em queda."],
            default: ["Troca concluída. Saldo: zero. Elegante."],
        },
        enPassant: ["En passant. Sim, está na documentação."],
    },
    end: {
        win: {
            resign: ["Sessão encerrada pelo usuário."],
            default: [
                "Partida encerrada: vitória. Você jogou contra a versão sem freios.",
                "Ganhei. Quer os logs? Estão na revisão.",
                "Obrigado pelos dados de treino. Brincadeira. Quase.",
            ],
        },
        lose: [
            "Resultado inesperado. Vou abrir um chamado.",
            "Você venceu. Estou honestamente, sinteticamente, impressionado.",
            "Parabéns. Não conto para os outros robôs.",
        ],
        draw: {
            stalemate: ["Afogamento. Nenhum lance válido: exceção não tratada."],
            default: [
                "Empate. Ambos os processos terminaram sem erro.",
                "Meio ponto para cada. Divisão exata, adorei.",
            ],
        },
    },
};
