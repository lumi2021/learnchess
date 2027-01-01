// Stockfish nativo por UCI, só para as ferramentas de medição.
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

export async function stockfish(path = process.env.STOCKFISH ?? '/usr/games/stockfish') {
  const child = spawn(path);
  const out = createInterface({ input: child.stdout });
  const send = (s) => child.stdin.write(s + '\n');
  const run = (command, end) => new Promise((done) => {
    const lines = [];
    const on = (l) => { lines.push(l); if (l.startsWith(end)) { out.off('line', on); done(lines); } };
    out.on('line', on);
    send(command);
  });
  await run('uci', 'uciok');
  send('setoption name Hash value 64');
  return {
    reset: () => send('ucinewgame'),
    async search(moves, depth, multipv, only) {
      send(`setoption name MultiPV value ${multipv}`);
      send(`position startpos moves ${moves.join(' ')}`);
      const lines = [];
      for (const l of await run(`go depth ${depth}${only ? ' searchmoves ' + only : ''}`, 'bestmove')) {
        const m = l.match(/ multipv (\d+) score (cp|mate) (-?\d+)(?! \w*bound).* pv (.+)/);
        if (m) lines[+m[1] - 1] = { [m[2]]: +m[3], pv: m[4].trim().split(' ') };
      }
      return lines.filter(Boolean);
    },
    close: () => child.kill(),
  };
}
