/* Planos de longo prazo: preferências que valem por vários lances, como um jogador de verdade.
   profile.plans = { nome: { cp, often } }   cp = quanto o bot "paga" (centipeões) para seguir o plano
                                            often = em que fração das partidas ele adota o plano (0..1, padrão 1)
   Como o plano pesa mesmo quando não é o melhor lance, os erros que saem daqui têm uma razão visível. */
(function (root) {
'use strict';
var C = root.Chess, P = C.P, N = C.N, B = C.B, K = C.K, CAP = C.CAP, CASTLE = C.CASTLE;

var rankFor = function (s, c) { return c ? 7 - (s >> 3) : s >> 3; };
var square = function (file, rank, c) { return (c ? 7 - rank : rank) * 8 + file; };

/* peões isolados + dobrados da cor c */
function weakness(board, c) {
  var files = [0, 0, 0, 0, 0, 0, 0, 0], n = 0, s, f;
  for (s = 0; s < 64; s++) if (board[s] === (P | (c << 3))) files[s & 7]++;
  for (f = 0; f < 8; f++) {
    if (files[f] > 1) n += files[f] - 1;
    if (files[f] && !files[f - 1] && !files[f + 1]) n += files[f];
  }
  return n;
}
function bigPieces(board) {
  for (var s = 0, n = 0; s < 64; s++) { var t = board[s] & 7; if (t >= N && t <= C.Q) n++; }
  return n;
}
var pawnTakesPawn = function (pos, m) { return ((m >> 16) & CAP) && (pos.board[m & 63] & 7) === P && (pos.board[(m >> 6) & 63] & 7) === P; };

/* cada plano dá ao lance uma nota entre -1 e 1 */
var PLANS = {
  /* armar o bispo na diagonal grande e depois não largar dele */
  fianchetto: function (pos, m) {
    var us = pos.turn, b = pos.board, from = m & 63, to = (m >> 6) & 63, piece = b[from] & 7, bishop = B | (us << 3), v = 0;
    [[1, 6, 2], [6, 1, 5]].forEach(function (w) {       // coluna da casa g2/b2, peão e bispo de origem
      var file = w[0] === 1 ? 1 : 6, home = square(w[0] === 1 ? 2 : 5, 0, us), nest = square(file, 1, us), shield = square(file, 2, us);
      var opening = pos.full <= 15;
      if (opening && piece === P && from === nest && to === shield && b[home] === bishop) v = Math.max(v, 0.7);
      if (opening && piece === B && to === nest && b[shield] === (P | (us << 3))) v = 1;
      if (b[nest] === bishop && b[shield] === (P | (us << 3))) {                    // fianqueto pronto
        var diagonal = Math.abs((to & 7) - file) === Math.abs(rankFor(to, us) - 1);
        if (from === nest && (((m >> 16) & CAP) || !diagonal)) v = -0.8;            // trocar ou tirar o bispo
        if (from === shield) v = -0.5;                                              // desmontar o abrigo
      }
    });
    return v;
  },
  /* rei no abrigo cedo */
  earlyCastle: function (pos, m) {
    if ((m >> 16) & CASTLE) return 1;
    var mine = pos.turn ? 12 : 3;
    return pos.full <= 20 && (pos.board[m & 63] & 7) === K && (pos.castle & mine) ? -1 : 0;
  },
  /* não estragar os próprios peões (e gostar de consertá-los) */
  structure: function (pos, m) {
    var us = pos.turn, before = weakness(pos.board, us);
    pos.make(m);
    var after = weakness(pos.board, us);
    pos.unmake();
    return Math.max(-1, Math.min(1, (before - after) / 2));
  },
  /* manter a tensão: não trocar peões assim que dá */
  tension: function (pos, m) {
    if (pos.full > 30) return 0;
    if (pawnTakesPawn(pos, m)) return -0.6;
    return pos.legalMoves().some(function (x) { return pawnTakesPawn(pos, x); }) ? 0.4 : 0;
  },
  /* no final, avançar os peões */
  endPawns: function (pos, m) {
    return (pos.board[m & 63] & 7) === P && bigPieces(pos.board) <= 4 ? 1 : 0;
  },
};

/* decide, uma vez por partida, quais planos o bot adotou: o sorteio sai dos primeiros lances */
function active(plans, sans) {
  var out = {}, key = (sans || []).slice(0, 8).join(' ');
  Object.keys(plans || {}).forEach(function (name) {
    var h = 2166136261, text = name + '|' + key;
    for (var i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
    var often = plans[name].often === undefined ? 1 : plans[name].often;
    if ((h >>> 0) / 4294967296 < often) out[name] = plans[name].cp;
  });
  return out;
}

/* bônus do lance m, em centipeões */
function score(pos, m, on) {
  var total = 0;
  for (var name in on) total += on[name] * PLANS[name](pos, m);
  return total;
}

C.Plan = { PLANS: PLANS, active: active, score: score };
})(typeof self !== 'undefined' ? self : globalThis);
