import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { failed, passed, pick, solves } from '../src/layers/puzzles.ts';
import { PuzzleSession } from '../src/app/puzzle.ts';

const store = new Map();
globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };

async function fakeEngine() {
  const port = await enginePort();
  return {
    state: port.state, legalMoves: port.legal, setBot: async () => {}, stop: async () => {},
    analyze: (game, { depth, multipv }) => port.analyze(game, Math.min(depth, 8), multipv),
  };
}

test('repetição espaçada: acerto afasta, erro volta amanhã', () => {
  const now = new Date(2026, 0, 1, 15).getTime(), day = 86_400_000;
  const first = passed(undefined, now);
  assert.equal(first.step, 1);
  assert.deepEqual(passed(first, now), first);                     // antes da hora não adianta
  assert.ok(passed(first, first.due).due - first.due >= 2 * day);  // depois: 3 dias
  assert.equal(failed(now).step, 0);
  const list = [{ fen: 'a w - -' }, { fen: 'b w - -' }];
  assert.equal(pick('best', list, { 'best:a w - -': { step: 1, due: now - 1 } }, null, () => 0.9, now), list[0]);
});

test('mate: só vale o lance que mantém o mate', async () => {
  const engine = await fakeEngine();
  const judge = { state: engine.state, analyze: (g, depth) => engine.analyze(g, { depth, multipv: 1 }) };
  const at = { fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', moves: [] };
  assert.equal(await solves(judge, { fen: at.fen, n: 1 }, at, 'e1e8', 'Re8#', null, 1), true);
  assert.equal(await solves(judge, { fen: at.fen, n: 1 }, at, 'e1e7', 'Re7', null, 1), false);
});

test('sessão: resolve um mate do banco pela solução e um melhor lance jogando a linha', async () => {
  const engine = await fakeEngine();
  const mate = new PuzzleSession(engine, 'mate');
  mate.sound = false;
  await mate.next();
  assert.equal(mate.view.status, 'solving');
  await mate.solution();
  assert.equal(mate.view.status, 'shown');
  assert.ok(mate.view.check, 'termina em xeque');

  const best = new PuzzleSession(engine, 'best');
  best.sound = false;
  await best.next();
  const wanted = best.view.legal.find((m) => m.san === best.view.puzzle.line[0]);
  await best.try(wanted.uci);
  assert.equal(best.view.step, 1);
});
