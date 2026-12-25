import { parentPort, workerData } from 'node:worker_threads';
await import(workerData + '/load-engine.js');
const C = globalThis.Chess;
parentPort.on('message', ({ uci, ms }) => {
  const p = C.Position.fromFen(C.START_FEN);
  for (const u of uci) p.make(p.legalMoves().find((m) => p.uci(m) === u));
  parentPort.postMessage(p.uci(C.search(p, { depth: 40, timeMs: ms, analyze: true }).move));
});
parentPort.postMessage('ready');
