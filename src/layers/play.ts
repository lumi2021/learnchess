/* Um lance de bot: analisa na profundidade dele, pergunta o que cada lance faz e deixa o comportamento decidir. */
import type { Analysis, Game, GameState, LegalMove } from '../engine/protocol.ts';
import { choose, traitsOf } from './behaviour.ts';
import type { Book, Decision, Mind, MoveInfo, Persona, Theme, Traits } from './types';

/* o que o lance precisa da engine; o app liga isto ao worker, os testes ligam direto ao WASM */
export interface EnginePort {
  state(game: Game): Promise<GameState>;
  legal(game: Game): Promise<LegalMove[]>;
  analyze(game: Game, depth: number, multipv: number): Promise<Analysis | null>;
  describe(game: Game, moves: string[], full: boolean): Promise<string>;
  facts?(game: Game, pv: string[]): Promise<string>;
}

export function parseMoves(text: string): MoveInfo[] {
  return text.split('\n').filter((r) => r.startsWith('move ')).map((row) => {
    const [, uci, ...pairs] = row.split(' ');
    const f = Object.fromEntries(pairs.map((p) => p.split('=')));
    const piece = (x: string) => (x === '-' ? null : (x as MoveInfo['piece']));
    return {
      uci, piece: piece(f.piece)!, takes: +f.takes, gain: +f.gain, back: f.back === '1', check: f.check === '1', castle: f.castle === '1',
      loss: +f.loss, at: f.at === '-' ? null : f.at, by: piece(f.by), lossBack: f.lossback === '1', old: f.old === '1',
      setups: +f.setups, allows: +f.allows,
    };
  });
}

export interface Player { traits: Traits; personas?: Persona[]; book?: Book }

export async function botMove(engine: EnginePort, bot: Player, mind: Mind, game: Game, sans: string[], random: () => number, judged?: Theme[]): Promise<Decision> {
  const traits = traitsOf(bot.traits, bot.personas, mind, game);
  const legal = await engine.legal(game);
  const names = new Map(legal.map((m) => [m.uci, m.san]));
  const analysis = await engine.analyze(game, traits.calculation.depth, legal.length);
  if (!analysis) throw new Error('sem lances');
  const s = traits.style ?? {};
  const full = [s.tactician, s.prophylaxis, traits.temperament.swindler].some((x) => !!x);
  const moves = parseMoves(await engine.describe(game, analysis.lines.map((l) => l.pv[0]), full));
  const { fen } = await engine.state(game);
  return choose(traits, mind, { game, fen, candidates: analysis.lines, moves, book: bot.book, sans, sanOf: (u) => names.get(u) ?? '', judged, random });
}
