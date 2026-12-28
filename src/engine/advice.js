/* Conselhos que um bot pode dar na vez do jogador:
   - warnings: peças atacadas, peças soltas e garfos que o adversário está armando;
   - counter: qual é a ideia do bot e que MÉTODO a atrapalha (trocar o defensor, bloquear, expulsar...).
     Os lances do método são testados com a busca: só vale o que não perde nada. O lance nunca sai daqui. */
(function (root) {
'use strict';
var C = root.Chess, E = C.Explain, P = C.P, N = C.N, B = C.B, R = C.R, Q = C.Q, K = C.K, CAP = C.CAP, VALUE = C.VALUE;
var SOUND = 60;   // um método só serve se custar no máximo isto (cp) em relação ao melhor lance

var dist = function (a, b) { return Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3))); };
var attacks = function (board, s) { return C.Style.attacks(board, s); };

/* garfo que o adversário poderá dar se quem joga não fizer nada a respeito */
function comingFork(pos) {
  var found = null;
  if (pos.inCheck()) return found;
  pos.makeNull();
  var them = pos.turn, moves = pos.legalMoves();
  for (var i = 0; i < moves.length && !found; i++) {
    var m = moves[i], from = m & 63, to = (m >> 6) & 63;
    if ((m >> 16) & CAP) continue;
    var piece = pos.board[from] & 7;
    if (piece === K) continue;
    var before = attacks(pos.board, from);
    pos.make(m);
    var safe = !E.winningCaptures(pos, 90).some(function (c) { return c.to === to; });
    if (safe) {
      var targets = attacks(pos.board, to).filter(function (s) {
        var p = pos.board[s], t = p & 7;
        if (!p || (p >> 3) === them || t === P || before.indexOf(s) >= 0) return false;
        return t === K || VALUE[t] > VALUE[piece] + 50 || !pos.isAttacked(s, them ^ 1);
      });
      if (targets.length >= 2) found = { kind: 'coming', sq: targets[0], piece: pos.board[targets[0]] & 7, sq2: targets[1], piece2: pos.board[targets[1]] & 7, by: piece };
    }
    pos.unmake();
  }
  pos.unmakeNull();
  return found;
}

/* o adversário consegue pôr a casa s na mira com um lance? (sem isso, peça sem defensor não é problema) */
function reachable(pos, s, side) {
  var pass = pos.turn === (side === undefined ? pos.turn : side);
  if (pass && pos.inCheck()) return false;
  if (pass) pos.makeNull();
  var moves = pos.legalMoves(), found = false;
  for (var i = 0; i < moves.length && !found; i++) {
    pos.make(moves[i]);
    found = pos.isAttacked(s, pos.turn ^ 1) && !E.winningCaptures(pos, 90).some(function (c) { return c.to === ((moves[i] >> 6) & 63); });
    pos.unmake();
  }
  if (pass) pos.unmakeNull();
  return found;
}

/* peças (sem peões e rei) de um lado sem nenhum defensor e que o outro já ataca ou alcança, da mais valiosa para a menos */
function loose(pos, side) {
  var out = [];
  if (pos.full <= 6) return out;
  for (var s = 0; s < 64; s++) {
    var p = pos.board[s], t = p & 7;
    if (p && (p >> 3) === side && t >= N && t <= Q && !pos.isAttacked(s, side) && (pos.isAttacked(s, side ^ 1) || reachable(pos, s, side))) out.push({ sq: s, piece: t });
  }
  return out.sort(function (a, b) { return b.piece - a.piece; });
}

function warnings(pos) {
  var us = pos.turn, out = [], taken = {};
  if (pos.inCheck()) return out;
  E.threatsAgainst(pos, us).slice(0, 2).forEach(function (t) {
    if (taken[t.to]) return;
    taken[t.to] = true;
    out.push({ kind: 'attacked', sq: t.to, piece: t.victim, by: t.attacker });
  });
  var fork = comingFork(pos);
  if (fork) out.push(fork);
  if (pos.full > 6) for (var s = 0; s < 64 && out.length < 4; s++) {
    var p = pos.board[s], t = p & 7;
    if (p && (p >> 3) === us && t >= N && t <= Q && !taken[s] && !pos.isAttacked(s, us) && reachable(pos, s)) out.push({ kind: 'loose', sq: s, piece: t });
  }
  return out;
}

/* bispo armado na diagonal grande, com o peão que o abriga */
function fianchettoBishop(pos, side) {
  var spots = side ? [[54, 46], [49, 41]] : [[14, 22], [9, 17]];
  for (var i = 0; i < 2; i++) if (pos.board[spots[i][0]] === (B | (side << 3)) && pos.board[spots[i][1]] === (P | (side << 3))) return { bishop: spots[i][0], shield: spots[i][1] };
  return null;
}

/* para cada ideia do bot, os métodos que a atrapalham. O teste recebe o lance do jogador já feito no tabuleiro.
   x: { m, from, to, piece, victim, us, king (do jogador), idea } */
var pawnHits = function (pos, x, s) { return x.piece === P && attacks(pos.board, x.to).indexOf(s) >= 0; };
var METHODS = {
  kingAttack: {
    tradeAttacker: function (pos, x) { return x.victim > P && dist(x.to, x.king) <= 3; },
    addDefender: function (pos, x) { return x.piece !== P && x.piece !== K && !x.victim && dist(x.to, x.king) <= 2 && dist(x.from, x.king) > 2; },
  },
  storm: {
    centre: function (pos, x) { var f = x.to & 7; return x.piece === P && f >= 2 && f <= 5 && attacks(pos.board, x.to).some(function (s) { return pos.board[s] === (P | ((x.us ^ 1) << 3)); }); },
    addDefender: function (pos, x) { return x.piece !== P && x.piece !== K && dist(x.to, x.king) <= 2 && dist(x.from, x.king) > 2; },
  },
  passer: {
    blockade: function (pos, x) { return x.piece !== P && x.to === x.idea.sq + (x.us ? 8 : -8); },
    attackPasser: function (pos, x) { return x.to === x.idea.sq || (pos.isAttacked(x.idea.sq, x.us) && attacks(pos.board, x.to).indexOf(x.idea.sq) >= 0); },
  },
  outpost: {
    evict: function (pos, x) { return pawnHits(pos, x, x.idea.sq); },
    tradeIt: function (pos, x) { return x.to === x.idea.sq || (x.piece !== P && attacks(pos.board, x.to).indexOf(x.idea.sq) >= 0); },
  },
  file: {
    contest: function (pos, x) { return (x.piece === R || x.piece === Q) && (x.to & 7) === x.idea.file && (x.from & 7) !== x.idea.file; },
  },
  fianchetto: {
    tradeGuard: function (pos, x) { return x.to === x.idea.sq || ((x.piece === B || x.piece === Q) && attacks(pos.board, x.to).indexOf(x.idea.sq) >= 0); },
    pryShield: function (pos, x) { var f = x.to & 7, edge = (x.idea.sq & 7) > 3 ? 7 : 0; return x.piece === P && f === edge && Math.abs((x.to >> 3) - (x.from >> 3)) >= 1; },
  },
  break: {
    holdCentre: function (pos, x) { var f = x.to & 7; return x.piece === P && f >= 2 && f <= 5 && !x.victim; },
  },
  weakPawn: {
    defendPawn: function (pos, x) { return x.from !== x.idea.sq && x.piece !== K && attacks(pos.board, x.to).indexOf(x.idea.sq) >= 0; },
  },
  develop: {
    strikeCentre: function (pos, x) { var f = x.to & 7; return x.piece === P && (f === 3 || f === 4); },
    develop: function (pos, x) { return (x.piece === N || x.piece === B) && (x.from >> 3) === (x.us ? 7 : 0); },
  },
};
/* da ideia mais urgente de explicar para a menos */
var PRIORITY = ['kingAttack', 'storm', 'passer', 'outpost', 'fianchetto', 'file', 'break', 'weakPawn', 'develop'];

/* qual método funciona contra a ideia? Testa os lances que o seguem, do mais promissor em diante */
function answer(pos, idea, best, opts) {
  var us = pos.turn, found = [], legal = pos.legalMoves(), methods = METHODS[idea.kind];
  legal.forEach(function (m) {
    var from = m & 63, to = (m >> 6) & 63;
    var x = { m: m, from: from, to: to, piece: pos.board[from] & 7, victim: (m >> 16) & CAP ? (pos.board[to] & 7) || P : 0, us: us, idea: idea };
    pos.make(m);
    x.king = pos.king[us];
    for (var name in methods) if (methods[name](pos, x)) {
      /* a peça que executa o método não pode simplesmente cair */
      var lost = E.winningCaptures(pos, 90)[0];
      if (!lost || (x.victim && lost.gain <= VALUE[x.victim] + 30)) found.push({ method: name, m: m, gain: x.victim - (lost ? 1 : 0) });
      break;
    }
    pos.unmake();
  });
  found.sort(function (a, b) { return b.gain - a.gain; });
  var top = null;
  for (var i = 0; i < Math.min(6, found.length); i++) {
    pos.make(found[i].m);
    var r = C.search(pos, { depth: opts.depth, timeMs: opts.timeMs, analyze: true });
    var score = r.depth || !r.move ? -r.score : 0;
    pos.unmake();
    if (score >= best - SOUND && (!top || score > top.score)) top = { method: found[i].method, score: score };
  }
  return top && top.method;
}

/* posição na vez do jogador -> { idea: { kind, sq?, file? }, method } ou null se não há o que explicar */
function counter(pos, opts) {
  opts = opts || {};
  var side = pos.turn ^ 1, skip = opts.skip || [];
  var limit = { depth: opts.depth || 7, timeMs: opts.timeMs || 250 };
  var r = C.search(pos, { depth: limit.depth + 2, timeMs: limit.timeMs * 3, analyze: true });
  if (!r.move || Math.abs(r.score) > C.MATE - 200) return null;
  var ideas = C.strategy(pos, r.pv, side, -r.score).ideas.slice();
  var f = fianchettoBishop(pos, side);
  if (f) ideas.push({ kind: 'fianchetto', sq: f.bishop });
  ideas = ideas.filter(function (i) {
    if (i.kind === 'weakPawn' && pos.board[i.sq] !== (P | ((side ^ 1) << 3))) return false;   // só um peão que já está lá
    return METHODS[i.kind] && skip.indexOf(i.kind) < 0;
  });
  ideas.sort(function (a, b) { return PRIORITY.indexOf(a.kind) - PRIORITY.indexOf(b.kind); });
  for (var i = 0; i < Math.min(2, ideas.length); i++) {
    var method = answer(pos, ideas[i], r.score, limit);
    if (method) return { idea: { kind: ideas[i].kind, sq: ideas[i].sq, file: ideas[i].file }, method: method };
  }
  return null;
}

C.Advice = { warnings: warnings, counter: counter, comingFork: comingFork, loose: loose };
})(typeof self !== 'undefined' ? self : globalThis);
