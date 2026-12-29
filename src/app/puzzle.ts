/* Modo puzzles. Enquanto S.puzzle existe, o tabuleiro mostra o puzzle e a partida fica em pausa. */
import { HINT_STEPS, hintMarks, hintText } from './coach-text';
import { loc, t, type Text } from '../i18n';
import { animate, board, clearPieces, clearSelection, resetBoard, setController, show } from './board-model';
import { storage } from './config';
import { createWorker, type EngineWorker } from './engine-client';
import { bankOf } from './mistake-list';
import best from './best.json';
import data from './puzzles.json';
import { adopt, dueCount, grade, reviewOf } from './reviews';
import { isDue } from './srs';
import { openRead, readDrawing, stopRead } from './read';
import { sfx } from './sound';
import { dropTrain } from './train';
import { S } from './state';
import { emit } from './store';
import type { Arrow, Controller, Mark, PuzzleKind, PuzzleState } from './types';

interface Item { fen: string; n?: number; line?: string[]; score?: number; brilliant?: number }
const BANK = { ...data, best } as unknown as Record<Exclude<PuzzleKind, 'read' | 'mine' | 'games' | 'themes'>, Item[]>;
export const SEQUENCE = 3;   // nos modos de melhor lance, quantos lances seus se procura em cada posição
const inSequence = (k: PuzzleKind) => k === 'best' || k === 'games' || k === 'themes';

export const GROUPS: { id: 'mine' | 'reading' | 'bestMove' | 'tactics'; kinds: PuzzleKind[] }[] = [
  { id: 'mine', kinds: ['mine', 'themes'] },
  { id: 'bestMove', kinds: ['games', 'best'] },
  { id: 'reading', kinds: ['read'] },
  { id: 'tactics', kinds: ['mate', 'capture', 'fork', 'brilliant'] },
];
export const count = (k: PuzzleKind) => (k === 'read' ? 0 : bankOf(k)?.list().length ?? BANK[k as keyof typeof BANK].length);

const solved: Record<string, number[]> = storage.get('puzzlesSolved', {});
export const solvedCount = (k: PuzzleKind) => (solved[k] || []).filter((i) => i < count(k)).length;

const keyOf = (kind: PuzzleKind, i: number) => 'puzzle:' + kind + ':' + i;
adopt(Object.entries(solved).flatMap(([k, list]) => list.map((i) => keyOf(k as PuzzleKind, i))));
export const dueIn = (k: PuzzleKind) => dueCount(Array.from({ length: count(k) }, (_, i) => keyOf(k, i)));

/* agenda: errar conta na hora (mesmo que você pule); acertar conta no fim */
function gradePuzzle(p: PuzzleState, ok: boolean) {
  const own = bankOf(p.kind);
  if (own) own.grade(p.id!, ok);
  else grade(keyOf(p.kind, p.index), ok);
}
function fail(p: PuzzleState) { p.failed = true; gradePuzzle(p, false); }

let serial = 0;   // invalida respostas atrasadas quando o puzzle muda
export const currentSerial = () => serial;

const later = (ms: number, fn: () => void) => {
  const id = serial;
  setTimeout(() => { if (id === serial && S.puzzle) { fn(); drawPuzzle(); emit(); } }, ms);
};

const wasFlipped = { v: null as null | boolean };

/* ---------- desenho ---------- */
function drawing(p: PuzzleState) {
  if (p.read) return readDrawing(p);
  return { marks: p.help, arrows: p.arrows };
}

export function drawPuzzle() {
  const p = S.puzzle!;
  const { pos, last } = p;
  show({
    board: new Int8Array(pos.board), from: last ? last & 63 : -1, to: last ? (last >> 6) & 63 : -1,
    // na leitura, o destaque de xeque entregaria a resposta
    check: !p.read && pos.inCheck() ? pos.king[pos.turn] : -1, badge: p.badge, ...drawing(p),
  });
}

export const moveController: Controller = {
  board: () => S.puzzle!.pos.board,
  turn: () => S.puzzle!.pos.turn,
  legal: () => S.puzzle!.pos.legalMoves(),
  canPlay: () => S.puzzle?.status === 'solving' && !S.puzzle.busy,
  onMove: tryMove,
};

/* ---------- abrir, avançar, sair ---------- */
export function openPuzzle(kind: PuzzleKind, index?: number, id?: string) {
  if (kind === 'read') { openRead(); return; }
  if (!count(kind)) return;
  if (bankOf(kind)) { openOwn(kind, id); return; }
  if (index === undefined) {
    const all = BANK[kind as keyof typeof BANK].map((_, i) => i);
    const current = S.puzzle?.kind === kind ? S.puzzle.index : -1;
    /* primeiro as revisões vencidas, depois os inéditos, depois o resto */
    const others = all.filter((i) => i !== current);
    let pool = others.filter((i) => isDue(reviewOf(keyOf(kind, i))));
    if (!pool.length) pool = others.filter((i) => !reviewOf(keyOf(kind, i)));
    if (!pool.length) pool = others;
    index = pool.length ? pool[Math.floor(Math.random() * pool.length)] : 0;
  }
  const item = BANK[kind as keyof typeof BANK][index];
  enterPuzzle({ kind, index, pos: Chess.Position.fromFen(item.fen), line: item.line || [], mateIn: item.n || 0 });
}

function openOwn(kind: PuzzleKind, id?: string) {
  const own = bankOf(kind)!, m = (id && own.find(id)) || own.next(S.puzzle?.id);
  if (!m) return;
  enterPuzzle({ kind, id: m.id, pos: Chess.Position.fromFen(m.fen), line: m.line });
}

/* tira a posição atual do banco das suas partidas e passa para a próxima (ou volta à lista) */
export function forget(restore: () => void) {
  const id = S.puzzle?.id;
  if (!id) return;
  const kind = S.puzzle!.kind, own = bankOf(kind)!;
  own.remove(id);
  if (own.list().length) openPuzzle(kind); else closePuzzle(restore);
  emit();
}

/* monta o estado comum e toma conta do tabuleiro */
export function enterPuzzle(init: Pick<PuzzleState, 'kind' | 'pos'> & Partial<PuzzleState>) {
  serial++; stopRead(); dropTrain(true);
  if (wasFlipped.v === null) wasFlipped.v = S.flipped;
  S.puzzle = {
    index: 0, side: init.pos.turn, items: null, marks: [], from: -1, line: [], mateIn: 0, step: 0,
    status: 'solving', message: null, hint: 0, help: [], last: 0, badge: null, busy: false, failed: false, read: null, arrows: [], ...init,
  };
  S.flipped = !init.read && init.pos.turn === 1; S.result = null; S.tab = 'puzzle';
  clearPieces(); resetBoard(); setController(moveController);
  drawPuzzle(); emit();
}

/* volta à lista de categorias sem sair da aba; devolve o tabuleiro à partida */
export function closePuzzle(restore: () => void) {
  if (!S.puzzle) return;
  serial++; stopRead();
  S.puzzle = null;
  if (wasFlipped.v !== null) S.flipped = wasFlipped.v;
  wasFlipped.v = null;
  restore();
}

/* partida nova por cima de um puzzle: só descarta o puzzle (o jogo monta o próprio tabuleiro) */
export function dropPuzzle() { serial++; stopRead(); S.puzzle = null; wasFlipped.v = null; }

/* ---------- resolução ---------- */
function markSolved(p: PuzzleState) {
  if (p.failed) return;   // só conta quem acertou sem ver a solução
  gradePuzzle(p, true);
  if (bankOf(p.kind)) return;
  const list = (solved[p.kind] ||= []);
  if (!list.includes(p.index)) { list.push(p.index); storage.set('puzzlesSolved', solved); }
}
function finish(p: PuzzleState, message: Text) {
  p.status = 'done'; p.message = message; p.busy = false;
  markSolved(p);
  sfx('good');
}

export function play(p: PuzzleState, m: number) {
  const color = p.pos.turn, capture = (m >> 16) & Chess.CAP;
  animate(m, color);
  p.pos.make(m); p.last = m; p.hint = 0; p.help = []; p.arrows = [];
  sfx(p.pos.inCheck() ? 'check' : capture ? 'capture' : 'move');
}

const sanMove = (p: PuzzleState, san: string) => p.pos.legalMoves().find((m) => p.pos.san(m) === san) ?? 0;

/* a linha em SAN do puzzle convertida em lances */
function lineMoves(p: PuzzleState) {
  const pos = Chess.Position.fromFen(p.pos.toFen()), out: number[] = [];
  for (const san of p.line) {
    const m = pos.legalMoves().find((x) => pos.san(x) === san);
    if (!m) break;
    pos.make(m); out.push(m);
  }
  return out;
}

/* o lance resolve o passo atual? */
function isRight(p: PuzzleState, m: number) {
  if (p.kind === 'mate') return Chess.Puzzle.mateMoves(p.pos, p.mateIn - p.step).includes(m);
  if (p.kind === 'fork') return !!Chess.Puzzle.forkLine(p.pos, m);   // qualquer garfo que se consuma vale
  return p.pos.san(m) === p.line[0];
}

/* setas da peça do garfo até tudo o que ela passa a atacar (calcular antes de jogar o lance) */
function forkArrows(p: PuzzleState, m: number): Arrow[] {
  if (p.kind !== 'fork') return [];
  const from = (m >> 6) & 63;
  return Chess.Puzzle.forkTargets(p.pos, m).map((to) => ({ from, to, kind: 'threat' as const }));
}

/* a continuação do garfo que foi jogado (pode não ser o do banco) */
function forkSans(p: PuzzleState, m: number) {
  const line = Chess.Puzzle.forkLine(p.pos, m);
  if (!line) return p.line;
  const pos = Chess.Position.fromFen(p.pos.toFen());
  return line.map((x) => { const san = pos.san(x); pos.make(x); return san; });
}

/* depois do acerto, mostra como a linha continua; "wait" dá tempo de ver as setas do garfo */
function showRest(p: PuzzleState, i: number, wait = p.kind === 'fork' ? FORK_STEP : 800) {
  const m = i < p.line.length ? sanMove(p, p.line[i]) : 0;
  if (!m) return;
  later(wait, () => { p.badge = null; play(p, m); showRest(p, i + 1); });
}

const FORK_PAUSE = 700, FORK_STEP = 350;   // ms: setas na tela, e entre os lances seguintes

function reject(p: PuzzleState, m: number, san: string) {
  fail(p); p.busy = true;
  p.message = loc(() => t().puzzle.notIt(san));
  p.badge = { sq: (m >> 6) & 63, cls: 'mistake' };
  drawPuzzle(); emit();
  later(900, () => { p.pos.unmake(); p.last = 0; p.badge = null; p.busy = false; });
}

let checker: EngineWorker | null = null;
const GOOD_ENOUGH = 0.05;   // perda máxima de chance de vitória, como no "tentar de novo"

/* "Meus erros": outro lance bom também vale, então quem decide é o motor */
function tryMistake(p: PuzzleState, m: number) {
  const item = bankOf(p.kind)!.find(p.id!)!, fen = p.pos.toFen(), san = p.pos.san(m), id = serial;
  const exact = san === item.line[0];
  play(p, m);
  const accept = () => {
    p.badge = { sq: (m >> 6) & 63, cls: 'best' };
    const rest = exact ? p.line.slice(1).join(' ') : '';
    finish(p, loc(() => (exact ? t().puzzle.solved(san, rest) : t().puzzle.alsoGood(san, item.line[0]))));
    if (exact) showRest(p, 1);
    drawPuzzle(); emit();
  };
  if (exact) { accept(); return; }
  if (san === item.played) { reject(p, m, san); return; }
  p.busy = true; p.message = loc(() => t().puzzle.checking(san));
  drawPuzzle(); emit();
  checker?.cancel();
  checker ||= createWorker();
  checker.run({ type: 'analyze', startFen: fen, moves: [m], depth: 9, timeMs: 1600 }).promise.then((res) => {
    if (id !== serial || S.puzzle !== p) return;
    const J = Chess.Judge;
    if (res && (J.winPct(item.score) - J.winPct(-res.score)) / 100 <= GOOD_ENOUGH) { p.busy = false; accept(); }
    else reject(p, m, san);
  });
}

/* ---------- melhor lance, em sequência ---------- */
const DEPTH = { depth: 10, timeMs: 1500 };
/* a chance de vitória que sobra para quem joga o lance m, segundo a engine (null = foi cancelada) */
async function worth(worker: EngineWorker, pos: ChessNS.Position, m: number) {
  const after = Chess.Position.fromFen(pos.toFen());
  after.make(m);
  const end = after.status();
  if (end.over) return end.type === 'checkmate' ? 100 : 50;
  const res = await worker.run({ type: 'analyze', startFen: pos.toFen(), moves: [m], ...DEPTH }).promise;
  return res ? Chess.Judge.winPct(-res.score) : null;
}

/* o lance vale se for o melhor, o ótimo/brilhante que você jogou na partida, ou tão bom quanto o melhor */
function tryBest(p: PuzzleState, m: number) {
  const san = p.pos.san(m), id = serial, best = sanMove(p, p.line[0]);
  const played = p.step === 0 && p.id ? bankOf(p.kind)!.find(p.id)?.accept : undefined;
  if (m === best || played?.includes(san)) { advance(p, m, san); return; }
  p.busy = true; p.message = loc(() => t().puzzle.checking(san));
  play(p, m); p.pos.unmake();
  drawPuzzle(); emit();
  checker?.cancel();
  checker = createWorker();
  const worker = checker, pos = Chess.Position.fromFen(p.pos.toFen());
  (async () => {
    const mine = await worth(worker, pos, m), top = best ? await worth(worker, pos, best) : null;
    if (id !== serial || S.puzzle !== p || mine === null) return;
    p.busy = false;
    if (top !== null && (top - mine) / 100 <= GOOD_ENOUGH) advance(p, m, san);
    else { play(p, m); reject(p, m, san); }
  })();
}

/* acertou: mostra o selo, o adversário responde e a busca pelo melhor lance continua */
function advance(p: PuzzleState, m: number, san: string) {
  const bank = p.step === 0 && !p.id ? BANK.best[p.index] : null;
  const item = p.step === 0 && p.id ? bankOf(p.kind)!.find(p.id) : null;
  const sacrifice = Chess.Explain.sacrifice(p.pos, m) >= 100 || item?.cls === 'brilliant';
  const great = !!bank || item?.cls === 'great';
  const followed = m === sanMove(p, p.line[0]), id = serial;
  play(p, m);
  p.badge = { sq: (m >> 6) & 63, cls: sacrifice ? 'brilliant' : great ? 'great' : 'best' };
  p.step++;
  if (p.step >= SEQUENCE || !p.pos.legalMoves().length) { complete(p); return; }
  p.busy = true; p.message = loc(() => t().puzzle.keepGoing(san));
  drawPuzzle(); emit();
  const analyze = () => {
    checker ||= createWorker();
    return checker.run({ type: 'analyze', startFen: p.pos.toFen(), moves: [], ...DEPTH }).promise;
  };
  const pause = new Promise((done) => setTimeout(done, 700));
  (async () => {
    /* seguindo a linha conhecida, a resposta e o próximo lance já estão nela */
    let rest = followed ? p.line.slice(1) : [];
    let reply = rest[0] ? sanMove(p, rest[0]) : 0;
    await pause;
    if (id !== serial || S.puzzle !== p) return;
    if (!reply) {
      const res = await analyze();
      if (id !== serial || S.puzzle !== p) return;
      reply = res?.best || res?.pv?.[0] || 0;
      rest = [];
    }
    if (!reply) { complete(p); return; }
    p.badge = null; play(p, reply);
    drawPuzzle(); emit();
    let line = rest.slice(1);
    if (!line.length || !sanMove(p, line[0])) {
      const res = p.pos.legalMoves().length ? await analyze() : null;
      if (id !== serial || S.puzzle !== p) return;
      const pos = Chess.Position.fromFen(p.pos.toFen());
      line = [];
      for (const x of res?.pv?.length ? res.pv.slice(0, 5) : res?.best ? [res.best] : []) {
        if (!pos.legalMoves().includes(x)) break;
        line.push(pos.san(x)); pos.make(x);
      }
    }
    if (!line.length) { complete(p); return; }
    p.line = line; p.busy = false;
    drawPuzzle(); emit();
  })();
}

function complete(p: PuzzleState) {
  const n = p.step;
  finish(p, loc(() => t().puzzle.sequenceDone(n)));
  drawPuzzle(); emit();
}

function tryMove(m: number) {
  const p = S.puzzle!;
  clearSelection(true);
  if (p.kind === 'mine') { tryMistake(p, m); return; }
  if (inSequence(p.kind)) { tryBest(p, m); return; }
  const right = isRight(p, m), san = p.pos.san(m), fork = right ? forkArrows(p, m) : [];
  if (right && p.kind === 'fork') p.line = forkSans(p, m);
  play(p, m);
  p.arrows = fork;
  if (!right) { reject(p, m, san); return; }
  p.badge = { sq: (m >> 6) & 63, cls: p.kind === 'brilliant' ? 'brilliant' : 'best' };
  if (p.kind === 'mate' && p.pos.legalMoves().length) {
    p.step++; p.busy = true;
    p.message = loc(() => t().puzzle.goOn(san));
    later(700, () => { p.badge = null; play(p, Chess.Puzzle.bestDefense(p.pos, p.mateIn - p.step)); p.busy = false; });
  } else if (p.kind === 'mate') finish(p, loc(() => t().puzzle.mated));
  else {
    const rest = p.line.slice(1).join(' ');
    finish(p, loc(() => t().puzzle.solved(san, rest)));
    showRest(p, 1, fork.length ? FORK_PAUSE : undefined);
  }
  drawPuzzle(); emit();
}

export function hint() {
  const p = S.puzzle!;
  if (p.read || p.status !== 'solving' || p.busy) return;
  const m = p.kind === 'mate' ? Chess.Puzzle.mateMoves(p.pos, p.mateIn - p.step)[0] : sanMove(p, p.line[0]);
  if (!m) return;
  // no mate o número de lances é conhecido; nos demais, a linha do puzzle dá o tema
  const h = Chess.hint(p.pos, m, p.kind === 'mate' ? [m] : lineMoves(p), p.kind === 'mate' ? Chess.MATE - 2 * (p.mateIn - p.step) + 1 : 0);
  const step = p.hint = Math.min(p.hint + 1, HINT_STEPS);
  fail(p); p.help = hintMarks(h, step);
  p.message = loc(() => hintText(h, step) + (step < HINT_STEPS ? ' ' + t().tips.more : ''));
  drawPuzzle(); emit();
}

export function reveal() {
  const p = S.puzzle!;
  if (p.read || p.status !== 'solving' || p.busy) return;
  p.badge = null; clearSelection(true); board.promo = null;
  {
    const m = p.kind === 'mate' ? Chess.Puzzle.mateMoves(p.pos, p.mateIn - p.step)[0] : sanMove(p, p.line[0]);
    if (!m) return;
    fail(p);
    p.status = 'done';
    const san = p.pos.san(m);
    const line = p.kind === 'mate' ? san : p.line.join(' ');
    p.message = loc(() => t().puzzle.solution(line));
    const fork = forkArrows(p, m);
    play(p, m);
    p.arrows = fork;
    if (p.kind === 'mate') {
      if (p.pos.legalMoves().length) {
        later(700, () => {
          play(p, Chess.Puzzle.bestDefense(p.pos, p.mateIn - p.step - 1));
          later(700, () => { const last = Chess.Puzzle.mateMoves(p.pos, 1)[0]; if (last) play(p, last); });
        });
      }
    } else showRest(p, 1, fork.length ? FORK_PAUSE : undefined);
  }
  drawPuzzle(); emit();
}
