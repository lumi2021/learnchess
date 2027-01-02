/* Camada de Comportamento: pega as notas da engine e decide como ESTE jogador as enxerga.
   Os traços distorcem a nota (o que ele não vê, o que ele gosta) e o maior valor percebido é jogado.
   Todos os pesos estão em centipeões, para calibrar num lugar só. */
import { expandBook } from './openings.ts';
import type { Game, Line } from '../engine/protocol';
import type { BlindSpots, Book, BookNode, BotEvent, Decision, Mind, MoveInfo, Persona, Theme, ThemeName, Traits, Turn, Color, Facts } from './types';

export const newMind = (): Mind => ({ confidence: 0.5, tilt: 0, pressure: 0 });

/* os traços com as personas ativas por cima */
export function traitsOf(base: Traits, personas: Persona[] | undefined, mind: Mind, game: Game): Traits {
  let t = base;
  for (const p of personas ?? []) {
    if (!p.when(mind, game, false) || !p.traits) continue;
    const c = p.traits;
    t = {
      calculation: { ...t.calculation, ...c.calculation }, blind: { ...t.blind, ...c.blind },
      habits: { ...t.habits, ...c.habits }, style: { ...t.style, ...c.style }, temperament: { ...t.temperament, ...c.temperament },
    };
  }
  return t;
}

const scoreOf = (l: Line) => (l.mate === undefined ? l.cp! : Math.sign(l.mate || -1) * (10_000 - Math.abs(l.mate) * 10));
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const gauss = (random: () => number) => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());

/* ---------- livro ---------- */
const plain = (san: string) => san.replace(/[+#!?]/g, '');

/* os lances que o livro oferece depois de "sans", com os pesos. "*" vale para o que não está listado. */
export function bookOptions(book: Book, sans: string[]): { san: string; weight: number }[] {
  const played = sans.map(plain), options = new Map<string, number>();
  book = expandBook(book);
  const walk = (node: Book, from: number) => {
    const named = new Set(Object.keys(node).filter((k) => k !== '*').map((k) => plain(k.split(' ')[0])));
    for (const [key, child] of Object.entries(node) as [string, BookNode][]) {
      const seq = key.split(' ').map(plain);
      let i = 0;
      while (i < seq.length && from + i < played.length && (seq[i] === played[from + i] || (seq[i] === '*' && !named.has(played[from + i])))) i++;
      if (from + i === played.length && i < seq.length) {
        if (seq[i] !== '*') options.set(seq[i], Math.max(options.get(seq[i]) ?? 0, child.weight ?? 1));
      } else if (i === seq.length && child.next) walk(child.next, from + i);
    }
  };
  walk(book, 0);
  return [...options].filter(([, weight]) => weight > 0).map(([san, weight]) => ({ san, weight }));
}

function pickWeighted<T extends { weight: number }>(list: T[], random: () => number): T {
  let r = random() * list.reduce((s, x) => s + x.weight, 0);
  return list.find((x) => (r -= x.weight) <= 0) ?? list[list.length - 1];
}

/* ---------- decisão ---------- */
const rank = (sq: string) => +sq[1];
const distance = (a: string, b: string) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(rank(a) - rank(b)));

function kingSquare(fen: string, black: boolean) {
  const rows = fen.split(' ')[0].split('/');
  for (let r = 0; r < 8; r++) {
    let f = 0;
    for (const c of rows[r]) {
      if (c === (black ? 'k' : 'K')) return 'abcdefgh'[f] + (8 - r);
      f += +c || 1;
    }
  }
  return 'e1';
}

export function choose(traits: Traits, mind: Mind, turn: Turn): Decision {
  const { candidates, moves, game, random } = turn;
  const blind = traits.blind ?? {}, habits = traits.habits ?? {}, style = traits.style ?? {}, temper = traits.temperament;
  const black = turn.fen.split(' ')[1] === 'b';
  const info = new Map(moves.map((m) => [m.uci, m]));
  const best = Math.max(...candidates.map(scoreOf));
  const losing = best < -200, winning = best > 300;
  const n = (x: number | undefined) => x ?? 0;

  /* a cabeça muda o quanto ele se distrai */
  const tilt = mind.tilt * n(temper.tilt);
  const despair = losing ? 1 - temper.composure : 0;
  const relaxed = winning ? n(temper.complacency) : 0;
  const rushed = mind.pressure * n(temper.timeTrouble);
  const sloppy = 1 + tilt + despair + relaxed + rushed;
  const noise = traits.calculation.noise * sloppy;
  const sees = (chance: number) => random() >= clamp(chance * sloppy);
  const careless = random() < n(temper.impulsive) * 0.5;   // nem conferiu o que entrega

  /* cada ponto cego é sorteado uma vez por casa: ou ele notou aquela peça, ou não */
  const rolls = new Map<string, boolean>();
  const misses = (spot: keyof BlindSpots, where: string) => {
    const key = spot + where;
    if (!rolls.has(key)) rolls.set(key, !sees(n(blind[spot])));
    return rolls.get(key)!;
  };
  const unseenLoss = (m: MoveInfo) => {
    if (!m.loss) return false;
    const at = m.at!;
    return careless || misses('hanging', at) || (m.old && misses('threats', at)) || (m.by === 'n' && misses('knights', at))
      || ((m.by === 'b' || m.by === 'r' || m.by === 'q') && misses('longRange', at)) || (m.lossBack && misses('backward', at));
  };
  const unseenGain = (m: MoveInfo) => m.gain > 0 && (misses('hanging', m.uci.slice(2, 4)) || (m.back && misses('backward', m.uci.slice(2, 4))));

  const enemyKing = kingSquare(turn.fen, !black);
  const ply = game.moves.length, opening = ply < 20;
  const lastOwn = game.moves[ply - 2]?.slice(2, 4), reply = game.moves[ply - 1];
  const mirror = (uci: string) => uci.replace(/[1-8]/g, (d) => String(9 - +d));
  const noticesMate = sees(n(blind.threats) * 0.5);

  const taste = (m: MoveInfo, score: number) => {
    const from = m.uci.slice(0, 2), to = m.uci.slice(2, 4);
    const forward = black ? rank(from) - rank(to) : rank(to) - rank(from);
    let v = 0;
    if (opening && m.piece === 'q') v += 120 * n(habits.earlyQueen);
    if (m.check) v += 100 * n(habits.checkHappy);
    if (m.takes) v += 100 * n(habits.captureHappy);
    if (m.takes && m.gain === 0) v += 80 * n(habits.tradeHappy);
    if (m.piece === 'p') v += 45 * n(habits.pawnPusher);
    if (opening && from === lastOwn) v += 70 * n(habits.samePiece);
    if (m.castle) v -= 150 * n(habits.exposedKing);
    if (opening && reply && m.uci.slice(0, 4) === mirror(reply.slice(0, 4))) v += 90 * n(habits.copycat);
    v += 60 * n(style.aggression) * (distance(to, enemyKing) <= 2 ? 1 : forward > 0 ? 0.3 : 0);
    v += 50 * n(style.tactician) * Math.min(2, m.setups);
    v -= 30 * n(style.prophylaxis) * Math.min(3, m.allows);
    /* entrega material e a engine não reprova: é isca ou sacrifício de verdade */
    if (m.loss >= 100 && score >= best - 60) v += 80 * n(style.trappy) + (m.loss >= 200 ? 120 * n(style.sacrifice) : 0);
    if (m.takes && m.gain === 0) {
      if (m.piece === 'q') v += 40 * n(style.endgame);
      if (winning) v += 60 * n(style.simplifyAhead);
    }
    if (losing) v += (60 * Math.min(2, m.setups) + (m.check ? 40 : 0)) * n(temper.swindler) + (distance(to, enemyKing) <= 2 ? 80 : 0) * despair;
    return v;
  };

  let move = '', chosen = 0, top = -Infinity;
  for (const line of candidates) {
    const m = info.get(line.pv[0]);
    if (!m) continue;
    const score = scoreOf(line);
    let seen = score;
    if (line.mate !== undefined) {
      if (line.mate < -1 && !noticesMate) seen = 0;
    } else {
      if (unseenLoss(m)) seen += m.loss;
      if (unseenGain(m)) seen -= m.gain;
    }
    const value = seen + taste(m, score) + gauss(random) * noise;
    if (value > top) { top = value; move = m.uci; chosen = score; }
  }

  /* livro: vale enquanto ele conhece a linha */
  let fromBook = false;
  if (turn.book) {
    const options = bookOptions(turn.book, turn.sans);
    if (options.length) {
      const san = pickWeighted(options, random).san;
      const line = candidates.find((l) => info.get(l.pv[0]) && plain(turn.sanOf(l.pv[0])) === san);
      if (line) { move = line.pv[0]; chosen = scoreOf(line); fromBook = true; }
    }
  }

  /* o que aconteceu, para as falas */
  const events: BotEvent[] = [];
  const m = info.get(move)!;
  const theme = (list: Theme[] | undefined, status: Theme['status'], actor: BotEvent['actor'], name: BotEvent['name']) => {
    const t = list?.find((x) => x.status === status);
    if (t) events.push({ name, actor, theme: t });
    return t;
  };
  theme(turn.judged, 'done', 'player', 'theme');
  theme(turn.judged, 'failed', 'player', 'badTheme');
  const dropped = mind.lastScore !== undefined ? mind.lastScore - best : 0;   // o que se perdeu desde o último lance dele
  const gift = mind.lastScore !== undefined ? best - mind.lastScore : 0;
  if (gift > 200) events.push({ name: 'blunder', actor: 'player' });
  if (best - chosen > 200) events.push({ name: 'blunder', actor: 'bot' });
  if (m.castle) events.push({ name: 'castle', actor: 'bot' });
  if (m.takes) events.push({ name: 'capture', actor: 'bot' });
  if (move.length > 4) events.push({ name: 'promotion', actor: 'bot' });
  if (m.check) events.push({ name: 'check', actor: 'bot' });

  const resign = best < -900 && random() < n(temper.resigns) && ply > 30;
  if (resign) events.push({ name: 'resign', actor: 'bot' });

  const hurt = dropped > 200 ? 0.4 : best - chosen > 200 ? 0.3 : 0;
  return {
    move, resign, fromBook, events,
    mind: { ...mind, pieces: turn.fen.split(' ')[0].replace(/[^nbrqNBRQ]/g, '').length, tilt: clamp(mind.tilt * 0.8 + hurt), confidence: clamp(0.5 + chosen / 1000), lastScore: chosen },
  };
}

export const behaviour = { choose };
