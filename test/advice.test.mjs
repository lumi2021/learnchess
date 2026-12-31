// Os conselhos do bot: o que ele avisa e como explica o plano.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ideasOf, methodAgainst, warnings } from '../src/layers/advice.ts';
import { fill } from '../src/layers/speech.ts';

const sharp = { calculation: { depth: 4, noise: 0 }, temperament: { composure: 1 } };
const none = { themes: [], plans: [], hanging: [] };

test('peça atacada: diz qual é, onde está e quem ataca; bot distraído não vê', () => {
  /* 1.e4 d5 2.Qg4: o bispo de c8 ganha a dama */
  const moves = ['e2e4', 'd7d5', 'd1g4'], facts = { ...none, hanging: ['g4'] };
  const [w] = warnings(moves, facts, 'w', sharp, () => 0.5);
  assert.deepEqual(w, { warning: 'attacked', square: 'g4', piece: 'q', by: 'b' });
  assert.deepEqual(warnings(moves, facts, 'w', { ...sharp, blind: { hanging: 1 } }, () => 0.5), []);
  assert.deepEqual(warnings(moves, facts, 'b', sharp, () => 0.5).filter((x) => x.square === 'g4'), [], 'a peça não é dele');
});

test('plano de desenvolver e um jeito de atrapalhar', () => {
  const moves = ['e2e4'], ideas = ideasOf(moves, ['g8f6', 'b1c3', 'b8c6'], [], 'b');
  assert.ok(ideas.some((i) => i.idea === 'develop'));
  const analysis = { depth: 1, lines: [{ cp: 0, pv: ['a2a3'] }] };
  assert.equal(methodAgainst(['e2e4', 'e7e5'], { idea: 'develop' }, analysis, 'b'), null);
  assert.equal(methodAgainst(['e2e4', 'e7e5'], { idea: 'develop' }, { depth: 1, lines: [{ cp: 0, pv: ['d2d4'] }] }, 'b'), 'strikeCentre');
});

test('lance ruim não vale como método', () => {
  const analysis = { depth: 1, lines: [{ cp: 100, pv: ['a2a3'] }, { cp: -200, pv: ['d2d4'] }] };
  assert.equal(methodAgainst(['e2e4', 'e7e5'], { idea: 'develop' }, analysis, 'b'), null);
});

test('marcadores dos conselhos', () => {
  assert.equal(fill('{M} quer {y} em {s} e {y2} em {s2}', 'pt', { piece: 'rook', square: 'a1', piece2: 'queen', square2: 'd1', by: 'knight' }), 'O cavalo quer a torre em a1 e a dama em d1');
  assert.equal(fill('{Plan}. {counter}', 'pt', { text: { pt: { plan: 'vou atacar', counter: 'defenda' }, en: { plan: 'x', counter: 'y' } } }), 'Vou atacar. defenda');
});

test('no conselho, a peça citada é sua e a que ameaça é minha', () => {
  assert.equal(fill('{Y} em {s}: {m} chega', 'pt', { piece: 'queen', square: 'd1', by: 'knight', owned: true }), 'Sua dama em d1: meu cavalo chega');
  assert.equal(fill('{y}', 'en', { piece: 'rook', owned: true }), 'your rook');
});
