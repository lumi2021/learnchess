/* Bots com "jeito humano": em vez de um nível, um perfil que muda como o motor ENXERGA o jogo.
   A análise, as dicas e o treinador não passam por aqui e continuam com força total.

   Perfil (valores de 0 a 1, salvo indicação):
     depth       meios-lances que calcula (1 = só o próprio lance, sem ver a resposta)
     discipline  "perfeição": gasta o cálculo nos lances bons; baixa = se perde em ramos ruins
     precision   acerto ao julgar uma posição; baixa = muito ruído (confunde lance bom com ruim)
     tunnel      visão de túnel: chance de esquecer que uma peça adversária existe
     longSight   enxerga peças e ataques distantes
     aggression  -1 (só defende e conserva) .. 1 (só ataca)
     greed       quer material agora, mesmo que custe caro
     trades      -1 foge de trocas .. 1 quer trocar tudo
     checks      gosta de dar xeque
     tilt        piora quando está perdendo
     composure   mantém a qualidade com pouco tempo
     endgame     qualidade no final
     openings    [{ moves: "e4 c5", weight: 3 }] repertório, por média ponderada
     bookDepth   até quantos meios-lances segue a teoria depois do repertório
     plans       preferências de longo prazo, ver plan.js
     tactician   gosta de armar garfos e espetos para o lance seguinte */
(function (root) {
'use strict';
var C = root.Chess, MATE = C.MATE, INF = C.INF, CAP = C.CAP, EP = C.EP, VALUE = C.VALUE;
var BUDGET = [0, 600, 4000, 15000, 40000, 90000, 180000, 300000];   // nós por profundidade

var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
var strip = function (s) { return s.replace(/[+#]/g, ''); };
var dist = function (a, b) { return Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3))); };
var victimOf = function (pos, m) { return ((m >> 16) & EP) ? C.P : (pos.board[(m >> 6) & 63] & 7); };
function moveBySan(pos, san) {
  return pos.legalMoves().find(function (m) { return strip(pos.san(m)) === san; }) || 0;
}
function gauss(rand) { return Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand()); }

/* ---------- repertório ---------- */
function openingMove(pos, sans, p, rand) {
  var played = sans.map(strip), n = played.length, weights = {}, total = 0;
  function add(san, w) { weights[san] = (weights[san] || 0) + w; total += w; }
  (p.openings || []).forEach(function (o) {
    if (o.side !== undefined && o.side !== pos.turn) return;   // repertório de uma cor só
    var seq = o.moves.split(' ');
    if (seq.length > n && played.every(function (x, i) { return seq[i] === x; })) add(seq[n], o.weight);
  });
  if (!total && n < (p.bookDepth || 0)) {
    /* acabou o repertório: segue a teoria, se o bot chegou a uma linha dele (ou não tem nenhuma) */
    var own = !(p.openings || []).length || p.openings.some(function (o) {
      return o.moves.split(' ').every(function (x, i) { return i >= n || played[i] === x; });
    });
    if (own) C.Book.LINES.forEach(function (l) {
      if (l.theory && l.seq.length > n && played.every(function (x, i) { return l.seq[i] === x; })) add(l.seq[n], 1);
    });
  }
  if (!total) return 0;
  var r = rand() * total, keys = Object.keys(weights);
  for (var i = 0; i < keys.length; i++) { r -= weights[keys[i]]; if (r <= 0) return moveBySan(pos, keys[i]); }
  return 0;
}

/* ---------- atenção ---------- */
/* peças adversárias que o bot "não viu" neste lance: casa -> código da peça */
function blindSpots(pos, p, lastMove, rand) {
  var them = pos.turn ^ 1, blind = new Map(), king = pos.king[pos.turn], last = lastMove ? (lastMove >> 6) & 63 : -1;
  if (pos.inCheck()) return blind;
  for (var s = 0; s < 64; s++) {
    var pc = pos.board[s];
    if (!pc || (pc >> 3) !== them || (pc & 7) === C.K || s === last) continue;   // o que acabou de mexer chama atenção
    var chance = p.tunnel * 0.45;
    var slider = (pc & 7) === C.B || (pc & 7) === C.R || (pc & 7) === C.Q;
    if (slider && dist(s, king) >= 4) chance += (1 - p.longSight) * 0.45;
    if (last >= 0 && dist(s, last) <= 2) chance *= 0.4;                           // perto da ação
    if (rand() < chance) blind.set(s, pc);
  }
  return blind;
}

/* ---------- gosto ---------- */
/* bônus (cp) que o temperamento dá a um lance, além do que a posição vale */
function taste(pos, m, p) {
  var from = m & 63, to = (m >> 6) & 63, us = pos.turn, them = us ^ 1;
  var piece = pos.board[from] & 7, victim = ((m >> 16) & CAP) ? victimOf(pos, m) : 0;
  var a = p.aggression, bonus = 0, enemyKing = pos.king[them];
  var wasAttacked = pos.isAttacked(from, them);
  if (victim) {
    bonus += p.greed * (40 + VALUE[victim] * 0.22) + Math.max(0, a) * 35;
    if (Math.abs(VALUE[victim] - VALUE[piece]) <= 30) bonus += p.trades * 70;
  }
  if (piece !== C.K) bonus += Math.max(0, a) * 14 * (dist(from, enemyKing) - dist(to, enemyKing));
  pos.make(m);
  if (pos.inCheck()) bonus += p.checks * 90 + Math.max(0, a) * 25;
  if (a < 0) {
    if (wasAttacked && !pos.isAttacked(to, them)) bonus += -a * 70;        // tira a peça do perigo
    if (pos.isAttacked(to, us)) bonus += -a * 25;                          // fica protegida
    if ((m >> 16) & C.CASTLE) bonus += -a * 60;
  }
  pos.unmake();
  return bonus;
}

/* ---------- cálculo ---------- */
function searcher(pos, p, blind, us) {
  var nodes = 0, budget = Infinity, lists = [], a = p.aggression;
  for (var i = 0; i < 64; i++) lists.push(new Int32Array(256));

  function evaluate() {
    var v = C.evaluateBasic(pos);
    if (a > 0) {   // quem ataca dá menos valor ao próprio material e mais à proximidade do rei inimigo
      var k = pos.king[us ^ 1], own = 0, near = 0;
      for (var s = 0; s < 64; s++) {
        var pc = pos.board[s], t = pc & 7;
        if (!pc || (pc >> 3) !== us || t === C.K) continue;
        own += VALUE[t]; if (t !== C.P) near += Math.max(0, 5 - dist(s, k));
      }
      var extra = a * (near * 7 - own * 0.04);
      v += pos.turn === us ? extra : -extra;
    }
    return v;
  }
  var skip = function (m) { return pos.turn !== us && blind.get(m & 63) === pos.board[m & 63]; };
  function ordered(list, n) {
    var arr = [];
    for (var j = 0; j < n; j++) {
      var m = list[j];
      arr.push([((m >> 16) & CAP) ? 10000 + VALUE[victimOf(pos, m)] - VALUE[pos.board[m & 63] & 7] / 10 : 0, m]);
    }
    arr.sort(function (x, y) { return y[0] - x[0]; });
    return arr;
  }
  function quiesce(alpha, beta, ply) {
    nodes++;
    var stand = evaluate();
    if (stand >= beta || ply > 40) return stand;
    if (stand > alpha) alpha = stand;
    var list = lists[ply], mv = ordered(list, pos.gen(list, true)), side = pos.turn;
    for (var j = 0; j < mv.length; j++) {
      var m = mv[j][1];
      if (skip(m)) continue;
      pos.make(m);
      if (pos.isAttacked(pos.king[side], side ^ 1)) { pos.unmake(); continue; }
      var s = -quiesce(-beta, -alpha, ply + 1);
      pos.unmake();
      if (s >= beta) return s;
      if (s > alpha) alpha = s;
    }
    return alpha;
  }
  function negamax(depth, alpha, beta, ply) {
    if (depth <= 0) return quiesce(alpha, beta, ply);
    nodes++;
    if (pos.half >= 100 || pos.repetitionCount() >= 2) return 0;
    var list = lists[ply], mv = ordered(list, pos.gen(list, false)), side = pos.turn, legal = 0, unseen = false;
    for (var j = 0; j < mv.length; j++) {
      var m = mv[j][1];
      if (skip(m)) { unseen = true; continue; }
      pos.make(m);
      if (pos.isAttacked(pos.king[side], side ^ 1)) { pos.unmake(); continue; }
      legal++;
      var s = -negamax(depth - 1, -beta, -alpha, ply + 1);
      pos.unmake();
      if (s > alpha) alpha = s;
      if (alpha >= beta || (nodes > budget && legal >= 3)) break;
    }
    if (!legal) return unseen ? evaluate() : pos.inCheck() ? -MATE + ply : 0;
    return alpha;
  }
  return {
    nodes: function () { return nodes; },
    limit: function (n) { budget = n; },
    /* valor do lance m olhando "depth" meios-lances */
    value: function (m, depth, floor) {
      pos.make(m);
      var st = pos.legalMoves().length;
      var s = !st ? (pos.inCheck() ? MATE - 1 : 0) : depth <= 1 ? -evaluate() : -negamax(depth - 1, -INF, -floor, 1);
      pos.unmake();
      return s;
    }
  };
}

/* escolhe o lance. ctx: { sans, lastMove, clock (ms restantes ou 0), random } */
function choose(pos, p, ctx) {
  ctx = ctx || {};
  var rand = ctx.random || Math.random, legal = pos.legalMoves();
  if (ctx.startpos) {
    var book = openingMove(pos, ctx.sans || [], p, rand);
    if (book) return { move: book, score: 0, depth: 0, book: true };
  }
  if (legal.length === 1) return { move: legal[0], score: 0, depth: 0, forced: true };
  if (p.style) {        // força alta, com preferências: ver style.js
    var styled = C.Style.choose(pos, p, ctx);
    if (styled) return styled;
  }
  if (p.depth >= 8) {   // força máxima: o motor de análise
    var r = C.search(pos, { depth: p.engineDepth || 12, timeMs: ctx.clock && ctx.clock < 30000 ? 400 : 3000 });
    return { move: r.move, score: r.score, depth: r.depth };
  }
  var us = pos.turn;
  var material = 0, pieces = 0;
  for (var s = 0; s < 64; s++) {
    var pc = pos.board[s]; if (!pc) continue;
    material += ((pc >> 3) === us ? 1 : -1) * VALUE[pc & 7];
    if ((pc & 7) !== C.P && (pc & 7) !== C.K) pieces++;
  }
  var precision = p.precision, depth = p.depth, discipline = p.discipline;
  if (material <= -250) precision -= p.tilt * 0.35;                       // nervoso por estar perdendo
  if (pieces <= 4) precision += (p.endgame - 0.5) * 0.4;
  if (ctx.clock && ctx.clock < 30000) {                                    // apuro de tempo
    precision -= (1 - p.composure) * 0.35; discipline -= (1 - p.composure) * 0.3;
    if (p.composure < 0.5) depth--;
  }
  precision = clamp(precision, 0, 1); discipline = clamp(discipline, 0, 1); depth = clamp(depth, 1, 7);

  var blind = blindSpots(pos, p, ctx.lastMove, rand);
  var moves = legal.filter(function (m) { return !(((m >> 16) & CAP) && blind.has((m >> 6) & 63)); });
  if (!moves.length) moves = legal;

  var eng = searcher(pos, p, blind, us), plans = C.Plan.active(p.plans, ctx.sans);
  var setup = p.tactician ? C.Themes.setups(pos) : null;
  /* por onde começa a olhar: pela qualidade aparente (disciplinado) ou pelo que chama atenção */
  var cands = moves.map(function (m) {
    var t = taste(pos, m, p) + C.Plan.score(pos, m, plans) + (setup ? p.tactician * C.Themes.SETUP * setup(m) : 0), quick = eng.value(m, 1, -INF) + t;
    var eye = (((m >> 16) & CAP) ? 120 : 0) + rand() * 400;
    return { m: m, taste: t, score: quick, order: discipline * quick + (1 - discipline) * eye, seen: false };
  });
  cands.sort(function (x, y) { return y.order - x.order; });

  var sigma = Math.pow(1 - precision, 2) * 330;
  var margin = sigma * 2 + 200, deepest = 1;
  eng.limit(eng.nodes() + BUDGET[depth]);
  var end = eng.nodes() + BUDGET[depth], steps = [];
  if (discipline >= 0.6) for (var d = 2; d <= depth; d++) steps.push(d);   // aprofunda aos poucos
  else if (depth > 1) steps.push(depth);                                   // vai fundo no primeiro ramo que vê
  for (var k = 0; k < steps.length; k++) {
    var best = -INF, done = 0;
    for (var j = 0; j < cands.length; j++) {
      if (eng.nodes() > end && done >= 2) break;
      var c = cands[j], floor = best === -INF ? -INF : Math.max(-INF, Math.round(best - margin - c.taste));
      c.score = eng.value(c.m, steps[k], floor) + c.taste; c.seen = true; done++;
      if (c.score > best) best = c.score;
    }
    deepest = steps[k];
    if (eng.nodes() > end) break;
    cands.sort(function (x, y) { return y.score - x.score; });
  }
  var pool = steps.length ? cands.filter(function (x) { return x.seen; }) : cands;   // o que não olhou não joga
  var pick = null, top = -INF;
  pool.forEach(function (x) {
    var noisy = x.score + (Math.abs(x.score) > MATE - 500 && precision > 0.3 ? 0 : gauss(rand) * sigma);
    if (noisy > top) { top = noisy; pick = x; }
  });
  return { move: pick.m, score: pick.score, depth: deepest, nodes: eng.nodes(), blind: blind.size };
}

C.Bot = { choose: choose, openingMove: openingMove, blindSpots: blindSpots, taste: taste };
})(typeof self !== 'undefined' ? self : globalThis);
