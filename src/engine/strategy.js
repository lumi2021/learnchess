/* Lê o que um lado parece estar tramando: joga a linha que o motor espera e reconhece os temas
   (ataque ao rei, ruptura, coluna aberta, posto avançado...). É uma leitura provável, não uma certeza.
   C.strategy(pos, pv, side, score) — pos: posição atual; pv: linha do motor a partir dela; side: o lado
   analisado; score: avaliação do ponto de vista de side. Devolve { moves: [san], ideas: [{ kind, ... }] }. */
(function (root) {
'use strict';
var C = root.Chess, P = C.P, N = C.N, B = C.B, R = C.R, Q = C.Q, K = C.K, CAP = C.CAP, CASTLE = C.CASTLE, VALUE = C.VALUE;
var PLIES = 8;

var dist = function (a, b) { return Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3))); };
var relRank = function (s, side) { return side ? 7 - (s >> 3) : s >> 3; };
var balance = function (pos, side) {
  return pos.board.reduce(function (sum, p) { return p && (p & 7) !== K ? sum + ((p >> 3) === side ? 1 : -1) * VALUE[p & 7] : sum; }, 0);
};
/* há peão de "color" na coluna f? */
function pawnOn(pos, f, color) {
  for (var r = 0; r < 8; r++) if (pos.board[r * 8 + f] === (P | (color << 3))) return true;
  return false;
}
/* algum peão de "color" ainda pode vir atacar a casa s? */
function pawnCanHit(pos, s, color) {
  for (var f = (s & 7) - 1; f <= (s & 7) + 1; f += 2) {
    if (f < 0 || f > 7) continue;
    for (var r = (s >> 3) + (color ? 1 : -1); r >= 0 && r < 8; r += color ? 1 : -1) if (pos.board[r * 8 + f] === (P | (color << 3))) return true;
  }
  return false;
}
/* o peão de "side" em s não tem peão adversário à frente, na coluna dele nem nas vizinhas */
function passed(pos, s, side) {
  for (var f = Math.max(0, (s & 7) - 1); f <= Math.min(7, (s & 7) + 1); f++)
    for (var r = (s >> 3) + (side ? -1 : 1); r >= 0 && r < 8; r += side ? -1 : 1) if (pos.board[r * 8 + f] === (P | ((side ^ 1) << 3))) return false;
  return true;
}

C.strategy = function (pos, pv, side, score) {
  var them = side ^ 1, king = pos.king[them], kf = king & 7, start = balance(pos, side);
  var moves = [], ideas = [], seen = {}, made = 0, near = [], storm = 0, developed = 0, castled = false, traded = 0, gained = 0;
  var add = function (rank, idea) {
    var key = idea.kind + (idea.sq === undefined ? '' : idea.sq);
    if (!seen[key]) { seen[key] = true; idea.rank = rank; ideas.push(idea); }
  };
  var lastCapture = null;

  if (score > C.MATE - 200) add(0, { kind: 'mate', n: C.Judge.mateIn(score) });
  if (score < -250) add(1, { kind: 'defend' });
  var threats = C.Explain.threatsAgainst(pos, them);
  if (threats.length) add(2, { kind: 'threat', piece: threats[0].victim, sq: threats[0].to });

  for (var i = 0; i < Math.min(PLIES, pv.length); i++) {
    var m = pv[i];
    if (pos.legalMoves().indexOf(m) < 0) break;
    var from = m & 63, to = (m >> 6) & 63, fl = m >> 16, piece = pos.board[from] & 7, mine = pos.turn === side, san = pos.san(m);
    var victim = fl & CAP ? (pos.board[to] & 7) || P : 0;
    pos.make(m); made++;
    if (victim) {
      /* retomada na mesma casa de uma peça de valor parecido: é uma troca */
      if (lastCapture && lastCapture.to === to && Math.abs(VALUE[lastCapture.victim] - VALUE[victim]) <= 30 && victim !== P) traded++;
      lastCapture = { to: to, victim: victim };
    }
    if (i % 2 === 1) gained = balance(pos, side) - start;   // só depois de cada resposta, para não contar captura sem volta
    if (!mine) continue;
    if (moves.length < 3) moves.push(san);

    if (piece !== P && piece !== K && (dist(to, king) <= 2 || /[+#]/.test(san))) near.push(san);
    if (fl & CASTLE) castled = true;
    if ((piece === N || piece === B) && relRank(from, side) === 0) developed++;
    if (piece === P) {
      if (Math.abs((to & 7) - kf) <= 1 && (kf <= 2 || kf >= 5)) storm++;
      var hits = C.Style.attacks(pos.board, to).some(function (s) { return pos.board[s] === (P | (them << 3)); });
      if (hits && !victim) add(5, { kind: 'break', san: san, centre: (to & 7) >= 2 && (to & 7) <= 5 });
      if (relRank(to, side) >= 4 && passed(pos, to, side)) add(3, { kind: 'passer', sq: to });
    }
    if ((piece === R || piece === Q) && !(fl & CASTLE) && (from & 7) !== (to & 7) && !pawnOn(pos, to & 7, side))
      add(6, { kind: 'file', file: to & 7, open: !pawnOn(pos, to & 7, them) });
    if (piece === N && relRank(to, side) >= 3 && relRank(to, side) <= 5 && !pawnCanHit(pos, to, them)) {
      var held = [-1, 1].some(function (d) {
        var f = (to & 7) + d, r = (to >> 3) + (side ? 1 : -1);
        return f >= 0 && f < 8 && pos.board[r * 8 + f] === (P | (side << 3));
      });
      if (held) add(6, { kind: 'outpost', sq: to });
    }
    C.Style.attacks(pos.board, to).forEach(function (s) {
      if (pos.board[s] === (P | (them << 3)) && !pawnOn(pos, (s & 7) - 1 < 0 ? 8 : (s & 7) - 1, them) && !pawnOn(pos, (s & 7) + 1, them))
        add(7, { kind: 'weakPawn', sq: s });
    });
  }
  while (made--) pos.unmake();

  if (gained >= 200) add(2, { kind: 'material' });
  if (near.length >= 2) add(3, { kind: 'kingAttack', moves: near.slice(0, 2) });
  if (storm >= 2) add(4, { kind: 'storm' });
  if (traded && start >= 200) add(4, { kind: 'simplify' });
  if (pos.full <= 12 && (developed || castled)) add(8, { kind: 'develop', castle: castled });
  if (!ideas.length) add(9, { kind: 'quiet' });
  ideas.sort(function (a, b) { return a.rank - b.rank; });
  return { moves: moves, ideas: ideas.slice(0, 3) };
};
})(typeof self !== 'undefined' ? self : globalThis);
