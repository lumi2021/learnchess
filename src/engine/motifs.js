/* Reconhece o que um lance fez (garfo, cravada, sacrifício, troca...), para os bots comentarem.
   Recebe a posição ANTES do lance. prev = lance anterior { m, cap } (para saber se foi uma troca).
   C.motifs olha só a geometria (instantâneo). Garfo, cravada e sacrifício são apenas suspeitas até
   C.confirmMotifs calcular a linha com o motor (roda no Web Worker). */
(function (root) {
'use strict';
var C = root.Chess, P = C.P, B = C.B, R = C.R, Q = C.Q, K = C.K, CAP = C.CAP, EP = C.EP, VALUE = C.VALUE;
var worth = function (t) { return t === K ? 10000 : VALUE[t]; };
var victimOf = function (pos, m) { return !((m >> 16) & CAP) ? 0 : ((m >> 16) & EP) ? P : pos.board[(m >> 6) & 63] & 7; };
var attacks = function (board, s) { return C.Style.attacks(board, s); };

/* a peça em s pode ser capturada com vantagem pelo adversário? */
function hanging(pos, s) {
  var us = pos.board[s] >> 3, mine = worth(pos.board[s] & 7);
  if (!pos.isAttacked(s, us ^ 1)) return false;
  if (!pos.isAttacked(s, us)) return true;
  for (var a = 0; a < 64; a++) {
    var p = pos.board[a];
    if (p && (p >> 3) !== us && worth(p & 7) < mine && attacks(pos.board, a).indexOf(s) >= 0) return true;
  }
  return false;
}

C.motifs = function (pos, m, prev) {
  var out = [], from = m & 63, to = (m >> 6) & 63, us = pos.turn, piece = pos.board[from] & 7, victim = victimOf(pos, m);
  if ((m >> 16) & EP) out.push('enPassant');
  /* troca: retoma na mesma casa uma peça que vale o mesmo que a que acabou de levar a sua */
  if (victim && prev && prev.cap && ((prev.m >> 6) & 63) === to && Math.abs(VALUE[victim] - VALUE[prev.cap & 7]) <= 30)
    out.push(victim === Q && (prev.cap & 7) === Q ? 'queenTrade' : 'trade');
  /* sacrifício: entrega material de propósito (a conta das capturas na casa dá prejuízo) */
  if (piece !== K && piece !== P && !((m >> 12) & 15) && C.see(pos, m) <= -200) out.push('sacrifice');

  pos.make(m);
  var king = pos.king[us ^ 1], now = pos.board[to] & 7, safe = !hanging(pos, to), reach = attacks(pos.board, to);
  if (pos.inCheck() && !(m >> 16 & C.CASTLE)) {
    var direct = reach.indexOf(king) >= 0, others = false;
    for (var s = 0; s < 64; s++) if (s !== to && pos.board[s] && (pos.board[s] >> 3) === us && attacks(pos.board, s).indexOf(king) >= 0) others = true;
    if (others || !direct) out.push('discovered');
  }
  if (now !== K) {
    var targets = reach.filter(function (s) {
      var p = pos.board[s];
      return p && (p >> 3) !== us && (p & 7) !== P && (worth(p & 7) > VALUE[now] || !pos.isAttacked(s, us ^ 1));
    });
    if (targets.length >= 2) {
      if (safe) { out.push('fork'); out.targets = targets.map(function (s) { return pos.board[s]; }); }
      else out.push('riskyFork');   // ataca duas, mas quem ataca pode cair
    }
  }
  if (!safe && now !== P && now !== K && pos.inCheck()) out.push('riskyCheck');
  /* cravada: peça de longo alcance mira uma peça que esconde outra mais valiosa */
  if (safe && (now === B || now === R || now === Q)) {
    var dirs = now === B ? [[1, 1], [-1, 1], [1, -1], [-1, -1]] : now === R ? [[1, 0], [-1, 0], [0, 1], [0, -1]]
      : [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
    dirs.forEach(function (d) {
      var f = (to & 7) + d[0], r = (to >> 3) + d[1], first = 0;
      for (; f >= 0 && f < 8 && r >= 0 && r < 8; f += d[0], r += d[1]) {
        var p = pos.board[r * 8 + f];
        if (!p) continue;
        if ((p >> 3) === us) break;
        if (!first) { first = p & 7; if (first === P || first === K) break; continue; }
        var behind = p & 7;
        if (behind === K || (worth(behind) > worth(first) && worth(behind) > VALUE[now])) out.push('pin');
        break;
      }
    });
  }
  pos.unmake();
  return out;
};
C.UNSURE = ['fork', 'pin', 'sacrifice', 'riskyFork', 'riskyCheck'];

var balance = function (pos, c) {
  return pos.board.reduce(function (sum, p) { return p ? sum + ((p >> 3) === c ? 1 : -1) * VALUE[p & 7] : sum; }, 0);
};
var find = function (pos, depth, timeMs) { return C.search(pos, { depth: depth, timeMs: timeMs, analyze: true }); };   // analyze: dá nota mesmo com lance único

/* joga a linha que o motor espera até a poeira baixar; devolve o material ganho pelo autor do lance */
function playOut(pos, us, before) {
  var made = 0, mate = false;
  for (var i = 0; i < 8; i++) {
    if (!pos.legalMoves().length) { mate = pos.inCheck() && pos.turn !== us; break; }
    var r = find(pos, 6, 200), loud = (r.move >> 16) & CAP;
    pos.make(r.move); made++;
    if (i >= 3 && !loud && !pos.inCheck()) break;
  }
  var gain = balance(pos, us) - before;
  while (made--) pos.unmake();
  return { gain: gain, mate: mate };
}

/* das suspeitas em "list", fica só com as que o motor confirma */
C.confirmMotifs = function (pos, m, list) {
  if (!list.some(function (x) { return C.UNSURE.indexOf(x) >= 0; })) return list;
  var us = pos.turn, before = balance(pos, us), best = find(pos, 8, 700).score;
  pos.make(m);
  var after = pos.legalMoves().length ? -find(pos, 7, 500).score : pos.inCheck() ? C.MATE : 0;
  var loss = best - after, line = playOut(pos, us, before);
  pos.unmake();
  var failed = loss > 150;   // o lance jogou fora material ou a partida
  var out = [];
  list.forEach(function (x) {
    if (x === 'fork') {
      if (loss <= 80 && (line.mate || line.gain >= 150)) out.push(x);   // o garfo tem de render material
      else if (failed) out.push('badFork');
    } else if (x === 'riskyFork') { if (failed) out.push('badFork'); }
    else if (x === 'riskyCheck') { if (failed) out.push('badCheck'); }
    else if (x === 'sacrifice') { if (loss <= 60) out.push(x); }       // entregar material e ainda ser um bom lance
    else if (x === 'pin') { if (loss <= 80) out.push(x); }             // cravada que não custa nada
    else out.push(x);
  });
  return out;
};
})(typeof self !== 'undefined' ? self : globalThis);
