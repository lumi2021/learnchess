/* O que o bot diz e a cara que faz. As falas ficam em src/bots/. */
import { getBot, type Ctx, type Mood } from '../bots';
import { holdTime, type InARow, type Line } from '../bots/cues';
import { pick } from '../bots/pick';
import { isMatch, type Facts, type Match, type PieceName } from '../bots/match';
import { dress } from '../bots/persona';
import type { Phased, Piece } from '../bots/types';
import type { Lang, Text } from '../i18n';
import { storage } from './config';
import { liveEnabled, settledScore } from './live';
import { S } from './state';
import { emit } from './store';
import type { MoveClass, Ply } from './types';

/* a cara que acompanha cada momento (o caminho na árvore de falas) */
const MOOD: Record<string, Mood> = {
  start: 'happy', opening: 'happy', thinking: 'thinking', 'thinking.winning': 'happy', 'thinking.losing': 'sad', 'thinking.desperate': 'sad',
  idle: 'neutral', 'me.default': 'neutral', 'me.capture': 'smug', 'me.check': 'smug', 'me.promotion': 'happy', 'me.fork': 'smug', 'me.pin': 'smug',
  'me.sacrifice': 'smug', 'me.badFork': 'sad', 'me.badCheck': 'sad', 'you.badFork': 'smug', 'you.badCheck': 'smug', 'me.trap': 'smug', 'me.brilliant': 'happy', 'me.mistake': 'sad', 'you.capture': 'sad', 'you.check': 'surprised',
  'you.promotion': 'surprised', 'you.fork': 'surprised', 'you.pin': 'sad', 'you.sacrifice': 'surprised', 'you.trap': 'happy',
  'you.unexpected': 'surprised', 'you.brilliant': 'surprised', 'you.great': 'surprised', 'you.blunder': 'smug', 'both.castle': 'neutral',
  'both.trade': 'neutral', 'both.enPassant': 'happy', 'end.win': 'happy', 'end.lose': 'sad', 'end.draw': 'neutral',
};
const PIECES: Piece[] = ['pawn', 'pawn', 'knight', 'bishop', 'rook', 'queen'];
/* {a}, {de}, {por} em cada língua, na ordem P N B R Q */
const PIECE: Record<Lang, Record<'a' | 'de' | 'por', string[]>> = {
  pt: {
    a: ['', 'o peão', 'o cavalo', 'o bispo', 'a torre', 'a dama'], de: ['', 'do peão', 'do cavalo', 'do bispo', 'da torre', 'da dama'],
    por: ['', 'pelo peão', 'pelo cavalo', 'pelo bispo', 'pela torre', 'pela dama'],
  },
  en: {
    a: ['', 'the pawn', 'the knight', 'the bishop', 'the rook', 'the queen'], de: ['', 'of the pawn', 'of the knight', 'of the bishop', 'of the rook', 'of the queen'],
    por: ['', 'for the pawn', 'for the knight', 'for the bishop', 'for the rook', 'for the queen'],
  },
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
interface Fill { piece?: number; n?: number }
const fill = (s: string, lang: Lang, { piece = 1, n = 2 }: Fill) => s
  .replace(/\{(a|A|de|por)\}/g, (_, k: string) => (k === 'A' ? cap(PIECE[lang].a[piece]) : PIECE[lang][k as 'a' | 'de' | 'por'][piece]))
  .replace('{opening}', Chess.Book.name(sans(), lang) ?? '')
  .replace('{move}', [...S.plies].reverse().find((p) => p.color !== S.human)?.san ?? '')
  .replace('{n}', String(n))
  .replace('{check_in}', '2');
const sans = () => S.plies.map((p) => p.san.replace(/[+#]/g, ''));

/* sorteio sem repetir: cada bot lembra o que disse (entre partidas e entre momentos diferentes) e só
   volta a uma fala depois de usar as outras, começando pela dita há mais tempo */
const history = storage.get<Record<string, string[]>>('botHistory', {});
const RECENT = 8;   // o que está entre as últimas falas não volta: melhor ficar quieto
const textOf = (line: Line) => (typeof line === 'string' ? line : line.lines[0]);
/* skip = pode ficar sem falar; sem isso sempre devolve um índice */
function draw(bot: string, list: Line[], skip = false) {
  const said = history[bot] ?? [];
  const age = list.map((l) => said.lastIndexOf(textOf(l)));
  const fresh = age.flatMap((at, i) => (at < 0 ? [i] : []));
  const oldest = Math.min(...age);
  if (skip && !fresh.length && oldest >= said.length - RECENT) return -1;
  const i = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : age.indexOf(oldest);
  const text = textOf(list[i]);
  history[bot] = [...said.filter((t) => t !== text), text].slice(-400);
  storage.set('botHistory', history);
  return i;
}

/* o bot com a cara e as falas da persona ativa */
export const dressed = () => dress(getBot(S.botId), S.persona);

/* sua chance de vitória: pela análise (mais precisa) ou, sem ela, pela conta que o bot fez para jogar */
function winChance() {
  const n = S.plies.length;
  for (let k = n; k >= Math.max(0, n - 1); k--) {
    const white = liveEnabled() ? settledScore(k) : null;
    if (white !== null) return Chess.Judge.winPct(S.human === 0 ? white : -white);
  }
  return expected && expected.plies >= n - 1 && expected.plies <= n ? 100 - Chess.Judge.winPct(expected.score) : null;
}

/* depois de trocar, a persona fica pelo menos este tempo (meios-lances) */
const PERSONA_PLIES = 8;
let switchedAt = 0;
/* reavalia qual persona vale; true = trocou agora */
export function updatePersona() {
  const bot = getBot(S.botId);
  if (S.mode !== 'ai' || !bot.persona) return false;
  const next = bot.persona(context(), S.persona);
  if (next === S.persona) return false;
  const since = S.plies.length - switchedAt;
  if (switchedAt && since >= 0 && since < PERSONA_PLIES) return false;   // acabou de trocar (desfazer o lance libera)
  switchedAt = S.plies.length;
  stopChain(); finale = null;   // uma sequência do outro lado não continua neste
  S.persona = next;
  emit();
  return true;
}
/* troca e, se ninguém tiver nada mais urgente a dizer, se apresenta */
export function refreshPersona() { if (updatePersona() && !S.over) bubble('enter'); }

const sideOf = (color: number) => (color === S.human ? 'you' : 'me');
export function context(): Ctx {
  const found = Chess.Book.find(sans());
  const me = S.human ^ 1;
  let material = 0, pieces = 0;
  for (const p of S.pos.board) {
    if (!p) continue;
    const t = p & 7;
    if (t !== Chess.K) material += (p >> 3 === me ? 1 : -1) * Chess.VALUE[t];
    if (t !== Chess.K && t !== Chess.P) pieces++;
  }
  return {
    winChance: winChance(),
    plies: S.plies.length, material, pieces, inCheck: S.pos.inCheck(), clock: S.tc.base ? S.clocks[me] : 0,
    checksGiven: S.plies.filter((p) => p.color === me && /[+#]/.test(p.san)).length,
    opening: found?.name.pt ?? null, openingKind: found?.kind ?? null, openingBy: found ? sideOf(found.by) : null,
  };
}

let timers: ReturnType<typeof setTimeout>[] = [];
const stopTimers = () => { timers.forEach(clearTimeout); timers = []; stopChain(); };
const later = (ms: number, fn: () => void, list = timers) => {
  const game = S.gameId, plies = S.plies.length;
  list.push(setTimeout(() => { if (S.gameId === game && S.plies.length === plies && !S.over && S.mode === 'ai') fn(); }, ms));
};

/* ---------- falas em sequência (inARow) ---------- */
let chain: ReturnType<typeof setTimeout>[] = [];
let holdUntil = 0;                                        // o bot só move depois disto
let finale: { text: Record<Lang, string>; mood: Mood } | null = null;   // linha que sai junto com o lance
const played = new Set<string>();                          // as sequências com final saem uma vez por partida
const stopChain = () => { chain.forEach(clearTimeout); chain = []; holdUntil = 0; };
/* quanto o bot ainda precisa esperar antes de mover, em ms */
export const holdLeft = () => (chain.length ? Math.max(0, holdUntil - performance.now()) : 0);

/* ordem das linhas "em ordem": lembrada entre partidas */
const next = storage.get<Record<string, number>>('botNext', {});

/* a fala que sai de cena continua visível por um tempo */
const PREVIOUS_MS = 20000;
let prevTimer: ReturnType<typeof setTimeout> | undefined;
function setPrevious(text: Text | null) {
  clearTimeout(prevTimer);
  S.prevChat = text;
  if (text) prevTimer = setTimeout(() => { S.prevChat = null; emit(); }, PREVIOUS_MS);
}
function retire(next?: Text) {
  const old = S.chat?.text;
  if (old && old.pt !== next?.pt) setPrevious(old);
}

/* quanto uma fala precisa ficar na tela para dar para ler, em ms */
export const readTime = (text: string) => Math.min(4500, Math.max(1800, 600 + text.length * 50));

/* Três tipos de fala: a reação a um acontecimento (lance, veredito) passa na frente; o aviso espera a
   reação ser lida; a conversa fiada (pensando, esperando, abertura) espera a sua vez. Fala que ficou
   velha, porque o tabuleiro andou, não sai */
type Kind = 'event' | 'advice' | 'talk';
interface Pending { text: Record<Lang, string>; mood: Mood; kind: Kind; n: number; game: number }
const REACT_MS = 1200;   // o mínimo que a fala anterior fica antes de uma reação tomar o lugar
let queue: Pending[] = [];
let queued: ReturnType<typeof setTimeout> | undefined;
let shown: Kind = 'talk';
const unqueue = () => { clearTimeout(queued); queued = undefined; queue = []; };

function display({ text, mood, kind, n }: Pending) {
  retire(text);
  S.chat = { text, mood, n };
  shown = kind;
  spokeAt = performance.now();
  emit();
}
const stale = (p: Pending) => {
  const moved = S.plies.length - p.n;
  return p.game !== S.gameId || S.mode !== 'ai' || moved < 0 || moved > (p.kind === 'event' ? 1 : 0);
};
/* quanto falta para a fala atual poder sair */
function waitFor(kind: Kind) {
  if (!S.chat?.text) return 0;
  const read = readTime(S.chat.text.pt);
  const min = kind !== 'event' ? read : shown === 'talk' ? 0 : REACT_MS;
  return spokeAt + min - performance.now();
}
function pump() {
  clearTimeout(queued); queued = undefined;
  while (queue.length) {
    if (stale(queue[0])) { queue.shift(); continue; }
    const left = waitFor(queue[0].kind);
    if (left > 0) { queued = setTimeout(pump, left); return; }
    display(queue.shift()!);
  }
}

/* now = não espera (sequências têm o próprio ritmo; o fim de jogo não pode se perder) */
function show(text: Record<Lang, string>, mood: Mood, kind: Kind = 'talk', now = false) {
  const item: Pending = { text, mood, kind, n: S.plies.length, game: S.gameId };
  if (now) { unqueue(); display(item); return; }
  if (kind === 'event') queue = [item];
  else queue = [...queue.filter((p) => p.kind !== kind && p.kind !== 'talk'), item];
  pump();
}
const both = (pt: string, en: string, v: Fill) => ({ pt: fill(pt, 'pt', v), en: fill(en, 'en', v) });

/* mostra uma linha da lista (texto, "em ordem" ou "em sequência"); false = não deu para usar esta */
function play(botId: string, pt: Line, en: Line, mood: Mood, v: Fill, kind: Kind = 'talk', now = false): boolean {
  if (typeof pt === 'string') { show(both(pt, typeof en === 'string' ? en : pt, v), mood, kind, now); return true; }
  const english = typeof en === 'string' || en.kind !== pt.kind ? pt.lines : en.lines;
  const key = botId + ':' + pt.lines[0];
  if (pt.kind === 'inOrder') {
    const i = (next[key] ?? 0) % pt.lines.length;
    next[key] = i + 1;
    storage.set('botNext', next);
    show(both(pt.lines[i], english[i % english.length], v), mood, kind, now);
    return true;
  }
  return playRow(key, pt, english, mood, v);
}

function playRow(key: string, row: InARow, english: string[], mood: Mood, v: Fill): boolean {
  const count = row.lines.length - (row.lastOnMove ? 1 : 0);
  if (count < 1) return false;
  let total = 0;
  const times = row.lines.slice(0, count).map((l) => { const at = total; total += holdTime(l, row.msPerChar); return at; });
  if (row.lastOnMove) {
    /* só faz sentido com o bot pensando, e não pode custar o relógio dele */
    if (!S.thinking || played.has(key) || (S.tc.base && S.clocks[S.pos.turn] < total * 3)) return false;
    played.add(key);
  }
  stopChain();
  times.forEach((at, i) => {
    const say = () => show(both(row.lines[i], english[i % english.length], v), mood, 'talk', true);
    if (i) later(at, say, chain); else say();
  });
  if (row.lastOnMove) {
    holdUntil = performance.now() + total;
    const last = row.lines.length - 1;
    finale = { get text() { return both(row.lines[last], english[english.length - 1], v); }, mood: 'smug' };
    later(total, stopChain, chain);
  }
  return true;
}

interface Said extends Fill { cases?: string[]; facts?: Partial<Facts> }
/* o que os padrões das falas podem testar (ver bots/match.ts) */
function factsOf(ctx: Ctx, extra: Partial<Facts>): Partial<Facts> {
  const clock = (color: number) => (S.tc.base ? S.clocks[color] : Infinity);   // sem relógio não é "pouco tempo"
  const mate = mateSide();
  return {
    check: false, targets: [], ...ctx, clock: clock(S.human ^ 1), botClock: clock(S.human ^ 1), playerClock: clock(S.human),
    moveTime, line: sans().join(' '), ...boardFacts(ctx.material), ...(mate ? { mating: mate } : {}), ...extra,
  };
}
/* material e peças soltas, para as falas só dizerem o que é verdade agora */
function boardFacts(material: number): Partial<Facts> {
  const mine = Chess.Advice.loose(S.pos, S.human ^ 1), yours = Chess.Advice.loose(S.pos, S.human);
  const trading = !!S.plies[S.plies.length - 1]?.cap;   // a retomada ainda pode vir
  return {
    ...(trading ? {} : { balance: material >= 100 ? 'ahead' : material <= -100 ? 'behind' : 'even' }),
    botLoose: mine.length, playerLoose: yours.length, royalDiagonal: royalDiagonal(),
    botHas: piecesOf(S.human ^ 1), playerHas: piecesOf(S.human),
    botLoosePiece: mine[0] && PIECES[mine[0].piece], playerLoosePiece: yours[0] && PIECES[yours[0].piece],
  };
}
const piecesOf = (color: number) => ([Chess.N, Chess.B, Chess.R, Chess.Q] as number[]).filter((t) => S.pos.board.includes(t | (color << 3))).map((t) => PIECES[t]);
function royalDiagonal() {
  const at = (t: number) => S.pos.board.indexOf(t | (S.human << 3));
  const k = at(Chess.K), q = at(Chess.Q);
  return k >= 0 && q >= 0 && Math.abs((k & 7) - (q & 7)) === Math.abs((k >> 3) - (q >> 3));
}
/* a engine já vê mate? de quem */
function mateSide(): 'bot' | 'player' | null {
  const n = S.plies.length, near = (score: number) => Math.abs(score) > Chess.MATE - 200;
  const white = liveEnabled() ? settledScore(n) : null;
  if (white !== null && near(white)) return (white > 0) === (S.human === 0) ? 'player' : 'bot';
  if (expected && expected.plies >= n - 2 && near(expected.score)) return expected.score > 0 ? 'bot' : 'player';
  return null;
}
let moveTime = 0, movedAt = 0;

/* a fala de um aviso ou explicação de plano, nas duas línguas (com os marcadores ainda por preencher) */
export function adviceLine(moment: string, facts: Partial<Facts>): Record<Lang, string> | null {
  const { lines } = dressed(), known = factsOf(context(), facts);
  const pt = pick(lines.pt, moment, [], known), en = pick(lines.en, moment, [], known);
  if (!pt || !en) return null;
  const i = draw(S.botId, pt.list), line = pt.list[i], other = en.list[i % en.list.length];
  return typeof line === 'string' && typeof other === 'string' ? { pt: line, en: other } : null;
}
/* fala sobre um momento; devolve false se o bot não tinha o que dizer */
export function bubble(moment: string, { cases = [], facts, ...v }: Said = {}): boolean {
  if (S.mode !== 'ai') return false;
  if (holdLeft() > 0 && !moment.startsWith('end')) return false;   // não interrompe uma sequência que segura o lance
  const bot = getBot(S.botId);
  const moodOf = (path: string): Mood => {
    if (moment === 'you.capture' && bot.profile.tilt > .6) return 'angry';
    const parts = path.split('.');
    while (parts.length && !MOOD[parts.join('.')]) parts.pop();
    return MOOD[parts.join('.')] ?? 'neutral';
  };
  const ctx = context(), own = bot.hooks?.say?.(moment, ctx);
  if (own === null) return false;
  const end = moment.startsWith('end');
  const kind: Kind = /^(me\.(?!default)|you\.|both\.|end\.|enter)/.test(moment) ? 'event' : 'talk';
  if (own) { stopChain(); show(own, moodOf(moment), kind, end); return true; }
  const { lines } = dressed();
  const known = factsOf(ctx, facts ?? {});
  const pt = pick(lines.pt, moment, [...cases], known), en = pick(lines.en, moment, [...cases], known);
  if (!pt || !en) return false;
  const i = draw(bot.id, pt.list, !end && moment !== 'start' && moment !== 'enter');
  if (i < 0) return false;
  const line = pt.list[i], other = en.list[i % en.list.length];
  if (typeof line === 'string' || line.kind === 'inOrder') stopChain();
  return play(bot.id, line, other, moodOf(pt.path), v, kind, end);
}
/* um aviso ou uma explicação de plano: fica na tela até o próximo acontecimento */
let advisedAt = -1;
export function advise(text: Record<Lang, string>) {
  if (S.mode !== 'ai' || holdLeft() > 0) return;
  advisedAt = S.plies.length;
  show(text, 'neutral', 'advice');
}
/* apaga o balão, mas não antes de dar para ler e sem derrubar o que está na fila */
const hush = () => {
  if (advisedAt === S.plies.length) return;
  queue = queue.filter((p) => p.kind !== 'talk');
  if (!S.chat?.text) return;
  const left = waitFor('talk');
  if (left > 0) { later(left, hush); return; }
  retire(); S.chat = { text: null, mood: 'neutral', n: S.plies.length }; emit();
};

let openingSaid = new Set<string>(), balanceSaid = -99, spokeAt = 0;
let expected: { score: number; plies: number } | null = null;
export function greet() {
  stopTimers(); unqueue(); advisedAt = -1; moveTime = 0; movedAt = 0; openingSaid = new Set(); balanceSaid = -99; finale = null; expected = null; played.clear(); S.errorAt = 0; S.persona = null; switchedAt = 0; S.chat = null; setPrevious(null);
  if (S.mode === 'ai') bubble('start');
}

/* aberturas: as chaves específicas da árvore, da mais longa para a mais curta */
function openingCases() {
  const lines = dressed().lines.pt;
  let keys: string[] = [];
  if ('phased' in lines) {
    const node = (lines as Phased).opening?.opening;
    if (isMatch(node)) keys = [...new Set((node as Match).match.flatMap((c) => (typeof c.pattern.line === 'string' ? [c.pattern.line] : [])))];
  } else {
    const tree = lines.opening;
    if (tree && !Array.isArray(tree) && !isMatch(tree)) keys = Object.keys(tree);
  }
  const line = sans().join(' ') + ' ';
  return keys.filter((k) => line.startsWith(k + ' ')).sort((a, b) => b.length - a.length);
}
function sayOpening(ctx: Ctx) {
  const cases = openingCases(), key = cases[0] ?? 'default';
  if (openingSaid.has(key) || (!cases.length && (openingSaid.size || !ctx.opening || ctx.plies < 3))) return false;
  /* numa linha específica, quem concluiu é quem jogou o último lance dela */
  const by = cases.length ? sideOf((key.split(' ').length - 1) % 2) : ctx.openingBy;
  const facts: Partial<Facts> = { who: by === 'me' ? 'bot' : by === 'you' ? 'player' : undefined };
  if (!bubble('opening', { cases: [...cases, ...(ctx.openingKind ? [ctx.openingKind] : []), ...(by ? [by] : [])], facts })) return false;
  openingSaid.add(key);
  return true;
}
/* muita captura possível no tabuleiro */
const tense = () => S.pos.legalMoves().filter((m) => (m >> 16) & Chess.CAP).length >= 4;

/* uma sequência com final (lastOnMove) começa junto com o cálculo, sem esperar o sorteio: bots rápidos moveriam antes.
   Uma vez por partida, depois da abertura */
function startFinale() {
  if (S.plies.length < 10 || Math.random() > .15) return false;
  const bot = getBot(S.botId), { lines } = dressed(), known = factsOf(context(), {});
  const pt = pick(lines.pt, 'thinking', [], known), en = pick(lines.en, 'thinking', [], known);
  const i = pt?.list.findIndex((l) => typeof l !== 'string' && l.kind === 'inARow' && l.lastOnMove) ?? -1;
  return i >= 0 && play(bot.id, pt!.list[i], en!.list[i], 'thinking', {});
}

/* o bot começou a calcular: depois de um instante, comenta alguma coisa */
export function reactToThinking() {
  stopTimers(); finale = null;
  if (startFinale()) return;
  const talk = () => {
    if (!S.thinking) return;
    if (queue.length || performance.now() - spokeAt < 3000) { later(1500, talk); return; }   // dá tempo de ler o que acabou de dizer
    const ctx = context(), roll = Math.random();
    if (roll < .5 && sayOpening(ctx)) return;
    const cases: string[] = [];
    if (Math.abs(ctx.material) >= 300 && ctx.plies - balanceSaid > 12 && roll < .4) {
      if (ctx.material <= -700) cases.push('desperate');
      cases.push(ctx.material > 0 ? 'winning' : 'losing');
      balanceSaid = ctx.plies;
    }
    if (ctx.pieces <= 4 && Math.random() < .5) cases.push('endgame');
    if (tense() && Math.random() < .5) cases.push('deep');
    if (!cases.length && ctx.plies > 6 && roll > .85 && bubble('idle')) return;
    if (roll < .08 && !cases.length) hush();                  // às vezes pensa calado
    else if (!bubble('thinking', { cases })) hush();
  };
  /* se acabou de reagir ao seu lance, deixa dar tempo de ler */
  const fresh = !!S.chat?.text && S.chat.n === S.plies.length;
  /* só comenta se o cálculo demorar: quem joga rápido fala uma vez só, junto com o lance */
  later(fresh ? 3800 : 1800, talk);
}

/* a conta do motor do bot chegou: se piorou muito desde o último lance dele, você o surpreendeu (ou ele errou) */
export function reactToScore(score: number) {
  const before = expected;
  expected = { score, plies: S.plies.length };
  const switched = updatePersona();
  const enter = () => { if (switched && bubble('enter')) stopTimersKeepChain(); };
  /* para quem acende os olhos, um salto na conta conta como erro seu, mesmo com a análise desligada.
     Com ela ligada, o veredito manda, e só um salto muito grande se antecipa a ele */
  const jump = before && before.plies === S.plies.length - 2 ? score - before.score : 0;
  if (jump >= (liveEnabled() ? 250 : 150) && getBot(S.botId).look.errorGlow && S.errorAt !== S.plies.length) {
    S.errorAt = S.plies.length;
    if (bubble(jump >= 250 ? 'you.blunder' : 'you.mistake')) stopTimersKeepChain(); else { enter(); emit(); }
    return;
  }
  /* só compara com a conta do lance anterior (depois de desfazer, não vale) */
  if (!before || before.plies !== S.plies.length - 2 || before.score - score < 150 || holdLeft() > 0) { enter(); return; }
  const lost = !!S.plies[S.plies.length - 1]?.cap;
  const order = lost ? ['me.mistake', 'you.unexpected'] : ['you.unexpected', 'me.mistake'];
  if (bubble(order[0]) || bubble(order[1])) stopTimersKeepChain(); else enter();
}
const stopTimersKeepChain = () => { timers.forEach(clearTimeout); timers = []; };

function forkCases(ply: Ply) {
  const t = (ply.forked ?? []).map((p) => p & 7), king = t.includes(Chess.K), queen = t.includes(Chess.Q);
  return {
    cases: [...(king && queen ? ['royal'] : []), t.length >= 3 ? '3+' : '2', ...(king ? ['king'] : []), ...(queen ? ['queen'] : [])],
    n: Math.max(2, t.length),
  };
}

/* era o único lance legal? (só dá para saber enquanto ele é o último) */
function onlyMove(ply: Ply) {
  if (S.plies[S.plies.length - 1] !== ply) return false;
  S.pos.unmake();
  const only = S.pos.legalMoves().length === 1;
  S.pos.make(ply.m);
  return only;
}

export function reactToMove(ply: Ply) {
  if (S.mode !== 'ai') return;
  const bot = ply.color !== S.human, taken = ply.cap & 7, big = Chess.VALUE[taken] >= 300;
  if (!S.thinking || S.over) stopTimers();   // a confirmação pode chegar com o bot já pensando
  if (S.over) {
    const w = S.over.winner, stuck = w === -1 && !S.pos.inCheck() && !S.pos.legalMoves().length;
    if (w === -1) bubble('end.draw', { cases: stuck ? ['stalemate'] : [] });
    else bubble(w === S.human ? 'end.lose' : 'end.win');
    return;
  }
  /* a última linha de uma sequência sai junto com o lance, no lugar de qualquer outro comentário */
  if (bot && finale) {
    show(finale.text, finale.mood, 'event', true);
    finale = null;
    later(45000, () => bubble('idle.waiting'));
    return;
  }
  let spoke = false;
  const has = (name: string) => !!ply.motifs?.includes(name);
  const side = bot ? 'me' : 'you';
  /* o lance, para os padrões: quem moveu, o que caiu, se deu xeque */
  const letter = ply.san.startsWith('O-O') ? 'K' : 'NBRQK'.includes(ply.san[0]) ? ply.san[0] : 'P';
  const by = ({ P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' } as Record<string, PieceName>)[letter];
  const move: Partial<Facts> = {
    by, moved: by, who: bot ? 'bot' : 'player', check: ply.san.includes('+') || ply.san.includes('#'),
    piece: taken ? PIECES[taken] : undefined, captured: taken ? PIECES[taken] : undefined,
    sacrificed: ply.motifs?.includes('sacrifice') ? by : undefined, quality: onlyMove(ply) ? 'onlyMove' : undefined,
    free: taken && S.plies[S.plies.length - 1] === ply ? !S.pos.isAttacked((ply.m >> 6) & 63, S.pos.turn) : undefined,
  };
  const now = performance.now();
  if (movedAt) moveTime = now - movedAt;
  movedAt = now;
  const say = (moment: string, extra?: Said) => !spoke && (spoke = bubble(moment, { ...extra, facts: { ...move, ...extra?.facts } }));
  const mine = (what: string, extra?: Said) => say(side + '.' + what, extra);
  const piece = (p: number): Said => ({ piece: p, cases: [PIECES[p]], facts: { piece: PIECES[p] } });
  const promo = (ply.m >> 12) & 15;
  /* do mais raro para o mais comum; momento sem fala passa para o próximo */
  if (ply.fell) say('you.trap');
  if (bot && ply.trap) say('me.trap');
  if (promo) mine('promotion', piece(promo));
  if (has('enPassant')) say('both.enPassant');
  if (has('discovered')) mine('check', { cases: ['discovered'] });
  if (has('badFork')) mine('badFork');
  if (has('badCheck')) mine('badCheck');
  if (has('fork')) mine('fork', { ...forkCases(ply), facts: { targets: (ply.forked ?? []).map((p) => (p & 7 ? (p & 7) === Chess.K ? 'king' : PIECES[p & 7] : 'pawn') as PieceName) } });
  if (has('sacrifice')) { if (bot && Math.random() < .6) mine('brilliant'); mine('sacrifice'); }
  if (has('queenTrade')) say('both.trade', piece(Chess.Q));
  if (has('pin') && Math.random() < .7) mine('pin');
  if (has('trade') && Math.random() < .6) say('both.trade', piece(taken));
  if (ply.san.includes('+')) mine('check', { piece: taken || undefined });
  else if (big) mine('capture', piece(taken));
  else if (ply.san.startsWith('O-O') && Math.random() < .5) say('both.castle', { cases: [ply.san.startsWith('O-O-O') ? 'long' : 'short'] });
  if (bot) {
    if (!spoke && Math.random() < .3) spoke = bubble('me.default');
    if (!spoke) later(2500, hush);          // o que ele dizia enquanto pensava já passou
    later(45000, () => bubble('idle.waiting'));
  }
}
/* a análise (quando ligada) conta se o seu lance foi muito bom ou muito ruim */
export function reactToVerdict(n: number, cls: MoveClass) {
  if (S.over) return;
  const switched = updatePersona();
  const error = cls.cls === 'blunder' || cls.cls === 'mistake' || cls.cls === 'miss';
  /* os olhos acendem mesmo que o veredito chegue depois de o bot já ter respondido */
  const fresh = error && n >= S.plies.length - 1 && S.errorAt !== n;
  if (fresh) { S.errorAt = n; emit(); }
  let spoke = false;
  if (n === S.plies.length) {
    /* um lance brilhante ou um erro valem mais que o comentário que já estava na tela */
    if (cls.cls === 'brilliant') spoke = bubble('you.brilliant');
    else if (error) spoke = !fresh || bubble(cls.cls === 'blunder' ? 'you.blunder' : 'you.mistake');   // !fresh: já reagiu
    else if (cls.cls === 'great' && !(S.chat?.text && S.chat.n === n && S.chat.mood !== 'thinking')) spoke = bubble('you.great');
  }
  if (switched && !spoke) bubble('enter');
}
