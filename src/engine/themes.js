/* Temas táticos: reconhece garfo, cravada, espeto, xeque descoberto e duplo, mate na última fileira
   e peça solta. Serve à análise (o que você fez, perdeu ou permitiu), aos puzzles e aos bots que armam táticas. */
(function (root) {
'use strict';
var C = root.Chess, P = C.P, N = C.N, B = C.B, R = C.R, Q = C.Q, K = C.K, VALUE = C.VALUE;
var worth = function (t) { return t === K ? 10000 : VALUE[t]; };
var DIRS = { 3: [[1, 1], [-1, 1], [1, -1], [-1, -1]], 4: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
DIRS[5] = DIRS[3].concat(DIRS[4]);

var attackersOf = function (board, color, sq) {
  var out = [];
  for (var s = 0; s < 64; s++) if (board[s] && (board[s] >> 3) === color && C.Style.attacks(board, s).indexOf(sq) >= 0) out.push(s);
  return out;
};

/* espeto: a peça de longo alcance em "from" ataca uma peça valiosa que, saindo, entrega a de trás */
function skewer(pos, from) {
  var board = pos.board, me = board[from] & 7, us = board[from] >> 3;
  for (var i = 0; DIRS[me] && i < DIRS[me].length; i++) {
    var d = DIRS[me][i], f = (from & 7) + d[0], r = (from >> 3) + d[1], front = -1;
    for (; f >= 0 && f < 8 && r >= 0 && r < 8; f += d[0], r += d[1]) {
      var s = r * 8 + f, p = board[s];
      if (!p) continue;
      if ((p >> 3) === us) break;
      if (front < 0) { if (worth(p & 7) <= VALUE[me]) break; front = s; continue; }
      if (worth(p & 7) >= VALUE[N] && worth(p & 7) < worth(board[front] & 7)) return [from, front, s];
      break;
    }
  }
  return null;
}

/* os temas que o lance m mostra no tabuleiro (só a geometria; quem confirma é a linha do motor) */
function find(pos, m) {
  var out = [], from = m & 63, to = (m >> 6) & 63, us = pos.turn, piece = pos.board[from] & 7;
  var motifs = C.motifs(pos, m);
  var victim = (m >> 16) & C.CAP ? pos.board[to] & 7 : 0;
  var free = victim && VALUE[victim] >= VALUE[N] && !pos.isAttacked(to, us ^ 1);
  var gain = free ? VALUE[victim] : 0;
  pos.make(m);
  var king = pos.king[us ^ 1], check = pos.inCheck(), checkers = check ? attackersOf(pos.board, us, king) : [];
  var rank = us ? 0 : 7;
  if (check && !pos.legalMoves().length && (king >> 3) === rank && checkers.some(function (s) {
    var t = pos.board[s] & 7; return (t === R || t === Q) && (s >> 3) === rank;
  })) out.push({ theme: 'backRank', squares: [to, king] });
  if (checkers.length > 1) out.push({ theme: 'doubleCheck', squares: checkers.concat(king) });
  if (motifs.indexOf('fork') >= 0) {
    out.push({ theme: 'fork', squares: [to].concat(C.Style.attacks(pos.board, to).filter(function (s) {
      var p = pos.board[s];
      return p && (p >> 3) !== us && (p & 7) !== P && (worth(p & 7) > VALUE[pos.board[to] & 7] || !pos.isAttacked(s, us ^ 1));
    })) });
  }
  var line = !pos.isAttacked(to, us ^ 1) || pos.isAttacked(to, us) ? skewer(pos, to) : null;
  if (line) out.push({ theme: 'skewer', squares: line });
  if (motifs.indexOf('discovered') >= 0 && checkers.length === 1) out.push({ theme: 'discovered', squares: [checkers[0], king] });
  if (motifs.indexOf('pin') >= 0 && piece !== K) out.push({ theme: 'pin', squares: [to] });
  if (gain) out.push({ theme: 'hanging', squares: [to] });
  pos.unmake();
  return out;
}

var balance = function (pos, color) {
  return pos.board.reduce(function (sum, p) { return p ? sum + ((p >> 3) === color ? 1 : -1) * VALUE[p & 7] : sum; }, 0);
};

/* o tema da linha que o motor espera (line[0] é de quem joga em pos), se ela de fato rende material ou mate.
   Olha o primeiro lance e o segundo de quem ataca (o que prepara antes de dar o golpe) */
function inLine(pos, line) {
  var us = pos.turn, before = balance(pos, us), made = 0, found = null;
  for (var i = 0; i < line.length && i < 7; i++) {
    if (pos.legalMoves().indexOf(line[i]) < 0) break;
    if (!found && (i === 0 || i === 2)) {
      var t = find(pos, line[i])[0];
      if (t && (i === 0 || t.theme !== 'hanging')) found = { theme: t.theme, squares: t.squares, at: i };
    }
    pos.make(line[i]); made++;
  }
  var mate = !pos.legalMoves().length && pos.inCheck() && pos.turn !== us;
  var material = C.Explain.qsearchMaterial(pos, -C.INF, C.INF, 0);
  var gain = (pos.turn === us ? material : -material) - before;
  while (made--) pos.unmake();
  return found && (mate || gain >= 150) ? found : null;
}

/* quantos golpes (garfo ou espeto) quem joga teria à disposição */
function shots(pos) {
  var out = {};
  pos.legalMoves().forEach(function (m) {
    var t = find(pos, m).filter(function (x) { return x.theme === 'fork' || x.theme === 'skewer'; })[0];
    if (t) out[m] = true;
  });
  return out;
}
/* mede se o lance ARMA uma tática: golpes novos que passariam a existir se o adversário não respondesse.
   Devolve uma função(lance) -> 0, 1 ou 2 */
function setups(pos) {
  var had = null;
  return function (m) {
    var us = pos.turn, to = (m >> 6) & 63, count = 0;
    had = had || shots(pos);
    pos.make(m);
    /* com xeque não dá para "passar a vez"; peça que fica de graça não arma nada */
    if (!pos.inCheck() && !(pos.isAttacked(to, us ^ 1) && !pos.isAttacked(to, us))) {
      pos.makeNull();
      var now = shots(pos);
      for (var k in now) if (!had[k]) count++;
      pos.unmakeNull();
    }
    pos.unmake();
    return Math.min(2, count);
  };
}
var SETUP = 60;   // quanto vale (cp) armar um golpe, para um bot com tactician = 1

C.Themes = { find: find, inLine: inLine, setups: setups, SETUP: SETUP };
})(typeof self !== 'undefined' ? self : globalThis);
