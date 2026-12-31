// O WASM e o protocolo, como o worker os usa. Rode antes: npm run wasm
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { instantiate } from '../src/engine/wasm.ts';
import { parseInfo, parseLegal, parseState, positionCommand } from '../src/engine/protocol.ts';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url));
const manifest = JSON.parse(read('public/weights/manifest.json'));
const engine = await instantiate(read('src/engine/engine.wasm'));
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const set = (fen, moves = []) => assert.equal(engine.command(positionCommand({ fen, moves })), 'ok');

test('a rede do manifesto carrega; arquivo estragado não', () => {
  assert.equal(engine.loadNet(read('public/weights/' + manifest.net)), true);
  assert.equal(engine.loadNet(new Uint8Array([1, 2, 3])), false);
});

test('lances, SAN e estado', () => {
  set(START, ['e2e4', 'e7e5']);
  assert.equal(parseState(engine.command('state')).status, 'playing');
  assert.ok(parseLegal(engine.command('legal')).some((m) => m.uci === 'g1f3' && m.san === 'Nf3'));
});

test('encontra o mate do pastor', () => {
  set(START, ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']);
  const analysis = parseInfo(engine.command('go depth 4'));
  assert.equal(analysis.lines[0].pv[0], 'h5f7');
  assert.equal(analysis.lines[0].mate, 1);
});

test('várias linhas saem em ordem', () => {
  set(START);
  const { lines } = parseInfo(engine.command('go depth 7 multipv 4'));
  assert.equal(new Set(lines.map((l) => l.pv[0])).size, 4);
  lines.slice(1).forEach((l, i) => assert.ok(l.cp <= lines[i].cp));
});
