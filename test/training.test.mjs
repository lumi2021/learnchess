// Treino: gabarito da leitura (engine) e livro de aberturas. Rode antes: npm run wasm
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { instantiate } from '../src/engine/wasm.ts';
import { positionCommand } from '../src/engine/protocol.ts';
import { correct, keyOf, parseRelations, score } from '../src/layers/reading.ts';
import { bookMoves, follow, nameAt, OPENINGS, pickLine } from '../src/layers/openings.ts';

const engine = await instantiate(readFileSync(new URL('../src/engine/engine.wasm', import.meta.url)));
const relations = (fen, moves = []) => {
  engine.command(positionCommand({ fen, moves }));
  return parseRelations(engine.command('relations')).map((x) => keyOf(x) + (x.via ? ' ' + x.via : ''));
};

test('cravada, defesa, ameaça e peça sem defesa', () => {
  /* bispo b5 crava o cavalo c6 contra o rei e8; b7 defende c6 */
  const found = relations('4k3/1p6/2n5/1B6/8/8/8/4K3 b - - 0 1');
  assert.ok(found.includes('pin b5 e8 c6'));
  assert.ok(found.includes('defense b7 c6'));
  assert.ok(found.includes('passive b5 c6'));
  assert.ok(found.includes('loose b5 b5'));
});

test('xeque e captura que ganha material', () => {
  const found = relations('4k3/8/8/8/8/8/4q3/4K2R w - - 0 1');
  assert.ok(found.includes('check e2 e1'));
  assert.ok(found.includes('active e1 e2'));
});

test('peça cravada não defende fora da linha', () => {
  const found = relations('4k3/4n3/8/3p4/8/8/8/4R1K1 b - - 0 1');
  assert.ok(!found.includes('defense e7 d5'));
  assert.ok(found.includes('loose d5 d5'));
});

test('correção e pontos', () => {
  const items = parseRelations('check e2 e1\nloose a1 a1');
  const out = correct(items, [items[0], { type: 'pin', from: 'a1', to: 'a2' }]);
  assert.deepEqual([out.right.length, out.wrong.length, out.missed.length], [1, 1, 1]);
  assert.equal(score(2, 0, 0, 5).score, 1000);
  assert.ok(score(1, 1, 1, 500).score < 200);
});

test('toda linha do livro é jogável', () => {
  const seen = new Set();
  for (const line of OPENINGS.flatMap((o) => o.lines)) {
    if (seen.has(line.join(' '))) continue;
    seen.add(line.join(' '));
    const moves = [];
    for (const san of line) {
      engine.command(positionCommand({ fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', moves }));
      const found = engine.command('legal').split(' ').slice(1).map((x) => x.split(':')).find(([, s]) => s.replace(/[+#]/g, '') === san);
      assert.ok(found, `${line.join(' ')}: ${san}`);
      moves.push(found[0]);
    }
  }
});

test('livro: nome, continuações e linha seguida', () => {
  assert.equal(nameAt(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']).pt, 'Abertura Italiana');
  assert.equal(bookMoves([])[0].san, 'e4');
  const italian = OPENINGS.find((o) => o.name.pt === 'Abertura Italiana');
  const line = pickLine(italian, null, () => false, () => false, () => 0);
  assert.deepEqual(follow(italian, line, line.slice(0, 3)), line);
  assert.equal(follow(italian, line, ['d4']), null);
});
