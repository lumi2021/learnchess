/* Estilo de jogo: o motor separa os lances bons e o estilo do bot decide entre eles.
   profile.style  = { característica: peso em centipeões }
   profile.margin = quanto (cp) o lance escolhido pode ser pior que o melhor
   Os pesos dos bots de personalidade são ajustados em partidas reais (scripts/style/fit.mjs). */
(function (root) {
'use strict';
var C = root.Chess, MATE = C.MATE, P = C.P, N = C.N, B = C.B, R = C.R, Q = C.Q, K = C.K, CAP = C.CAP, VALUE = C.VALUE;

var STEP = { 2: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], 3: [[1, 1], [-1, 1], [1, -1], [-1, -1]], 4: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
STEP[5] = STEP[6] = STEP[3].concat(STEP[4]);

/* casas que a peça em s ataca (inclui peças da própria cor: é assim que se conta defesa) */
function attacks(board, s) {
  var p = board[s], t = p & 7, f = s & 7, r = s >> 3, out = [], i, nf, nr;
  if (t === P) {
    nr = r + (p >> 3 ? -1 : 1);
    if (nr >= 0 && nr < 8) { if (f > 0) out.push(nr * 8 + f - 1); if (f < 7) out.push(nr * 8 + f + 1); }
    return out;
  }
  var slide = t === B || t === R || t === Q;
  for (i = 0; i < STEP[t].length; i++) {
    nf = f + STEP[t][i][0]; nr = r + STEP[t][i][1];
    while (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) {
      var to = nr * 8 + nf; out.push(to);
      if (!slide || board[to]) break;
      nf += STEP[t][i][0]; nr += STEP[t][i][1];
    }
  }
  return out;
}

/* retrato da posição, por cor */
function survey(pos) {
  var b = pos.board, side = [0, 1].map(function () {
    return { count: new Int8Array(64), low: new Int32Array(64).fill(99999), pawn: new Int8Array(64), mob: [], pieces: [], pawns: [] };
  }), s, c, p, i;
  for (s = 0; s < 64; s++) {
    if (!(p = b[s])) continue;
    c = p >> 3; var t = p & 7, list = attacks(b, s), x = side[c];
    for (i = 0; i < list.length; i++) {
      x.count[list[i]]++; x.low[list[i]] = Math.min(x.low[list[i]], t === K ? 10000 : VALUE[t]);
      if (t === P) x.pawn[list[i]] = 1;
    }
    if (t === P) x.pawns.push(s); else if (t !== K) x.pieces.push({ s: s, t: t, list: list });
  }
  side.forEach(function (x, c) {
    var them = side[c ^ 1];
    /* mobilidade: casas sem peça própria e não vigiadas por peão inimigo */
    x.pieces.forEach(function (q) {
      q.mob = q.list.filter(function (to) { return (!b[to] || (b[to] >> 3) !== c) && !them.pawn[to]; }).length;
    });
    x.mobility = x.pieces.reduce(function (a, q) { return a + q.mob; }, 0);
    x.space = 0; x.coord = 0; x.ring = 0;
    for (var s = 0; s < 64; s++) {
      var rank = c ? 7 - (s >> 3) : s >> 3;
      if (rank >= 4 && x.count[s]) x.space++;
      if (b[s] && (b[s] >> 3) === c && (b[s] & 7) !== K && x.count[s]) x.coord++;
      if (x.count[s] >= 2) x.coord += 0.25;
    }
    /* peças atacando o rei inimigo */
    var k = pos.king[c ^ 1], zone = function (to) { return Math.max(Math.abs((to & 7) - (k & 7)), Math.abs((to >> 3) - (k >> 3))) <= 1; };
    x.pieces.forEach(function (q) { if (q.list.some(zone)) x.ring++; });
    /* peões fracos: isolados ou dobrados */
    var files = [0, 0, 0, 0, 0, 0, 0, 0];
    x.pawns.forEach(function (s) { files[s & 7]++; });
    x.weakPawns = x.pawns.filter(function (s) { var f = s & 7; return files[f] > 1 || (!files[f - 1] && !files[f + 1]); });
  });
  /* ameaças: peça atacada sem defesa, ou por peça que vale menos */
  side.forEach(function (x, c) {
    var them = side[c ^ 1]; x.threats = 0; x.loose = 0;
    them.pieces.forEach(function (q) {
      if (x.count[q.s] && (!them.count[q.s] || x.low[q.s] < VALUE[q.t])) { x.threats += VALUE[q.t] / 300; x.loose++; }
    });
    x.pressure = them.weakPawns.reduce(function (a, s) { return a + Math.min(3, x.count[s]); }, 0);
  });
  return side;
}

/* casa que nenhum peão da cor "c" consegue mais atacar */
function hole(pos, s, c) {
  var f = s & 7, r = s >> 3, dir = c ? 1 : -1;   // peões dessa cor vêm de "trás" da casa
  for (var df = -1; df <= 1; df += 2) {
    var nf = f + df;
    if (nf < 0 || nf > 7) continue;
    for (var nr = r + dir; nr >= 0 && nr < 8; nr += dir) if (pos.board[nr * 8 + nf] === (P | (c << 3))) return false;
  }
  return true;
}

/* quão estreita é a resposta: 1 = só um lance presta */
function demanding(pos) {
  var replies = pos.legalMoves();
  if (replies.length < 2) return 1;
  var scores = replies.map(function (m) {
    pos.make(m);
    var r = C.search(pos, { depth: 1, timeMs: 1000, analyze: true });
    pos.unmake();
    return -r.score;
  });
  var best = Math.max.apply(null, scores);
  return 1 / scores.filter(function (s) { return s >= best - 60; }).length;
}

var FEATURES = ['restriction', 'space', 'weakSquares', 'coordination', 'preparedCheck', 'looseCheck', 'activity', 'tactics', 'counter', 'activeDefense', 'demanding', 'worstPiece', 'squeeze', 'prophylaxis', 'drawSense', 'exploit', 'trade', 'kingAttack', 'tricky', 'trap'];

/* armadilha: depois de m, existe uma captura tentadora que perde. Devolve a isca e quanto ela custa (cp) */
function trap(pos, m) {
  var out = null;
  pos.make(m);
  var tempting = pos.legalMoves().filter(function (t) { return ((t >> 16) & CAP) && C.see(pos, t) >= 100; });
  if (tempting.length) {
    var best = C.search(pos, { depth: 7, timeMs: 400, analyze: true }).score;
    tempting.forEach(function (t) {
      pos.make(t);
      var after = pos.legalMoves().length ? -C.search(pos, { depth: 6, timeMs: 300, analyze: true }).score : pos.inCheck() ? MATE : 0;
      pos.unmake();
      var loss = best - after;
      /* a isca tem de deixar você pior de verdade, não só perder uma chance melhor */
      if (loss >= 150 && after <= -100 && best < MATE - 500 && (!out || loss > out.loss)) out = { bait: t, loss: loss };
    });
  }
  pos.unmake();
  return out;
}

/* capcioso como na análise: isca, ou sacrifício/ameaça a que só há uma boa resposta */
function tricky(pos, m, bait) {
  var found = C.Judge.trick(pos, m, bait);
  if (found && found.bait) return true;
  var offer = C.Explain.sacrifice(pos, m) >= 100;
  /* aqui vale qualquer ameaça nova de ganhar material, não só garfo e mate (a análise é mais exigente) */
  var them = pos.turn ^ 1, had = C.Explain.threatsAgainst(pos, them).length;
  pos.make(m);
  var threat = !!(found && found.threat) || C.Explain.threatsAgainst(pos, them).length > had;
  pos.unmake();
  if (!offer && !threat) return false;
  pos.make(m);
  var single = demanding(pos) === 1;
  pos.unmake();
  return single;
}

/* características do lance m (positivas = mais daquele estilo). best = nota do melhor lance; score = a deste */
function features(pos, m, best, score, before) {
  var us = pos.turn, them = us ^ 1, from = m & 63, to = (m >> 6) & 63, piece = pos.board[from] & 7;
  var victim = ((m >> 16) & CAP) ? (((m >> 16) & C.EP) ? P : pos.board[to] & 7) : 0;
  var a = before || survey(pos), mine = a[us], his = a[them];
  var trade = victim && Math.abs(VALUE[victim] - VALUE[piece]) <= 30 ? 1 : 0;
  var shallow = 0, out = {};
  pos.make(m);
  var z = survey(pos), me = z[us], opp = z[them], check = pos.inCheck() ? 1 : 0;
  var ranks = us ? 7 - (to >> 3) : to >> 3;
  out.restriction = (his.mobility - opp.mobility) / 4;
  out.space = (me.space - mine.space) / 3;
  var outpost = piece !== P && piece !== K && ranks >= 3 && ranks <= 5 && hole(pos, to, them);
  out.weakSquares = (outpost ? (me.pawn[to] ? 1.5 : 0.7) : 0) + (me.pressure - mine.pressure) / 2;
  out.coordination = (me.coord - mine.coord) / 2;
  out.preparedCheck = check && me.ring >= 2 ? 1 : 0;
  out.looseCheck = check && me.ring < 2 ? 1 : 0;
  out.activity = (me.mobility - mine.mobility) / 4;
  out.tactics = Math.max(-2, Math.min(3, me.threats - mine.threats));
  out.counter = best < -60 ? Math.max(0, out.tactics) + check + (me.ring > mine.ring ? 1 : 0) : 0;
  out.activeDefense = his.loose ? Math.max(0, his.threats - opp.threats) * (1 + (me.threats > 0 ? 1 : 0)) : 0;
  out.demanding = demanding(pos) * 3;
  /* a pior peça (cavalo, bispo, torre ou dama) ganhou casas? */
  var worst = mine.pieces.reduce(function (w, q) { return !w || q.mob < w.mob ? q : w; }, null);
  if (worst) {
    var now = me.pieces.find(function (q) { return q.s === (worst.s === from ? to : worst.s); });
    out.worstPiece = now ? Math.max(-4, Math.min(6, now.mob - worst.mob)) / 3 : 0;
  } else out.worstPiece = 0;
  out.squeeze = best > 30 ? Math.max(0, out.restriction) + Math.max(0, out.space) : 0;
  /* profilaxia: o que o adversário tem de útil depois do lance (ameaças e casas avançadas) */
  out.prophylaxis = -(opp.threats + (opp.space - his.space) / 4);
  out.drawSense = best < -60 ? trade + check : 0;
  out.exploit = best > 40 ? (trade ? 0 : 0.5) + Math.max(0, me.pressure - mine.pressure) : 0;
  out.trade = trade;
  out.kingAttack = me.ring - mine.ring;
  /* lance que parece ruim de cara e é bom lá no fundo */
  var q = C.search(pos, { depth: 1, timeMs: 1000, analyze: true });
  shallow = -q.score;
  out.tricky = Math.max(0, Math.min(4, (score - shallow) / 100));
  pos.unmake();
  return out;
}

/* os melhores lances do motor, com a nota de cada um */
function candidates(pos, opts) {
  var out = [], exclude = [], best = null, reached = 1, k = opts.k || 5, margin = opts.margin === undefined ? 40 : opts.margin;
  for (var i = 0; i < k; i++) {
    /* o primeiro é o melhor lance com força total; as alternativas precisam ser calculadas quase tão fundo quanto ele */
    var r = C.search(pos, { depth: i ? reached : opts.depth || 8, timeMs: i ? opts.nextMs || opts.timeMs || 600 : opts.timeMs || 600, exclude: exclude, analyze: false });
    if (!r.move || r.score === null) break;
    if (!i) reached = r.depth || 1;
    else if (r.depth < reached - 1) break;
    if (r.forced) { out.push({ move: r.move, score: 0 }); break; }
    if (best !== null && r.score < best - margin) break;
    if (best === null) best = r.score;
    out.push({ move: r.move, score: Math.min(r.score, best) }); exclude.push(r.move);
    if (Math.abs(best) > MATE - 500) break;   // mate: não se enfeita
  }
  return out;
}

/* escolhe entre os candidatos pelo estilo */
function choose(pos, p, ctx) {
  var fast = ctx.clock && ctx.clock < 30000;
  /* um plano pode custar um pouco mais que a margem normal */
  var plans = C.Plan.active(p.plans, ctx.sans), margin = p.margin === undefined ? 40 : p.margin, extra = 0;
  for (var name in plans) extra = Math.max(extra, plans[name]);
  /* daring: quanto a mais (cp) ele paga por um lance capcioso; olha mais lances, gastando menos em cada um */
  var daring = p.daring || 0;
  var list = candidates(pos, { depth: fast ? 7 : p.engineDepth || 12, timeMs: fast ? 250 : 3000, nextMs: fast ? 80 : daring ? 550 : 900, k: p.candidates || 5, margin: margin + Math.max(extra, daring) });
  if (!list.length) return null;
  var best = list[0].score, before = survey(pos), top = -Infinity, pick = list[0];
  list = list.filter(function (c) {
    c.plan = C.Plan.score(pos, c.move, plans);
    if (daring) {
      c.trap = trap(pos, c.move);
      c.tricky = tricky(pos, c.move, c.trap);
      /* a ousadia não vale para entrar numa posição claramente perdida */
      if (c.tricky && c.score >= -150 && c.score >= best - margin - daring) return true;
    }
    return c.score >= best - margin - Math.max(0, c.plan);
  });
  var setup = p.tactician ? C.Themes.setups(pos) : null;
  if (list.length > 1) list.forEach(function (c) {
    var f = features(pos, c.move, best, c.score, before), total = c.score + c.plan;
    if (c.tricky) total += daring;
    if (setup) total += p.tactician * C.Themes.SETUP * setup(c.move);
    if (p.style.trap) { var t = c.trap !== undefined ? c.trap : trap(pos, c.move); f.trap = t ? Math.min(4, t.loss / 100) : 0; if (t) c.bait = t.bait; }
    for (var key in p.style) total += p.style[key] * f[key];
    total += (ctx.random || Math.random)() * 6;   // não repete sempre a mesma partida
    if (total > top) { top = total; pick = c; }
  });
  return { move: pick.move, score: pick.score, depth: p.engineDepth || 8, trap: pick.bait || 0 };
}

C.Style = { attacks: attacks, FEATURES: FEATURES, survey: survey, features: features, candidates: candidates, choose: choose, trap: trap, tricky: tricky };
})(typeof self !== 'undefined' ? self : globalThis);
