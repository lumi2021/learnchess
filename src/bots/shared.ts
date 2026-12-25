import type { BotDef } from './types';

/* perfil "médio": cada bot muda só o que o diferencia */
export const base: ChessNS.BotProfile = {
  depth: 3, discipline: .5, precision: .5, tunnel: .3, longSight: .6, aggression: 0, greed: .2, trades: 0, checks: .2,
  tilt: .3, composure: .5, endgame: .5, openings: [], bookDepth: 4,
};
export const op = (...list: [string, number][]): BotDef['profile']['openings'] => list.map(([moves, weight]) => ({ moves, weight }));
