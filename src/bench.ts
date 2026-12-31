import { createEngine } from './engine/client';

const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const out = el('out'), fen = el<HTMLInputElement>('fen');
createEngine().then((engine) => {
  out.textContent = 'pronta';
  el('go').onclick = async () => {
    const game = { fen: fen.value.trim(), moves: [] };
    try {
      const san = new Map((await engine.legalMoves(game)).map((m) => [m.uci, m.san]));
      await engine.analyze(game, { depth: 14, multipv: 3 }, (a, saved) => {
        out.textContent = `profundidade ${a.depth}${saved ? ' (análise salva)' : ''}\n` +
          a.lines.map((l) => `${l.mate !== undefined ? 'mate ' + l.mate : (l.cp! / 100).toFixed(2)}  ${san.get(l.pv[0])}  ${l.pv.slice(1, 8).join(' ')}`).join('\n');
      });
      out.textContent += '\nconcluída';
    } catch (e) { out.textContent = String(e); }
  };
  el('stop').onclick = () => engine.stop();
}, (e) => { out.textContent = String(e); });
