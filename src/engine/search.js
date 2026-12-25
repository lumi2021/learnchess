/* Busca alpha-beta (negamax) com aprofundamento iterativo, tabela de transposição, PVS,
   poda por lance nulo, redução de lances tardios e busca de quiescência.

   Chess.search(pos, opts) -> { move, score, depth, nodes, pv }
     opts.depth    profundidade máxima
     opts.timeMs   limite de tempo
     opts.noise    (cp) sorteia entre lances quase tão bons: dá "erros humanos" aos níveis baixos
     opts.analyze  true = modo análise: usa todo o tempo e não pula lance único
     opts.exclude  lista de lances proibidos na raiz (serve para achar a 2ª melhor linha)
     opts.onInfo   função chamada ao fim de cada profundidade: { depth, score, pv, nodes, time }
   score é sempre do ponto de vista de quem joga (centipeões; mate = ±(MATE - plies)). */
(function (root) {
'use strict';
var C = root.Chess;
var P = C.P, K = C.K, CAP = C.CAP, EP = C.EP, MATE = C.MATE, INF = C.INF;
var EXACT = 1, LOWER = 2, UPPER = 3;
var ORDER_VAL = [0, 1, 3, 3, 5, 9, 10];
var SEE_VAL = [0, 100, 320, 330, 500, 900, 20000];
var B = C.B, R = C.R, Q = C.Q, N = C.N, KNIGHT = C.KNIGHT, KING = C.KING, RAYS = C.RAYS;

/* tabela de transposição: fica viva entre buscas (a análise de uma partida reaproveita muito) */
var TT_SIZE = 1 << 19, TT_MASK = TT_SIZE - 1, table = null;
function newTable() {
  return { h1: new Int32Array(TT_SIZE), h2: new Int32Array(TT_SIZE), move: new Int32Array(TT_SIZE),
    score: new Int16Array(TT_SIZE), stat: new Int16Array(TT_SIZE), depth: new Int8Array(TT_SIZE), flag: new Uint8Array(TT_SIZE) };
}

/* redução dos lances tardios, por profundidade e ordem */
var LMR = [];
for (var ld = 0; ld < 64; ld++) {
  LMR.push(new Int8Array(64));
  for (var lm = 1; lm < 64; lm++) LMR[ld][lm] = ld ? Math.floor(0.8 + Math.log(ld) * Math.log(lm) / 2.3) : 0;
}

/* menor peça da cor "side" que ataca sq: devolve a casa, ou -1 */
function cheapestAttacker(b, sq, side) {
  var sh = side << 3, f = sq & 7, i, a, d, x, s, bishop = -1, rook = -1, queen = -1;
  if (side === 0) { if (f > 0 && b[sq - 9] === P) return sq - 9; if (f < 7 && sq >= 7 && b[sq - 7] === P) return sq - 7; }
  else { if (f > 0 && sq + 7 < 64 && b[sq + 7] === (P | 8)) return sq + 7; if (f < 7 && sq + 9 < 64 && b[sq + 9] === (P | 8)) return sq + 9; }
  a = KNIGHT[sq]; for (i = 0; i < a.length; i++) if (b[a[i]] === (N | sh)) return a[i];
  for (d = 0; d < 8; d++) {
    a = RAYS[d][sq];
    for (i = 0; i < a.length; i++) {
      s = a[i]; x = b[s]; if (!x) continue;
      if (x === (Q | sh)) queen = s;
      else if (d < 4 && x === (R | sh)) rook = s;
      else if (d >= 4 && x === (B | sh)) bishop = s;
      break;
    }
  }
  if (bishop >= 0) return bishop;
  if (rook >= 0) return rook;
  if (queen >= 0) return queen;
  a = KING[sq]; for (i = 0; i < a.length; i++) if (b[a[i]] === (K | sh)) return a[i];
  return -1;
}

/* troca estática: quanto material o lance m ganha se os dois lados recapturarem enquanto compensar */
var gain = new Int32Array(40), taken = new Int8Array(40), takenSq = new Int8Array(40);
C.see = function see(pos, m) {
  var b = pos.board, from = m & 63, to = (m >> 6) & 63, side = pos.turn, d = 0, n = 0, i;
  var target = (m >> 16) & EP ? P : b[to] & 7, piece = b[from] & 7;
  var saved = b[to];
  gain[0] = SEE_VAL[target];
  takenSq[n] = from; taken[n++] = b[from]; b[from] = 0;
  b[to] = piece | (side << 3);
  while (d < 30) {
    side ^= 1;
    var at = cheapestAttacker(b, to, side);
    if (at < 0) break;
    var type = b[at] & 7;
    if (type === K && cheapestAttacker(b, to, side ^ 1) >= 0) break;
    d++; gain[d] = SEE_VAL[piece] - gain[d - 1];
    piece = type;
    takenSq[n] = at; taken[n++] = b[at]; b[to] = b[at]; b[at] = 0;
  }
  for (i = n - 1; i >= 0; i--) b[takenSq[i]] = taken[i];
  b[to] = saved;
  while (d > 0) { gain[d - 1] = -Math.max(-gain[d - 1], gain[d]); d--; }
  return gain[0];
};

C.search = function search(pos, opts) {
  opts = opts || {};
  var maxDepth = opts.depth || 4, timeMs = opts.timeMs || 1000, noise = opts.noise || 0;
  var analyze = !!opts.analyze, onInfo = opts.onInfo, exclude = opts.exclude || null;
  var start = Date.now(), nodes = 0, stopped = false, canStop = false, rootBest = 0;
  var killers = [], history = new Int32Array(2 * 4096), counter = new Int32Array(4096), evals = new Int32Array(130);
  var lists = [], scores = [], quiets = [], i;
  for (i = 0; i < 128; i++) {
    killers.push([0, 0]);
    lists.push(new Int32Array(256)); scores.push(new Int32Array(256)); quiets.push(new Int32Array(64));
  }
  if (!table) table = newTable();
  var tt = table, b = pos.board;
  var evaluate = C.evaluate;

  function hasPieces(c) {
    for (var s = 0; s < 64; s++) { var p = b[s]; if (p && (p >> 3) === c) { var t = p & 7; if (t !== P && t !== K) return true; } }
    return false;
  }

  function scoreMoves(list, sc, n, ply, ttMove, prev) {
    var us = pos.turn, reply = prev ? counter[prev & 4095] : 0;
    for (var j = 0; j < n; j++) {
      var m = list[j], from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 15, fl = m >> 16, v;
      if (m === ttMove) v = 20000000;
      else if (fl & CAP) {
        var victim = (fl & EP) ? P : (b[to] & 7), att = b[from] & 7;
        v = ORDER_VAL[victim] * 100 - ORDER_VAL[att] + (promo ? 50 : 0);
        v += (ORDER_VAL[victim] >= ORDER_VAL[att] || C.see(pos, m) >= 0) ? 10000000 : -10000000;   // capturas que perdem ficam para o fim
      } else if (promo) v = promo === Q ? 9000000 : -9000000;
      else if (killers[ply][0] === m) v = 8000000;
      else if (killers[ply][1] === m) v = 7000000;
      else if (reply === m) v = 6000000;
      else v = history[us * 4096 + from * 64 + to];
      sc[j] = v;
    }
  }
  function pick(list, sc, n, k) {
    var bi = k, bv = sc[k], j;
    for (j = k + 1; j < n; j++) if (sc[j] > bv) { bv = sc[j]; bi = j; }
    if (bi !== k) {
      var tm = list[k]; list[k] = list[bi]; list[bi] = tm;
      var ts = sc[k]; sc[k] = sc[bi]; sc[bi] = ts;
    }
  }
  function timeCheck() {
    if (canStop && (nodes & 1023) === 0 && Date.now() - start > timeMs) stopped = true;
  }
  function learn(us, m, bonus) {
    var h = us * 4096 + (m & 63) * 64 + ((m >> 6) & 63);
    history[h] += bonus - (history[h] * Math.abs(bonus) / 16384 | 0);
  }

  function probe() {
    var idx = pos.h1 & TT_MASK;
    return (tt.flag[idx] && tt.h1[idx] === (pos.h1 | 0) && tt.h2[idx] === (pos.h2 | 0)) ? idx : -1;
  }
  function store(depth, score, flag, move, stat, ply) {
    var idx = pos.h1 & TT_MASK, same = tt.h1[idx] === (pos.h1 | 0) && tt.h2[idx] === (pos.h2 | 0);
    if (same && !move) move = tt.move[idx];
    if (score > MATE - 200) score += ply; else if (score < -MATE + 200) score -= ply;
    tt.h1[idx] = pos.h1; tt.h2[idx] = pos.h2; tt.move[idx] = move; tt.score[idx] = score; tt.stat[idx] = stat;
    tt.depth[idx] = depth; tt.flag[idx] = flag;
  }
  function fromTT(s, ply) { return s > MATE - 200 ? s - ply : s < -MATE + 200 ? s + ply : s; }

  function quiesce(alpha, beta, ply) {
    nodes++; timeCheck();
    if (stopped) return 0;
    if (ply >= 100) return evaluate(pos);
    var idx = probe(), ttMove = 0, inCheck = pos.inCheck(), stat = -INF, best;
    if (idx >= 0) {
      var ts = fromTT(tt.score[idx], ply), fl = tt.flag[idx];
      if (fl === EXACT || (fl === LOWER && ts >= beta) || (fl === UPPER && ts <= alpha)) return ts;
      ttMove = tt.move[idx];
    }
    if (!inCheck) {
      stat = idx >= 0 ? tt.stat[idx] : evaluate(pos);
      if (stat >= beta) return stat;
      if (stat > alpha) alpha = stat;
      best = stat;
    } else best = -MATE + ply;
    var list = lists[ply], sc = scores[ply], n = pos.gen(list, !inCheck), us = pos.turn, j, m, s, bestMove = 0, flag = UPPER;
    scoreMoves(list, sc, n, ply, ttMove, 0);
    for (j = 0; j < n; j++) {
      pick(list, sc, n, j); m = list[j];
      if (!inCheck) {
        if (sc[j] < 0) break;                                                // capturas que perdem material
        var victim = (m >> 16) & EP ? P : b[(m >> 6) & 63] & 7;
        if (!((m >> 12) & 15) && stat + SEE_VAL[victim] + 200 < alpha) continue;
      }
      pos.make(m);
      if (pos.isAttacked(pos.king[us], us ^ 1)) { pos.unmake(); continue; }
      s = -quiesce(-beta, -alpha, ply + 1);
      pos.unmake();
      if (stopped) return 0;
      if (s > best) {
        best = s;
        if (s > alpha) { alpha = s; bestMove = m; if (s >= beta) { flag = LOWER; break; } }
      }
    }
    store(0, best, flag, bestMove, inCheck ? 0 : stat, ply);
    return best;
  }

  function negamax(depth, alpha, beta, ply, prev) {
    var inCheck = pos.inCheck();
    if (ply > 0 && (pos.half >= 100 || pos.repetitionCount() >= 2 || (pos.half === 0 && pos.insufficientMaterial()))) return 0;
    if (inCheck && ply < 60) depth++;
    if (depth <= 0) return quiesce(alpha, beta, ply);
    nodes++; timeCheck();
    if (stopped) return 0;
    if (ply >= 100) return evaluate(pos);
    var pvNode = beta - alpha > 1, root = ply === 0;
    if (!root) {
      alpha = Math.max(alpha, -MATE + ply); beta = Math.min(beta, MATE - ply - 1);
      if (alpha >= beta) return alpha;
    }

    var idx = probe(), ttMove = 0, ttScore = 0, ttFlag = 0, us = pos.turn;
    if (idx >= 0) {
      ttMove = tt.move[idx]; ttScore = fromTT(tt.score[idx], ply); ttFlag = tt.flag[idx];
      if (tt.depth[idx] >= depth && !pvNode) {
        if (ttFlag === EXACT || (ttFlag === LOWER && ttScore >= beta) || (ttFlag === UPPER && ttScore <= alpha)) return ttScore;
      }
    }
    var stat = inCheck ? 0 : idx >= 0 ? tt.stat[idx] : evaluate(pos);
    evals[ply] = inCheck ? -INF : stat;
    var improving = !inCheck && ply >= 2 && stat > evals[ply - 2];
    var guess = stat;
    if (idx >= 0 && !inCheck && (ttFlag === EXACT || (ttFlag === LOWER && ttScore > stat) || (ttFlag === UPPER && ttScore < stat))) guess = ttScore;

    if (!pvNode && !inCheck && !root && Math.abs(beta) < MATE - 200) {
      if (depth <= 6 && guess - 90 * (depth - (improving ? 1 : 0)) >= beta) return guess;          // já está bom demais
      if (depth <= 2 && guess + 280 * depth < alpha) {                                             // sem esperança: só capturas
        var rz = quiesce(alpha, beta, ply);
        if (rz <= alpha) return rz;
      }
      if (prev && depth >= 3 && guess >= beta && hasPieces(us)) {                                  // lance nulo
        var R2 = 3 + (depth / 4 | 0) + Math.min(2, (guess - beta) / 200 | 0);
        pos.makeNull();
        var ns = -negamax(depth - R2, -beta, -beta + 1, ply + 1, 0);
        pos.unmakeNull();
        if (stopped) return 0;
        if (ns >= beta) return ns >= MATE - 200 ? beta : ns;
      }
    }
    if (depth >= 4 && !ttMove && !root) depth--;

    var list = lists[ply], sc = scores[ply], tried = quiets[ply], n = pos.gen(list, false), nq = 0;
    scoreMoves(list, sc, n, ply, ttMove, prev);
    var best = -INF, bestMove = 0, legal = 0, flag = UPPER, j, m, s, quiet, newDepth = depth - 1;
    if (ply + 1 < 128) { killers[ply + 1][0] = 0; killers[ply + 1][1] = 0; }
    for (j = 0; j < n; j++) {
      pick(list, sc, n, j); m = list[j];
      if (root && exclude && exclude.indexOf(m) >= 0) continue;
      quiet = !((m >> 16) & CAP) && !((m >> 12) & 15);
      pos.make(m);
      if (pos.isAttacked(pos.king[us], us ^ 1)) { pos.unmake(); continue; }
      legal++;
      var givesCheck = pos.inCheck();
      /* podas perto das folhas: lances tardios ou quietos que não alcançam alpha */
      if (!root && !pvNode && !inCheck && !givesCheck && quiet && best > -MATE + 200) {
        if (depth <= 6 && legal > (improving ? 6 : 4) + depth * depth) { pos.unmake(); continue; }
        if (depth <= 5 && stat + 120 + 100 * depth <= alpha) { pos.unmake(); continue; }
      }
      if (legal === 1) s = -negamax(newDepth, -beta, -alpha, ply + 1, m);
      else {
        var red = 0;
        if (depth >= 3 && legal > (pvNode ? 3 : 1) && quiet) {
          red = LMR[Math.min(depth, 63)][Math.min(legal, 63)];
          if (pvNode) red--;
          if (givesCheck || inCheck) red--;
          if (!improving) red++;
          if (sc[j] >= 6000000) red--;
          else red -= Math.max(-1, Math.min(1, sc[j] / 6000 | 0));
          red = Math.max(0, Math.min(red, newDepth - 1));
        }
        s = -negamax(newDepth - red, -alpha - 1, -alpha, ply + 1, m);
        if (s > alpha && red > 0) s = -negamax(newDepth, -alpha - 1, -alpha, ply + 1, m);
        if (s > alpha && s < beta) s = -negamax(newDepth, -beta, -alpha, ply + 1, m);
      }
      pos.unmake();
      if (stopped) return 0;
      if (quiet && nq < 64) tried[nq++] = m;
      if (s > best) {
        best = s;
        if (s > alpha) {
          alpha = s; bestMove = m; flag = EXACT;
          if (root) rootBest = m;
          if (alpha >= beta) {
            flag = LOWER;
            if (quiet) {
              if (killers[ply][0] !== m) { killers[ply][1] = killers[ply][0]; killers[ply][0] = m; }
              if (prev) counter[prev & 4095] = m;
              var bonus = Math.min(1200, depth * depth * 16);
              learn(us, m, bonus);
              for (var q = 0; q < nq; q++) if (tried[q] !== m) learn(us, tried[q], -bonus);
            }
            break;
          }
        }
      }
    }
    if (legal === 0) return inCheck ? -MATE + ply : (root && exclude ? -INF : 0);
    if (!(root && exclude)) store(depth, best, flag, bestMove, stat, ply);
    return best;
  }

  /* variação principal: segue os melhores lances guardados na tabela de transposição */
  function extractPV(first) {
    var pv = [], seen = {}, made = 0, m = first, k;
    while (m && pv.length < 14) {
      if (pos.legalMoves().indexOf(m) < 0) break;
      pv.push(m); pos.make(m); made++;
      k = pos.key(); if (seen[k]) break; seen[k] = 1;
      var e = probe(); m = e >= 0 ? tt.move[e] : 0;
    }
    while (made--) pos.unmake();
    return pv;
  }

  var legalRoot = pos.legalMoves();
  if (exclude) legalRoot = legalRoot.filter(function (x) { return exclude.indexOf(x) < 0; });
  if (legalRoot.length === 0) return { move: 0, score: exclude ? null : (pos.inCheck() ? -MATE : 0), depth: 0, nodes: 0, pv: [] };
  if (legalRoot.length === 1 && !analyze) return { move: legalRoot[0], score: 0, depth: 0, nodes: 0, forced: true, pv: [legalRoot[0]] };

  var bestMove = 0, bestScore = 0, done = 0, d, score, lastPv = [];

  if (noise > 0) {
    var d2 = Math.max(1, maxDepth), res = [], k, mv, sc2;
    for (k = 0; k < legalRoot.length; k++) {
      mv = legalRoot[k]; pos.make(mv);
      sc2 = -negamax(d2 - 1, -INF, INF, 1, mv);
      pos.unmake(); res.push({ m: mv, s: sc2 });
    }
    res.sort(function (x, y) { return y.s - x.s; });
    var top = res[0].s, cands = [];
    if (top > MATE - 100) cands = [res[0]];
    else for (k = 0; k < res.length; k++) if (res[k].s >= top - noise) cands.push(res[k]);
    var pickIdx = Math.floor(Math.pow(Math.random(), 1.6) * cands.length);
    return { move: cands[pickIdx].m, score: top, depth: d2, nodes: nodes, pv: [cands[pickIdx].m] };
  }

  for (d = 1; d <= maxDepth; d++) {
    canStop = d > 1; rootBest = 0;
    /* janela de aspiração em torno da nota anterior */
    var delta = 25, lo = -INF, hi = INF;
    if (d >= 5 && Math.abs(bestScore) < MATE - 200) { lo = bestScore - delta; hi = bestScore + delta; }
    for (;;) {
      score = negamax(d, lo, hi, 0, 0);
      if (stopped) break;
      if (score <= lo) { lo = Math.max(-INF, score - delta); hi = (lo + hi) / 2 | 0; }
      else if (score >= hi) { hi = Math.min(INF, score + delta); if (rootBest) bestMove = rootBest; }
      else break;
      delta *= 2; if (delta > 800) { lo = -INF; hi = INF; }
    }
    if (stopped) { if (rootBest) bestMove = rootBest; break; }   // o que já superou o anterior vale
    if (rootBest) bestMove = rootBest;
    bestScore = score; done = d;
    lastPv = bestMove ? extractPV(bestMove) : [];
    if (onInfo) onInfo({ depth: d, score: bestScore, pv: lastPv, nodes: nodes, time: Date.now() - start });
    if (Math.abs(score) > MATE - 100 && d >= MATE - Math.abs(score)) break;
    if (!analyze && Date.now() - start > timeMs * 0.45) break;
  }
  if (!bestMove) bestMove = legalRoot[0];
  if (lastPv[0] !== bestMove) lastPv = extractPV(bestMove);
  return { move: bestMove, score: bestScore, depth: done, nodes: nodes, pv: lastPv };
};
})(typeof self !== 'undefined' ? self : globalThis);
