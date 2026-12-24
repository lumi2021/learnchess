import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../src/load-engine.js';

const C = globalThis.Chess;
const base = { depth: 3, discipline: 1, precision: 1, tunnel: 0, longSight: 1, aggression: 0, greed: 0, trades: 0, checks: 0, tilt: 0, composure: 1, endgame: .5, openings: [], bookDepth: 0 };
const seeded = (seed) => () => {   // mulberry32
  let t = (seed = (seed + 0x6D2B79F5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pos = (fen) => C.Position.fromFen(fen);
const san = (p, m) => p.san(m);
const pick = (fen, profile, seed = 7, extra = {}) => { const p = pos(fen); return san(p, C.Bot.choose(p, { ...base, ...profile }, { random: seeded(seed), ...extra }).move); };

const HANGING = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1';   // dama preta solta em h4
test('um bot atento pega a dama solta', () => assert.equal(pick(HANGING, {}), 'Nxh4'));
test('com visão de túnel, às vezes não vê a dama', () => {
  let missed = 0;
  for (let s = 1; s <= 40; s++) if (pick(HANGING, { tunnel: 1 }, s * 977) !== 'Nxh4') missed++;
  assert.ok(missed > 5 && missed < 35, String(missed));
});
test('profundidade 1 não enxerga a recaptura; profundidade 3 enxerga', () => {
  const fen = 'rnbqkbnr/ppp2ppp/4p3/3p4/8/5Q2/PPPPPPPP/RNB1KBNR w KQkq - 0 1';   // d5 está defendido
  assert.equal(pick(fen, { depth: 1, greed: 1 }), 'Qxd5');
  assert.notEqual(pick(fen, { depth: 3, greed: 1 }), 'Qxd5');
});
test('repertório: segue as aberturas pelo peso e depois a teoria', () => {
  const profile = { openings: [{ moves: 'e4 c5', weight: 9 }, { moves: 'd4', weight: 1 }], bookDepth: 6 };
  const count = {};
  for (let s = 1; s <= 200; s++) { const m = pick(C.START_FEN, profile, s * 7919, { startpos: true, sans: [] }); count[m] = (count[m] || 0) + 1; }
  assert.ok(count.e4 > 150 && count.d4 > 3, JSON.stringify(count));
  const p = pos(C.START_FEN); p.make(p.legalMoves().find((m) => p.san(m) === 'e4'));
  const r = C.Bot.choose(p, { ...base, ...profile }, { startpos: true, sans: ['e4'], random: seeded(3) });
  assert.equal(p.san(r.move), 'c5');
  assert.ok(r.book);
});
test('o temperamento muda o gosto: atacante gosta mais do xeque', () => {
  const p = pos('rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 3');
  const check = p.legalMoves().find((m) => p.san(m) === 'Bxf7+');
  assert.ok(C.Bot.taste(p, check, { ...base, aggression: 1, checks: 1, greed: .5 }) > C.Bot.taste(p, check, { ...base, aggression: -1 }) + 100);
});
test('todo lance é legal, com qualquer perfil', () => {
  const rand = seeded(12345);
  for (let g = 0; g < 4; g++) {
    const p = pos(C.START_FEN);
    for (let n = 0; n < 40 && !p.status().over; n++) {
      const prof = { ...base, depth: 1 + (g % 3), discipline: rand(), precision: rand(), tunnel: rand(), longSight: rand(), aggression: rand() * 2 - 1, greed: rand(), trades: rand() * 2 - 1, checks: rand(), tilt: rand() };
      const m = C.Bot.choose(p, prof, { random: rand }).move;
      assert.ok(p.legalMoves().includes(m));
      p.make(m);
    }
  }
});
