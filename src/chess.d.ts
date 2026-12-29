/* Tipos da parte da engine (JavaScript) usada pela interface. */
declare namespace ChessNS {
  interface Position {
    board: Int8Array;
    turn: number;
    full: number;
    sp: number;
    king: number[];
    key(): number;
    make(m: number): void;
    unmake(): void;
    isAttacked(sq: number, by: number): boolean;
    san(m: number): string;
    legalMoves(): number[];
    inCheck(): boolean;
    toFen(): string;
    status(): Status;
  }
  interface BotProfile {
    depth: number; discipline: number; precision: number; tunnel: number; longSight: number;
    aggression: number; greed: number; trades: number; checks: number; tilt: number; composure: number; endgame: number;
    tactician?: number;   // gosta de armar táticas (ver engine/themes.js)
    openings: { moves: string; weight: number; side?: 0 | 1 }[]; bookDepth: number;
    style?: Partial<Record<string, number>>; margin?: number; candidates?: number;   // ver engine/style.js
    daring?: number;        // cp a mais que aceita perder por um lance capcioso (só com style)
    engineDepth?: number;   // com depth 8: limita a profundidade do motor completo
    plans?: Partial<Record<'fianchetto' | 'earlyCastle' | 'structure' | 'tension' | 'endPawns', { cp: number; often?: number }>>;   // ver engine/plan.js
  }
  type OpeningKind = 'gambit' | 'defense' | 'attack' | 'system' | 'trap' | 'variation' | 'opening';
  interface Opening { seq: string[]; name: { pt: string; en: string }; theory: boolean; kind: OpeningKind; by: 0 | 1 }
  interface Status { over: boolean; type: string; winner: number }
  interface MoveFacts {
    move: number; from: number; to: number; piece: number; capture: number; promo: number;
    castle: boolean; san: string; check: boolean; mate: boolean; gain: number;
  }
  interface Capture { move: number; from: number; to: number; attacker: number; victim: number; gain: number }
  type RelType = 'check' | 'active' | 'passive' | 'defense' | 'pin' | 'loose';
  interface Rel { type: RelType; from: number; to: number }        // "loose": from === to
  interface ReadItem extends Rel { via?: number }
  interface Line { move: number; score: number; depth: number }
  interface Info { id: number; type: 'info'; depth: number; score: number; pv: number[]; nodes: number; time: number }
  type ThemeName = 'fork' | 'pin' | 'skewer' | 'discovered' | 'doubleCheck' | 'backRank' | 'hanging';
  interface Theme { theme: ThemeName; squares: number[] }
  type Motifs = string[] & { targets?: number[] };   // targets: peças atacadas no garfo
  interface Result {
    id: number; type: 'result'; error?: string;
    move?: number; best?: number; score: number; depth: number; pv?: number[]; second?: Line | null; trick?: Trick | null; book?: boolean; motifs?: string[]; trap?: number; warnings?: Warning[]; counter?: Counter | null; options?: Option[];
  }
  type Task =
    | { id?: number; type: 'motifs'; startFen: string; moves: number[] }
    | { id?: number; type: 'explore'; startFen: string; moves: number[]; side: number }
    | { id?: number; type: 'advice'; startFen: string; moves: number[]; warn: boolean; strategy: boolean; skip: string[] }
    | { id?: number; type: 'play'; startFen: string; moves: number[]; level: number; bot?: undefined }
    | { id?: number; type: 'play'; startFen: string; moves: number[]; bot: BotProfile; clock?: number; level?: undefined }
    | { id?: number; type: 'analyze'; startFen: string; moves: number[]; depth: number; timeMs: number; second?: boolean; secondTimeMs?: number; trick?: boolean };
  interface ClassifyInput {
    beforeScore: number; afterScore: number; playedMove: number; bestMove: number; legalCount: number; inBook: boolean;
    secondScore: number | null; sacrifice: number; prevOppLoss: number; isRecapture: boolean;
    prevSacrifice?: number; trick?: boolean;
  }
  interface Problem {
    kind: 'mated' | 'missedMate' | 'material' | 'missedMaterial' | 'draw' | 'position';
    lost?: number; line?: string[]; mateIn?: number; reason?: string | null;
  }
  interface Idea {
    kind: 'mate' | 'defend' | 'threat' | 'material' | 'passer' | 'kingAttack' | 'storm' | 'simplify' | 'break' | 'file' | 'outpost' | 'weakPawn' | 'develop' | 'quiet';
    n?: number; piece?: number; sq?: number; san?: string; centre?: boolean; file?: number; open?: boolean; moves?: string[]; castle?: boolean;
  }
  interface Spot { sq: number; piece: number }
  interface Hint {
    kind: 'mate' | 'check' | 'save' | 'fork' | 'material' | 'castle' | 'passer' | 'develop' | 'centre' | 'trade' | 'quiet';
    n?: number; sq?: number; piece?: number; escapes?: number[]; targets?: Spot[]; defenders?: Spot[]; attackers?: Spot[];
    loose: { mine: Spot[]; theirs: Spot[] }; guarded: number[]; checks: number; captures: number;
  }
  interface Warning { kind: 'attacked' | 'loose' | 'coming'; sq: number; piece: number; by?: number; sq2?: number; piece2?: number }
  interface Counter { idea: { kind: string; sq?: number; file?: number }; method: string }
  interface Tag { kind: 'check' | 'capture' | 'threat' | 'break' | 'hit' | 'save' | 'gambit' | 'castle' | 'develop' | 'centre'; sq?: number; piece?: number }
  interface Option { move: number; san: string; score: number; tags: Tag[]; line: string[] }
  interface Trick { bait: boolean; threat: boolean }
  interface Verdict { cls: string; loss: number; winBefore: number; winAfter: number; accuracy: number }
}

declare const Chess: {
  P: number; N: number; B: number; R: number; Q: number; K: number;
  CAP: number; EP: number; CASTLE: number; MATE: number;
  START_FEN: string;
  VALUE: number[];
  Themes: {
    find(pos: ChessNS.Position, move: number): ChessNS.Theme[];
    inLine(pos: ChessNS.Position, line: number[]): (ChessNS.Theme & { at: number }) | null;
    setups(pos: ChessNS.Position): (move: number) => number;
    SETUP: number;
  };
  motifs(pos: ChessNS.Position, move: number, prev?: { m: number; cap: number }): ChessNS.Motifs;
  confirmMotifs(pos: ChessNS.Position, move: number, list: string[]): string[];
  UNSURE: string[];
  sqName(s: number): string;
  Position: { fromFen(fen: string): ChessNS.Position };
  Book: { LINES: ChessNS.Opening[]; find(sans: string[]): ChessNS.Opening | null; name(sans: string[], lang?: 'pt' | 'en'): string | null; isBook(sans: string[]): boolean };
  Explain: {
    threatsAgainst(pos: ChessNS.Position, color: number): ChessNS.Capture[];
    moveFacts(pos: ChessNS.Position, m: number): ChessNS.MoveFacts;
    sacrifice(pos: ChessNS.Position, m: number): number;
    hangingAfter(pos: ChessNS.Position, m: number): ChessNS.Capture[];
  };
  Judge: {
    winPct(score: number | null): number;
    mateIn(score: number): number;
    fmt(whiteScore: number | null): string;
    isMate(score: number): boolean;
    classify(inp: ChessNS.ClassifyInput): ChessNS.Verdict;
  };
  Report: { phases(startFen: string, moves: number[], bookPlies: number): { middle: number | null; end: number | null } };
  Puzzle: {
    reading(pos: ChessNS.Position): ChessNS.ReadItem[];
    grade(items: ChessNS.ReadItem[], marks: ChessNS.Rel[]): { right: ChessNS.ReadItem[]; wrong: ChessNS.Rel[]; missed: ChessNS.ReadItem[] };
    score(right: number, wrong: number, missed: number, seconds: number): { accuracy: number; par: number; score: number };
    forkTargets(pos: ChessNS.Position, m: number): number[];
    forkLine(pos: ChessNS.Position, m: number): number[] | null;
    mateMoves(pos: ChessNS.Position, n: number): number[]; bestDefense(pos: ChessNS.Position, n: number): number;
  };
  Coach: {
    problem(inp: {
      pos: ChessNS.Position; move: number; bestMove: number; bestPv: number[]; replyPv: number[];
      beforeScore: number; afterScore: number; style: string;
    }): ChessNS.Problem | null;
  };
  hint(pos: ChessNS.Position, best: number, pv: number[], score: number): ChessNS.Hint;
  strategy(pos: ChessNS.Position, pv: number[], side: number, score: number): { moves: string[]; ideas: ChessNS.Idea[] };
  Advice: { loose(pos: ChessNS.Position, side: number): { sq: number; piece: number }[] };
  runTask(task: ChessNS.Task, emit: (info: ChessNS.Info) => void): ChessNS.Result;
};
