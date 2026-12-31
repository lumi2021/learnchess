/* Uma sessão de análise: a revisão lance a lance e, depois, a avaliação ao vivo da posição na tela.
   A engine é uma só e uma chamada nova derruba a análise em andamento, então tudo passa por uma fila. */
import type { LegalMove } from '../engine/protocol.ts';
import { createAnalyzer, scoreOf, type Ply, type Position } from '../layers/analysis.ts';
import type { Engine } from './game.ts';
import { START } from './game.ts';

export const REVIEW_DEPTH = 10, LIVE_DEPTH = 18;

export interface View {
  moves: string[]; ply: number; plies: Ply[]; scores: (number | null)[];   // nota das brancas por posição
  reviewing: boolean; live: { depth: number; best: string | null } | null; legal: LegalMove[];
  variation: boolean; error: string | null;
}

export class AnalysisSession {
  view: View = { moves: [], ply: 0, plies: [], scores: [], reviewing: false, live: null, legal: [], variation: false, error: null };
  private listeners = new Set<() => void>();
  private version = 0;
  private queue: Promise<unknown> = Promise.resolve();
  private main: string[] = [];
  /* chamado quando a partida (não uma variante) termina de ser revisada */
  onReviewed: ((plies: Ply[]) => void) | null = null;
  private engine: Engine;
  private analyzer;

  constructor(engine: Engine) {
    this.engine = engine;
    this.analyzer = createAnalyzer({
      state: engine.state, legal: engine.legalMoves, describe: engine.describe, facts: engine.facts,
      analyze: (game, depth, multipv) => engine.analyze(game, { depth, multipv }),
    }, REVIEW_DEPTH);
  }

  subscribe = (f: () => void) => { this.listeners.add(f); return () => { this.listeners.delete(f); }; };
  snapshot = () => this.view;
  private set(change: Partial<View>) { this.view = { ...this.view, ...change }; this.listeners.forEach((f) => f()); }

  private run(work: (version: number) => Promise<void>) {
    const version = this.version;
    this.queue = this.queue.then(async () => {
      if (version !== this.version) return;
      try { await work(version); } catch (e) { if (version === this.version) this.set({ error: String(e), reviewing: false }); }
    });
    return this.queue;
  }
  private interrupt() { this.version++; void this.engine.stop(); }
  dispose() { this.interrupt(); }

  load(moves: string[]) { this.main = moves; return this.review(moves, 0, false); }
  backToGame() { return this.review(this.main, Math.min(this.view.ply, this.main.length), false); }

  private review(moves: string[], ply: number, variation: boolean) {
    this.interrupt();
    /* o que já foi julgado antes do ponto em que a linha muda continua valendo */
    let same = 0;
    while (same < this.view.plies.length && this.view.moves[same] === moves[same]) same++;
    this.set({ moves, ply, variation, plies: this.view.plies.slice(0, same), scores: this.view.scores.slice(0, same ? same + 1 : 0), reviewing: true, live: null, legal: [], error: null });
    return this.run(async (version) => {
      await this.engine.setBot(null);
      let before: Position | null = null;
      for (let i = this.view.plies.length; i < moves.length; i++) {
        before ??= await this.analyzer.position(moves.slice(0, i));
        const after = await this.analyzer.position(moves.slice(0, i + 1));
        if (version !== this.version) return;
        const judged = await this.analyzer.ply(moves, i, before, after, this.view.plies[i - 1] ?? null);
        if (version !== this.version) return;
        const scores = [...this.view.scores];
        scores[i] = i % 2 ? -before.score : before.score;
        scores[i + 1] = i % 2 ? after.score : -after.score;
        this.set({ plies: [...this.view.plies, judged], scores });
        before = after;
      }
      this.set({ reviewing: false });
      if (!variation) this.onReviewed?.(this.view.plies);
      await this.watch(version);
    });
  }

  /* aprofunda a posição na tela; a análise fica guardada e continua de onde parou */
  private async watch(version: number) {
    const moves = this.view.moves.slice(0, this.view.ply), game = { fen: START, moves };
    const legal = await this.engine.legalMoves(game);
    if (version !== this.version) return;
    this.set({ legal });
    const black = moves.length % 2 === 1;
    void this.engine.analyze(game, { depth: LIVE_DEPTH, multipv: 1 }, (a) => {
      if (version !== this.version) return;
      const scores = [...this.view.scores];
      scores[moves.length] = scoreOf(a.lines[0]) * (black ? -1 : 1);
      this.set({ scores, live: { depth: a.depth, best: a.lines[0].pv[0] } });
    });
  }

  go(ply: number) {
    const target = Math.max(0, Math.min(this.view.moves.length, ply));
    if (target === this.view.ply) return;
    if (this.view.reviewing) return this.set({ ply: target });
    this.interrupt();
    this.set({ ply: target, live: null, legal: [] });
    void this.run((v) => this.watch(v));
  }

  /* um lance no tabuleiro: segue a partida ou abre uma variante */
  play(uci: string) {
    if (this.view.moves[this.view.ply] === uci) return this.go(this.view.ply + 1);
    const moves = [...this.view.moves.slice(0, this.view.ply), uci];
    void this.review(moves, moves.length, this.main.length > 0);
  }

  /* lê os lances de um PGN (ou de uma lista em SAN), a partir da posição inicial */
  async import(text: string): Promise<boolean> {
    const clean = text.replace(/\[[^\]]*\]|\{[^}]*\}|;[^\n]*/g, ' ');
    let flat = clean, previous = '';
    while (flat !== previous) { previous = flat; flat = flat.replace(/\([^()]*\)/g, ' '); }
    const bare = (s: string) => s.replace(/[+#!?]/g, '').replace(/0/g, 'O').replace('=', '');
    const words = flat.replace(/\d+\.+/g, ' ').split(/\s+/).filter((w) => w && !/^(1-0|0-1|1\/2-1\/2|\*|\$\d+)$/.test(w));
    if (!words.length) return false;
    this.interrupt();
    const moves: string[] = [];
    let bad = '';
    await this.run(async () => {
      for (const word of words) {
        const found = (await this.engine.legalMoves({ fen: START, moves })).find((m) => bare(m.san) === bare(word) || m.uci === word);
        if (!found) { bad = word; return; }
        moves.push(found.uci);
      }
    });
    if (bad) { this.set({ error: bad, reviewing: false }); return false; }
    void this.load(moves);
    return true;
  }
}
