// Tipo de cada seta e o formato em L do cavalo.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { piecesAfter } from '../src/app/position.ts';
import { aimKind, moveKind, pinnedTo, route } from '../src/layers/arrows.ts';

const pieces = (fen) => piecesAfter([], fen);

test('ataque, defesa, controle, captura e cravada', () => {
  /* bispo b5 crava o cavalo c6 contra o rei e8 */
  const found = pieces('4k3/8/2n5/1B6/8/8/3P4/4K3 w - - 0 1');
  assert.equal(aimKind('b5', 'c6', found), 'pin');
  assert.equal(pinnedTo('b5', 'c6', found), 'e8');
  assert.equal(aimKind('e1', 'd2', found), 'defend');
  assert.equal(aimKind('b5', 'a4', found), 'control');
  assert.equal(moveKind('b5c6', found), 'capture');
  assert.equal(moveKind('b5a4', found), 'move');
  assert.equal(aimKind('b5', 'c6', pieces('8/8/2n5/1B6/8/8/8/4K2k w - - 0 1')), 'attack');
  /* peão na frente de um cavalo não conta como cravada */
  assert.equal(aimKind('c4', 'f7', pieces('6n1/5p2/8/8/2B5/8/8/4K2k w - - 0 1')), 'attack');
});

test('o cavalo anda em L, primeiro o lado longo; as outras peças em reta', () => {
  assert.deepEqual(route('g1', 'f3', false), [{ x: 6.5, y: 7.5 }, { x: 6.5, y: 5.5 }, { x: 5.5, y: 5.5 }]);
  assert.deepEqual(route('b1', 'd2', false), [{ x: 1.5, y: 7.5 }, { x: 3.5, y: 7.5 }, { x: 3.5, y: 6.5 }]);
  assert.equal(route('c4', 'f7', false).length, 2);
  assert.equal(route('e2', 'e4', true).length, 2);
});
