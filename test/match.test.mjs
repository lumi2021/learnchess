/* Falas por padrão (bots/match.ts). Rode com: npm test */
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { register } from 'node:module';
import { test } from 'node:test';

register('data:text/javascript,export async function resolve(s,c,n){try{return await n(s,c)}catch(e){try{return await n(s+".ts",c)}catch{throw e}}}');
const load = (file) => import('../src/bots/' + file + '.ts');
const { match, when, otherwise, over, under, not, has, matches, unreachable, isMatch } = await load('match');
const { pick } = await load('pick');

test('várias condições juntas; vale o primeiro caso que bater', () => {
  const tree = { me: { capture: match(
    when({ piece: 'queen', by: 'pawn' }, ['peão na dama']),
    when({ piece: ['rook', 'queen'], material: over(300) }, ['ganhando']),
    when({ piece: not('pawn'), when: (f) => f.plies < 10 }, ['cedo']),
    otherwise(['outra']),
  ) } };
  const say = (facts) => pick(tree, 'me.capture', [], facts).list[0];
  assert.equal(say({ piece: 'queen', by: 'pawn', material: 900 }), 'peão na dama');
  assert.equal(say({ piece: 'rook', material: 400 }), 'ganhando');
  assert.equal(say({ piece: 'knight', plies: 4 }), 'cedo');
  assert.equal(say({ piece: 'knight', plies: 40 }), 'outra');
});
test('o que não se sabe não bate, e sem caso o bot fica quieto', () => {
  assert.equal(matches({ piece: not('pawn') }, {}), false);
  assert.equal(matches({ winChance: under(30) }, { winChance: null }), false);
  assert.equal(matches({ targets: has('king', 'queen') }, { targets: ['queen', 'rook', 'king'] }), true);
  assert.equal(pick({ idle: match(when({ check: true }, ['x'])) }, 'idle', [], { check: false }), null);
});
test('acusa caso que nunca seria escolhido', () => {
  assert.deepEqual(unreachable(match(when({ piece: ['rook', 'queen'] }, []), when({ piece: 'queen', by: 'pawn' }, []), otherwise([]), when({ check: true }, []))), [1, 3]);
});
test('nenhum bot tem caso inalcançável, e as duas línguas testam os mesmos padrões', async () => {
  const shapes = (node, path, out) => {
    if (Array.isArray(node)) return out;
    if (isMatch(node)) {
      assert.deepEqual(unreachable(node), [], path);
      node.match.forEach((c, i) => { out.push(path + '#' + i + ':' + Object.keys(c.pattern).join()); shapes(c.say, path + '#' + i, out); });
    } else for (const [k, v] of Object.entries(node)) shapes(v, path + '.' + k, out);
    return out;
  };
  const dir = new URL('../src/bots/', import.meta.url);
  for (const bot of readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const files = readdirSync(new URL(bot.name, dir));
    if (!files.includes('lines.pt.ts')) continue;
    const [pt, en] = await Promise.all(['lines.pt', 'lines.en'].map((f) => load(bot.name + '/' + f)));
    assert.deepEqual(shapes(Object.values(en)[0], bot.name, []), shapes(Object.values(pt)[0], bot.name, []));
  }
});
