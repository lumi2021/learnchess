/* Uma sessão de puzzles de um tipo: a posição, o que o jogador tenta e a continuação. */
import type { LegalMove } from '../engine/protocol.ts';
import { pick, solves, type Judge, type Kind, type Puzzle } from '../layers/puzzles.ts';
import type { Engine } from './game.ts';
import { forget, grade, isOwn, puzzlesOf, reviews } from './puzzle-store.ts';
import { sfx, type Sfx } from './sound.ts';

export const SEQUENCE = 3;          // no melhor lance, quantos lances seus se procura em cada posição
export type Status = 'loading' | 'solving' | 'checking' | 'wrong' | 'solved' | 'shown' | 'empty';
export interface View {
  puzzle: Puzzle | null; moves: string[]; sans: string[]; legal: LegalMove[]; check: boolean;
  status: Status; step: number; steps: number; hint: string | null; missed: boolean; own: boolean; error: string | null;
}
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class PuzzleSession {
  view: View = { puzzle: null, moves: [], sans: [], legal: [], check: false, status: 'loading', step: 0, steps: 1, hint: null, missed: false, own: false, error: null };
  sound = true;
  private listeners = new Set<() => void>();
  private turn = 0;
  private judge: Judge;
  private engine: Engine;
  readonly kind: Kind;

  constructor(engine: Engine, kind: Kind) {
    this.engine = engine; this.kind = kind;
    this.judge = { state: engine.state, analyze: (game, depth) => engine.analyze(game, { depth, multipv: 1, fresh: true }) };
  }
  subscribe = (f: () => void) => { this.listeners.add(f); return () => { this.listeners.delete(f); }; };
  snapshot = () => this.view;
  private set(change: Partial<View>) { this.view = { ...this.view, ...change }; this.listeners.forEach((f) => f()); }
  private play(kind: Sfx) { if (this.sound) sfx(kind); }
  private game = (moves = this.view.moves) => ({ fen: this.view.puzzle!.fen, moves });
  dispose() { this.turn++; void this.engine.stop(); }

  private async run(work: (turn: number) => Promise<void>) {
    const turn = this.turn;
    try { await work(turn); } catch (e) { if (turn === this.turn) this.set({ error: String(e) }); }
  }

  /* o lance esperado agora: o da linha conhecida (se ainda se está nela) ou o do motor */
  private async expected(): Promise<LegalMove | null> {
    const { puzzle, sans, moves } = this.view, line = puzzle!.line ?? [];
    const legal = await this.engine.legalMoves(this.game());
    if (line.length > moves.length && sans.every((s, i) => s === line[i])) return legal.find((m) => m.san === line[moves.length]) ?? null;
    const best = (await this.judge.analyze(this.game(), 10))?.lines[0].pv[0];
    return legal.find((m) => m.uci === best) ?? null;
  }

  next() {
    this.turn++;
    void this.engine.stop();
    const puzzle = pick(this.kind, puzzlesOf(this.kind), reviews(), this.view.puzzle, Math.random);
    this.set({ puzzle, moves: [], sans: [], legal: [], check: false, step: 0, hint: null, missed: false, error: null,
      status: puzzle ? 'loading' : 'empty', steps: puzzle?.n ?? (this.kind === 'best' ? SEQUENCE : 1), own: !!puzzle && isOwn(this.kind, puzzle) });
    if (!puzzle) return;
    return this.run(async (turn) => {
      await this.engine.setBot(null);
      await this.ready(turn);
    });
  }

  /* a vez é sua */
  private async ready(turn: number) {
    const state = await this.engine.state(this.game()), legal = await this.engine.legalMoves(this.game());
    if (turn === this.turn) this.set({ legal, check: state.check, status: legal.length ? 'solving' : 'solved' });
  }

  private async push(turn: number, move: LegalMove) {
    const moves = [...this.view.moves, move.uci];
    this.set({ moves, sans: [...this.view.sans, move.san], legal: [], hint: null });
    this.play(/[+#]/.test(move.san) ? 'check' : move.san.includes('x') ? 'capture' : 'move');
    const state = await this.engine.state(this.game(moves));
    if (turn === this.turn) this.set({ check: state.check });
    return state;
  }

  private miss() {
    if (!this.view.missed) grade(this.kind, this.view.puzzle!, false);
    this.set({ missed: true });
  }

  try(uci: string) {
    const found = this.view.legal.find((m) => m.uci === uci);
    if (!found || !['solving', 'wrong'].includes(this.view.status)) return;
    return this.run(async (turn) => {
      const before = { moves: this.view.moves, sans: this.view.sans, check: this.view.check, legal: this.view.legal };
      this.set({ status: 'checking' });
      const expected = await this.expected();
      const right = await solves(this.judge, this.view.puzzle!, this.game(), uci, found.san, expected, this.view.steps - this.view.step);
      if (turn !== this.turn) return;
      const state = await this.push(turn, found);
      if (turn !== this.turn) return;
      if (!right) {
        this.miss();
        this.play('bad');
        this.set({ status: 'wrong' });
        await wait(900);
        if (turn === this.turn) this.set(before);
        return;
      }
      const step = this.view.step + 1;
      this.set({ step });
      if (step >= this.view.steps || state.status !== 'playing') {
        if (!this.view.missed) grade(this.kind, this.view.puzzle!, true);
        this.play('good');
        return this.set({ status: 'solved' });
      }
      await wait(600);
      const reply = await this.expected();
      if (turn !== this.turn || !reply) return;
      await this.push(turn, reply);
      await this.ready(turn);
    });
  }

  /* dica: acende a peça que deve se mexer (conta como erro para a revisão) */
  hint() {
    if (this.view.status !== 'solving' && this.view.status !== 'wrong') return;
    return this.run(async (turn) => {
      const move = await this.expected();
      if (turn !== this.turn || !move) return;
      this.miss();
      this.set({ hint: move.uci.slice(0, 2) });
    });
  }

  /* mostra como se resolvia, da posição atual em diante */
  solution() {
    if (this.view.status !== 'solving' && this.view.status !== 'wrong') return;
    return this.run(async (turn) => {
      this.miss();
      this.set({ status: 'shown', legal: [] });
      const length = Math.max(1, 2 * (this.view.steps - this.view.step) - 1);
      for (let i = 0; i < length; i++) {
        const move = await this.expected();
        if (turn !== this.turn || !move) return;
        if ((await this.push(turn, move)).status !== 'playing') return;
        await wait(700);
      }
    });
  }

  remove() {
    if (this.view.puzzle) forget(this.kind, this.view.puzzle);
    return this.next();
  }
}
