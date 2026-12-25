/* Ajusta os pesos do estilo a partidas reais (regressão logística condicional: qual candidato o jogador escolheu)
   e mede, em partidas separadas, quantas vezes o bot joga o mesmo lance.
   node scripts/style/fit.mjs partidas.pgn Sobrenome destaque1,destaque2 [posições] */
import { games, replay } from './pgn.mjs';

const C = globalThis.Chess;
const [file, surname, focus = '', size = '1600'] = process.argv.slice(2);
const listed = focus.split(',').filter(Boolean), KEYS = C.Style.FEATURES;
const all = games(file, surname).filter((g) => g.sans.length > 30);
let seed = 12345; const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
all.sort(() => random() - .5);

function collect(list, want) {
  const out = [];
  for (const g of list) {
    if (out.length >= want) break;
    replay(g.sans, (pos, real, i) => {
      if (i < 14 || i > 70 || pos.turn !== g.side || (i >> 1) % 4 || out.length >= want || pos.legalMoves().length < 2) return;
      const cands = C.Style.candidates(pos, { depth: 6, timeMs: 200, k: 6, margin: 80 });
      if (!cands.length || Math.abs(cands[0].score) > 1000) return;
      const best = cands[0].score;
      out.push({ chosen: cands.findIndex((c) => c.move === real), c: cands.map((c) => ({ score: c.score - best, f: C.Style.features(pos, c.move, best, c.score) })) });
    });
  }
  return out;
}
const cut = Math.floor(all.length * .7);
const train = collect(all.slice(0, cut), +size), test = collect(all.slice(cut), Math.round(+size * .6));

/* gradiente; os pesos das características pedidas não ficam negativos */
const usable = train.filter((s) => s.chosen >= 0 && s.c.length > 1);
let beta = .02; const w = Object.fromEntries(KEYS.map((k) => [k, 0]));
for (let it = 0; it < 600; it++) {
  let gb = 0; const g = Object.fromEntries(KEYS.map((k) => [k, 0]));
  for (const s of usable) {
    const u = s.c.map((c) => beta * c.score + KEYS.reduce((a, k) => a + w[k] * c.f[k], 0));
    const max = Math.max(...u), e = u.map((x) => Math.exp(x - max)), z = e.reduce((a, b) => a + b, 0);
    s.c.forEach((c, i) => { const d = (i === s.chosen ? 1 : 0) - e[i] / z; gb += d * c.score; for (const k of KEYS) g[k] += d * c.f[k]; });
  }
  beta = Math.max(.005, beta + 5e-4 * gb / usable.length);
  for (const k of KEYS) {
    w[k] += .4 * (g[k] / usable.length - .01 * w[k]);
    if (listed.includes(k)) w[k] = Math.max(0, w[k]);
  }
}
/* de utilidade para centipeões; o que o usuário pediu ganha um mínimo para aparecer no jogo */
const style = {};
for (const k of KEYS) {
  let v = Math.max(-20, Math.min(30, w[k] / beta));
  if (listed.includes(k)) v = Math.max(5, v);
  if (Math.abs(v) >= 1.5) style[k] = Math.round(v);
}
function match(st, margin) {
  let hit = 0;
  for (const s of test) {
    let top = -1e9, pick = 0;
    s.c.forEach((c, i) => { if (c.score < -margin) return; const t = c.score + Object.entries(st).reduce((a, [k, v]) => a + v * c.f[k], 0); if (t > top) { top = t; pick = i; } });
    if (pick === s.chosen) hit++;
  }
  return (100 * hit / test.length).toFixed(1) + '%';
}
console.log(surname, { train: train.length, usable: usable.length, test: test.length, motor: match({}, 0), estilo30: match(style, 30), estilo45: match(style, 45), style });
