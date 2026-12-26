import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import '../src/load-engine.js';

const C = globalThis.Chess;
const root = new URL('../src/bots/', import.meta.url);
const files = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
  .flatMap((d) => readdirSync(new URL(d.name + '/', root)).filter((f) => !/^(lines[.]|evil[.]|openings[.])/.test(f)).map((f) => d.name + '/' + f));
/* os arquivos só importam tipos e shared (sem extensão): resolve isso para o Node */
import { register } from 'node:module';
register('data:text/javascript,export const resolve = (s, c, next) => next(s.startsWith(".") && !/[.](ts|js|mjs|json)$/.test(s) && c.parentURL.includes("/src/bots/") ? s + ".ts" : s, c);');
const { pick } = await import('../src/bots/pick.ts');
const bots = await Promise.all(files.map(async (f) => (await import('../src/bots/' + f)).default));

/* todos os ramos da árvore: [caminho, lista] */
const leaves = (node, path = []) => Array.isArray(node) ? [[path.join('.'), node]] : Object.entries(node).flatMap(([k, v]) => leaves(v, [...path, k]));
const texts = (line) => (typeof line === 'string' ? [line] : line.lines);

// test('ids únicos e falas iguais nas duas línguas', () => {
//   assert.equal(new Set(bots.map((b) => b.id)).size, bots.length);
//   for (const b of bots) {
//     const pt = leaves(b.lines.pt), en = new Map(leaves(b.lines.en));
//     assert.deepEqual([...en.keys()].sort(), pt.map(([k]) => k).sort(), b.id);
//     for (const [path, list] of pt) {
//       const other = en.get(path), where = b.id + ' ' + path;
//       assert.ok(list.length, where);
//       assert.equal(other.length, list.length, where);
//       list.forEach((line, i) => {
//         assert.equal(other[i].kind, line.kind, where);
//         assert.equal(texts(other[i]).length, texts(line).length, where);
//         assert.ok(texts(line).every((t) => t && t === t.trim()), where);
//       });
//       const plain = list.filter((l) => typeof l === 'string');
//       assert.equal(new Set(plain).size, plain.length, 'fala repetida: ' + where);
//     }
//   }
// });

test('pick: casos, default e caminhos que não existem', () => {
  const tree = { me: { fork: { royal: ['r'], 2: ['dois'], default: ['d'] }, pin: ['p'] }, thinking: ['t'], you: { check: { discovered: ['x'] } } };
  assert.deepEqual(pick(tree, 'me.fork', ['royal', '2']), { path: 'me.fork.royal', list: ['r'] });
  assert.deepEqual(pick(tree, 'me.fork', ['3+', 'king']), { path: 'me.fork.default', list: ['d'] });
  assert.deepEqual(pick(tree, 'thinking', ['winning']), { path: 'thinking', list: ['t'] });
  assert.equal(pick(tree, 'you.check'), null);
  assert.equal(pick(tree, 'me.sacrifice'), null);
  assert.equal(pick(tree, 'thinking.winning'), null);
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
