// Os caminhos dos planos são possíveis no tabuleiro e as peças miram mesmo o que o texto diz.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { piecesAfter } from '../src/app/position.ts';
import { controlled } from '../src/layers/explain.ts';
import { bare, OPENINGS, planAt, planMoves } from '../src/layers/openings.ts';
import { enginePort } from '../scripts/engine-port.mjs';

const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/* o lance serve para a peça que está na casa (sem olhar de quem é a vez) */
function possible(move, pieces) {
  const from = move.slice(0, 2), to = move.slice(2, 4);
  const piece = pieces.find((p) => p.square === from), target = pieces.find((p) => p.square === to);
  if (!piece || target?.color === piece.color) return false;
  if (piece.type === 'k' && Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) === 2) {
    const between = to[0] === 'g' ? 'fg' : 'bcd';
    return ![...between].some((f) => pieces.some((p) => p.square === f + from[1]));
  }
  if (piece.type !== 'p') return controlled(piece, pieces).includes(to);
  if (from[0] !== to[0]) return !!target && controlled(piece, pieces).includes(to);
  const way = piece.color === 'w' ? 1 : -1, one = from[0] + (+from[1] + way), two = from[0] + (+from[1] + 2 * way);
  const free = (s) => !pieces.some((p) => p.square === s);
  return (to === one && free(one)) || (to === two && from[1] === (way === 1 ? '2' : '7') && free(one) && free(two));
}

test('caminhos e alvos de todos os planos', async () => {
  const engine = await enginePort();
  const done = new Set();
  /* todo começo de linha, para não pular um plano coberto por outro mais específico */
  for (const line of OPENINGS.flatMap((o) => [o.seq, ...o.lines]).flatMap((l) => l.map((_, n) => l.slice(0, n + 1)))) {
    const found = planAt(line);
    if (!found) continue;
    const seq = line.slice(0, found.ply), id = seq.join(' ');
    if (done.has(id)) continue;
    done.add(id);
    const base = [];
    for (const san of seq) base.push((await engine.legal({ fen, moves: base })).find((m) => bare(m.san) === san).uci);

    found.plan.steps.forEach((step, i) => {
      const moves = [...base, ...planMoves(found.plan, i)];
      for (const move of step.path) {
        assert.ok(possible(move, piecesAfter(moves)), `${id} passo ${i + 1}: ${move}`);
        moves.push(move);
      }
      const pieces = piecesAfter(moves);
      for (const aim of step.aim) {
        const piece = pieces.find((p) => p.square === aim.slice(0, 2));
        assert.ok(piece, `${id} passo ${i + 1}: sem peça em ${aim}`);
        /* baterias: peças próprias no meio da linha não contam */
        const alone = pieces.filter((p) => p === piece || p.color !== piece.color || p.square === aim.slice(2));
        assert.ok(controlled(piece, alone).includes(aim.slice(2)), `${id} passo ${i + 1}: ${aim}`);
      }
    });
  }
  const plans = (await import('../src/training/texts.pt.ts')).default.plans;
  assert.ok(done.size >= Object.keys(plans).length, `${done.size} planos alcançados`);
});

test('os dois idiomas têm os mesmos textos', async () => {
  const pt = (await import('../src/training/texts.pt.ts')).default;
  const en = (await import('../src/training/texts.en.ts')).default;
  assert.deepEqual(Object.keys(pt.notes), Object.keys(en.notes));
  const steps = (t) => Object.entries(t.plans).map(([id, s]) => [id, s.length]);
  assert.deepEqual(steps(pt), steps(en));
});
