/* Uso:  const engine = await createEngine();
         const best = await engine.analyze(game, { depth: 12, multipv: 3 }, (a) => desenhar(a));
   Uma análise nova (ou stop) encerra a anterior, que resolve com o que já tinha. */
import type { Analysis, Game, GameState, LegalMove, Limits, Reply, Request } from './protocol';

type Body<T> = T extends unknown ? Omit<T, 'id'> : never;

export async function createEngine(weightsBase = `${import.meta.env.BASE_URL}weights/`) {
  const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  const waiting = new Map<number, { info?: (a: Analysis, saved: boolean) => void; ok: (r: unknown) => void; fail: (e: Error) => void }>();
  let next = 1;
  worker.onmessage = ({ data }: MessageEvent<Reply>) => {
    const w = waiting.get(data.id);
    if (!w) return;
    if (data.type === 'info') return w.info?.(data.analysis, data.saved);
    waiting.delete(data.id);
    if (data.type === 'error') w.fail(new Error(data.message)); else w.ok(data.result);
  };
  worker.onerror = (e) => { waiting.forEach((w) => w.fail(new Error(e.message))); waiting.clear(); };
  const call = <T>(body: Body<Request>, info?: (a: Analysis, saved: boolean) => void) =>
    new Promise<T>((ok, fail) => {
      const id = next++;
      waiting.set(id, { info, ok: ok as (r: unknown) => void, fail });
      worker.postMessage({ ...body, id });
    });

  await call({ type: 'init', base: new URL(weightsBase, location.href).href });
  return {
    setBot: (bot: string | null) => call<void>({ type: 'bot', bot }),
    state: (game: Game) => call<GameState>({ type: 'state', game }),
    legalMoves: (game: Game) => call<LegalMove[]>({ type: 'legal', game }),
    /* fatos em texto; quem os lê é layers/knowledge.ts */
    facts: (game: Game, pv: string[]) => call<string>({ type: 'facts', game, pv }),
    relations: (game: Game) => call<string>({ type: 'relations', game }),
    describe: (game: Game, moves: string[], full: boolean) => call<string>({ type: 'describe', game, moves, full }),
    async analyze(game: Game, limits: Limits, onInfo?: (a: Analysis, saved: boolean) => void) {
      let last: Analysis | null = null;
      await call({ type: 'analyze', game, limits }, (a, saved) => { last = a; onInfo?.(a, saved); });
      return last as Analysis | null;
    },
    stop: () => call<void>({ type: 'stop' }),
    close: () => worker.terminate(),
  };
}
