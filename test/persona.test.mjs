/* Personas dos bots. Rode com: npm test */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { register } from 'node:module';

/* as falas importam sem extensão (como o Vite aceita); o Node precisa de ajuda para achar o .ts */
register('data:text/javascript,export async function resolve(s,c,n){try{return await n(s,c)}catch(e){try{return await n(s+".ts",c)}catch{throw e}}}');
const load = (file) => import('../src/bots/' + file + '.ts');
const [{ byWinChance, dress }, { EVIL_EN }, { EVIL_PT }, { LINES_EN }, { LINES_PT }] =
  await Promise.all(['persona', 'coach/evil.en', 'coach/evil.pt', 'coach/lines.en', 'coach/lines.pt'].map(load));

const leaves = (node, path = []) => Array.isArray(node) ? [[path.join('.'), node.length]] : Object.entries(node).flatMap(([k, v]) => leaves(v, [...path, k]));

test('troca pela chance de vitória, com folga no meio', () => {
  const choose = byWinChance({ below: 'evil' });
  const at = (winChance, current) => choose({ winChance }, current);
  assert.equal(at(40, null), 'evil');
  assert.equal(at(60, 'evil'), null);
  assert.equal(at(51, 'evil'), 'evil');
  assert.equal(at(49, null), null);
  assert.equal(at(null, 'evil'), 'evil');
});
test('a persona troca só o que declara', () => {
  const bot = { look: { bg: 'a', skin: 's' }, lines: 'normais', personas: { x: { look: { bg: 'b' } } } };
  assert.deepEqual(dress(bot, 'x'), { look: { bg: 'b', skin: 's' }, lines: 'normais' });
  assert.equal(dress(bot, null).look.bg, 'a');
});
test('Goth.exe: em cada lado, as duas línguas cobrem os mesmos momentos', () => {
  for (const [pt, en] of [[LINES_PT, LINES_EN], [EVIL_PT, EVIL_EN]]) assert.deepEqual(leaves(en).map(([k]) => k.replace(/\.\d+/g, '')), leaves(pt).map(([k]) => k.replace(/\.\d+/g, '')));
});

test('formato por fases: a fase certa soma com "any" e os momentos do chat viram eventos', async () => {
  const { pick } = await load('pick');
  const say = (moment, facts, cases = []) => pick(EVIL_PT, moment, cases, facts)?.list ?? [];
  const has = (list, text) => list.some((l) => typeof l === 'string' && l.includes(text));
  assert.ok(has(say('me.capture', { captured: 'queen', pieces: 10, plies: 30 }), 'A dama.'));
  assert.ok(has(say('you.capture', { captured: 'queen', pieces: 10, plies: 30 }), 'Minha dama'));
  assert.ok(has(say('you.blunder', { pieces: 10, plies: 30 }), 'O QUE FOI ISSO'));
  assert.ok(has(say('thinking', { pieces: 2, plies: 90 }), 'Final.'));
  assert.ok(has(say('end.win', {}, ['resign']), 'Desistiu'));
  for (const moment of ['start', 'enter', 'opening', 'idle', 'idle.waiting', 'me.default', 'me.check', 'me.fork', 'me.pin', 'me.sacrifice', 'me.trap', 'me.promotion', 'me.mistake', 'me.brilliant', 'you.great', 'you.brilliant', 'you.unexpected', 'you.mistake', 'both.castle', 'both.trade', 'both.enPassant', 'end.lose', 'end.draw'])
    assert.ok(say(moment, { who: 'bot', pieces: 10, plies: 30 }).length, moment);
});

test('falas de material e de peça solta só entram quando é verdade', async () => {
  const { pick } = await load('pick');
  const say = (moment, facts) => (pick(EVIL_PT, moment, [], { plies: 30, pieces: 10, playerLoose: 0, botLoose: 0, ...facts })?.list ?? []).filter((l) => typeof l === 'string').join('|');
  assert.match(say('thinking', { balance: 'ahead', material: 300 }), /Ganho no material/);
  assert.doesNotMatch(say('thinking', { balance: 'even', material: 0 }), /Ganho no material|Fique com as peças|solta|sem defes|trocar tudo/);
  assert.doesNotMatch(say('thinking', {}), /material|solta/i);
  assert.match(say('thinking', { playerLoose: 2, playerLoosePiece: 'queen' }), /Sua dama.*|Ah, várias/);
  assert.doesNotMatch(say('thinking', { playerLoose: 1, playerLoosePiece: 'rook' }), /Ah, várias|Sua dama/);
  assert.match(say('thinking', { mating: 'bot' }), /Já achei o mate/);
  assert.doesNotMatch(say('thinking', { mating: 'player' }), /Já achei o mate/);
  assert.match(say('me.capture', { captured: 'rook', free: true }), /de graça/);
  assert.doesNotMatch(say('me.capture', { captured: 'rook', free: false }), /de graça/);
  assert.doesNotMatch(say('me.capture', { captured: 'knight', free: false }), /doação/);
});

test('avisos do coach: várias falas por caso, somando as da peça e as da fase', async () => {
  const { pick } = await load('pick');
  for (const tree of [LINES_PT, LINES_EN, EVIL_PT, EVIL_EN]) {
    const n = (moment, facts) => pick(tree, moment, [], { pieces: 10, plies: 30, ...facts })?.list.length ?? 0;
    for (const warning of ['attacked', 'loose', 'coming']) assert.ok(n('advice.warn', { warning }) >= 4, warning);
    assert.ok(n('advice.warn', { warning: 'loose', piece: 'rook' }) > n('advice.warn', { warning: 'loose' }));
    assert.ok(n('advice.warn', { warning: 'loose', pieces: 2, plies: 90 }) > n('advice.warn', { warning: 'loose' }));
    for (const idea of ['kingAttack', 'storm', 'passer', 'outpost', 'file', 'fianchetto', 'break', 'weakPawn', 'develop']) assert.ok(n('advice.plan', { idea }) >= 3, idea);
    for (const method of ['tradeAttacker', 'addDefender', 'centre', 'blockade', 'attackPasser', 'evict', 'tradeIt', 'contest', 'tradeGuard', 'pryShield', 'holdCentre', 'defendPawn', 'strikeCentre', 'develop']) assert.ok(n('advice.counter', { method }) >= 3, method);
  }
});
