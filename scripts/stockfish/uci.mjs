import { spawn } from 'node:child_process';
export async function engine(opts = {}) {
  const p = spawn(process.env.STOCKFISH || 'stockfish'); let buf = '', waiter = null, lines = [];
  p.stdout.on('data', (d) => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); lines.push(l); if (waiter && waiter.re.test(l)) { const w = waiter; waiter = null; const out = lines; lines = []; w.res(out); } } });
  const send = (s) => p.stdin.write(s + '\n');
  const until = (re) => new Promise((res) => { waiter = { re, res }; });
  send('uci'); await until(/^uciok/);
  for (const [k, v] of Object.entries({ Hash: 64, ...opts })) send(`setoption name ${k} value ${v}`);
  send('isready'); await until(/^readyok/);
  return {
    async go(fen, moves, limit, multipv = 1) {
      send(`setoption name MultiPV value ${multipv}`); send(`position fen ${fen}${moves.length ? ' moves ' + moves.join(' ') : ''}`); send('go ' + limit);
      const out = await until(/^bestmove/), pvs = [];
      for (const l of out) { const m = l.match(/ multipv (\d+) .*?score (cp|mate) (-?\d+).*? pv (.+)$/); if (m && !/ (lower|upper)bound /.test(l)) pvs[m[1] - 1] = { score: m[2] === 'cp' ? +m[3] : (+m[3] > 0 ? 30000 - 2 * m[3] + 1 : -30000 - 2 * m[3]), move: m[4].split(' ')[0] }; }
      return { best: out.at(-1).split(' ')[1], pvs };
    },
    newgame() { send('ucinewgame'); }, quit() { send('quit'); },
  };
}
