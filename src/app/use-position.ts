/* A posição de um treino: lances legais, xeque e o que a engine acha dela. */
import { useEffect, useState } from 'react';
import type { GameState, LegalMove } from '../engine/protocol';
import { createKnowledge } from '../layers/knowledge';
import type { Plan, Theme } from '../layers/types';
import { scoreOf } from '../layers/analysis';
import { START, type Engine } from './game';

export function usePosition(engine: Engine, moves: string[]) {
  const key = moves.join(' ');
  const [state, set] = useState<{ key: string; legal: LegalMove[]; check: boolean; status: GameState['status'] } | null>(null);
  useEffect(() => { void engine.setBot(null); }, [engine]);
  useEffect(() => {
    let live = true;
    const game = { fen: START, moves };
    void Promise.all([engine.state(game), engine.legalMoves(game)]).then(([s, legal]) => live && set({ key, legal, check: s.check, status: s.status }));
    return () => { live = false; };
  }, [engine, key]);
  return state?.key === key ? state : null;
}

export interface Idea { uci: string; white: number; sans: string[]; themes: Theme[] }
export interface Ideas { options: Idea[]; threats: Theme[]; plans: Plan[]; hanging: string[]; done: boolean }
const IDEA_DEPTH = 11;

/* os melhores lances, com vantagem, temas e pontos de atenção */
export function useIdeas(engine: Engine, moves: string[], on: boolean) {
  const key = moves.join(' ');
  const [state, set] = useState<(Ideas & { key: string }) | null>(null);
  useEffect(() => {
    if (!on) return;
    let live = true;
    const game = { fen: START, moves }, black = moves.length % 2 === 1;
    const knowledge = createKnowledge((g, pv) => engine.facts(g, pv));
    const option = (l: { cp?: number; mate?: number; pv: string[] }): Idea => ({ uci: l.pv[0], white: scoreOf(l) * (black ? -1 : 1), sans: [], themes: [] });
    void (async () => {
      const analysis = await engine.analyze(game, { depth: IDEA_DEPTH, multipv: 4 }, (a) => {
        if (live) set({ key, options: a.lines.map(option), threats: [], plans: [], hanging: [], done: false });
      });
      if (!live || !analysis) return;
      const options: Idea[] = [];
      let threats: Theme[] = [], plans: Plan[] = [], hanging: string[] = [];
      for (const line of analysis.lines) {
        const facts = await knowledge.read(game, { depth: analysis.depth, lines: [line] });
        const sans: string[] = [], played = [...moves];
        for (const uci of line.pv.slice(0, 5)) {
          const found = (await engine.legalMoves({ fen: START, moves: played })).find((m) => m.uci === uci);
          if (!found || !live) break;
          sans.push(found.san);
          played.push(uci);
        }
        if (!live) return;
        if (!options.length) {
          threats = facts.themes.filter((t) => t.status === 'threatened');
          plans = facts.plans; hanging = facts.hanging;
        }
        options.push({ ...option(line), sans, themes: facts.themes.filter((t) => t.status === 'available') });
      }
      set({ key, options, threats, plans, hanging, done: true });
    })().catch(() => {});
    return () => { live = false; void engine.stop(); };
  }, [engine, key, on]);
  return on && state?.key === key ? state : null;
}

/* os lances em UCI de uma sequência em SAN (a posição em que a abertura se forma) */
export function useUci(engine: Engine, sans: string[]) {
  const key = sans.join(' ');
  const [state, set] = useState<{ key: string; moves: string[] }>({ key: '', moves: [] });
  useEffect(() => {
    let live = true;
    void (async () => {
      const moves: string[] = [];
      for (const san of sans) {
        const found = (await engine.legalMoves({ fen: START, moves })).find((m) => m.san.replace(/[+#]/g, '') === san);
        if (!found) return;
        moves.push(found.uci);
      }
      if (live) set({ key, moves });
    })();
    return () => { live = false; };
  }, [engine, key]);
  return state.key === key ? state.moves : [];
}
