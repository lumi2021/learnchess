/* Depois do lance do bot, ele pode avisar de um perigo ou contar o próprio plano (conforme a personalidade). */
import { getBot } from '../bots';
import type { Coaching } from '../bots/types';
import type { Lang } from '../i18n';
import { adviceLine, advise } from './chat';
import { createWorker, engineMode, type EngineWorker } from './engine-client';
import { S } from './state';

const PIECE = ['pawn', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'] as const;
const NAME: Record<Lang, string[]> = { pt: ['', 'peão', 'cavalo', 'bispo', 'torre', 'dama', 'rei'], en: ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'] };
const own = (lang: Lang, piece: number, mine: boolean) =>
  (lang === 'en' ? (mine ? 'my ' : 'your ') : piece === 4 || piece === 5 ? (mine ? 'minha ' : 'sua ') : mine ? 'meu ' : 'seu ') + NAME[lang][piece];
const up = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/* {y} vira o valor de y; {Y} o mesmo com maiúscula */
const fill = (text: string, values: Record<string, string>) =>
  up(text.replace(/\{(\w+)\}/g, (all, k: string) => values[k] ?? (values[k.toLowerCase()] === undefined ? all : up(values[k.toLowerCase()]))));
const both = (text: Record<Lang, string>, values: (lang: Lang) => Record<string, string>) =>
  ({ pt: fill(text.pt, values('pt')), en: fill(text.en, values('en')) });

function warningText(w: ChessNS.Warning) {
  const text = adviceLine('advice.warn', { warning: w.kind, piece: PIECE[w.piece], by: w.by ? PIECE[w.by] : undefined });
  return text && both(text, (lang) => ({
    y: own(lang, w.piece, false), s: Chess.sqName(w.sq), m: own(lang, w.by ?? 2, true),
    y2: own(lang, w.piece2 ?? 1, false), s2: Chess.sqName(w.sq2 ?? 0),
  }));
}
function counterText(c: ChessNS.Counter) {
  const facts = { idea: c.idea.kind, method: c.method };
  const plan = adviceLine('advice.plan', facts), counter = adviceLine('advice.counter', facts), frame = adviceLine('advice.explain', facts);
  if (!plan || !counter || !frame) return null;
  const where = { s: c.idea.sq === undefined ? '' : Chess.sqName(c.idea.sq), f: c.idea.file === undefined ? '' : 'abcdefgh'[c.idea.file] };
  const inner = (t: string) => t.replace(/\{(\w)\}/g, (all, k: 's' | 'f') => where[k] ?? all);
  return both(frame, (lang) => ({ plan: inner(plan[lang]), counter: counter[lang] }));
}

const COOLDOWN = 12;   // meios-lances entre duas explicações de plano
let worker: EngineWorker | null = null;
let game = -1, warned = new Set<string>(), explained: string[] = [], explainedAt = -99;

function coaching(): Coaching | null {
  const bot = getBot(S.botId), persona = S.persona ? bot.personas?.[S.persona] : undefined;
  return (persona?.coaching !== undefined ? persona.coaching : bot.coaching) ?? null;
}

/* "show" acende as casas citadas no tabuleiro */
export function giveAdvice(show: (marks: { sq: number; kind: string }[]) => void) {
  if (game !== S.gameId) { game = S.gameId; warned = new Set(); explained = []; explainedAt = -99; }
  const c = coaching();
  if (!c) return;
  const n = S.plies.length, gid = S.gameId;
  /* sorteia antes: sem vontade de falar, não há por que calcular */
  const kinds = (['attacked', 'coming', 'loose'] as const).filter((k) => Math.random() < (c.warn?.[k] ?? 0));
  const strategy = engineMode() === 'worker' && n >= 10 && n - explainedAt >= COOLDOWN && Math.random() < (c.strategy ?? 0);
  if (!kinds.length && !strategy) return;
  if (!worker) worker = createWorker();
  worker.run({ type: 'advice', startFen: S.startFen, moves: S.plies.map((p) => p.m), warn: kinds.length > 0, strategy, skip: explained }).promise.then((res) => {
    if (!res || gid !== S.gameId || S.plies.length !== n || S.over || S.puzzle || S.train) return;
    const key = (w: ChessNS.Warning) => `${w.kind}:${w.piece}:${w.sq}`;
    const found = kinds.flatMap((k) => res.warnings?.filter((w) => w.kind === k && !warned.has(key(w))) ?? [])[0];
    /* perigo imediato vem primeiro; uma peça apenas solta cede a vez à explicação do plano */
    const warning = found?.kind === 'loose' && res.counter ? undefined : found;
    if (warning) {
      warned.add(key(warning));
      const text = warningText(warning);
      if (text) advise(text);
      if (S.view === n && c.marks !== false) show([warning.sq, warning.sq2].filter((s) => s !== undefined).map((sq) => ({ sq, kind: 'hintloose' })));
    } else if (res.counter) {
      explained.push(res.counter.idea.kind); explainedAt = n;
      const text = counterText(res.counter);
      if (text) advise(text);
      const sq = res.counter.idea.sq;
      if (S.view === n && sq !== undefined && c.marks !== false) show([{ sq, kind: 'hintlook' }]);
    }
  });
}
