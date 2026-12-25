/* Ajusta os pesos da avaliação (src/engine/evaluate.js) a posições avaliadas pelo Stockfish.
   Uso: node scripts/tune-eval.mjs dados1.txt [dados2.txt ...]   (linhas "FEN;nota em cp do ponto de vista das brancas;partida")
   Método: mínimos quadrados sobre a chance de vitória, com descida de gradiente (Adam). */
import fs from 'node:fs';
import '../src/load-engine.js';

const C = globalThis.Chess, T = C.EvalTuning, size = T.size, K = 0.00368208;
const PH = [0, 0, 1, 1, 2, 4, 0];
const sigmoid = (s) => 1 / (1 + Math.exp(-K * s));
const data = [], valid = [];
for (const file of process.argv.slice(2)) {
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const [fen, score, game] = line.split(';');
    if (game === undefined) continue;
    const pos = C.Position.fromFen(fen);
    let phase = 0;
    for (const p of pos.board) phase += PH[p & 7] || 0;
    const sum = new Map(), tr = T.trace(pos);
    for (let i = 0; i < tr.length; i += 2) sum.set(tr[i], (sum.get(tr[i]) || 0) + tr[i + 1]);
    const idx = [], val = [];
    for (const [i, v] of sum) if (v) { idx.push(i); val.push(v); }
    const x = { idx: Int16Array.from(idx), val: Int8Array.from(val), ph: Math.min(24, phase) / 24, y: sigmoid(+score) };
    (+game % 20 === 0 ? valid : data).push(x);
  }
}
console.log('posições:', data.length, 'validação:', valid.length);

const mg = Float64Array.from(T.MG), eg = Float64Array.from(T.EG), mg0 = mg.slice(), eg0 = eg.slice();   // ponto de partida: pesos atuais
const predict = (x) => {
  let a = 0, b = 0;
  for (let j = 0; j < x.idx.length; j++) { a += mg[x.idx[j]] * x.val[j]; b += eg[x.idx[j]] * x.val[j]; }
  return a * x.ph + b * (1 - x.ph);
};
const loss = (set) => set.reduce((s, x) => s + (sigmoid(predict(x)) - x.y) ** 2, 0) / set.length;

const params = [mg, eg], init = [mg0, eg0];
const m = [new Float64Array(size), new Float64Array(size)], v = [new Float64Array(size), new Float64Array(size)];
const grad = [new Float64Array(size), new Float64Array(size)];
const BATCH = 4096, EPOCHS = 40;
let t = 0;
for (let epoch = 1; epoch <= EPOCHS; epoch++) {
  const lr = epoch < 22 ? 2 : epoch < 33 ? 0.6 : 0.2;
  for (let i = data.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [data[i], data[j]] = [data[j], data[i]]; }
  for (let start = 0; start + BATCH <= data.length; start += BATCH) {
    grad[0].fill(0); grad[1].fill(0);
    for (let n = start; n < start + BATCH; n++) {
      const x = data[n], p = sigmoid(predict(x)), g = 2 * (p - x.y) * p * (1 - p) * K / BATCH;
      for (let j = 0; j < x.idx.length; j++) { grad[0][x.idx[j]] += g * x.val[j] * x.ph; grad[1][x.idx[j]] += g * x.val[j] * (1 - x.ph); }
    }
    t++;
    for (let h = 0; h < 2; h++) for (let i = 0; i < size; i++) {
      const g = grad[h][i] + 2e-10 * (params[h][i] - init[h][i]);   // puxa de leve para o valor inicial
      m[h][i] = 0.9 * m[h][i] + 0.1 * g; v[h][i] = 0.999 * v[h][i] + 0.001 * g * g;
      params[h][i] -= lr * (m[h][i] / (1 - 0.9 ** t)) / (Math.sqrt(v[h][i] / (1 - 0.999 ** t)) + 1e-12);
    }
  }
  if (epoch % 5 === 0) console.log('época', epoch, 'erro', loss(data.slice(0, 20000)).toFixed(5), 'validação', loss(valid).toFixed(5));
}
const round = (a) => Array.from(a, Math.round);
fs.writeFileSync(new URL('../src/engine/eval-weights.js', import.meta.url), `/* gerado por scripts/tune-eval.mjs (${data.length} posições avaliadas pelo Stockfish) */
(function (root) {
root.Chess.WEIGHTS = {
  mg: [${round(mg)}],
  eg: [${round(eg)}]
};
})(typeof self !== 'undefined' ? self : globalThis);
`);
