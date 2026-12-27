/* Depois do lance do bot, ele pode avisar de um perigo ou contar o próprio plano (conforme a personalidade). */
import { getBot } from '../bots';
import { counterText, warningText } from '../bots/advice';
import type { Coaching } from '../bots/types';
import { advise } from './chat';
import { createWorker, engineMode, type EngineWorker } from './engine-client';
import { S } from './state';

const COOLDOWN = 12;   // meios-lances entre duas explicações de plano
let worker: EngineWorker | null = null;
let game = -1, warned = new Set<string>(), explained: string[] = [], explainedAt = -99, count = 0;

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
      advise(warningText(c.tone, warning, count++));
      if (S.view === n) show([warning.sq, warning.sq2].filter((s) => s !== undefined).map((sq) => ({ sq, kind: 'hintloose' })));
    } else if (res.counter) {
      explained.push(res.counter.idea.kind); explainedAt = n;
      advise(counterText(c.tone, res.counter, count++));
      const sq = res.counter.idea.sq;
      if (S.view === n && sq !== undefined) show([{ sq, kind: 'hintlook' }]);
    }
  });
}
