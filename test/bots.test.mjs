// Cada bot: retrato, falas, livro e um lance. Rode antes: npm run wasm
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { seeded } from '../scripts/bots-arena.mjs';
import { botMove } from '../src/layers/play.ts';
import { newMind } from '../src/layers/behaviour.ts';
import { ALL_BOTS as BOTS } from '../src/bots/index.ts';
import { pick } from '../src/bots/pick.ts';

const engine = await enginePort();
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

test('retratos: o arquivo existe e tem os rostos usados', () => {
  for (const bot of BOTS) {
    const png = readFileSync(new URL('../public/' + bot.portrait.sheet, import.meta.url));
    assert.equal(png.readUInt32BE(16), bot.portrait.columns * bot.portrait.size, bot.id);
    const rows = png.readUInt32BE(20) / bot.portrait.size;
    assert.ok(Object.values(bot.portrait.faces).every((i) => i < rows * bot.portrait.columns), bot.id);
    for (const face of [...Object.values(bot.faceFor), ...(bot.personas ?? []).map((p) => p.face ?? 'neutral')])
      assert.ok(face in bot.portrait.faces, `${bot.id}: ${face}`);
  }
});

test('falas nas duas línguas, inclusive das personas', async () => {
  for (const bot of BOTS) {
    for (const load of [bot.lines, ...(bot.personas ?? []).flatMap((p) => p.lines ?? [])]) {
      for (const lang of ['pt', 'en']) {
        const tree = await load(lang);
        const found = pick(tree, 'start', [], { plies: 0, check: false, targets: [], botClock: Infinity, playerClock: Infinity, moveTime: 0 });
        assert.ok(found?.list.length, `${bot.id} ${lang} sem fala de início`);
      }
    }
  }
});

test('livros só têm lances legais', async () => {
  for (const bot of BOTS) {
    const walk = async (node, moves) => {
      for (const [san, child] of Object.entries(node)) {
        const m = (await engine.legal({ fen: START, moves })).find((x) => x.san.replace(/[+#]/g, '') === san.replace(/[+#]/g, ''));
        assert.ok(m, `${bot.id}: ${san} depois de ${moves.join(' ')}`);
        if (child.next) await walk(child.next, [...moves, m.uci]);
      }
    };
    await walk(await bot.book(), []);
  }
});

test('todo bot joga os primeiros lances', async () => {
  const random = seeded(3);
  for (const bot of BOTS) {
    const d = await botMove(engine, { traits: bot.traits, book: await bot.book() }, newMind(), { fen: START, moves: [] }, [], random);
    assert.ok((await engine.legal({ fen: START, moves: [] })).some((m) => m.uci === d.move), bot.id);
  }
});
