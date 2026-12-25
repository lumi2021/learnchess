/* Avaliação completa, usada pela busca (análise, dicas, treinador e o bot mais forte).
   É uma soma de características x pesos, interpolada entre meio-jogo e final. Os pesos (eval-weights.js)
   foram ajustados com posições avaliadas pelo Stockfish: scripts/tune-eval.mjs.
   Retorna centipeões do ponto de vista de quem joga. */
(function (root) {
'use strict';
var C = root.Chess;
var P = C.P, N = C.N, B = C.B, R = C.R, Q = C.Q, K = C.K, KNIGHT = C.KNIGHT, KING = C.KING, RAYS = C.RAYS;

/* ---------- índice das características ---------- */
var F = {}, size = 0;
function block(name, n) { F[name] = size; size += n; }
block('pst', 384); block('mobN', 9); block('mobB', 14); block('mobR', 15); block('mobQ', 28);
block('pair', 1); block('passed', 8); block('passedSafe', 8); block('passedFree', 8); block('passedOwnKing', 8); block('passedTheirKing', 8);
block('isolated', 8); block('doubled', 1); block('backward', 1); block('connected', 8);
block('rookOpen', 1); block('rookSemi', 1); block('rook7', 1); block('outpost', 2);
block('shield1', 4); block('shield2', 4); block('kingOpen', 1); block('kingSemi', 1); block('danger', 24); block('safeCheck', 4);
block('pawnThreat', 7); block('minorThreat', 7); block('hanging', 7); block('tempo', 1);

var MG = new Int32Array(size), EG = new Int32Array(size);
if (C.WEIGHTS) { MG.set(C.WEIGHTS.mg); EG.set(C.WEIGHTS.eg); }
else for (var t = 1; t <= 6; t++) for (var q = 0; q < 64; q++) MG[(t - 1) * 64 + q] = EG[(t - 1) * 64 + q] = C.VALUE[t];

var mg = 0, eg = 0, trace = null;
/* rascunhos reaproveitados (sem alocar a cada posição) */
var units = new Int32Array(2), attackers = new Int32Array(2), reach = [new Uint8Array(6), new Uint8Array(6)];
var material = new Int32Array(2), pawns = new Int32Array(2), bishops = new Int32Array(2);
/* de onde uma torre (bit 1), bispo (2) ou cavalo (4) daria xeque no rei daquela cor */
var checkFrom = [new Uint8Array(64), new Uint8Array(64)];
function markChecks(b, k, out) {
  out.fill(0);
  for (var d = 0; d < 8; d++) {
    var a = RAYS[d][k], bit = d < 4 ? 1 : 2;
    for (var i = 0; i < a.length; i++) { out[a[i]] |= bit; if (b[a[i]]) break; }
  }
  var n = KNIGHT[k];
  for (var j = 0; j < n.length; j++) out[n[j]] |= 4;
}
function add(i, n) { mg += MG[i] * n; eg += EG[i] * n; if (trace) trace.push(i, n); }

var PH = [0, 0, 1, 1, 2, 4, 0];
var pawnAt = [new Uint8Array(64), new Uint8Array(64)];   // casa atacada por peão
var minorAt = [new Uint8Array(64), new Uint8Array(64)];  // por cavalo ou bispo
var attacked = [new Uint8Array(64), new Uint8Array(64)]; // por qualquer peça
var files = [new Int8Array(10), new Int8Array(10)], low = [new Int8Array(10), new Int8Array(10)];
var pieces = new Int32Array(64);
var zone = [new Uint8Array(64), new Uint8Array(64)];
var dist = function (a, b) { return Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3))); };
/* linha vista pelo lado c */
var rel = function (s, c) { return c ? 7 - (s >> 3) : s >> 3; };

function evaluate(pos) {
  var b = pos.board, king = pos.king, s, p, pt, c, f, r, i, j, d, a, to, n = 0, phase = 0;
  mg = 0; eg = 0;
  bishops.fill(0); material.fill(0); pawns.fill(0); units.fill(0); attackers.fill(0); reach[0].fill(0); reach[1].fill(0);
  markChecks(b, king[0], checkFrom[0]); markChecks(b, king[1], checkFrom[1]);
  for (c = 0; c < 2; c++) {
    pawnAt[c].fill(0); minorAt[c].fill(0); attacked[c].fill(0); files[c].fill(0); low[c].fill(9); zone[c].fill(0);
    s = king[c]; zone[c][s] = 1;
    a = KING[s]; for (i = 0; i < a.length; i++) { zone[c][a[i]] = 1; attacked[c][a[i]] = 1; var ahead = a[i] + (c ? -8 : 8); if (ahead >= 0 && ahead < 64) zone[c][ahead] = 1; }
  }
  for (s = 0; s < 64; s++) {
    p = b[s]; if (!p) continue;
    pt = p & 7; c = p >> 3;
    pieces[n++] = s;
    add((pt - 1) * 64 + (c ? s ^ 56 : s), c ? -1 : 1);
    if (pt === P) {
      pawns[c]++; f = s & 7; files[c][f + 1]++;
      r = rel(s, c); if (r < low[c][f + 1]) low[c][f + 1] = r;
      to = s + (c ? -8 : 8);
      if (f > 0) { pawnAt[c][to - 1] = 1; attacked[c][to - 1] = 1; }
      if (f < 7) { pawnAt[c][to + 1] = 1; attacked[c][to + 1] = 1; }
    } else if (pt !== K) { phase += PH[pt]; material[c] += C.VALUE[pt]; if (pt === B) bishops[c]++; }
  }
  if (phase > 24) phase = 24;

  /* peças: mobilidade, ataque ao rei */
  for (j = 0; j < n; j++) {
    s = pieces[j]; p = b[s]; pt = p & 7; c = p >> 3;
    if (pt === P || pt === K) continue;
    var them = c ^ 1, sign = c ? -1 : 1, mob = 0, hits = 0, checks = 0, ek = king[them];
    var lines = pt === R ? 1 : pt === B ? 2 : pt === Q ? 3 : 4, from = checkFrom[them];
    var weight = pt === Q ? 5 : pt === R ? 3 : 2;
    if (pt === N) {
      a = KNIGHT[s];
      for (i = 0; i < a.length; i++) {
        to = a[i]; attacked[c][to] = 1; minorAt[c][to] = 1;
        if (zone[them][to]) hits++;
        var own = b[to] && (b[to] >> 3) === c;
        if (!own && !pawnAt[them][to]) { mob++; checks |= from[to] & 4; }
      }
    } else {
      var d0 = pt === B ? 4 : 0, d1 = pt === R ? 4 : 8;
      for (d = d0; d < d1; d++) {
        a = RAYS[d][s];
        for (i = 0; i < a.length; i++) {
          to = a[i]; var x = b[to];
          attacked[c][to] = 1; if (pt === B) minorAt[c][to] = 1;
          if (zone[them][to]) hits++;
          if ((!x || (x >> 3) !== c) && !pawnAt[them][to]) {
            mob++;
            checks |= from[to] & lines;
          }
          if (x) break;
        }
      }
    }
    add((pt === N ? F.mobN : pt === B ? F.mobB : pt === R ? F.mobR : F.mobQ) + mob, sign);
    if (hits) { units[c] += weight * hits; attackers[c]++; }
    if (checks) reach[c][pt] = 1;

    f = s & 7; r = rel(s, c);
    if (pt === R) {
      if (!files[c][f + 1]) add(files[them][f + 1] ? F.rookSemi : F.rookOpen, sign);
      if (r === 6 && rel(ek, c) === 7) add(F.rook7, sign);
    } else if ((pt === N || pt === B) && r >= 3 && r <= 5 && pawnAt[c][s] && !canBeChased(b, s, c)) add(F.outpost + (pt === N ? 0 : 1), sign);
  }

  for (c = 0; c < 2; c++) {
    var opp = c ^ 1, sg = c ? -1 : 1, k = king[c];
    if (bishops[c] >= 2) add(F.pair, sg);
    /* rei: escudo, colunas abertas, pressão adversária */
    var kf = Math.min(6, Math.max(1, k & 7)), s1 = 0, s2 = 0;
    for (f = kf - 1; f <= kf + 1; f++) {
      var dir = c ? -8 : 8, q1 = (k >> 3) * 8 + f + dir, q2 = q1 + dir;
      if (q1 >= 0 && q1 < 64 && b[q1] === (P | (c << 3))) s1++;
      else if (q2 >= 0 && q2 < 64 && b[q2] === (P | (c << 3))) s2++;
      if (!files[c][f + 1]) add(files[opp][f + 1] ? F.kingSemi : F.kingOpen, sg);
    }
    add(F.shield1 + s1, sg); add(F.shield2 + s2, sg);
    var u = attackers[opp] >= 2 ? Math.min(23, units[opp]) : 0;
    if (u) add(F.danger + u, sg);
    for (pt = N; pt <= Q; pt++) if (reach[c][pt]) add(F.safeCheck + pt - 2, sg);
  }

  /* peões e ameaças */
  for (j = 0; j < n; j++) {
    s = pieces[j]; p = b[s]; pt = p & 7; c = p >> 3;
    var o = c ^ 1, v = c ? -1 : 1;
    if (pt !== K) {
      if (pt !== P && pawnAt[o][s]) add(F.pawnThreat + pt, v);
      if ((pt === R || pt === Q) && minorAt[o][s]) add(F.minorThreat + pt, v);
      if (attacked[o][s] && !attacked[c][s]) add(F.hanging + pt, v);
    }
    if (pt !== P) continue;
    f = s & 7; r = rel(s, c);
    var dirp = c ? -8 : 8, stop = s + dirp;
    var passed = true, q3;
    for (q3 = stop; q3 >= 0 && q3 < 64; q3 += dirp) {
      if (b[q3] === (P | (o << 3)) || (f > 0 && b[q3 - 1] === (P | (o << 3))) || (f < 7 && b[q3 + 1] === (P | (o << 3)))) { passed = false; break; }
    }
    var isolated = !files[c][f] && !files[c][f + 2];
    var neighbour = (f > 0 && b[s - 1] === p) || (f < 7 && b[s + 1] === p);
    if (files[c][f + 1] > 1) add(F.doubled, v);
    if (isolated) add(F.isolated + f, v);
    else if (pawnAt[c][s] || neighbour) add(F.connected + r, v);
    else if (low[c][f] > r && low[c][f + 2] > r && pawnAt[o][stop]) add(F.backward, v);
    if (passed) {
      add(F.passed + r, v);
      if (pawnAt[c][s]) add(F.passedSafe + r, v);
      if (!b[stop] && !attacked[o][stop]) add(F.passedFree + r, v);
      if (r >= 3) { add(F.passedOwnKing + dist(king[c], stop), v); add(F.passedTheirKing + dist(king[o], stop), v); }
    }
  }
  add(F.tempo, pos.turn ? -1 : 1);

  var score = (mg * phase + eg * (24 - phase)) / 24;
  /* quem está na frente mas sem peões nem peça sobrando dificilmente ganha */
  var strong = score > 0 ? 0 : 1;
  if (!pawns[strong] && material[strong] - material[strong ^ 1] < 400) score /= 8;
  return Math.round(pos.turn ? -score : score);
}

/* algum peão adversário ainda pode avançar e atacar a casa s? */
function canBeChased(b, s, c) {
  var f = s & 7, enemy = P | ((c ^ 1) << 3), dir = c ? -8 : 8;
  for (var q = s + dir; q >= 8 && q < 56; q += dir) if ((f > 0 && b[q - 1] === enemy) || (f < 7 && b[q + 1] === enemy)) return true;
  return false;
}

C.evaluate = evaluate;
C.EvalTuning = { size: size, MG: MG, EG: EG, trace: function (pos) { trace = []; evaluate(pos); var t = trace; trace = null; return t; } };
})(typeof self !== 'undefined' ? self : globalThis);
