// Passos da explicação e livros de bot por id ou SAN.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bookOptions } from '../src/layers/behaviour.ts';
import { ALL, explained, lessonOf, mainLine, openingAt, openingById, parentOf, planView } from '../src/layers/openings.ts';
import { PLANS } from '../src/openings/lessons.ts';

test('um lance por passo, extras na posição da abertura, e o plano não é herdado', () => {
  const italian = openingById('italian-game'), steps = lessonOf(italian);
  /* só o que é da Italiana: os quatro lances antes de Bc4 são das aberturas anteriores */
  assert.equal(steps[0].ply, 5);
  assert.equal(steps.length, 1 + PLANS['italian-game'].steps.length);
  assert.deepEqual(lessonOf(openingById('kings-pawn-opening'))[0], { ply: 1 });
  /* vindo da Italiana, o Evans começa em ...Bc5, o lance seguinte */
  assert.deepEqual(lessonOf(openingById('evans-gambit'), 5).slice(0, 2), [{ ply: 6 }, { ply: 7 }]);
  for (const o of ALL) {
    const before = parentOf(o)?.seq.length ?? 0;
    if (!explained(o)) assert.deepEqual(lessonOf(o), mainLine(o).slice(before).map((_, i) => ({ ply: before + i + 1 })), o.id);
    /* a linha nunca entra em outra abertura */
    const line = mainLine(o);
    for (let n = o.seq.length + 1; n <= line.length; n++) assert.equal(openingAt(line.slice(0, n)), undefined, o.id);
  }
});

test('o passo extra desenha o trajeto de uma peça só', () => {
  for (const [id, plan] of Object.entries(PLANS)) plan.steps.forEach((_, i) => {
    const { route } = planView(id, i);
    route.slice(1).forEach((move, n) => assert.equal(route[n].slice(2, 4), move.slice(0, 2), id));
  });
  const { before, route } = planView('italian-game', 2);
  assert.deepEqual(route, ['d1b3']);
  assert.equal(before.length % 2, 1);   // preta, c3, preta: as brancas têm a vez
});

test('livro de bot por id ou por SAN', () => {
  const byId = { 'italian-game': { weight: 3 } };
  assert.deepEqual(bookOptions(byId, ['e4', 'e5', 'Nf3', 'Nc6']), [{ san: 'Bc4', weight: 3 }]);
  assert.deepEqual(bookOptions(byId, []), [{ san: 'e4', weight: 3 }]);
  assert.deepEqual(bookOptions(byId, ['e4']), []);                 // o lance das pretas não é escolha deste id
  const mixed = { 'sicilian-defense': { weight: 5 }, d4: { weight: 2 } };
  assert.deepEqual(bookOptions(mixed, ['e4']), [{ san: 'c5', weight: 5 }]);
  assert.deepEqual(bookOptions(mixed, []), [{ san: 'd4', weight: 2 }]);
});
