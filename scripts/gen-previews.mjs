// Completa os caminhos dos planos com as respostas do adversário e grava src/openings/previews.ts.
// Uso: (cd engine && cargo build --release) && node scripts/gen-previews.mjs
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { piecesAfter } from '../src/app/position.ts';
import { controlled } from '../src/layers/explain.ts';
import { bare, openingAt, openingById, repliesAt } from '../src/layers/openings.ts';
import { PLANS } from '../src/openings/lessons.ts';
import { possible } from './possible.mjs';

const net = JSON.parse((await import('node:fs')).readFileSync('public/weights/manifest.json', 'utf8')).net;
const child = spawn('engine/target/release/engine', ['public/weights/' + net]);
const out = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
async function ask(moves, command) {
  child.stdin.write(`position startpos moves ${moves.join(' ')}\n${command}\nisready\n`);
  const lines = [];
  for (;;) {
    const { value } = await out.next();
    if (value === 'readyok') return lines.filter((l) => l !== 'ok');
    lines.push(value);
  }
}
const legal = async (moves) => (await ask(moves, 'legal')).join('').slice(6).split(' ').filter(Boolean).map((m) => m.split(':'));

/* a resposta deixa os lances que faltam do plano possíveis (sem contar outras respostas) */
function keeps(moves, rest, later, aim) {
  const done = [...moves];
  for (const move of rest) {
    if (!possible(move, piecesAfter(done))) return false;
    done.push(move);
  }
  const ahead = [...done];
  for (const move of later) {
    if (!possible(move, piecesAfter(ahead))) return false;
    ahead.push(move);
  }
  const pieces = piecesAfter(done);
  return aim.every((a) => {
    const piece = pieces.find((p) => p.square === a.slice(0, 2));
    return piece && controlled(piece, pieces.filter((p) => p === piece || p.color !== piece.color || p.square === a.slice(2))).includes(a.slice(2));
  });
}

const result = {};
for (const [id, plan] of Object.entries(PLANS)) {
  const base = [], sans = [];
  for (const san of openingById(id).seq) {
    const [uci, full] = (await legal(base)).find(([, s]) => bare(s) === san);
    base.push(uci); sans.push(bare(full));
  }
  let line = [], names = [];
  result[id] = [];
  for (const [i, step] of plan.steps.entries()) {
    if (step.reset) { line = []; names = []; }
    for (const [j, move] of step.path.entries()) {
      let moves = [...base, ...line], list = await legal(moves);
      if (!list.some(([uci]) => uci === move)) {
        /* vez do adversário: o lance do livro, se houver; senão o melhor da engine que não atrapalhe */
        const book = repliesAt([...sans, ...names]).map((r) => list.find(([, s]) => bare(s) === r.san)?.[0]).filter(Boolean);
        /* a engine dá as notas; "natural" é o que perde pouco para o melhor lance */
        const scored = (await ask(moves, 'go depth 8 multipv 40')).map((l) => l.match(/score (cp|mate) (-?\d+) .* pv (\S+)/)).filter(Boolean)
          .map(([, kind, n, uci]) => ({ uci, score: kind === 'cp' ? +n : Math.sign(+n) * 1e5 }));
        const natural = scored.filter((m) => m.score >= scored[0].score - 70).map((m) => m.uci);
        const rest = step.path.slice(j), later = [];
        for (const next of plan.steps.slice(i + 1)) { if (next.reset) break; later.push(...next.path); }
        /* não come uma peça que o plano acabou de colocar: o desenho ficaria sem ela */
        const placed = new Set(line.filter((_, k) => (base.length + k) % 2 === (plan.side === 'w' ? 0 : 1)).map((uci) => uci.slice(2, 4)));
        const safe = (uci) => !placed.has(uci.slice(2, 4)) && uci.length === 4;
        const good = [...book.filter((uci) => natural.includes(uci)), ...natural].filter(safe);
        /* resposta que forma outra abertura é uma variante, não um passo: só em último caso */
        const named = (uci) => openingAt([...sans, ...names, bare(list.find(([u]) => u === uci)[1])])?.official;
        const quiet = scored.map((m) => m.uci).filter((uci) => safe(uci) && !named(uci));
        const tries = [[good.filter((uci) => !named(uci)), later, step.aim], [quiet, later, []], [good, later, step.aim], [good, later, []], [scored.map((m) => m.uci).filter(safe), later, []], [good, [], []],
          [scored.map((m) => m.uci), [], []]];
        let reply, level = 0;
        for (; level < tries.length && !reply; level++) {
          const [order, ...wants] = tries[level];
          for (const uci of order) {
            const next = [...moves, uci];
            if ((await legal(next)).some(([m]) => m === move) && keeps(next, rest, ...wants)) { reply = uci; break; }
          }
        }
        if (!reply) throw new Error(`${id} passo ${i + 1}: sem resposta antes de ${move}`);
        if (level > 3) console.log(`  aviso (nível ${level}): ${id} passo ${i + 1}, ${move}`);
        names.push(bare(list.find(([uci]) => uci === reply)[1])); line.push(reply);
        moves = [...base, ...line]; list = await legal(moves);
      }
      names.push(bare(list.find(([uci]) => uci === move)[1])); line.push(move);
    }
    result[id].push(line.join(' '));
  }
  console.log(id, names.join(' '));
}
child.stdin.end('quit\n');

writeFileSync('src/openings/previews.ts', `/* Gerado por scripts/gen-previews.mjs: a linha completa de cada passo, a partir da posição da abertura,
   com as respostas do adversário entre os lances do plano. */
export const PREVIEWS: Record<string, string[]> = {
${Object.entries(result).map(([id, lines]) => `  '${id}': [\n${lines.map((l) => `    '${l}',\n`).join('')}  ],\n`).join('')}};
`);
