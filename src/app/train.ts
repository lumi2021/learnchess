/* Treino de aberturas: você joga os lances do seu lado e o tabuleiro responde pelo outro.
   Treinar uma abertura inclui as variantes dela: cada "linha" é um caminho completo em book.json.
   Enquanto S.train existe, a partida fica em pausa. */
import { getLang, loc, t } from '../i18n';
import { animate, clearPieces, clearSelection, resetBoard, setController, show } from './board-model';
import { storage } from './config';
import { createWorker, type EngineWorker } from './engine-client';
import { adopt, dueCount, grade, reviewOf } from './reviews';
import { isDue } from './srs';
import { sfx } from './sound';
import { S } from './state';
import { emit } from './store';
import type { Controller, TrainState } from './types';

export interface Opening {
  id: string; seq: string[]; name: Record<'pt' | 'en', string>;
  depth: number;          // quantas aberturas "mães" ele tem, para recuar na lista
  lines: string[][];      // linhas completas dentro dele
}

const strip = (s: string) => s.replace(/[+#]/g, '');
const starts = (seq: string[], prefix: string[]) => prefix.every((x, i) => seq[i] === x);
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let cache: Opening[] | null = null;
export function openings(): Opening[] {
  if (cache) return cache;
  const all = Chess.Book.LINES, used = new Set<string>();
  const leaves = all.filter((l) => !all.some((o) => o.seq.length > l.seq.length && starts(o.seq, l.seq)));
  const out: Opening[] = [];
  for (const l of all) {
    const parents = out.filter((o) => starts(l.seq, o.seq) && l.seq.length > o.seq.length);
    /* um nó que só estende a mãe (mesmo nome) não vira item: as linhas dele já estão nela */
    if (parents.some((o) => o.name.en === l.name.en)) continue;
    let id = slug(l.name.en);
    for (let n = 2; used.has(id); n++) id = slug(l.name.en) + '-' + n;
    used.add(id);
    out.push({ id, seq: l.seq, name: l.name, depth: parents.length, lines: leaves.filter((x) => starts(x.seq, l.seq)).map((x) => x.seq) });
  }
  return (cache = out);
}
export const findOpening = (id: string) => openings().find((o) => o.id === id);

/* linhas já feitas de memória, sem erro */
const mastered = new Set<string>(storage.get<string[]>('trainedLines', []));
export const masteredCount = (o: Opening) => o.lines.filter((l) => mastered.has(l.join(' '))).length;
const keyOf = (line: string[]) => 'line:' + line.join(' ');
adopt([...mastered].map((l) => 'line:' + l));
export const dueLines = (o: Opening) => dueCount(o.lines.map(keyOf));

let serial = 0;   // invalida respostas atrasadas quando o treino muda
let mode: TrainState['mode'] = 'explore';
const wasFlipped = { v: null as null | boolean };

const later = (ms: number, fn: () => void) => {
  const id = serial;
  setTimeout(() => { if (id === serial && S.train) { fn(); drawTrain(); emit(); } }, ms);
};

/* lance legal que corresponde ao SAN do livro */
const moveOf = (pos: ChessNS.Position, san: string) => pos.legalMoves().find((m) => strip(pos.san(m)) === san) ?? 0;
export const expected = (p: TrainState) => (p.done ? 0 : moveOf(p.pos, p.target[p.sans.length]));

export function drawTrain() {
  const p = S.train!;
  if (p.mode === 'explore') {
    show({
      board: new Int8Array(p.pos.board), from: p.last ? p.last & 63 : -1, to: p.last ? (p.last >> 6) & 63 : -1,
      check: p.pos.inCheck() ? p.pos.king[p.pos.turn] : -1, badge: null, marks: [],
      arrows: preview ? [{ from: preview & 63, to: (preview >> 6) & 63, kind: 'hint' }]
        : bookMoves(p).slice(0, 5).map((b) => ({ from: b.move & 63, to: (b.move >> 6) & 63, kind: 'hint' as const })),
    });
    return;
  }
  const m = p.busy || p.pos.turn !== p.side ? 0 : expected(p);
  const showArrow = m && (p.mode === 'learn' || p.help > 1);
  show({
    board: new Int8Array(p.pos.board), from: p.last ? p.last & 63 : -1, to: p.last ? (p.last >> 6) & 63 : -1,
    check: p.pos.inCheck() ? p.pos.king[p.pos.turn] : -1, badge: null,
    arrows: showArrow ? [{ from: m & 63, to: (m >> 6) & 63, kind: 'hint' }] : [],
    marks: m && p.help === 1 && !showArrow ? [{ sq: m & 63, kind: 'hintfrom' }] : [],
  });
}

const controller: Controller = {
  board: () => S.train!.pos.board,
  turn: () => S.train!.pos.turn,
  legal: () => S.train!.pos.legalMoves(),
  canPlay: () => !!S.train && !S.train.busy && !S.train.done && (S.train.mode === 'explore' || S.train.pos.turn === S.train.side),
  onMove: (m) => (S.train!.mode === 'explore' ? explorePlay(m) : tryMove(m)),
};

/* sorteia uma linha: revisões vencidas primeiro, depois as não dominadas, evitando repetir a atual */
function pickLine(o: Opening, current?: string) {
  const others = o.lines.filter((l) => l.join(' ') !== current);
  let pool = others.filter((l) => isDue(reviewOf(keyOf(l))));
  if (!pool.length) pool = others.filter((l) => !mastered.has(l.join(' ')));
  if (!pool.length) pool = others;
  if (!pool.length) pool = o.lines;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function openTrain(id: string, opts: { side?: number; line?: string[] } = {}) {
  const o = findOpening(id);
  if (!o) return;
  serial++;
  if (wasFlipped.v === null) wasFlipped.v = S.flipped;
  /* por padrão você joga o lado que fez o lance que dá nome à abertura */
  const side = opts.side ?? (S.train?.id === id ? S.train.side : (o.seq.length + 1) % 2);
  S.train = {
    id, side, mode, pos: Chess.Position.fromFen(Chess.START_FEN), sans: [], last: 0,
    target: opts.line ?? pickLine(o, S.train?.id === id ? S.train.target.join(' ') : undefined),
    done: false, busy: false, help: 0, mistakes: 0, message: null, moves: [], options: null,
  };
  S.flipped = side === 1; S.result = null; S.tab = 'opening';
  clearPieces(); resetBoard(); setController(controller);
  preview = 0;
  if (mode === 'explore') {   // começa já na posição da abertura, para abrir o leque dali
    const p = S.train;
    for (const san of opts.line ?? o.seq) {
      const m = moveOf(p.pos, san);
      if (!m) break;
      p.sans.push(p.pos.san(m)); p.pos.make(m); p.moves.push(m); p.last = m;
    }
    study();
  } else reply();
  drawTrain(); emit();
}

export function closeTrain(restore: () => void) {
  if (!S.train) return;
  dropTrain(true);
  restore();
}
export function dropTrain(restoreFlip = false) {
  serial++;
  if (restoreFlip && wasFlipped.v !== null) S.flipped = wasFlipped.v;
  wasFlipped.v = null; S.train = null;
}

export function setMode(next: TrainState['mode']) {
  const p = S.train;
  mode = next;
  if (!p) return;
  if (next === 'explore') { openTrain(p.id, { line: p.sans.length ? p.sans.map(strip) : undefined }); return; }
  /* sai do explorador treinando a abertura mais específica que está no tabuleiro */
  const played = p.sans.map(strip);
  const here = p.moves.length ? openings().filter((o) => starts(played, o.seq)).sort((a, b) => b.seq.length - a.seq.length)[0] : null;
  openTrain(here?.id ?? p.id, { line: here ? undefined : p.target.length ? p.target : undefined });
}
export function setSide(side: number) {
  const p = S.train;
  if (!p) return;
  if (p.mode !== 'explore') { openTrain(p.id, { side, line: p.target }); return; }
  p.side = side; S.flipped = side === 1; study(); drawTrain(); emit();
}
export const restart = () => { if (S.train) openTrain(S.train.id, { line: S.train.target }); };
export const nextLine = () => { if (S.train) openTrain(S.train.id); };

function play(p: TrainState, m: number) {
  const capture = (m >> 16) & Chess.CAP;
  animate(m, p.pos.turn);
  p.sans.push(p.pos.san(m));
  p.pos.make(m); p.last = m; p.help = 0;
  sfx(p.pos.inCheck() ? 'check' : capture ? 'capture' : 'move');
  if (p.sans.length >= p.target.length) finish(p);
}

function finish(p: TrainState) {
  p.done = true; p.busy = false;
  const clean = p.mode === 'practice' && !p.mistakes;
  if (clean) { mastered.add(p.target.join(' ')); storage.set('trainedLines', [...mastered]); grade(keyOf(p.target), true); }
  const learn = p.mode === 'learn', mistakes = p.mistakes;
  p.message = loc(() => (clean ? t().train.mastered : learn ? t().train.learned : t().train.finished(mistakes)));
  sfx('good');
}

/* a vez é do outro lado: responde com o lance da linha */
function reply() {
  const p = S.train!;
  if (p.done || p.pos.turn === p.side) return;
  p.busy = true;
  later(450, () => { const m = expected(p); p.busy = false; if (m) play(p, m); });
}

function tryMove(m: number) {
  const p = S.train!, o = findOpening(p.id)!;
  clearSelection(true);
  const played = [...p.sans.map(strip), strip(p.pos.san(m))];
  /* vale o lance da linha sorteada ou o de qualquer outra linha que continue desta posição */
  const line = starts(p.target, played) ? p.target : o.lines.find((l) => starts(l, played));
  if (line) {
    p.target = line; p.message = null;
    play(p, m);
    reply();
  } else {
    const san = p.pos.san(m);
    p.mistakes++; p.busy = true;
    if (p.mode === 'practice') grade(keyOf(p.target), false);
    p.message = loc(() => t().train.wrong(san));
    animate(m, p.pos.turn); p.pos.make(m);
    sfx('bad');
    later(800, () => { p.pos.unmake(); p.busy = false; if (p.mistakes > 1) p.help = 2; });
  }
  drawTrain(); emit();
}

/* primeiro a peça, depois o lance */
export function trainHint() {
  const p = S.train;
  if (!p || p.done || p.busy) return;
  p.help = Math.min(2, p.help + 1); p.mistakes++;
  if (p.mode === 'practice') grade(keyOf(p.target), false);
  drawTrain(); emit();
}

export const trainName = (p: TrainState) => Chess.Book.name(p.sans, getLang()) ?? '';

/* ---------- explorar ---------- */
export function exploreFromStart() {
  mode = 'explore';
  openTrain(openings()[0].id, { line: [] });
}
export interface BookMove { move: number; san: string; name: string; lines: number }
/* posição -> lances do livro que saem dela. Por posição (e não por sequência), para reconhecer transposições */
let index: Map<string, Map<string, { names: Opening['name'] | null; toward: Opening['name']; plies: number; lines: number }>> | null = null;
const at = (pos: ChessNS.Position) => pos.toFen().split(' ').slice(0, 3).join(' ');
function bookIndex() {
  if (index) return index;
  index = new Map();
  for (const l of Chess.Book.LINES) {
    const pos = Chess.Position.fromFen(Chess.START_FEN);
    for (const san of l.seq) {
      const m = moveOf(pos, san);
      if (!m) break;
      const key = at(pos);
      let next = index.get(key);
      if (!next) index.set(key, (next = new Map()));
      pos.make(m);
      const e = next.get(san) ?? { names: null, toward: l.name, plies: l.seq.length, lines: 0 };
      if (l.seq.length < e.plies) { e.toward = l.name; e.plies = l.seq.length; }
      e.lines++; next.set(san, e);
    }
  }
  /* o nome de cada continuação é o da abertura mais específica ao chegar nela */
  for (const l of Chess.Book.LINES) {
    const pos = Chess.Position.fromFen(Chess.START_FEN);
    let key = '', san = '';
    for (const s of l.seq) { const m = moveOf(pos, s); if (!m) break; key = at(pos); san = s; pos.make(m); }
    const e = index.get(key)?.get(san);
    if (e) e.names = l.name;
  }
  return index;
}
export function bookMoves(p: TrainState): BookMove[] {
  const next = bookIndex().get(at(p.pos));
  if (!next) return [];
  const lang = getLang();
  return [...next]
    .map(([san, e]) => ({ move: moveOf(p.pos, san), san, name: e.names?.[lang] ?? '→ ' + e.toward[lang], lines: e.lines }))
    .filter((b) => b.move)
    .sort((a, b) => b.lines - a.lines);
}

let worker: EngineWorker | null = null;
let preview = 0;
const seen = new Map<string, ChessNS.Option[]>();

/* pede ao motor as opções desta posição */
function study() {
  const p = S.train!, key = p.side + '|' + p.pos.toFen(), id = ++serial;
  p.options = seen.get(key) ?? null;
  worker?.cancel();
  if (p.options || p.pos.status().over) { p.options ??= []; return; }
  if (!worker) worker = createWorker();
  worker.run({ type: 'explore', startFen: Chess.START_FEN, moves: p.moves, side: p.side }).promise.then((res) => {
    if (!res || id !== serial || S.train !== p) return;
    seen.set(key, (p.options = res.options ?? []));
    emit();
  });
}

export function explorePlay(m: number) {
  const p = S.train!;
  if (p.mode !== 'explore' || !p.pos.legalMoves().includes(m)) return;
  clearSelection(true); preview = 0;
  animate(m, p.pos.turn);
  sfx((m >> 16) & Chess.CAP ? 'capture' : 'move');
  p.sans.push(p.pos.san(m)); p.pos.make(m); p.moves.push(m); p.last = m;
  study(); drawTrain(); emit();
}
export function exploreBack(all = false) {
  const p = S.train!;
  if (!p.moves.length) return;
  clearSelection(true); preview = 0;
  do { p.pos.unmake(); p.moves.pop(); p.sans.pop(); } while (all && p.moves.length);
  p.last = p.moves[p.moves.length - 1] ?? 0;
  study(); drawTrain(); emit();
}
/* acende no tabuleiro o lance que está sob o cursor */
export function explorePreview(m: number) {
  if (!S.train || S.train.mode !== 'explore' || preview === m) return;
  preview = m; drawTrain(); emit();
}
