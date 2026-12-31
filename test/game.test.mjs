// Partidas pela mesma classe que a tela usa, com um jogador que sorteia os lances.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { enginePort } from '../scripts/engine-port.mjs';
import { instantiate } from '../src/engine/wasm.ts';
import { positionCommand } from '../src/engine/protocol.ts';
import { BotGame } from '../src/app/game.ts';
import { ALL_BOTS as BOTS } from '../src/bots/index.ts';
import { seeded } from '../scripts/bots-arena.mjs';

async function fakeEngine() {
  const port = await enginePort();
  const facts = await instantiate(readFileSync(new URL('../src/engine/engine.wasm', import.meta.url)));
  return {
    state: port.state, legalMoves: port.legal, describe: port.describe,
    analyze: (game, { depth, multipv }) => port.analyze(game, depth, multipv),
    facts: async (game, pv) => { facts.command(positionCommand(game)); return facts.command(['facts', ...pv].join(' ')); },
    relations: async (game) => { facts.command(positionCommand(game)); return facts.command('relations'); },
    setBot: async () => {}, stop: async () => {},
  };
}

async function playOut(id, plies) {
  const bot = BOTS.find((b) => b.id === id), game = new BotGame(await fakeEngine(), bot), random = seeded(7);
  game.sound = false;
  const said = [];
  game.subscribe(() => { const b = game.view.bubble?.pt; if (b && b !== said.at(-1)) said.push(b); });
  await game.start('w');
  while (game.view.moves.length < plies && !game.view.over) {
    assert.ok(game.view.legal.length, 'sem lances para o jogador');
    await game.move(game.view.legal[Math.floor(random() * game.view.legal.length)].uci);
    assert.equal(game.view.error, null);
  }
  const view = game.view;
  game.dispose();
  return { view, said };
}

test('o professor vira Evil Coach quando o jogador está perdendo', async () => {
  const { view, said } = await playOut('coach', 30);
  assert.equal(view.persona?.id ?? 'evil', 'evil', 'devia ter trocado ou já acabado');
  assert.ok(said.length > 3, said.join(' / '));
  console.log(said.slice(0, 12).join('\n'));
});

test('iniciante fala e a partida segue sem erro', async () => {
  const { said } = await playOut('pipoca', 40);
  assert.ok(said.length > 1, said.join(' / '));   // quantas ele solta depende do sorteio
  console.log(said.slice(0, 12).join('\n'));
  assert.ok(said.every((t) => !/\{\w+\}/.test(t)));
});

test('relógio: desconta, soma o acréscimo e derruba quem estoura', async () => {
  const bot = BOTS.find((b) => b.id === 'pipoca'), game = new BotGame(await fakeEngine(), bot, { base: 4000, inc: 1000 });
  game.sound = false;
  await game.start('w');
  assert.equal(game.view.running, null);
  await game.move(game.view.legal[0].uci);
  assert.equal(game.view.running, 'w');
  assert.ok(game.view.clock.w > 4500 && game.view.clock.b > 3000);
  await new Promise((r) => setTimeout(r, game.remaining('w') + 200));
  assert.deepEqual(game.view.over, { winner: 'bot', why: 'timeout' });
  game.dispose();
});

test('conselhos: o professor avisa dos perigos e explica o plano', async () => {
  const found = new Set();
  for (const seed of [1, 2, 3, 4]) {
    const bot = BOTS.find((b) => b.id === 'otavio'), game = new BotGame(await fakeEngine(), { ...bot, coaching: { warn: { attacked: 1, loose: 1, coming: 1 }, strategy: 1 } });
    const random = seeded(seed), say = game.say.bind(game), show = game.show.bind(game);
    game.say = async (m) => { const ok = await say(m); if (ok && m[0] === 'advice.warn') found.add(m[3].warning); return ok; };
    game.show = (lines) => { if (game.view.moves.length >= 10 && game.view.marks.length >= 0) found.add('line'); show(lines); };
    game.later = (_, fn) => fn();
    game.sound = false;
    await game.start('w');
    while (game.view.moves.length < 30 && !game.view.over) await game.move(game.view.legal[Math.floor(random() * game.view.legal.length)].uci);
    if (game.explained.length) found.add('plan:' + game.explained[0]);
    await new Promise((r) => setTimeout(r, 0));
    game.dispose();
  }
  console.log('# conselhos vistos:', [...found].join(' '));
  assert.ok(found.has('attacked'));
  assert.ok([...found].some((x) => x.startsWith('plan:')), 'nenhum plano explicado');
});
