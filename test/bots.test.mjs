import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import '../src/load-engine.js';

const C = globalThis.Chess;
const files = readdirSync(new URL('../src/bots/', import.meta.url)).filter((f) => !['index.ts', 'types.ts', 'shared.ts', '_modelo.ts'].includes(f));
/* os arquivos só importam tipos e shared (sem extensão): resolve isso para o Node */
import { register } from 'node:module';
register('data:text/javascript,export const resolve = (s, c, next) => next(s === "./shared" ? "./shared.ts" : s, c);');
const bots = await Promise.all(files.map(async (f) => (await import('../src/bots/' + f)).default));

test('ids únicos e falas iguais nas duas línguas', () => {
  assert.equal(new Set(bots.map((b) => b.id)).size, bots.length);
  for (const b of bots) {
    assert.deepEqual(Object.keys(b.lines.en).sort(), Object.keys(b.lines.pt).sort(), b.id);
    for (const [event, list] of Object.entries(b.lines.pt)) {
      assert.equal(b.lines.en[event].length, list.length, b.id + ' ' + event);
      assert.equal(new Set(list).size, list.length, 'fala repetida: ' + b.id + ' ' + event);
    }
  }
});
test('repertórios só têm lances legais', () => {
  for (const b of bots) for (const o of b.profile.openings) {
    const p = C.Position.fromFen(C.START_FEN);
    for (const san of o.moves.split(' ')) {
      const m = p.legalMoves().find((x) => p.san(x).replace(/[+#]/g, '') === san);
      assert.ok(m, b.id + ': ' + o.moves);
      p.make(m);
    }
  }
});
