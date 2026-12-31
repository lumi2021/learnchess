// Bots de exemplo jogando entre si, para calibrar os pesos dos traços. Uso: node scripts/bots-arena.mjs [partidas]
import { enginePort } from './engine-port.mjs';
import { botMove } from '../src/layers/play.ts';
import { newMind } from '../src/layers/behaviour.ts';

export const EXAMPLES = {
  novato: {
    traits: {
      calculation: { depth: 2, noise: 140 },
      blind: { hanging: 0.55, threats: 0.6, backward: 0.6, longRange: 0.5, knights: 0.6 },
      habits: { earlyQueen: 0.7, checkHappy: 0.6, captureHappy: 0.7, exposedKing: 0.6, pawnPusher: 0.4 },
      temperament: { composure: 0.2, impulsive: 0.6, tilt: 0.6, complacency: 0.5, resigns: 0 },
    },
  },
  intermediario: {
    traits: {
      calculation: { depth: 4, noise: 60 },
      blind: { hanging: 0.12, threats: 0.2, backward: 0.25, longRange: 0.15, knights: 0.25 },
      style: { aggression: 0.5, tactician: 0.4 },
      temperament: { composure: 0.6, impulsive: 0.2, tilt: 0.3, swindler: 0.3, resigns: 0 },
    },
  },
  forte: {
    traits: {
      calculation: { depth: 6, noise: 10 },
      style: { prophylaxis: 0.5, endgame: 0.6, simplifyAhead: 0.6 },
      temperament: { composure: 0.9, resigns: 0 },
    },
  },
};

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export async function play(engine, white, black, random, maxPlies = 200) {
  const game = { fen: START, moves: [] }, sans = [], minds = [newMind(), newMind()];
  let blunders = [0, 0];
  while (game.moves.length < maxPlies) {
    const state = await engine.state(game);
    const side = game.moves.length % 2;
    if (state.status !== 'playing') return { result: state.status === 'checkmate' ? (side ? 1 : 0) : 0.5, plies: game.moves.length, blunders };
    const legal = await engine.legal(game);
    const d = await botMove(engine, side ? black : white, minds[side], game, sans, random);
    const san = legal.find((m) => m.uci === d.move)?.san;
    if (!san) throw new Error('lance ilegal: ' + d.move);
    if (d.events.some((e) => e.name === 'blunder' && e.actor === 'bot')) blunders[side]++;
    minds[side] = d.mind;
    game.moves.push(d.move); sans.push(san);
  }
  return { result: 0.5, plies: maxPlies, blunders };
}

export function seeded(seed) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

if (process.argv[1].endsWith('bots-arena.mjs')) {
  const games = +(process.argv[2] ?? 6), engine = await enginePort(), random = seeded(1);
  for (const [a, b] of [['intermediario', 'novato'], ['forte', 'intermediario']]) {
    let points = 0, plies = 0, errors = [0, 0]; const t = Date.now();
    for (let i = 0; i < games; i++) {
      const swap = i % 2 === 1;
      const r = await play(engine, EXAMPLES[swap ? b : a], EXAMPLES[swap ? a : b], random);
      points += swap ? 1 - r.result : r.result; plies += r.plies;
      errors[0] += r.blunders[swap ? 1 : 0]; errors[1] += r.blunders[swap ? 0 : 1];
    }
    console.log(`${a} x ${b}: ${points}/${games}, erros graves por partida ${(errors[0] / games).toFixed(1)} x ${(errors[1] / games).toFixed(1)}, ${((Date.now() - t) / plies) | 0} ms por lance`);
  }
}
