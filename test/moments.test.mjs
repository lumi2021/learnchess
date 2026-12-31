// Momentos que o bot comenta, comportamentos próprios e lances de livro.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { baits, moments, newPin, sacrificeOf } from '../src/layers/moments.ts';
import { classify } from '../src/layers/analysis.ts';
import { inBook } from '../src/layers/openings.ts';
import pipoca from '../src/bots/pipoca/bot.ts';
import otavio from '../src/bots/otavio/bot.ts';

const move = (over) => ({ uci: 'a1a2', takes: 0, gain: 0, loss: 0, at: null, old: false, ...over });
const names = (list) => list.map((m) => m[0]);

test('sacrifício, cravada e isca', () => {
  const pieces = [{ square: 'h7', type: 'b' }, { square: 'f6', type: 'n' }];
  assert.equal(sacrificeOf(move({ loss: 320, takes: 100, at: 'h7' }), pieces), 'bishop');
  assert.equal(sacrificeOf(move({ loss: 320, takes: 300, at: 'h7' }), pieces), undefined);
  assert.equal(sacrificeOf(move({ loss: 320, at: 'h7', old: true }), pieces), undefined);
  assert.deepEqual(newPin('', 'pin g5 d8 f6', 'g5', pieces), { piece: 'knight', square: 'f6' });
  assert.equal(newPin('pin h4 d8 f6', 'pin g5 d8 f6', 'g5', pieces), undefined);
  const list = [move({ uci: 'd1d8', takes: 900, gain: 400 }), move({ uci: 'f3e5', takes: 300, gain: 300 })];
  assert.deepEqual(baits(list, new Map([['d1d8', -600], ['f3e5', 40], ['a2a3', 20]])), ['d1d8']);
});

test('do mais raro ao mais comum', () => {
  const base = { uci: 'c4f7', san: 'Bxf7+', piece: 'b', taken: 'p', themes: [] };
  const brilliant = moments({ ...base, cls: 'brilliant', sacrificed: 'bishop' }, 'player', [], () => 0);
  assert.deepEqual(names(brilliant), ['you.brilliant', 'you.sacrifice', 'you.check']);
  assert.equal(brilliant[0][3].quality, 'brilliant');
  assert.deepEqual(names(moments({ ...base, cls: 'blunder', fell: true }, 'player', [], () => 0)), ['you.trap', 'you.blunder', 'you.check']);
  assert.equal(names(moments({ ...base, san: 'Bg5', taken: null, cls: 'best', pinned: { piece: 'knight', square: 'f6' }, baited: true }, 'bot', [], () => 0))[0], 'me.trap');
});

test('comportamentos do Pipoca e do Otávio', () => {
  assert.match(pipoca.quirk('me.check', { checksGiven: 3 }).pt, /número 3/);
  assert.equal(pipoca.quirk('me.check', { checksGiven: 2 }), undefined);
  assert.ok(otavio.personas[0].when({ pieces: 4 }));
  assert.ok(!otavio.personas[0].when({ pieces: 10 }));
});

test('lance de livro', () => {
  assert.ok(inBook(['e4', 'c5']));
  assert.ok(!inBook(['h4', 'h5', 'Rh3']));
  const j = { before: 30, after: 20, second: 25, best: false, legal: 20, sacrifice: 0, previousLoss: 0, recapture: false };
  assert.equal(classify({ ...j, book: true }).cls, 'book');
  assert.equal(classify({ ...j, after: -600, book: true }).cls, 'blunder');
});
