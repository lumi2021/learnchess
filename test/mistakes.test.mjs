/* Repetição espaçada e banco "Meus erros". Rode com: npm test */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { failed, INTERVALS, isDue, passed } from '../src/app/srs.ts';

const DAY = 864e5, now = new Date(2026, 0, 10, 15).getTime();
const days = (r) => Math.round((r.due - new Date(2026, 0, 10).getTime()) / DAY);

test('o intervalo cresce a cada acerto na data certa', () => {
  let r, t = now;
  for (const gap of INTERVALS) {
    const next = passed(r, t);
    assert.equal(Math.round((next.due - new Date(t).setHours(0, 0, 0, 0)) / DAY), gap);
    r = next; t = next.due;
  }
});
test('acertar antes da hora não adianta, e errar volta para amanhã', () => {
  const r = passed(undefined, now);
  assert.deepEqual(passed(r, now), r);
  assert.equal(isDue(r, now), false);
  assert.equal(days(failed(now)), 1);
  assert.equal(failed(now).step, 0);
});
