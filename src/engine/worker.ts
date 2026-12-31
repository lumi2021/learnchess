/* A engine roda aqui. A análise aprofunda uma camada de cada vez: entre uma e outra o worker
   lê as mensagens, então parar não derruba o worker nem perde a tabela de transposição. */
import wasmUrl from './engine.wasm?url';
import { instantiate } from './wasm';
import { loadManifest, loadWeights, type Manifest } from './weights';
import { positionKey, recall, remember } from './analysis-store';
import { parseInfo, parseLegal, parseState, positionCommand, type Game, type Limits, type Reply, type Request } from './protocol';

const NODES_PER_STEP = 8_000_000;   // teto de uma iteração, para o worker não ficar surdo
let engine: Awaited<ReturnType<typeof instantiate>>;
let base = '', manifest: Manifest, weights = '';
let current = 0;                    // análise em andamento; outra (ou "stop") a substitui

const send = (reply: Reply) => postMessage(reply);
const pause = () => new Promise((r) => setTimeout(r));

async function init(path: string) {
  base = path;
  engine = await instantiate(await (await fetch(wasmUrl)).arrayBuffer());
  manifest = await loadManifest(base);
  if (!engine.loadNet(await loadWeights(base, manifest.net))) throw new Error('rede inválida');
  weights = manifest.net;
}

async function setBot(bot: string | null) {
  const file = bot ? manifest.bots[bot] : undefined;   // bot sem camada própria usa a base
  if (!engine.loadBot(file ? await loadWeights(base, file) : new Uint8Array())) throw new Error('camada inválida');
  weights = file ? manifest.net + '+' + file : manifest.net;
}

function setPosition(game: Game) {
  const reply = engine.command(positionCommand(game));
  if (reply !== 'ok') throw new Error(reply);
}

async function analyze(id: number, game: Game, limits: Limits) {
  current = id;
  setPosition(game);
  const state = parseState(engine.command('state'));
  if (state.status !== 'playing') return send({ id, type: 'done' });
  const key = positionKey(state.fen, weights), saved = limits.fresh ? null : await recall(key);
  if (current !== id) return send({ id, type: 'done' });
  let from = 1;
  const enough = saved && saved.lines.length >= Math.min(limits.multipv, parseLegal(engine.command('legal')).length);
  if (saved) {
    send({ id, type: 'info', analysis: saved, saved: true });
    if (enough && (saved.depth >= limits.depth || saved.capped)) return send({ id, type: 'done' });
    /* a linha salva guia a ordem dos lances (profundidade 0: não corta nada) */
    saved.lines[0].pv.slice(0, 12).forEach((move, i, pv) => {
      setPosition({ fen: game.fen, moves: [...game.moves, ...pv.slice(0, i)] });
      engine.command(`seed 0 0 ${move}`);
    });
    setPosition(game);
    if (enough) from = Math.max(1, saved.depth - 2);
  }
  let last: ReturnType<typeof parseInfo> = null;
  for (let depth = from; depth <= limits.depth; depth++) {
    await pause();
    if (current !== id) break;
    setPosition(game);             // outro pedido pode ter trocado a posição nesse intervalo
    const analysis = parseInfo(engine.command(`go depth ${depth} multipv ${limits.multipv} nodes ${NODES_PER_STEP}`));
    if (!analysis) {
      if (last && !limits.fresh) await remember(key, { ...last, capped: true });
      break;
    }
    last = analysis;
    if (!enough || depth > saved.depth) send({ id, type: 'info', analysis, saved: false });
    if (!limits.fresh) await remember(key, analysis);
  }
  send({ id, type: 'done' });
}

async function handle(msg: Request) {
  switch (msg.type) {
    case 'init': await init(msg.base); break;
    case 'bot': current = 0; await setBot(msg.bot); break;
    case 'state': current = 0; setPosition(msg.game); return send({ id: msg.id, type: 'done', result: parseState(engine.command('state')) });
    case 'legal': current = 0; setPosition(msg.game); return send({ id: msg.id, type: 'done', result: parseLegal(engine.command('legal')) });
    case 'facts': setPosition(msg.game); return send({ id: msg.id, type: 'done', result: engine.command(['facts', ...msg.pv].join(' ')) });
    case 'relations': setPosition(msg.game); return send({ id: msg.id, type: 'done', result: engine.command('relations') });
    case 'describe': setPosition(msg.game); return send({ id: msg.id, type: 'done', result: engine.command(['describe', msg.full ? 1 : 0, ...msg.moves].join(' ')) });
    case 'analyze': return analyze(msg.id, msg.game, msg.limits);
    case 'stop': current = 0; break;
  }
  send({ id: msg.id, type: 'done' });
}

let ready: Promise<unknown> = Promise.resolve();
onmessage = ({ data }: MessageEvent<Request>) => {
  const run = () => handle(data).catch((e) => send({ id: data.id, type: 'error', message: String(e?.message ?? e) }));
  if (data.type === 'init') ready = run(); else ready.then(run);
};
