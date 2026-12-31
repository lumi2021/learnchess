// Mede a engine (o mesmo WASM do app) contra o Stockfish limitado ou contra ela mesma sem rede.
// Uso: node scripts/match.mjs <rede> <partidas> <ms por lance> <elo do stockfish | material>
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { instantiate } from '../src/engine/wasm.ts';
import { parseInfo, parseLegal, parseState, positionCommand } from '../src/engine/protocol.ts';

const [netFile, games = '20', ms = '150', opponent = 'material'] = process.argv.slice(2);
const wasm = readFileSync(new URL('../src/engine/engine.wasm', import.meta.url));
const OPENINGS = ['', 'e2e4 e7e5 g1f3 b8c6', 'e2e4 c7c5 g1f3 d7d6', 'd2d4 d7d5 c2c4 e7e6', 'd2d4 g8f6 c2c4 g7g6', 'c2c4 e7e5 b1c3 g8f6', 'e2e4 e7e6 d2d4 d7d5', 'g1f3 d7d5 g2g3 g8f6', 'e2e4 c7c6 d2d4 d7d5', 'd2d4 g8f6 c2c4 e7e6'];
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

async function ours(net, bot = process.env.BOT) {
  const e = await instantiate(wasm);
  if (net && !e.loadNet(readFileSync(net))) throw new Error('rede inválida');
  /* BOT=camada.bot mede a rede com a camada de um bot */
  if (net && bot && !e.loadBot(readFileSync(bot))) throw new Error('camada inválida');
  return {
    e,
    reset: () => e.command('ucinewgame'),
    move(game) {
      e.command(positionCommand(game));
      const until = performance.now() + +ms;
      let best;
      for (let d = 1; d < 40; d++) {
        const a = parseInfo(e.command(`go depth ${d} nodes 4000000`));
        if (!a) break;
        best = a.lines[0].pv[0];
        /* a próxima iteração custa bem mais que esta: não começar passado um terço do tempo */
        if (performance.now() > until - +ms * 0.6) break;
      }
      return best;
    },
  };
}

function stockfish(elo) {
  const p = spawn(process.env.STOCKFISH ?? '/usr/games/stockfish');
  const out = createInterface({ input: p.stdout });
  const send = (s) => p.stdin.write(s + '\n');
  send(`uci\nsetoption name UCI_LimitStrength value true\nsetoption name UCI_Elo value ${elo}`);
  return {
    reset: () => send('ucinewgame'),
    move: (game) => new Promise((ok) => {
      const on = (l) => { if (l.startsWith('bestmove')) { out.off('line', on); ok(l.split(' ')[1]); } };
      out.on('line', on);
      send(positionCommand(game));
      send(`go movetime ${ms}`);
    }),
    close: () => p.kill(),
  };
}

const me = await ours(netFile);
const other = opponent === 'material' ? await ours(null) : stockfish(+opponent);
const rules = await instantiate(wasm);
let points = 0, won = 0, drawn = 0, lost = 0;
for (let i = 0; i < +games; i++) {
  const white = i % 2 === 0, game = { fen: START, moves: OPENINGS[(i >> 1) % OPENINGS.length].split(' ').filter(Boolean) };
  me.reset(); other.reset();
  let result = 0.5;
  while (game.moves.length < 240) {
    rules.command(positionCommand(game));
    const state = parseState(rules.command('state'));
    const whiteToMove = state.fen.split(' ')[1] === 'w';
    if (state.status !== 'playing') { if (state.status === 'checkmate') result = whiteToMove === white ? 0 : 1; break; }
    const move = await (whiteToMove === white ? me : other).move(game);
    if (!parseLegal(rules.command('legal')).some((m) => m.uci === move)) throw new Error(`lance ilegal: ${move} em ${state.fen}`);
    game.moves.push(move);
  }
  points += result;
  if (result === 1) won++; else if (result === 0) lost++; else drawn++;
}
other.close?.();
const score = points / +games;
const diff = score <= 0 ? '< -600' : score >= 1 ? '> +600' : Math.round(-400 * Math.log10(1 / score - 1));
console.log(`vs ${opponent}: +${won} =${drawn} -${lost} em ${games} (diferença estimada ${diff})`);
