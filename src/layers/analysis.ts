/* Camada de Análise: dá nota a cada lance de uma partida e junta os motivos (dados, não frases).
   Usa a engine (avaliação) e o Conhecimento (temas e planos). Não sabe de tela. */
import type { Analysis, Line } from '../engine/protocol.ts';
import { createKnowledge } from './knowledge.ts';
import { parseMoves, type EnginePort } from './play.ts';
import { piecesAfter } from '../app/position.ts';
import { inBook } from './openings.ts';
import type { MoveInfo, PlanName, ThemeName } from './types';

const MATE = 30_000;
export type Cls = 'brilliant' | 'great' | 'book' | 'best' | 'excellent' | 'good' | 'inaccuracy' | 'mistake' | 'miss' | 'blunder' | 'forced';
export const CLS_ORDER: Cls[] = ['brilliant', 'great', 'book', 'best', 'excellent', 'good', 'inaccuracy', 'mistake', 'miss', 'blunder', 'forced'];

/* uma nota só, para quem tem a vez: centipeões, ou perto de ±30000 quando há mate */
export const scoreOf = (l: Line) => (l.mate === undefined ? l.cp! : l.mate > 0 ? MATE - l.mate : -MATE - l.mate);
export const isMate = (s: number) => Math.abs(s) > MATE - 200;
/* chance de vitória 0..100 (a curva do Lichess) */
export function winPct(score: number) {
  if (isMate(score)) return score > 0 ? 100 : 0;
  const cp = Math.max(-2000, Math.min(2000, score));
  return 100 / (1 + Math.exp(-0.00368208 * cp));
}
export const accuracyOf = (before: number, after: number) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * Math.max(0, before - after)) - 3.1669));
/* "+1,3", "-0,4", "M3" (do ponto de vista das brancas) */
export function scoreText(white: number) {
  if (isMate(white)) return (white < 0 ? '-' : '') + 'M' + (MATE - Math.abs(white) || '');
  return (white < 0 ? '-' : '+') + (Math.abs(white) / 100).toFixed(1);
}

export interface Judged { before: number; after: number; second: number | null; best: boolean; legal: number; sacrifice: number; previousLoss: number; recapture: boolean; book?: boolean }
export function classify(j: Judged): { cls: Cls; loss: number; accuracy: number } {
  const wb = winPct(j.before), wa = winPct(j.after);
  const loss = j.best ? 0 : Math.max(0, (wb - wa) / 100);
  let cls: Cls = j.legal === 1 ? 'forced' : loss <= 0.005 ? 'best' : loss <= 0.02 ? 'excellent' : loss <= 0.05 ? 'good'
    : loss <= 0.10 ? 'inaccuracy' : loss <= 0.20 ? 'mistake' : 'blunder';
  if ((cls === 'best' || cls === 'excellent') && j.sacrifice >= 200 && wb < 92 && wa >= 45) cls = 'brilliant';
  else if (cls === 'best' && j.second !== null && !j.recapture && wb < 97 && wb - winPct(j.second) >= 15) cls = 'great';
  if ((cls === 'inaccuracy' || cls === 'mistake') && j.previousLoss >= 0.10 && wb >= 60) cls = 'miss';
  /* lance de teoria não conta contra ninguém, a não ser que a linha do livro seja mesmo ruim */
  if (j.book && (cls === 'best' || cls === 'excellent' || cls === 'good' || cls === 'inaccuracy')) return { cls: 'book', loss: 0, accuracy: 100 };
  return { cls, loss, accuracy: j.best ? 100 : accuracyOf(wb, wa) };
}

/* uma posição avaliada: nota de quem tem a vez, e o que o motor faria */
export interface Position { score: number; analysis: Analysis | null; over: boolean }

export interface Reason {
  /* lances em SAN */
  best?: string;                                  // o que o motor jogaria, se não foi o jogado
  reply?: string;                                 // a melhor resposta ao lance jogado
  line: string[];                                 // continuação esperada depois do lance
  hangs?: { piece: MoveInfo['piece']; square: string };   // peça que o lance deixa para ser capturada
  wins?: number;                                  // material que o lance ganha (cp)
  bestWins?: number;                              // material que o melhor lance ganharia
  did: ThemeName[];                               // temas que o lance executou
  missed: ThemeName[];                            // temas que o melhor lance executaria
  failed: ThemeName[];                            // temas armados que não funcionam
  allows: ThemeName[];                            // temas que a resposta do adversário ganha
  mate?: 'found' | 'missed' | 'allowed';
  idea: PlanName[];                               // o plano de quem jogou
  answer: PlanName[];                             // o plano do adversário
}
export interface Ply extends Reason { sans: string[]; fen: string; uci: string; san: string; cls: Cls; accuracy: number; loss: number; sacrifice: number }

export function createAnalyzer(engine: EnginePort, depth: number) {
  const knowledge = createKnowledge(async (game, pv) => engine.facts!(game, pv));
  const game = (moves: string[]) => ({ fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', moves });

  async function position(moves: string[]): Promise<Position> {
    const state = await engine.state(game(moves));
    if (state.status !== 'playing') return { score: state.status === 'checkmate' ? -MATE : 0, analysis: null, over: true };
    const analysis = await engine.analyze(game(moves), depth, 2);
    if (!analysis) throw new Error('sem análise');
    return { score: scoreOf(analysis.lines[0]), analysis, over: false };
  }

  /* os primeiros lances de uma linha, em SAN */
  async function sanLine(moves: string[], pv: string[], length = 5) {
    const out: string[] = [], played = [...moves];
    for (const uci of pv.slice(0, length)) {
      const found = (await engine.legal(game(played))).find((m) => m.uci === uci);
      if (!found) break;
      out.push(found.san);
      played.push(uci);
    }
    return out;
  }

  async function ply(moves: string[], index: number, before: Position, after: Position, previous: Ply | null): Promise<Ply> {
    const past = moves.slice(0, index), uci = moves[index];
    const legal = await engine.legal(game(past));
    const san = legal.find((m) => m.uci === uci)!.san;
    const bestMove = before.analysis!.lines[0].pv[0], second = before.analysis!.lines[1];
    const described = parseMoves(await engine.describe(game(past), [uci, bestMove], false));
    const played = described.find((m) => m.uci === uci)!, preferred = described.find((m) => m.uci === bestMove);
    const sacrifice = played.old ? 0 : Math.max(0, played.loss - played.takes);
    const sans = [...(previous?.sans ?? []), san];
    const judged = classify({
      book: inBook(sans),
      before: before.score, after: -after.score, second: second ? scoreOf(second) : null, best: uci === bestMove,
      legal: legal.length, sacrifice, previousLoss: previous?.loss ?? 0,
      recapture: index > 0 && uci.slice(2, 4) === moves[index - 1].slice(2, 4),
    });
    const bad = judged.loss > 0.05;
    const reply = after.analysis?.lines[0].pv ?? [];
    const themes = before.analysis && after.analysis ? await knowledge.judge(game(past), uci, before.analysis, after.analysis) : [];
    const names = (status: string) => [...new Set(themes.filter((t) => t.status === status).map((t) => t.theme))];
    const mine = await knowledge.read(game(past), { depth, lines: [{ pv: [uci, ...reply] }] });
    const theirs = after.analysis ? await knowledge.read(game(moves.slice(0, index + 1)), after.analysis) : null;
    const mover = index % 2 === 0 ? 'white' : 'black';
    const mate = isMate(-after.score) && -after.score > 0 ? 'found' : isMate(before.score) && before.score > 0 ? 'missed' : isMate(after.score) && after.score > 0 ? 'allowed' : undefined;
    const expected = await sanLine(moves.slice(0, index + 1), reply);
    return {
      fen: (await engine.state(game(past))).fen, sans, uci, san, ...judged, sacrifice,
      best: uci === bestMove ? undefined : legal.find((m) => m.uci === bestMove)!.san,
      reply: expected[0], line: expected,
      hangs: bad && played.loss >= 100 && played.at ? { piece: pieceAt(moves.slice(0, index + 1), played.at), square: played.at } : undefined,
      wins: !bad && played.gain > 0 ? played.gain : undefined,
      bestWins: bad && preferred && preferred.gain > 0 ? preferred.gain : undefined,
      did: names('done'), missed: bad ? names('missed') : [], failed: bad ? names('failed') : [],
      allows: bad ? [...new Set(theirs?.themes.filter((t) => t.status === 'available').map((t) => t.theme))] : [],
      mate,
      idea: mine.plans.filter((p) => p.by === mover).map((p) => p.plan),
      answer: (theirs?.plans ?? []).filter((p) => p.by !== mover).map((p) => p.plan),
    };
  }

  return { position, ply };
}

function pieceAt(moves: string[], square: string) {
  return piecesAfter(moves).find((p) => p.square === square)?.type as MoveInfo['piece'];
}
