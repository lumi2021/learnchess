// Os caminhos dos planos são possíveis no tabuleiro e as peças miram mesmo o que o texto diz.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { piecesAfter } from '../src/app/position.ts';
import { controlled } from '../src/layers/explain.ts';
import { possible } from '../scripts/possible.mjs';
import { bare, openingById } from '../src/layers/openings.ts';
import { PLANS } from '../src/openings/lessons.ts';
import { PREVIEWS } from '../src/openings/previews.ts';
import { enginePort } from '../scripts/engine-port.mjs';

const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

test('caminhos e alvos de todos os planos', async () => {
  const engine = await enginePort();
  for (const [key, plan] of Object.entries(PLANS)) {
    const opening = openingById(key);
    assert.ok(opening, `plano sem abertura: ${key}`);
    const id = opening.seq.join(' ');
    const base = [];
    for (const san of opening.seq) base.push((await engine.legal({ fen, moves: base })).find((m) => bare(m.san) === san).uci);

    let done = [];
    for (const [i, step] of plan.steps.entries()) {
      done = step.reset ? [...step.path] : [...done, ...step.path];
      const moves = [...base];
      for (const move of done) {
        assert.ok(possible(move, piecesAfter(moves)), `${id} passo ${i + 1}: ${move}`);
        moves.push(move);
      }
      /* a prévia é uma partida legal, com os dois lados jogando, que passa pelos lances do plano */
      const line = PREVIEWS[key][i].split(' ').filter(Boolean), played = [...base];
      for (const move of line) {
        assert.ok((await engine.legal({ fen, moves: played })).some((m) => m.uci === move), `${id} passo ${i + 1}: prévia ${move}`);
        played.push(move);
      }
      let at = 0;
      for (const move of done) assert.ok((at = line.indexOf(move, at) + 1), `${id} passo ${i + 1}: falta ${move}`);
      const pieces = piecesAfter(moves);
      for (const aim of step.aim) {
        const piece = pieces.find((p) => p.square === aim.slice(0, 2));
        assert.ok(piece, `${id} passo ${i + 1}: sem peça em ${aim}`);
        /* baterias: peças próprias no meio da linha não contam */
        const alone = pieces.filter((p) => p === piece || p.color !== piece.color || p.square === aim.slice(2));
        assert.ok(controlled(piece, alone).includes(aim.slice(2)), `${id} passo ${i + 1}: ${aim}`);
      }
    }
  }
});

test('os dois idiomas têm os mesmos textos', async () => {
  const pt = (await import('../src/openings/texts.pt.ts')).default;
  const en = (await import('../src/openings/texts.en.ts')).default;
  assert.deepEqual(Object.keys(pt.openings), Object.keys(en.openings));
  for (const [id, texts] of Object.entries(pt.openings)) {
    const other = en.openings[id];
    assert.deepEqual(Object.keys(texts), Object.keys(other), id);
    for (const part of ['moves', 'replies']) assert.deepEqual(Object.keys(texts[part] ?? {}), Object.keys(other[part] ?? {}), id);
    assert.equal(texts.plan?.length, other.plan?.length, id);
  }
});
