/* Contratos entre as camadas (para revisão antes de implementá-las).
   Cada camada só usa as de baixo:  App → Comportamento → Conhecimento → Regras e busca. */
import type { Analysis, Game, Line } from '../engine/protocol.ts';
import type { Lines, Phased } from '../bots/types.ts';
import type { Facts as Facts_ } from '../bots/match.ts';

export type Lang = 'pt' | 'en';
export type Color = 'white' | 'black';
export type Text = Record<Lang, string>;

/* ---------- Conhecimento: fatos sobre uma posição. São dados, não frases ---------- */
export type ThemeName = 'fork' | 'pin' | 'skewer' | 'discovered' | 'doubleCheck' | 'backRank' | 'hanging'
  | 'removeDefender' | 'deflection' | 'overload' | 'trappedPiece' | 'zwischenzug';
export interface Theme {
  theme: ThemeName;
  by: Color;
  squares: string[];   // quem ataca primeiro, depois os alvos
  line: string[];      // lances UCI que o realizam
  status: 'available' | 'threatened' | 'done' | 'missed' | 'failed';
}
export type PlanName = 'kingsideAttack' | 'queensideAttack' | 'centerBreak' | 'openFile' | 'outpost' | 'passedPawn' | 'trade' | 'defend';
export interface Plan { plan: PlanName; by: Color; squares: string[]; line: string[] }
export interface Facts { themes: Theme[]; plans: Plan[]; hanging: string[] }

export interface Knowledge {
  /* a análise vem da engine; aqui ela vira fatos: temas disponíveis ("available") e ameaçados ("threatened") */
  read(game: Game, analysis: Analysis): Promise<Facts>;
  /* o que o lance fez com os temas ("done", "missed", "failed"). before analisa a posição, after a posição depois do lance */
  judge(game: Game, move: string, before: Analysis, after: Analysis): Promise<Theme[]>;
}

/* ---------- Comportamento: entre a engine e o jogador, quando ele enfrenta um bot ---------- */
/* number: frequência ou intensidade, de 0 (nunca) a 1 (sempre). Traço omitido vale 0. */

/* força de cálculo */
export interface Calculation {
  depth: number;          // até onde calcula
  noise: number;          // desvio (cp) na nota que dá a cada lance
}

/* o que ele deixa de enxergar */
export interface BlindSpots {
  hanging: number;        // não nota peça solta (dele ou do adversário)
  threats: number;        // só olha o próprio plano e ignora a ameaça do adversário
  backward: number;       // esquece que peças voltam para trás
  longRange: number;      // não vê bispo, torre ou dama atacando de longe
  knights: number;        // se perde com os saltos do cavalo (garfos)
}

/* vícios típicos de iniciante */
export interface Habits {
  earlyQueen: number;      // sai com a dama cedo
  checkHappy: number;     // dá xeque só porque pode
  captureHappy: number;   // captura só porque pode
  tradeHappy: number;     // troca peças para "simplificar" sem motivo
  pawnPusher: number;     // empurra peões sem plano
  samePiece: number;      // mexe a mesma peça de novo e não desenvolve as outras
  exposedKing: number;    // demora ou esquece de rocar
  copycat: number;         // copia o lance do adversário na abertura
}

/* preferências, mais visíveis em quem joga bem */
export interface Style {
  aggression: number;     // ataca o rei
  tactician: number;      // arma temas táticos
  sacrifice: number;      // entrega material por iniciativa
  trappy: number;         // joga lances que punem a resposta natural
  prophylaxis: number;     // impede o plano do adversário antes de seguir o seu
  endgame: number;         // gosta de final e espreme vantagens pequenas
  simplifyAhead: number;   // na frente, troca peças para garantir
}

/* cabeça */
export interface Temperament {
  composure: number;      // perdendo: alto segue sólido e resiste; baixo se desespera (pressa e ataques sem base)
  swindler: number;        // perdendo, complica e arma armadilhas
  complacency: number;    // ganhando, relaxa (entrega peça, afoga o rei)
  tilt: number;           // quanto piora depois de um erro próprio
  impulsive: number;      // joga o primeiro lance que agrada, sem conferir
  timeTrouble: number;    // quanto piora com o relógio apertado
  resigns: number;        // disposição a abandonar posição perdida
}

export interface Traits {
  calculation: Calculation;
  blind?: Partial<BlindSpots>;
  habits?: Partial<Habits>;
  style?: Partial<Style>;
  temperament: Pick<Temperament, 'composure'> & Partial<Temperament>;
}
/* o que uma persona pode trocar: só os campos que mudam */
export type TraitChanges = { [G in keyof Traits]?: Partial<NonNullable<Traits[G]>> };
export interface Mind {
  confidence: number;     // 0 a 1
  tilt: number;           // 0 a 1: sobe com erro próprio, baixa aos poucos
  pressure: number;       // 0 a 1: quanto o relógio aperta (quem controla o relógio preenche)
  lastScore?: number;     // como ele via a partida no último lance (cp, do lado dele)
  lastTheme?: ThemeName;
  pieces?: number;        // peças no tabuleiro, sem peões e reis
}
export type BotEventName =
  | 'start' | 'thinking' | 'idle' | 'waiting' | 'capture' | 'check' | 'castle' | 'promotion' | 'theme' | 'badTheme'
  | 'blunder' | 'brilliant' | 'warnPlayer' | 'explainPlan' | 'resign' | 'win' | 'lose' | 'draw';
export interface BotEvent { name: BotEventName; actor: 'bot' | 'player'; theme?: Theme; plan?: Plan }

/* o que um lance candidato faz (vem do comando "describe") */
export interface MoveInfo {
  uci: string;
  piece: 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
  takes: number;          // valor da peça capturada (cp)
  gain: number;           // quanto a captura rende depois da retomada
  back: boolean;          // captura andando para trás
  check: boolean;
  castle: boolean;
  loss: number;           // quanto o adversário ganha em seguida
  at: string | null;      // em que casa
  by: MoveInfo['piece'] | null;
  lossBack: boolean;
  old: boolean;           // a peça já estava solta antes do lance (ameaça ignorada)
  setups: number;         // golpes que o lance arma
  allows: number;         // golpes que o lance deixa para o adversário
}

/* tudo que o bot precisa para decidir um lance */
export interface Turn {
  game: Game;
  fen: string;            // a posição atual
  candidates: Line[];     // todos os lances, com a nota da engine na profundidade do bot
  moves: MoveInfo[];
  book?: Book;
  sans: string[];         // lances já jogados, em SAN (para o livro)
  sanOf: (uci: string) => string;
  judged?: Theme[];       // o que o lance anterior do jogador fez com os temas
  random: () => number;
}

export interface Decision { move: string; mind: Mind; events: BotEvent[]; resign: boolean; fromBook: boolean }
export interface Behaviour {
  choose(traits: Traits, mind: Mind, turn: Turn): Decision;
}

/* ---------- Bots: só dados ---------- */
/* todos os rostos de um bot num único PNG, em grade */
export interface Portrait {
  sheet: string;                  // portraits/<id>.png
  size: number;                   // lado de cada quadro, em px
  columns: number;
  faces: Record<string, number>;  // nome do rosto → quadro; "neutral" é obrigatório
}
/* As falas são árvores com match(), fases e inOrder/inARow: ver src/bots/types.ts.
   O rosto sai da tabela do bot (faceFor), pelo caminho da fala escolhida: "me.capture", "you.blunder"... */
export type SpeechTree = Lines | Phased;
export type LoadSpeech = (lang: Lang) => Promise<SpeechTree>;

/* Repertório de bot, em árvore. A chave é um ou mais lances em SAN ("e4", "Bxb4 c3 Ba5 d4"),
   o id de uma abertura (só na raiz: "italian-game") ou "*", que vale para qualquer lance não listado ao lado dele. */
export interface BookNode {
  weight?: number;        // chance em relação aos irmãos, quando é a vez do bot (padrão 1; 0 = não escolhe)
  next?: Book;
}
export type Book = { [moves: string]: BookNode };

export interface Persona {
  id: string;
  name?: string | Text;
  when: (mind: Mind, game: Game, active: boolean) => boolean;
  traits?: TraitChanges;
  face?: string;                  // rosto fixo enquanto ela vale
  lines?: LoadSpeech;
  book?: () => Promise<Book>;
}

/* chance de avisar cada perigo e de explicar o próprio plano */
export interface Coaching {
  warn?: { attacked?: number; loose?: number; coming?: number };
  strategy?: number;
  marks?: boolean;                // false = não acende no tabuleiro as casas citadas
}

export type Country = 'br' | 'us' | 'no' | 'se' | 'it' | 'ar' | 'ng' | 'in' | 'jp' | 'cn';

export interface BotDescriptor {
  id: string;
  name: string | Text;     // texto único ou tradução por idioma
  bio: Text;
  rating: number | string;
  country?: Country;       // nacionalidade do personagem (a gata e o motor não têm)
  net?: string;            // camada da rede a usar, se não for a do próprio id
  category: 'beginner' | 'intermediate' | 'advanced' | 'master' | 'grandmaster' | 'special';
  traits: Traits;
  coaching: Coaching;
  book: () => Promise<Book>;       // repertório, carregado quando o bot é escolhido
  portrait: Portrait;
  faceFor: Record<string, string>;
  lines: LoadSpeech;
  /* comportamento só dele: uma fala montada na hora, no lugar da árvore */
  quirk?: (moment: string, facts: Partial<Facts_>) => Text | undefined;
  personas?: Persona[];
}
