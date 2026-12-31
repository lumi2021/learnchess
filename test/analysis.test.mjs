import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { instantiate } from '../src/engine/wasm.ts';
import { positionCommand } from '../src/engine/protocol.ts';
import { AnalysisSession } from '../src/app/analysis.ts';
import { classify } from '../src/layers/analysis.ts';

async function fakeEngine() {
  const port = await enginePort();
  const facts = await instantiate(readFileSync(new URL('../src/engine/engine.wasm', import.meta.url)));
  return {
    state: port.state, legalMoves: port.legal, describe: port.describe,
    analyze: async (game, { depth, multipv }, info) => { const a = await port.analyze(game, Math.min(depth, 7), multipv); if (a) info?.(a); return a; },
    facts: async (game, pv) => { facts.command(positionCommand(game)); return facts.command(['facts', ...pv].join(' ')); },
    setBot: async () => {}, stop: async () => {},
  };
}
const until = async (ok) => { for (let i = 0; i < 1200 && !ok(); i++) await new Promise((r) => setTimeout(r, 50)); assert.ok(ok(), 'não terminou'); };

test('classificação pela perda de chance de vitória', () => {
  const base = { second: null, best: false, legal: 20, sacrifice: 0, previousLoss: 0, recapture: false };
  assert.equal(classify({ ...base, before: 30, after: 20 }).cls, 'excellent');
  assert.equal(classify({ ...base, before: 30, after: -600 }).cls, 'blunder');
  assert.equal(classify({ ...base, before: 30, after: 30, best: true, sacrifice: 300 }).cls, 'brilliant');
  assert.equal(classify({ ...base, before: 0, after: 0, best: true, second: -400 }).cls, 'great');
});

test('revisa um mate do pastor: o erro que permite o mate é apontado', async () => {
  const session = new AnalysisSession(await fakeEngine());
  assert.equal(await session.import('[Event "x"]\n1. e4 e5 2. Bc4 {comentário} Nc6 3. Qh5 Nf6?? (3... g6) 4. Qxf7# 1-0'), true);
  await until(() => session.view.plies.length === 7 && !session.view.reviewing);
  const [, , , , , blunder, mate] = session.view.plies;
  assert.equal(blunder.cls, 'blunder');
  assert.equal(blunder.mate, 'allowed');
  assert.equal(mate.mate, 'found');
  assert.ok(blunder.best && blunder.best !== 'Nf6');
  assert.ok(session.view.scores[7] > 20000, 'mate conta para as brancas');
});

test('PGN com lance ilegal é recusado', async () => {
  const session = new AnalysisSession(await fakeEngine());
  assert.equal(await session.import('1. e4 e5 2. Ke3'), false);
  assert.equal(session.view.error, 'Ke3');
});
