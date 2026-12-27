/* Explorador de aberturas: fora do livro, o que o adversário pode fazer para quebrar o seu plano e como responder.
   Cada lance candidato é medido pela busca e ganha etiquetas que explicam o que ele faz. */
(function (root) {
'use strict';
var C = root.Chess, E = C.Explain, P = C.P, N = C.N, B = C.B, K = C.K, CAP = C.CAP, CASTLE = C.CASTLE, MATE = C.MATE;
var SOUND = 80;   // um lance só entra como opção se custar no máximo isto (cp) em relação ao melhor

var centre = function (s) { return (s & 7) >= 2 && (s & 7) <= 5 && (s >> 3) >= 2 && (s >> 3) <= 5; };

/* o que o lance m faz, em etiquetas { kind, sq?, piece? } */
function tags(pos, m) {
  var us = pos.turn, them = us ^ 1, from = m & 63, to = (m >> 6) & 63, fl = m >> 16;
  var piece = pos.board[from] & 7, victim = fl & CAP ? (pos.board[to] & 7) || P : 0;
  var mine = E.threatsAgainst(pos, us), theirs = E.threatsAgainst(pos, them), sacrificed = E.sacrifice(pos, m);
  var out = [], add = function (kind, sq, p) { if (out.every(function (t) { return t.kind !== kind; })) out.push(sq === undefined ? { kind: kind } : { kind: kind, sq: sq, piece: p }); };
  pos.make(m);
  if (pos.inCheck()) add('check');
  if (victim) add('capture', to, victim);
  var now = E.threatsAgainst(pos, them);
  now.forEach(function (t) { if (theirs.every(function (o) { return o.to !== t.to; })) add('threat', t.to, t.victim); });
  if (piece === P) C.Style.attacks(pos.board, to).forEach(function (s) {
    var p = pos.board[s];
    if (!p || (p >> 3) !== them) return;
    if ((p & 7) === P && centre(s)) add('break', s, P);
    else if ((p & 7) > P && (p & 7) < K) add('hit', s, p & 7);
  });
  var after = E.threatsAgainst(pos, us);
  mine.forEach(function (t) {   // o que estava atacado e deixou de estar
    var sq = t.to === from ? to : t.to;
    if (after.every(function (a) { return a.to !== sq; })) add('save', sq, pos.board[sq] & 7);
  });
  pos.unmake();
  /* "ameaça o bispo" já diz o que "peão ataca o bispo" diria */
  out = out.filter(function (t) { return t.kind !== 'hit' || out.every(function (o) { return o.kind !== 'threat' || o.sq !== t.sq; }); });
  if (sacrificed >= 90) out.push({ kind: 'gambit' });
  if (fl & CASTLE) add('castle');
  else if ((piece === N || piece === B) && (from >> 3) === (us ? 7 : 0)) add('develop');
  else if (piece === P && centre(to) && (to & 7) >= 3 && (to & 7) <= 4) add('centre');
  return out;
}

/* nota de cada lance, de quem joga */
function score(pos, moves, opts) {
  return moves.map(function (m) {
    pos.make(m);
    var r = C.search(pos, { depth: opts.depth, timeMs: opts.timeMs, analyze: true }), v, line = [];
    if (!r.move) v = pos.inCheck() ? MATE - 1 : 0;
    else { v = -r.score; line = r.pv || [r.move]; }
    pos.unmake();
    return { move: m, score: v, line: [m].concat(line.slice(0, 3)) };
  });
}

/* notações de uma linha a partir de pos */
function sans(pos, line) {
  var out = [], i, legal;
  for (i = 0; i < line.length; i++) {
    legal = pos.legalMoves();
    if (legal.indexOf(line[i]) < 0) break;
    out.push(pos.san(line[i])); pos.make(line[i]);
  }
  for (i = 0; i < out.length; i++) pos.unmake();
  return out;
}

/* pos -> as opções de quem joga. "user" é a cor que você está estudando:
   na vez do adversário, só os lances sólidos que incomodam ("breaks"); na sua, as melhores respostas */
function explore(pos, user, opts) {
  opts = opts || {};
  var breaking = pos.turn !== user;
  var all = score(pos, pos.legalMoves(), { depth: opts.depth || 5, timeMs: opts.timeMs || 150 });
  if (!all.length) return [];
  all.sort(function (a, b) { return b.score - a.score; });
  var best = all[0].score;
  var good = all.filter(function (x) { return x.score >= best - SOUND; }).slice(0, 10);
  good.forEach(function (x) { x.tags = tags(pos, x.move); });
  if (breaking) {
    var weight = { check: 2, threat: 4, break: 5, hit: 4, gambit: 3, capture: 2 };
    var bother = function (x) { return x.tags.reduce(function (a, t) { return a + (weight[t.kind] || 0); }, 0); };
    var sharp = good.filter(bother);
    good = (sharp.length ? sharp : good.slice(0, 2)).sort(function (a, b) { return bother(b) - bother(a) || b.score - a.score; });
  }
  return good.slice(0, breaking ? 4 : 3).map(function (x) {
    return { move: x.move, san: pos.san(x.move), score: x.score, tags: x.tags, line: sans(pos, x.line) };
  });
}

C.explore = explore;
})(typeof self !== 'undefined' ? self : globalThis);
