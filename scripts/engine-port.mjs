// EnginePort direto sobre o WASM (sem worker), para testes e medições.
import { existsSync, readFileSync } from 'node:fs';
import { instantiate } from '../src/engine/wasm.ts';
import { parseInfo, parseLegal, parseState, positionCommand } from '../src/engine/protocol.ts';

const root = new URL('../', import.meta.url);
export async function enginePort() {
  const e = await instantiate(readFileSync(new URL('src/engine/engine.wasm', root)));
  const manifest = new URL('public/weights/manifest.json', root);
  if (existsSync(manifest)) e.loadNet(readFileSync(new URL('public/weights/' + JSON.parse(readFileSync(manifest)).net, root)));
  const at = (game, command) => { e.command(positionCommand(game)); return e.command(command); };
  return {
    state: async (game) => parseState(at(game, 'state')),
    legal: async (game) => parseLegal(at(game, 'legal')),
    async analyze(game, depth, multipv) {
      e.command('ucinewgame');   // um bot não herda o que outro calculou
      e.command(positionCommand(game));
      let last = null;
      for (let d = 1; d <= depth; d++) last = parseInfo(e.command(`go depth ${d} multipv ${multipv}`)) ?? last;
      return last;
    },
    describe: async (game, moves, full) => at(game, ['describe', full ? 1 : 0, ...moves].join(' ')),
  };
}
