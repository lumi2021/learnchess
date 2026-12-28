/* Confirmação de garfo, cravada e sacrifício calculada ANTES de o lance sair, para o bot reagir na hora:
   durante a sua vez, para os seus lances suspeitos; enquanto o bot "pensa", para o lance que ele escolheu.
   Um worker só, uma conta por vez; o lance que foi de fato jogado passa na frente. */
import { createWorker, engineMode, type EngineWorker } from './engine-client';

interface Job { key: string; startFen: string; moves: number[]; done: (motifs: string[] | null) => void }
const results = new Map<string, string[]>();
const pending = new Map<string, Promise<string[] | null>>();
let queue: Job[] = [];
let running: Job | null = null;
let worker: EngineWorker | null = null;

const keyOf = (startFen: string, moves: number[]) => startFen + ' ' + moves.join(',');

function pump() {
  if (running || !queue.length) return;
  const job = (running = queue.shift()!);
  worker ??= createWorker();
  worker.run({ type: 'motifs', startFen: job.startFen, moves: job.moves }).promise.then((res) => {
    if (running !== job) return;   // foi interrompida para dar a vez a outra
    running = null;
    if (res?.motifs) results.set(job.key, res.motifs);
    pending.delete(job.key);
    job.done(res?.motifs ?? null);
    pump();
  });
}

/* o resultado já pronto, se houver */
export const readyMotifs = (startFen: string, moves: number[]) => results.get(keyOf(startFen, moves));

/* urgent = o lance já foi jogado: interrompe a conta especulativa que estiver rodando */
export function confirmLater(startFen: string, moves: number[], urgent = false): Promise<string[] | null> {
  const key = keyOf(startFen, moves), known = results.get(key);
  if (known) return Promise.resolve(known);
  let promise = pending.get(key);
  if (!promise) {
    let done!: Job['done'];
    promise = new Promise<string[] | null>((r) => { done = r; });
    pending.set(key, promise);
    queue.push({ key, startFen, moves, done });
  }
  const at = urgent ? queue.findIndex((j) => j.key === key) : -1;
  if (at >= 0) {
    const [job] = queue.splice(at, 1);
    clearMotifQueue();   // o resto era da posição anterior
    if (running) { drop(running); running = null; worker?.cancel(); }
    queue = [job];
  }
  pump();
  return promise;
}

/* adianta a conta dos lances suspeitos de quem vai jogar. Na thread principal não: travaria a tela */
export function precompute(startFen: string, moves: number[], pos: ChessNS.Position, prev?: { m: number; cap: number }) {
  clearMotifQueue();
  if (engineMode() !== 'worker') return;
  for (const m of pos.legalMoves())
    if (Chess.motifs(pos, m, prev).some((x) => Chess.UNSURE.includes(x))) confirmLater(startFen, [...moves, m]);
}

const drop = (job: Job) => { pending.delete(job.key); job.done(null); };
/* o tabuleiro mudou: o que ainda não começou não interessa mais */
export function clearMotifQueue() {
  queue.forEach(drop);
  queue = [];
}
