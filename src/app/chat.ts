/* O que o bot diz e a cara que faz. As falas ficam em src/bots/. */
import { getBot, type Ctx, type Event, type Mood } from '../bots';
import type { Lang } from '../i18n';
import { storage } from './config';
import { S } from './state';
import { emit } from './store';
import type { MoveClass, Ply } from './types';

const MOOD: Record<Event, Mood> = {
  start: 'happy', thinking: 'thinking', moved: 'neutral', take: 'smug', takeQueen: 'happy', lost: 'sad', lostQueen: 'sad',
  check: 'smug', checked: 'surprised', castle: 'neutral', opening: 'happy', userBlunder: 'smug', userGreat: 'surprised',
  winning: 'happy', losing: 'sad', idle: 'neutral', waiting: 'neutral', promote: 'happy', userPromote: 'surprised',
  win: 'happy', lose: 'sad', draw: 'neutral', promoteOther: 'smug', userPromoteOther: 'surprised', trade: 'neutral', queenTrade: 'neutral',
  fork: 'smug', userFork: 'surprised', pin: 'smug', userPin: 'sad', discovered: 'smug', userDiscovered: 'surprised', sacrifice: 'smug',
  userSacrifice: 'surprised', enPassant: 'happy', userBrilliant: 'surprised', stalemate: 'surprised', userResign: 'happy',
};
const FALLBACK: Partial<Record<Event, Event>> = {
  takeQueen: 'take', lostQueen: 'lost', userBrilliant: 'userGreat', stalemate: 'draw', userResign: 'win',
};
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
const fill = (s: string, lang: Lang, piece: number) => s
  .replace(/\{(a|A|de|por)\}/g, (_, k: string) => (k === 'A' ? cap(PIECE[lang].a[piece]) : PIECE[lang][k as 'a' | 'de' | 'por'][piece]))
  .replace('{opening}', Chess.Book.name(S.plies.map((p) => p.san.replace(/[+#]/g, '')), lang) ?? '')
  .replace('{check_in}', '2');

/* sorteio sem repetir: só volta a uma fala depois de usar todas as outras (lembra entre partidas) */
const said = storage.get<Record<string, number[]>>('botSaid', {});
function draw(key: string, count: number) {
  let used = (said[key] ?? []).filter((i) => i < count);
  const last = used[used.length - 1];
  if (used.length >= count) used = [];
  const free = [...Array(count).keys()].filter((i) => !used.includes(i) && (count < 2 || i !== last));
  const i = free[Math.floor(Math.random() * free.length)];
  said[key] = [...used, i];
  storage.set('botSaid', said);
  return i;
}

export function context(): Ctx {
  const me = S.human ^ 1;
  let material = 0, pieces = 0;
  for (const p of S.pos.board) {
    if (!p) continue;
    const t = p & 7;
    if (t !== Chess.K) material += (p >> 3 === me ? 1 : -1) * Chess.VALUE[t];
    if (t !== Chess.K && t !== Chess.P) pieces++;
  }
  return {
    plies: S.plies.length, material, pieces, inCheck: S.pos.inCheck(), clock: S.tc.base ? S.clocks[me] : 0,
    checksGiven: S.plies.filter((p) => p.color === me && /[+#]/.test(p.san)).length,
    opening: Chess.Book.name(S.plies.map((p) => p.san.replace(/[+#]/g, '')), 'pt'),
  };
}

let timers: ReturnType<typeof setTimeout>[] = [];
const stopTimers = () => { timers.forEach(clearTimeout); timers = []; };
const later = (ms: number, fn: () => void) => {
  const game = S.gameId, plies = S.plies.length;
  timers.push(setTimeout(() => { if (S.gameId === game && S.plies.length === plies && !S.over && S.mode === 'ai') fn(); }, ms));
};

/* fala sobre um momento; devolve false se o bot não tinha o que dizer */
export function bubble(event: Event, piece = 1): boolean {
  if (S.mode !== 'ai') return false;
  const bot = getBot(S.botId), mood: Mood = event === 'lost' && bot.profile.tilt > .6 ? 'angry' : MOOD[event];
  let text = bot.hooks?.say?.(event, context());
  if (text === null) return false;
  if (!text) {
    const from = bot.lines.pt[event] ? event : FALLBACK[event];
    const pt = from && bot.lines.pt[from], en = from && bot.lines.en[from];
    if (!pt?.length || !en?.length) return false;
    const i = draw(bot.id + ':' + from, pt.length);
    text = { pt: fill(pt[i], 'pt', piece), en: fill(en[i % en.length], 'en', piece) };
  }
  S.chat = { text, mood, n: S.plies.length };
  spokeAt = performance.now();
  emit();
  return true;
}
const hush = () => { if (S.chat) { S.chat = { text: null, mood: 'neutral', n: S.plies.length }; emit(); } };

let openingSaid = false, balanceSaid = -99, spokeAt = 0;
export function greet() {
  stopTimers(); openingSaid = false; balanceSaid = -99; S.chat = null;
  if (S.mode === 'ai') bubble('start');
}

/* o bot começou a calcular: depois de um instante, comenta alguma coisa */
export function reactToThinking() {
  stopTimers();
  const talk = () => {
    if (!S.thinking) return;
    if (performance.now() - spokeAt < 3000) { later(1500, talk); return; }   // dá tempo de ler o que acabou de dizer
    const ctx = context(), roll = Math.random();
    if (!openingSaid && ctx.plies >= 3 && ctx.opening && roll < .5 && bubble('opening')) { openingSaid = true; return; }
    if (Math.abs(ctx.material) >= 300 && ctx.plies - balanceSaid > 12 && roll < .4 && bubble(ctx.material > 0 ? 'winning' : 'losing')) { balanceSaid = ctx.plies; return; }
    if (ctx.plies > 6 && roll > .85 && bubble('idle')) return;
    if (roll < .08 || !bubble('thinking')) hush();    // às vezes pensa calado
  };
  /* se acabou de reagir ao seu lance, deixa dar tempo de ler */
  const fresh = !!S.chat?.text && S.chat.n === S.plies.length;
  later(fresh ? 3800 : 700, talk);
}

export function reactToMove(ply: Ply) {
  if (S.mode !== 'ai') return;
  if (!S.thinking || S.over) stopTimers();   // a confirmação pode chegar com o bot já pensando
  const bot = ply.color !== S.human, taken = ply.cap & 7, big = Chess.VALUE[taken] >= 300;
  if (S.over) {
    const w = S.over.winner, stuck = w === -1 && !S.pos.inCheck() && !S.pos.legalMoves().length;
    bubble(stuck ? 'stalemate' : w === -1 ? 'draw' : w === S.human ? 'lose' : 'win');
    return;
  }
  let spoke = false;
  const has = (name: string) => !!ply.motifs?.includes(name);
  const tactic = (mine: Event, yours: Event, piece = 1) => !spoke && (spoke = bubble(bot ? mine : yours, piece));
  const promo = (ply.m >> 12) & 15;
  /* do mais raro para o mais comum; momento sem fala passa para o próximo */
  if (promo) tactic(promo === Chess.Q ? 'promote' : 'promoteOther', promo === Chess.Q ? 'userPromote' : 'userPromoteOther', promo);
  if (has('enPassant')) tactic('enPassant', 'enPassant');
  if (has('discovered')) tactic('discovered', 'userDiscovered');
  if (has('fork')) tactic('fork', 'userFork');
  if (has('sacrifice')) tactic('sacrifice', 'userSacrifice');
  if (has('queenTrade')) tactic('queenTrade', 'queenTrade');
  if (has('pin') && Math.random() < .7) tactic('pin', 'userPin');
  if (has('trade') && Math.random() < .6) tactic('trade', 'trade', taken);
  if (ply.san.includes('+')) tactic('check', 'checked');
  else if (big) tactic(taken === Chess.Q ? 'takeQueen' : 'take', taken === Chess.Q ? 'lostQueen' : 'lost', taken);
  else if (ply.san.startsWith('O-O') && Math.random() < .5) tactic('castle', 'castle');
  if (bot) {
    if (!spoke && Math.random() < .3) spoke = bubble('moved');
    if (!spoke) later(2500, hush);          // o que ele dizia enquanto pensava já passou
    later(45000, () => bubble('waiting'));
  }
}
/* a análise (quando ligada) conta se o seu lance foi muito bom ou muito ruim */
export function reactToVerdict(n: number, cls: MoveClass) {
  if (S.over || n !== S.plies.length) return;
  /* um lance brilhante ou um erro grave valem mais que o comentário que já estava na tela */
  if (cls.cls === 'brilliant') bubble('userBrilliant');
  else if (cls.cls === 'blunder') bubble('userBlunder');
  else if (cls.cls === 'great' && !(S.chat?.text && S.chat.n === n && S.chat.mood !== 'thinking')) bubble('userGreat');
}
