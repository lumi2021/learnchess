/* Dica sem resposta: descreve o que há na posição para o jogador calcular sozinho.
   Usa o melhor lance só para escolher o TEMA; a peça e a casa de destino desse lance nunca saem daqui. */
(function (root) {
'use strict';
var C = root.Chess, E = C.Explain, P = C.P, N = C.N, B = C.B, K = C.K, CAP = C.CAP, EP = C.EP, CASTLE = C.CASTLE;

/* casas das peças de "color" que alcançam s (defendem, se a peça em s for da mesma cor) */
function reaching(pos, s, color) {
  var out = [];
  for (var a = 0; a < 64; a++) {
    var p = pos.board[a];
    if (p && (p >> 3) === color && a !== s && C.Style.attacks(pos.board, a).indexOf(s) >= 0) out.push(a);
  }
  return out;
}

/* casas para onde o rei de "color" poderia ir (sem o próprio rei, para não esconder a linha atrás dele) */
function escapes(pos, color) {
  var k = pos.king[color], king = pos.board[k], out = [];
  var around = C.Style.attacks(pos.board, k).filter(function (s) { return !pos.board[s] || (pos.board[s] >> 3) !== color; });
  pos.board[k] = 0;
  around.forEach(function (s) { if (!pos.isAttacked(s, color ^ 1)) out.push(s); });
  pos.board[k] = king;
  return out;
}

/* material que a linha do motor ganha e a primeira peça adversária que cai nela sem ter saído do lugar */
function follow(pos, line) {
  var us = pos.turn, start = E.material(pos), before = pos.board.slice(), n = 0, target = -1;
  for (var i = 0; i < line.length && i < 5; i++) {
    var m = line[i];
    if (pos.legalMoves().indexOf(m) < 0) break;
    var to = (m >> 6) & 63;
    if (target < 0 && pos.turn === us && ((m >> 16) & CAP) && !((m >> 16) & EP) && before[to] && (before[to] >> 3) !== us && pos.board[to] === before[to]) target = to;
    pos.make(m); n++;
  }
  var q = E.qsearchMaterial(pos, -C.INF, C.INF, 0), gain = (pos.turn === us ? q : -q) - start;
  while (n--) pos.unmake();
  return { gain: gain, target: target };
}

function theme(pos, best, pv, score) {
  var us = pos.turn, them = us ^ 1, from = best & 63, to = (best >> 6) & 63, piece = pos.board[from] & 7;
  if (score > C.MATE - 200) return { kind: 'mate', n: C.Judge.mateIn(score), sq: pos.king[them], escapes: escapes(pos, them) };
  if (pos.inCheck()) return { kind: 'check', sq: reaching(pos, pos.king[us], them)[0] };

  var line = follow(pos, [best].concat((pv || []).slice(1)));
  var threat = E.threatsAgainst(pos, us)[0];
  if (threat && line.gain < threat.gain && !E.hangingAfter(pos, best).some(function (c) { return c.victim === threat.victim; }))
    return { kind: 'save', sq: threat.to, piece: threat.victim };

  if (line.gain >= 90) {
    pos.make(best);
    var hit = C.Style.attacks(pos.board, to).filter(function (s) {
      var p = pos.board[s];
      return p && (p >> 3) === them && ((p & 7) === K || C.VALUE[p & 7] > C.VALUE[piece] || (!pos.isAttacked(s, them) && (p & 7) !== P));
    });
    pos.unmake();
    if (hit.length >= 2) return { kind: 'fork', targets: hit.slice(0, 2) };
    var target = line.target;
    if (target >= 0) return { kind: 'material', sq: target };
    return { kind: 'material', sq: -1 };
  }
  if ((best >> 16) & CASTLE) return { kind: 'castle' };
  if (piece === P && (us === 0 ? to >> 3 >= 5 : to >> 3 <= 2)) return { kind: 'passer' };
  if ((piece === N || piece === B) && (from >> 3) === (us ? 7 : 0) && pos.full <= 15) return { kind: 'develop' };
  if (piece === P && pos.full <= 10 && (to & 7) >= 2 && (to & 7) <= 4) return { kind: 'centre' };
  if ((best >> 16) & CAP) return { kind: 'trade' };
  return { kind: 'quiet' };
}

/* entrada: posição, melhor lance, linha principal e nota (do ponto de vista de quem joga) */
C.hint = function (pos, best, pv, score) {
  var us = pos.turn, out = theme(pos, best, pv, score), legal = pos.legalMoves();
  out.loose = { mine: [], theirs: [] }; out.guarded = [];
  for (var s = 0; s < 64; s++) {
    var p = pos.board[s];
    if (p && (p & 7) !== K && !pos.isAttacked(s, p >> 3)) out.loose[(p >> 3) === us ? 'mine' : 'theirs'].push({ sq: s, piece: p & 7 });
    if (pos.isAttacked(s, us ^ 1)) out.guarded.push(s);
  }
  out.checks = 0; out.captures = 0;
  legal.forEach(function (m) {
    if ((m >> 16) & (CAP | EP)) out.captures++;
    pos.make(m); if (pos.inCheck()) out.checks++; pos.unmake();
  });
  if (out.sq >= 0 && (out.kind === 'material' || out.kind === 'save')) {
    var owner = pos.board[out.sq] >> 3;
    out.defenders = reaching(pos, out.sq, owner).map(function (a) { return { sq: a, piece: pos.board[a] & 7 }; });
    out.attackers = reaching(pos, out.sq, owner ^ 1).map(function (a) { return { sq: a, piece: pos.board[a] & 7 }; });
  }
  if (out.kind === 'fork') out.targets = out.targets.map(function (a) { return { sq: a, piece: pos.board[a] & 7 }; });
  return out;
};
})(typeof self !== 'undefined' ? self : globalThis);
