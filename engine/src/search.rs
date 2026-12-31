//! Alpha-beta (negamax) com aprofundamento iterativo, tabela de transposição, PVS,
//! poda por lance nulo, redução de lances tardios e busca de quiescência.
use crate::nnue::{material, Accumulator, Network, Output, HIDDEN};
use crate::position::{Move, Position, PAWN, KING};
use crate::tt::{Table, EXACT, LOWER, UPPER};

pub const MATE: i32 = 30_000;
pub const MATE_BOUND: i32 = 29_000;
const INF: i32 = 32_000;
const MAX_PLY: usize = 96;

#[derive(Clone, Debug)]
pub struct Line {
    pub score: i32,
    pub pv: Vec<Move>,
}

pub struct Searcher {
    pub tt: Table,
    pub net: Option<Network>,
    /// camada de saída do bot; None = a da rede base
    pub bot: Option<Output>,
    pub nodes: u64,
    limit: u64,
    stopped: bool,
    killers: [[Move; 2]; MAX_PLY],
    history: Vec<i32>,
    path: Vec<u64>,
    acc: Vec<Accumulator>,
}

/// mate é guardado na tabela em relação ao nó, não à raiz
fn to_tt(score: i32, ply: usize) -> i32 {
    if score > MATE_BOUND { score + ply as i32 } else if score < -MATE_BOUND { score - ply as i32 } else { score }
}
fn from_tt(score: i32, ply: usize) -> i32 {
    if score > MATE_BOUND { score - ply as i32 } else if score < -MATE_BOUND { score + ply as i32 } else { score }
}

impl Searcher {
    pub fn new(megabytes: usize) -> Searcher {
        Searcher {
            tt: Table::new(megabytes), net: None, bot: None, nodes: 0, limit: u64::MAX, stopped: false,
            killers: [[Move::NONE; 2]; MAX_PLY], history: vec![0; 2 * 4096], path: Vec::new(),
            acc: vec![Accumulator([[0; HIDDEN]; 2]); MAX_PLY + 2],
        }
    }

    pub fn clear(&mut self) {
        self.tt.clear();
        self.history.fill(0);
    }

    pub fn eval(&self, p: &Position, ply: usize) -> i32 {
        match &self.net {
            Some(net) => net.evaluate(&self.acc[ply], p.side, self.bot.as_ref().unwrap_or(&net.output)),
            None => material(p),
        }
    }

    pub fn static_eval(&mut self, p: &Position) -> i32 {
        self.reset(p);
        self.eval(p, 0)
    }

    fn reset(&mut self, p: &Position) {
        if let Some(net) = &self.net { self.acc[0] = net.refresh(p); }
    }

    fn descend(&mut self, ply: usize, before: &Position, after: &Position) {
        if let Some(net) = &self.net { self.acc[ply + 1] = net.update(&self.acc[ply], before, after); }
    }

    /// ordem: lance da tabela, capturas (vítima valiosa, atacante barato), "killers", histórico
    fn rank(&self, p: &Position, m: Move, tt: Move, ply: usize) -> i32 {
        if m == tt { return 1 << 30; }
        if !m.is_quiet() {
            let victim = p.piece_at(m.to()).map_or(PAWN, |x| x.1);
            let attacker = p.piece_at(m.from()).map_or(PAWN, |x| x.1);
            return (1 << 20) + (victim as i32) * 10 - attacker as i32 + m.promotion().map_or(0, |x| 100 * x as i32);
        }
        if m == self.killers[ply][0] { return 1 << 19; }
        if m == self.killers[ply][1] { return (1 << 19) - 1; }
        self.history[p.side * 4096 + (m.0 & 4095) as usize]
    }

    fn ordered(&self, p: &Position, moves: Vec<Move>, tt: Move, ply: usize) -> Vec<Move> {
        let mut v: Vec<(i32, Move)> = moves.into_iter().map(|m| (self.rank(p, m, tt, ply), m)).collect();
        v.sort_unstable_by_key(|x| -x.0);
        v.into_iter().map(|x| x.1).collect()
    }

    fn tick(&mut self) -> bool {
        self.nodes += 1;
        if self.nodes >= self.limit { self.stopped = true; }
        self.stopped
    }

    fn quiescence(&mut self, p: &Position, mut alpha: i32, beta: i32, ply: usize) -> i32 {
        if self.tick() { return 0; }
        let in_check = p.in_check();
        let stand = if in_check { -INF } else { self.eval(p, ply) };
        if ply >= MAX_PLY { return if in_check { 0 } else { stand }; }
        if stand >= beta { return stand; }
        alpha = alpha.max(stand);
        let mut best = stand;
        let moves = if in_check { p.pseudo_legal() } else { p.captures() };
        let mut legal = 0;
        for m in self.ordered(p, moves, Move::NONE, ply) {
            if !in_check {
                // poda delta: nem ganhando a peça chega perto de alpha
                let gain = [100, 320, 330, 500, 900, 0][p.piece_at(m.to()).map_or(PAWN, |x| x.1)];
                if m.promotion().is_none() && stand + gain + 200 < alpha { continue; }
            }
            let Some(next) = p.make(m) else { continue };
            legal += 1;
            self.descend(ply, p, &next);
            let score = -self.quiescence(&next, -beta, -alpha, ply + 1);
            if self.stopped { return 0; }
            best = best.max(score);
            alpha = alpha.max(score);
            if alpha >= beta { break; }
        }
        if in_check && legal == 0 { return -MATE + ply as i32; }
        best
    }

    #[allow(clippy::too_many_arguments)]
    fn negamax(&mut self, p: &Position, mut depth: i32, mut alpha: i32, beta: i32, ply: usize, null: bool, pv: &mut Vec<Move>) -> i32 {
        pv.clear();
        if ply > 0 && (p.half >= 100 || p.insufficient_material() || self.path.iter().rev().take(p.half as usize).any(|&h| h == p.hash)) {
            return 0;
        }
        let in_check = p.in_check();
        if in_check { depth += 1; }
        if depth <= 0 || ply >= MAX_PLY { return self.quiescence(p, alpha, beta, ply); }
        if self.tick() { return 0; }

        let pv_node = beta - alpha > 1;
        let mut tt_move = Move::NONE;
        if let Some(e) = self.tt.get(p.hash) {
            tt_move = e.mv;
            let score = from_tt(e.score as i32, ply);
            if !pv_node && e.depth as i32 >= depth && (e.bound == EXACT || (e.bound == LOWER && score >= beta) || (e.bound == UPPER && score <= alpha)) {
                return score;
            }
        }

        // lance nulo: se passar a vez ainda segura beta, o ramo não interessa
        let pieces = p.colors[p.side] & !(p.pieces[PAWN] | p.pieces[KING]);
        if null && !pv_node && !in_check && depth >= 3 && pieces != 0 && self.eval(p, ply) >= beta {
            let next = p.make_null();
            self.descend(ply, p, &next);
            self.path.push(p.hash);
            let mut line = Vec::new();
            let score = -self.negamax(&next, depth - 3 - depth / 4, -beta, -beta + 1, ply + 1, false, &mut line);
            self.path.pop();
            if self.stopped { return 0; }
            if score >= beta && score < MATE_BOUND { return score; }
        }

        let start = alpha;
        let (mut best, mut best_move, mut played) = (-INF, Move::NONE, 0);
        let mut child = Vec::new();
        for m in self.ordered(p, p.pseudo_legal(), tt_move, ply) {
            let Some(next) = p.make(m) else { continue };
            played += 1;
            self.descend(ply, p, &next);
            self.path.push(p.hash);
            let mut score;
            if played == 1 {
                score = -self.negamax(&next, depth - 1, -beta, -alpha, ply + 1, true, &mut child);
            } else {
                let late = depth >= 3 && played > 4 && m.is_quiet() && !in_check;
                let cut = if late { 1 + (played > 10) as i32 + (depth > 6) as i32 } else { 0 };
                score = -self.negamax(&next, depth - 1 - cut, -alpha - 1, -alpha, ply + 1, true, &mut child);
                if cut > 0 && score > alpha { score = -self.negamax(&next, depth - 1, -alpha - 1, -alpha, ply + 1, true, &mut child); }
                if score > alpha && score < beta { score = -self.negamax(&next, depth - 1, -beta, -alpha, ply + 1, true, &mut child); }
            }
            self.path.pop();
            if self.stopped { return 0; }
            if score > best {
                best = score;
                best_move = m;
            }
            if score > alpha {
                alpha = score;
                pv.clear();
                pv.push(m);
                pv.extend_from_slice(&child);
            }
            if alpha >= beta {
                if m.is_quiet() {
                    if self.killers[ply][0] != m {
                        self.killers[ply][1] = self.killers[ply][0];
                        self.killers[ply][0] = m;
                    }
                    let h = &mut self.history[p.side * 4096 + (m.0 & 4095) as usize];
                    *h = (*h + depth * depth).min(1 << 18);
                }
                break;
            }
        }
        if played == 0 { return if in_check { -MATE + ply as i32 } else { 0 }; }
        let bound = if best >= beta { LOWER } else if best > start { EXACT } else { UPPER };
        self.tt.put(p.hash, best_move, to_tt(best, ply), depth, bound);
        best
    }

    /// Uma iteração: as `multipv` melhores linhas na profundidade `depth`. None se o limite de nós acabou.
    pub fn search_depth(&mut self, p: &Position, history: &[u64], depth: i32, multipv: usize, node_limit: u64) -> Option<Vec<Line>> {
        self.reset(p);
        self.path = history.to_vec();
        self.stopped = false;
        self.limit = self.nodes.saturating_add(node_limit);
        let mut moves = self.ordered(p, p.legal_moves(), self.tt.get(p.hash).map_or(Move::NONE, |e| e.mv), 0);
        let mut lines: Vec<Line> = Vec::new();
        while !moves.is_empty() && lines.len() < multipv.max(1) {
            let mut alpha = -INF;
            let mut best: Option<Line> = None;
            let mut child = Vec::new();
            for (i, &m) in moves.iter().enumerate() {
                let next = p.make(m).unwrap();
                self.descend(0, p, &next);
                self.path.push(p.hash);
                let mut score;
                if i == 0 {
                    score = -self.negamax(&next, depth - 1, -INF, INF, 1, true, &mut child);
                } else {
                    score = -self.negamax(&next, depth - 1, -alpha - 1, -alpha, 1, true, &mut child);
                    if score > alpha { score = -self.negamax(&next, depth - 1, -INF, -alpha, 1, true, &mut child); }
                }
                self.path.pop();
                if self.stopped { return None; }
                if score > alpha {
                    alpha = score;
                    let mut pv = vec![m];
                    pv.extend_from_slice(&child);
                    best = Some(Line { score, pv });
                }
            }
            let line = best?;
            moves.retain(|&m| m != line.pv[0]);
            if lines.is_empty() { self.tt.put(p.hash, line.pv[0], line.score, depth, EXACT); }
            lines.push(line);
        }
        Some(lines)
    }
}
