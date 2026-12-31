/* Uma partida contra um bot: lances, vez do bot, falas e avisos. A tela só lê `view` e chama os métodos. */
import type { createEngine } from '../engine/client.ts';
import type { Analysis, Game, GameState, LegalMove } from '../engine/protocol.ts';
import type { Facts as SpeechFacts, PieceName } from '../bots/match.ts';
import { ideasOf, methodAgainst, warnings, type Kind, type Warning } from '../layers/advice.ts';
import { newMind } from '../layers/behaviour.ts';
import { classify, scoreOf, type Cls } from '../layers/analysis.ts';
import { createKnowledge } from '../layers/knowledge.ts';
import { NAME, VALUE, baits, moments, newPin, sacrificeOf, type Comment, type Moment } from '../layers/moments.ts';
import { inBook } from '../layers/openings.ts';
import { botMove, parseMoves, type EnginePort } from '../layers/play.ts';
import { pressureOf, type TimeControl } from '../layers/clock.ts';
import { faceOf, speak, type Fill, type Memory, type Spoken } from '../layers/speech.ts';
import type { Book, BotDescriptor, Lang, Mind, Persona, SpeechTree, Theme } from '../layers/types.ts';
import { piecesAfter } from './position.ts';
import { sfx, type Sfx } from './sound.ts';

export type Engine = Awaited<ReturnType<typeof createEngine>>;
export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export interface View {
  moves: string[]; sans: string[]; legal: LegalMove[]; color: 'w' | 'b';
  check: boolean; thinking: boolean; over: null | { winner: 'player' | 'bot' | null; why: GameState['status'] | 'resigned' | 'timeout' };
  marks: string[];                                 // casas que o conselho do bot cita
  clock: { w: number; b: number } | null; running: 'w' | 'b' | null; since: number;   // tempo que restava quando o relógio em marcha foi ligado
  bubble: Record<Lang, string> | null; face: string; persona: Persona | null; error: string | null;
}

const JUDGE = { depth: 5, multipv: 2, fresh: true };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const bare = (san: string) => san.replace(/[+#]/g, '');

function loadMemory(id: string): Memory {
  try { return JSON.parse(localStorage.getItem('lc-said-' + id) ?? '') as Memory; } catch { return { said: [], next: {} }; }
}

interface Ply { uci: string; san: string; piece: string; taken: string | null }
interface Judged { after: Analysis | null; comment: Comment }

export class BotGame {
  view: View = { moves: [], sans: [], legal: [], color: 'w', check: false, thinking: false, over: null, bubble: null, face: 'neutral', persona: null, error: null, marks: [], clock: null, running: null, since: 0 };
  sound = true;
  private listeners = new Set<() => void>();
  private turn = 0;                     // muda quando a posição é trocada por fora: o que estava em andamento se descarta
  private timers: ReturnType<typeof setTimeout>[] = [];
  private mind: Mind = newMind();
  private memory: Memory;
  private trees = new Map<string, Record<Lang, SpeechTree>>();
  private book: Book | undefined;
  private knowledge;
  private port: EnginePort;

  private engine: Engine;
  readonly bot: BotDescriptor;

  private warned = new Set<string>();
  private explained: string[] = [];
  private explainedAt = -99;
  private bait: { at: number; moves: string[] } | null = null;   // isca deixada pelo último lance do bot
  private lastLoss = 0;
  private flag: ReturnType<typeof setTimeout> | undefined;
  readonly control: TimeControl | null;

  constructor(engine: Engine, bot: BotDescriptor, control: TimeControl | null = null) {
    this.engine = engine; this.bot = bot; this.control = control;
    this.memory = loadMemory(bot.id);
    this.knowledge = createKnowledge((game, pv) => engine.facts(game, pv));
    this.port = {
      state: engine.state, legal: engine.legalMoves, describe: engine.describe,
      analyze: (game, depth, multipv) => engine.analyze(game, { depth, multipv, fresh: true }),
    };
  }

  subscribe = (f: () => void) => { this.listeners.add(f); return () => { this.listeners.delete(f); }; };
  snapshot = () => this.view;
  private set(change: Partial<View>) { this.view = { ...this.view, ...change }; this.listeners.forEach((f) => f()); }
  private game = (moves = this.view.moves): Game => ({ fen: START, moves });
  private botColor = () => (this.view.color === 'w' ? 'b' : 'w');
  private botTurnNow = () => (this.view.moves.length % 2 === 0 ? 'w' : 'b') === this.botColor();
  private play(kind: Sfx) { if (this.sound) sfx(kind); }
  private cancel() { this.turn++; this.timers.forEach(clearTimeout); this.timers = []; this.engine.stop(); }
  private later(ms: number, fn: () => void) { const turn = this.turn; this.timers.push(setTimeout(() => { if (turn === this.turn) fn(); }, ms)); }
  dispose() { clearTimeout(this.flag); this.cancel(); }

  /* ---------- relógio ---------- */
  /* quanto resta a cada um agora */
  remaining(color: 'w' | 'b') {
    const { clock, running, since } = this.view;
    if (!clock) return Infinity;
    return Math.max(0, clock[color] - (running === color ? performance.now() - since : 0));
  }
  /* para o relógio em marcha e, se houver quem jogue, liga o dele. "moved" ganha o acréscimo */
  private switchClock(next: 'w' | 'b' | null, moved?: 'w' | 'b') {
    if (!this.control || !this.view.clock) return;
    clearTimeout(this.flag);
    const clock = { w: this.remaining('w'), b: this.remaining('b') };
    if (moved) clock[moved] += this.control.inc;
    this.set({ clock, running: next, since: performance.now() });
    if (next) this.flag = setTimeout(() => this.timeout(next), clock[next]);
  }
  private timeout(color: 'w' | 'b') {
    if (this.view.over) return;
    this.cancel();
    this.finish(color === this.view.color ? 'bot' : 'player', 'timeout');
  }
  /* a última partida fica guardada para a análise */
  private keep(moves: string[]) {
    try { localStorage.setItem('lc-last', JSON.stringify({ moves, color: this.view.color })); } catch { /* sem armazenamento */ }
  }

  private async guard(work: (turn: number) => Promise<void>) {
    const turn = this.turn;
    try { await work(turn); } catch (e) { if (turn === this.turn) this.set({ error: String(e), thinking: false }); }
  }

  /* ---------- falas ---------- */
  private async tree(persona: Persona | null) {
    const key = persona?.lines ? persona.id : '';
    let found = this.trees.get(key);
    if (!found) {
      const load = persona?.lines ?? this.bot.lines;
      found = { pt: await load('pt'), en: await load('en') };
      this.trees.set(key, found);
    }
    return found;
  }

  private facts(extra: Partial<SpeechFacts> = {}): Partial<SpeechFacts> {
    const pieces = piecesAfter(this.view.moves), mine = this.botColor();
    const material = pieces.reduce((s, p) => s + (p.color === mine ? 1 : -1) * VALUE[p.type], 0);
    const has = (color: string) => [...new Set(pieces.filter((p) => p.color === color && !'pk'.includes(p.type)).map((p) => NAME[p.type]))];
    return {
      plies: this.view.moves.length, material, pieces: pieces.filter((p) => !'pk'.includes(p.type)).length,
      balance: material >= 100 ? 'ahead' : material <= -100 ? 'behind' : 'even',
      botHas: has(mine), playerHas: has(this.view.color), line: this.view.sans.map(bare).join(' '),
      checksGiven: this.view.sans.filter((s, i) => /[+#]/.test(s) && (i % 2 === 0 ? 'w' : 'b') === mine).length,
      check: false, targets: [], botClock: this.remaining(mine as 'w' | 'b'), playerClock: this.remaining(this.view.color), clock: this.remaining(mine as 'w' | 'b'), moveTime: 0, inCheck: this.view.check, ...extra,
    };
  }

  private show(lines: Spoken[]) {
    lines.forEach((line) => {
      const put = () => this.set({ bubble: line.text, face: this.view.persona?.face ?? line.face });
      if (line.delay) this.later(line.delay, put); else put();
    });
  }

  private async say([moment, cases, values, facts]: Moment): Promise<boolean> {
    const turn = this.turn, trees = await this.tree(this.view.persona);
    if (turn !== this.turn) return false;
    const lastBot = this.view.sans.filter((_, i) => (i % 2 === 0 ? 'w' : 'b') === this.botColor()).pop() ?? '';
    /* comportamento próprio do personagem vale mais que a árvore de falas */
    const own = this.bot.quirk?.(moment, this.facts(facts));
    if (own) { this.show([{ text: own, face: faceOf(this.bot.faceFor, moment), delay: 0 }]); return true; }
    const lines = speak(trees, this.bot.faceFor, this.memory, moment, cases, this.facts(facts), { move: lastBot, ...values });
    if (!lines.length) return false;
    try { localStorage.setItem('lc-said-' + this.bot.id, JSON.stringify(this.memory)); } catch { /* sem armazenamento */ }
    this.show(lines);
    return true;
  }
  private async sayFirst(moments: Moment[]) { for (const m of moments) if (await this.say(m)) return true; return false; }

  /* ---------- partida ---------- */
  async start(color: 'w' | 'b') {
    this.cancel();
    this.mind = newMind();
    clearTimeout(this.flag);
    this.warned.clear(); this.explained = []; this.explainedAt = -99; this.bait = null; this.lastLoss = 0;
    this.set({ marks: [], moves: [], sans: [], legal: [], color, check: false, thinking: false, over: null, bubble: null, face: 'neutral', persona: null, error: null,
      clock: this.control ? { w: this.control.base, b: this.control.base } : null, running: null, since: 0 });
    await this.guard(async (turn) => {
      await this.engine.setBot(this.bot.net ?? this.bot.id);
      this.book ??= await this.bot.book();
      if (turn !== this.turn) return;
      this.play('start');
      /* o relógio das brancas só anda depois do primeiro lance, se for você */
      if (color === 'b') this.switchClock('w');
      await this.say(['start', [], {}, {}]);
      if (color === 'b') await this.botPlays(turn, null); else await this.refresh(turn);
    });
  }

  private async refresh(turn: number) {
    const legal = await this.engine.legalMoves(this.game());
    if (turn === this.turn) this.set({ legal });
  }

  /* o que o lance é, antes de estar no tabuleiro */
  private preview(moves: string[], move: LegalMove): Ply {
    const before = piecesAfter(moves);
    const from = move.uci.slice(0, 2), to = move.uci.slice(2, 4);
    const piece = before.find((p) => p.square === from)!.type;
    const taken = before.find((p) => p.square === to)?.type ?? (piece === 'p' && from[0] !== to[0] ? 'p' : null);
    return { uci: move.uci, san: move.san, piece, taken };
  }

  /* põe um lance no tabuleiro; devolve null se a partida mudou no meio */
  private async apply(turn: number, move: LegalMove): Promise<Ply | null> {
    const ply = this.preview(this.view.moves, move), { taken } = ply;
    const moves = [...this.view.moves, move.uci];
    this.set({ moves, sans: [...this.view.sans, move.san], legal: [] });
    this.keep(moves);
    const mover = moves.length % 2 === 1 ? 'w' : 'b';
    this.switchClock(mover === 'w' ? 'b' : 'w', mover);
    this.play(/[+#]/.test(move.san) ? 'check' : taken ? 'capture' : move.san.startsWith('O-O') ? 'castle' : 'move');
    const state = await this.engine.state(this.game(moves));
    if (turn !== this.turn) return null;
    this.set({ check: state.check });
    if (state.status !== 'playing') {
      this.finish(state.status === 'checkmate' ? (mover === this.botColor() ? 'bot' : 'player') : null, state.status);
    }
    return ply;
  }

  private finish(winner: 'player' | 'bot' | null, why: NonNullable<View['over']>['why']) {
    this.switchClock(null);
    this.set({ over: { winner, why }, thinking: false, legal: [] });
    this.play('end');
    const moment = winner === 'bot' ? 'end.win' : winner === 'player' ? 'end.lose' : 'end.draw';
    void this.say([moment, why === 'resigned' ? ['resign'] : why === 'stalemate' ? ['stalemate'] : [], {}, {}]);
  }

  async move(uci: string) {
    const found = this.view.legal.find((m) => m.uci === uci);
    if (!found || this.view.over) return;
    this.timers.forEach(clearTimeout); this.timers = [];
    /* o que estava no balão era sobre a posição anterior */
    this.set({ marks: [], bubble: null, face: this.view.persona?.face ?? 'neutral' });
    await this.guard(async (turn) => {
      const before = [...this.view.moves];
      const ply = await this.apply(turn, found);
      if (ply && !this.view.over) await this.botPlays(turn, { ply, before });
    });
  }

  /* o que um lance fez: nota rápida, temas, material entregue e cravada nova */
  private async judge(before: string[], ply: Ply, sans: string[]): Promise<Judged> {
    const past = this.game(before), now = this.game([...before, ply.uci]);
    const a = await this.engine.analyze(past, JUDGE), b = await this.engine.analyze(now, JUDGE);
    const comment: Comment = { ...ply, themes: [] };
    if (!a || !b) return { comment, after: b };     // acabou a partida: quem fala é o fim dela
    comment.themes = await this.knowledge.judge(past, ply.uci, a, b);
    const move = parseMoves(await this.engine.describe(past, [ply.uci], false))[0];
    const legal = await this.engine.legalMoves(past);
    const pieces = piecesAfter(now.moves), to = ply.uci.slice(2, 4);
    const sacrificed = sacrificeOf(move, pieces);
    const last = before.at(-1)?.slice(2, 4);
    const verdict = classify({
      before: scoreOf(a.lines[0]), after: -scoreOf(b.lines[0]), second: a.lines[1] ? scoreOf(a.lines[1]) : null,
      best: a.lines[0].pv[0] === ply.uci, legal: legal.length, sacrifice: sacrificed ? move.loss - move.takes : 0,
      previousLoss: this.lastLoss, recapture: to === last, book: inBook(sans),
    });
    this.lastLoss = verdict.loss;
    comment.cls = verdict.cls as Cls;
    /* material entregue num lance ruim é só peça perdida */
    if (verdict.loss <= 0.05) comment.sacrificed = sacrificed;
    if (move.at !== to) comment.pinned = newPin(await this.engine.relations(past), await this.engine.relations(now), to, pieces);
    return { comment, after: b };
  }

  /* o lance do bot deixa uma captura tentadora que perde? devolve quais */
  private async findBait(moves: string[]) {
    const legal = await this.engine.legalMoves(this.game(moves));
    if (!legal.length) return [];
    const described = parseMoves(await this.engine.describe(this.game(moves), legal.map((m) => m.uci), false));
    if (!described.some((m) => m.takes >= 300 && m.gain >= 100)) return [];
    const all = await this.engine.analyze(this.game(moves), { depth: 5, multipv: legal.length, fresh: true });
    return all ? baits(described, new Map(all.lines.map((l) => [l.pv[0], scoreOf(l)]))) : [];
  }

  private async botPlays(turn: number, last: { ply: Ply; before: string[] } | null) {
    const started = performance.now();
    this.set({ thinking: true });
    /* só comenta que está pensando se demorar */
    this.later(2500, () => { if (this.view.thinking) void this.say([Math.random() < 0.2 ? 'idle' : 'thinking', [], {}, {}]); });

    const persona = this.bot.personas?.find((p) => p.when(this.mind, this.game(), this.view.persona?.id === p.id)) ?? null;
    if (persona?.id !== this.view.persona?.id) {
      const spoken = persona?.lines || this.view.persona?.lines;     // persona calada só muda o jeito de jogar
      this.set({ persona, face: persona?.face ?? 'neutral' });
      if (spoken) await this.say(['enter', [], {}, {}]);
    }

    const yours = last ? await this.judge(last.before, last.ply, this.view.sans.map(bare)) : null;
    if (turn !== this.turn) return;
    if (yours && last) {
      yours.comment.fell = this.bait?.at === last.before.length && this.bait.moves.includes(last.ply.uci);
      await this.sayFirst(moments(yours.comment, 'player', piecesAfter(this.view.moves), Math.random));
    }
    this.bait = null;

    const book = persona?.book ? await persona.book() : this.book;
    if (this.control) this.mind = { ...this.mind, pressure: pressureOf(this.remaining(this.botColor()), this.control) };
    const decision = await botMove(this.port, { traits: this.bot.traits, personas: this.bot.personas, book }, this.mind, this.game(), this.view.sans.map(bare), Math.random, yours?.comment.themes);
    if (turn !== this.turn) return;
    this.mind = decision.mind;
    if (decision.resign) return this.finish('player', 'resigned');

    const before = [...this.view.moves];
    const legal = await this.engine.legalMoves(this.game(before));
    const chosen = legal.find((m) => m.uci === decision.move)!;
    /* julga antes de mostrar o lance: depois disso você já pode jogar, e a engine é uma só */
    const mine = await this.judge(before, this.preview(before, chosen), [...this.view.sans.map(bare), bare(chosen.san)]);
    if (turn !== this.turn) return;
    const bait = await this.findBait([...before, chosen.uci]);
    await wait(Math.max(0, Math.min(900, this.remaining(this.botColor()) / 40) - (performance.now() - started)));
    if (turn !== this.turn) return;
    const ply = await this.apply(turn, chosen);
    if (!ply) return;
    this.set({ thinking: false });
    if (this.view.over) return;
    await this.refresh(turn);

    this.bait = bait.length ? { at: before.length + 1, moves: bait } : null;
    mine.comment.baited = !!bait.length;
    const spoke = await this.sayFirst(moments(mine.comment, 'bot', piecesAfter(this.view.moves), Math.random));
    if (!spoke && Math.random() < 0.25) await this.say(['me.default', [], {}, {}]);
    await this.advise(turn, mine.after, spoke ? 2800 : 600);
    this.later(45_000, () => void this.say(['idle.waiting', ['waiting'], {}, {}]));
  }

  /* conselhos na vez do jogador, na voz do bot: um por vez, conforme a personalidade */
  private async advise(turn: number, analysis: Analysis | null, delay: number) {
    const { warn = {}, strategy = 0, marks = true } = this.bot.coaching;
    const moves = this.view.moves, n = moves.length;
    /* sorteia antes: sem vontade de falar, não há por que calcular */
    const kinds = (['attacked', 'coming', 'loose'] as const).filter((k) => Math.random() < (warn[k] ?? 0));
    const explain = n >= 10 && n - this.explainedAt >= 12 && Math.random() < strategy;
    if (!analysis || this.view.over || (!kinds.length && !explain)) return;
    /* a partida anda enquanto se calcula: conselho atrasado não serve */
    const stale = () => turn !== this.turn || this.view.moves.length !== n || !!this.view.over;
    const facts = await this.knowledge.read(this.game(moves), analysis);
    if (stale()) return;
    const key = (w: Warning) => `${w.warning}:${w.piece}:${w.square}`;
    const found = warnings(moves, facts, this.view.color, this.bot.traits, Math.random);
    const warning = kinds.flatMap((k) => found.filter((w) => w.warning === k && !this.warned.has(key(w))))[0];
    const show = (squares: (string | undefined)[]) => { if (marks && !stale()) this.set({ marks: squares.filter((s) => s !== undefined) }); };
    /* perigo imediato vem primeiro; uma peça apenas solta cede a vez à explicação do plano */
    if (warning && !(warning.warning === 'loose' && explain)) return this.tell(warning, key(warning), delay, show, stale);
    if (!explain) return;

    /* os planos do Conhecimento são de quem joga primeiro na linha: pula o lance do jogador */
    const [first, ...line] = analysis.lines[0]?.pv ?? [];
    if (!first || !line.length) return;
    const theirs = await this.knowledge.read(this.game([...moves, first]), { depth: analysis.depth, lines: [{ pv: line }] });
    if (stale()) return;
    const bot = this.botColor() as 'w' | 'b';
    const ideas = ideasOf([...moves, first], line, theirs.plans.filter((p) => p.by === (bot === 'w' ? 'white' : 'black')), bot)
      .filter((i) => !this.explained.includes(i.idea));
    if (!ideas.length) return;
    const all = await this.engine.analyze(this.game(moves), { depth: 6, multipv: this.view.legal.length || 1, fresh: true });
    if (stale() || !all) return;
    for (const idea of ideas.slice(0, 2)) {
      const method = methodAgainst(moves, idea, all, bot);
      if (!method) continue;
      const trees = await this.tree(this.view.persona);
      const values = { square: idea.square, file: idea.file };
      const say = (moment: string, extra: Partial<SpeechFacts>, fillWith: Fill) => speak(trees, this.bot.faceFor, this.memory, moment, [], this.facts(extra), fillWith);
      const plan = say('advice.plan', { idea: idea.idea }, values)[0], counter = say('advice.counter', { method }, values)[0];
      if (!plan || !counter || stale()) return;
      const lines = say('advice.explain', {}, { ...values, text: { pt: { plan: plan.text.pt, counter: counter.text.pt }, en: { plan: plan.text.en, counter: counter.text.en } } });
      if (!lines.length) return;
      this.explained.push(idea.idea);
      this.explainedAt = n;
      this.later(delay, () => { if (!stale()) { this.show(lines); show([idea.square]); } });
      return;
    }
  }

  private tell(w: Warning, key: string, delay: number, show: (s: (string | undefined)[]) => void, stale: () => boolean) {
    this.warned.add(key);
    const name = (k?: Kind) => (k ? NAME[k] : undefined);
    this.later(delay, () => {
      if (stale()) return;
      void this.say(['advice.warn', [], { piece: name(w.piece), square: w.square, piece2: name(w.piece2), square2: w.square2, by: name(w.by), owned: true },
        { warning: w.warning, piece: name(w.piece), by: name(w.by) }]).then((said) => said && show([w.square, w.square2]));
    });
  }

  /* volta até ser a sua vez de novo */
  async undo() {
    const keep = this.view.moves.length - (this.botTurnNow() ? 1 : 2);
    if (keep < 0) return;
    this.cancel();
    this.explainedAt = Math.min(this.explainedAt, keep - 12);
    this.bait = null; this.lastLoss = 0;
    this.set({ marks: [], moves: this.view.moves.slice(0, keep), sans: this.view.sans.slice(0, keep), over: null, thinking: false, check: false, bubble: null, face: this.view.persona?.face ?? 'neutral' });
    await this.guard(async (turn) => {
      const state = await this.engine.state(this.game());
      if (turn !== this.turn) return;
      this.set({ check: state.check });
      this.switchClock((keep % 2 === 0 ? 'w' : 'b'));
      await this.refresh(turn);
    });
  }

  resign() { if (!this.view.over && this.view.moves.length) { this.cancel(); this.finish('player', 'resigned'); } }
}
