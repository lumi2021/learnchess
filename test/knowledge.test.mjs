// A camada de Conhecimento sobre o WASM. Rode antes: npm run wasm
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { instantiate } from '../src/engine/wasm.ts';
import { parseInfo, positionCommand } from '../src/engine/protocol.ts';
import { createKnowledge } from '../src/layers/knowledge.ts';

const engine = await instantiate(readFileSync(new URL('../src/engine/engine.wasm', import.meta.url)));
const knowledge = createKnowledge(async (game, pv) => {
  engine.command(positionCommand(game));
  return engine.command(['facts', ...pv].join(' '));
});
const analyze = (game) => {
  engine.command(positionCommand(game));
  return parseInfo(engine.command('go depth 7')) ?? { depth: 0, lines: [] };
};
const FORK = { fen: 'r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1', moves: [] };
const judge = (game, move) => knowledge.judge(game, move, analyze(game), analyze({ ...game, moves: [...game.moves, move] }));

test('garfo disponível, feito e perdido', async () => {
  const facts = await knowledge.read(FORK, analyze(FORK));
  assert.ok(facts.themes.some((t) => t.theme === 'fork' && t.status === 'available' && t.squares[0] === 'c7'));
  assert.ok((await judge(FORK, 'd5c7')).some((t) => t.theme === 'fork' && t.status === 'done'));
  assert.ok((await judge(FORK, 'e1d1')).some((t) => t.theme === 'fork' && t.status === 'missed'));
});

test('garfo que entrega o cavalo falha', async () => {
  /* c7 é defendida pela dama */
  const game = { fen: 'r2qk3/8/8/3N4/8/8/4P3/4K3 w - - 0 1', moves: [] };
  assert.ok((await judge(game, 'd5c7')).some((t) => t.theme === 'fork' && t.status === 'failed'));
});

test('ameaça do adversário e peça solta', async () => {
  const game = { fen: 'r3k3/8/8/8/1n6/8/8/R3K3 w - - 0 1', moves: [] };
  const facts = await knowledge.read(game, analyze(game));
  assert.ok(facts.themes.some((t) => t.theme === 'fork' && t.status === 'threatened' && t.by === 'black'));
});

const themesOf = async (game, pv) => (await knowledge.read(game, { depth: 1, lines: [{ pv }] })).themes.filter((t) => t.status === 'available').map((t) => t.theme);

test('desvio, sobrecarga e lance intermediário', async () => {
  /* o rei guarda a dama; o xeque o obriga a largar */
  assert.ok((await themesOf({ fen: '8/6k1/5q2/8/8/8/5Q2/6KR w - - 0 1', moves: [] }, ['h1h7', 'g7h7', 'f2f6'])).includes('deflection'));
  /* a dama guarda o cavalo e o bispo ao mesmo tempo */
  assert.ok((await themesOf({ fen: '1b1q2k1/5ppp/8/3n4/5B2/2N4P/5PP1/6K1 w - - 0 1', moves: [] }, ['c3d5', 'd8d5', 'f4b8'])).includes('overload'));
  /* o bispo acabou de tomar em c3: antes de retomar, a torre toma outra com xeque */
  const game = { fen: '4r1k1/5pp1/7p/8/1b6/2N5/1P3PPP/4R1K1 b - - 0 1', moves: ['b4c3'] };
  assert.ok((await themesOf(game, ['e1e8', 'g8h7', 'b2c3'])).includes('zwischenzug'));
  assert.ok(!(await themesOf(game, ['b2c3', 'e8e1'])).includes('zwischenzug'));
});
