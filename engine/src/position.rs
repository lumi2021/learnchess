//! Posição, FEN, geração de lances, SAN e estado do jogo. Casas: a1 = 0, h8 = 63.
use crate::bitboard::{pop, tables, Bitboard};

pub const PAWN: usize = 0;
pub const KNIGHT: usize = 1;
pub const BISHOP: usize = 2;
pub const ROOK: usize = 3;
pub const QUEEN: usize = 4;
pub const KING: usize = 5;
pub const NO_SQ: u8 = 64;
pub const START_FEN: &str = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const PIECE_CHARS: &[u8; 6] = b"pnbrqk";

/// de (6 bits) | para (6 bits) | tipo (4 bits)
#[derive(Clone, Copy, PartialEq, Eq, Default, Debug)]
pub struct Move(pub u16);

pub const QUIET: u16 = 0;
pub const DOUBLE: u16 = 1;
pub const CASTLE_K: u16 = 2;
pub const CASTLE_Q: u16 = 3;
pub const CAPTURE: u16 = 4;
pub const EN_PASSANT: u16 = 5;
pub const PROMO: u16 = 8; // +0..3 = cavalo..dama; +4 = com captura

impl Move {
    pub const NONE: Move = Move(0);
    pub fn new(from: u8, to: u8, kind: u16) -> Move { Move(from as u16 | (to as u16) << 6 | kind << 12) }
    pub fn from(self) -> usize { (self.0 & 63) as usize }
    pub fn to(self) -> usize { (self.0 >> 6 & 63) as usize }
    pub fn kind(self) -> u16 { self.0 >> 12 }
    pub fn is_capture(self) -> bool { self.kind() == CAPTURE || self.kind() == EN_PASSANT || self.kind() >= PROMO + 4 }
    pub fn promotion(self) -> Option<usize> { (self.kind() >= PROMO).then(|| KNIGHT + (self.kind() & 3) as usize) }
    pub fn is_quiet(self) -> bool { !self.is_capture() && self.promotion().is_none() }
    pub fn uci(self) -> String {
        let mut s = square_name(self.from()) + &square_name(self.to());
        if let Some(p) = self.promotion() { s.push(PIECE_CHARS[p] as char); }
        s
    }
}

pub fn square_name(sq: usize) -> String {
    format!("{}{}", (b'a' + (sq % 8) as u8) as char, sq / 8 + 1)
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Status { Playing, Checkmate, Stalemate, FiftyMoves, Repetition, Material }

#[derive(Clone, Copy)]
pub struct Position {
    pub pieces: [Bitboard; 6],
    pub colors: [Bitboard; 2],
    /// 0 = vazia; senão 1 + peça + 8 * cor
    pub board: [u8; 64],
    pub side: usize,
    pub castling: u8, // 1 = O-O branco, 2 = O-O-O branco, 4 e 8 = pretas
    pub ep: u8,
    pub half: u16,
    pub full: u16,
    pub hash: u64,
}

const fn mix(mut x: u64) -> u64 {
    x = x.wrapping_add(0x9e37_79b9_7f4a_7c15);
    x = (x ^ (x >> 30)).wrapping_mul(0xbf58_476d_1ce4_e5b9);
    x = (x ^ (x >> 27)).wrapping_mul(0x94d0_49bb_1331_11eb);
    x ^ (x >> 31)
}
const SIDE_KEY: u64 = mix(9000);
fn piece_key(code: u8, sq: usize) -> u64 { mix((code as u64) << 6 | sq as u64) }
fn castle_key(c: u8) -> u64 { mix(2000 + c as u64) }
fn ep_key(sq: u8) -> u64 { if sq == NO_SQ { 0 } else { mix(3000 + (sq % 8) as u64) } }

impl Position {
    pub fn start() -> Position { Position::from_fen(START_FEN).unwrap() }

    pub fn occupied(&self) -> Bitboard { self.colors[0] | self.colors[1] }
    pub fn of(&self, color: usize, piece: usize) -> Bitboard { self.colors[color] & self.pieces[piece] }
    pub fn piece_at(&self, sq: usize) -> Option<(usize, usize)> {
        let c = self.board[sq];
        (c != 0).then(|| ((c >> 3) as usize, (c & 7) as usize - 1))
    }
    pub fn king(&self, color: usize) -> usize { self.of(color, KING).trailing_zeros() as usize }

    fn put(&mut self, color: usize, piece: usize, sq: usize) {
        let code = (1 + piece + 8 * color) as u8;
        self.board[sq] = code;
        self.pieces[piece] |= 1 << sq;
        self.colors[color] |= 1 << sq;
        self.hash ^= piece_key(code, sq);
    }
    fn take(&mut self, sq: usize) {
        if let Some((color, piece)) = self.piece_at(sq) {
            self.hash ^= piece_key(self.board[sq], sq);
            self.board[sq] = 0;
            self.pieces[piece] &= !(1 << sq);
            self.colors[color] &= !(1 << sq);
        }
    }

    pub fn from_fen(fen: &str) -> Result<Position, &'static str> {
        let f: Vec<&str> = fen.split_whitespace().collect();
        if f.len() < 4 { return Err("fen-fields"); }
        let mut p = Position { pieces: [0; 6], colors: [0; 2], board: [0; 64], side: 0, castling: 0, ep: NO_SQ, half: 0, full: 1, hash: 0 };
        let ranks: Vec<&str> = f[0].split('/').collect();
        if ranks.len() != 8 { return Err("fen-ranks"); }
        for (i, row) in ranks.iter().enumerate() {
            let (r, mut file) = (7 - i, 0);
            for ch in row.chars() {
                if let Some(d) = ch.to_digit(10) {
                    file += d as usize;
                } else {
                    let piece = PIECE_CHARS.iter().position(|&c| c as char == ch.to_ascii_lowercase()).ok_or("fen-piece")?;
                    if file > 7 { return Err("fen-rank-size"); }
                    p.put(ch.is_ascii_lowercase() as usize, piece, r * 8 + file);
                    file += 1;
                }
            }
            if file != 8 { return Err("fen-rank-size"); }
        }
        if p.of(0, KING).count_ones() != 1 || p.of(1, KING).count_ones() != 1 { return Err("fen-kings"); }
        p.side = match f[1] { "w" => 0, "b" => 1, _ => return Err("fen-side") };
        for (i, c) in "KQkq".chars().enumerate() {
            let color = i / 2;
            let home = color * 56;
            let rook = home + if i % 2 == 0 { 7 } else { 0 };
            if f[2].contains(c) && p.king(color) == home + 4 && p.of(color, ROOK) >> rook & 1 == 1 { p.castling |= 1 << i; }
        }
        if f[3] != "-" {
            let b = f[3].as_bytes();
            if b.len() == 2 && (b'a'..=b'h').contains(&b[0]) && (b[1] == b'3' || b[1] == b'6') {
                p.set_ep((b[1] - b'1') as usize * 8 + (b[0] - b'a') as usize, p.side);
            }
        }
        p.half = f.get(4).and_then(|s| s.parse().ok()).unwrap_or(0);
        p.full = f.get(5).and_then(|s| s.parse().ok()).unwrap_or(1);
        p.hash ^= castle_key(p.castling);
        if p.side == 1 { p.hash ^= SIDE_KEY; }
        if p.attacked(p.king(p.side ^ 1), p.side) { return Err("fen-king-capture"); }
        Ok(p)
    }

    /// en passant só conta quando há um peão de "taker" que possa capturar (importa para a repetição)
    fn set_ep(&mut self, sq: usize, taker: usize) {
        if tables().pawn[taker ^ 1][sq] & self.of(taker, PAWN) != 0 {
            self.ep = sq as u8;
            self.hash ^= ep_key(self.ep);
        }
    }

    pub fn fen(&self) -> String {
        let mut s = String::new();
        for r in (0..8).rev() {
            let mut empty = 0;
            for f in 0..8 {
                match self.piece_at(r * 8 + f) {
                    None => empty += 1,
                    Some((color, piece)) => {
                        if empty > 0 { s += &empty.to_string(); empty = 0; }
                        let c = PIECE_CHARS[piece] as char;
                        s.push(if color == 0 { c.to_ascii_uppercase() } else { c });
                    }
                }
            }
            if empty > 0 { s += &empty.to_string(); }
            if r > 0 { s.push('/'); }
        }
        let mut castle: String = "KQkq".chars().enumerate().filter(|(i, _)| self.castling >> i & 1 == 1).map(|(_, c)| c).collect();
        if castle.is_empty() { castle.push('-'); }
        let ep = if self.ep == NO_SQ { "-".into() } else { square_name(self.ep as usize) };
        format!("{s} {} {castle} {ep} {} {}", if self.side == 0 { 'w' } else { 'b' }, self.half, self.full)
    }

    pub fn attackers(&self, sq: usize, by: usize, occ: u64) -> Bitboard {
        let t = tables();
        let them = self.colors[by];
        them & ((t.pawn[by ^ 1][sq] & self.pieces[PAWN])
            | (t.knight[sq] & self.pieces[KNIGHT])
            | (t.king[sq] & self.pieces[KING])
            | (t.bishop(sq, occ) & (self.pieces[BISHOP] | self.pieces[QUEEN]))
            | (t.rook(sq, occ) & (self.pieces[ROOK] | self.pieces[QUEEN])))
    }
    pub fn attacked(&self, sq: usize, by: usize) -> bool { self.attackers(sq, by, self.occupied()) != 0 }
    pub fn in_check(&self) -> bool { self.attacked(self.king(self.side), self.side ^ 1) }

    fn pseudo(&self, out: &mut Vec<Move>, captures_only: bool) {
        let t = tables();
        let (us, them) = (self.side, self.side ^ 1);
        let occ = self.occupied();
        let enemy = self.colors[them];
        let target = if captures_only { enemy } else { !self.colors[us] };

        let mut pawns = self.of(us, PAWN);
        let up: i32 = if us == 0 { 8 } else { -8 };
        while pawns != 0 {
            let from = pop(&mut pawns);
            let rel = if us == 0 { from / 8 } else { 7 - from / 8 };
            let one = (from as i32 + up) as u8;
            let push = |out: &mut Vec<Move>, to: u8, capture: bool| {
                if rel == 6 {
                    for k in [3, 2, 1, 0] { out.push(Move::new(from, to, PROMO + k + if capture { 4 } else { 0 })); }
                } else {
                    out.push(Move::new(from, to, if capture { CAPTURE } else { QUIET }));
                }
            };
            if occ >> one & 1 == 0 && (!captures_only || rel == 6) {
                push(out, one, false);
                if rel == 1 {
                    let two = (from as i32 + 2 * up) as u8;
                    if occ >> two & 1 == 0 { out.push(Move::new(from, two, DOUBLE)); }
                }
            }
            let mut hits = t.pawn[us][from as usize] & enemy;
            while hits != 0 { let to = pop(&mut hits); push(out, to, true); }
            if self.ep != NO_SQ && t.pawn[us][from as usize] >> self.ep & 1 == 1 {
                out.push(Move::new(from, self.ep, EN_PASSANT));
            }
        }

        for piece in KNIGHT..=KING {
            let mut set = self.of(us, piece);
            while set != 0 {
                let from = pop(&mut set);
                let s = from as usize;
                let mut to_set = target & match piece {
                    KNIGHT => t.knight[s],
                    BISHOP => t.bishop(s, occ),
                    ROOK => t.rook(s, occ),
                    QUEEN => t.bishop(s, occ) | t.rook(s, occ),
                    _ => t.king[s],
                };
                while to_set != 0 {
                    let to = pop(&mut to_set);
                    out.push(Move::new(from, to, if enemy >> to & 1 == 1 { CAPTURE } else { QUIET }));
                }
            }
        }

        if !captures_only {
            let home = us * 56;
            let rights = self.castling >> (us * 2);
            let free = |squares: &[usize]| squares.iter().all(|&f| occ >> (home + f) & 1 == 0);
            let safe = |squares: &[usize]| squares.iter().all(|&f| !self.attacked(home + f, them));
            let king = (home + 4) as u8;
            if rights & 1 != 0 && free(&[5, 6]) && safe(&[4, 5, 6]) { out.push(Move::new(king, king + 2, CASTLE_K)); }
            if rights & 2 != 0 && free(&[1, 2, 3]) && safe(&[4, 3, 2]) { out.push(Move::new(king, king - 2, CASTLE_Q)); }
        }
    }

    /// Aplica um lance pseudo-legal. None se ele deixa o próprio rei em xeque.
    pub fn make(&self, m: Move) -> Option<Position> {
        let mut p = *self;
        let (us, them, from, to) = (self.side, self.side ^ 1, m.from(), m.to());
        let (_, piece) = self.piece_at(from)?;
        p.hash ^= ep_key(p.ep) ^ castle_key(p.castling);
        p.ep = NO_SQ;
        p.half = if piece == PAWN || m.is_capture() { 0 } else { p.half + 1 };
        if m.kind() == EN_PASSANT { p.take(if us == 0 { to - 8 } else { to + 8 }); } else if m.is_capture() { p.take(to); }
        p.take(from);
        p.put(us, m.promotion().unwrap_or(piece), to);
        if m.kind() == CASTLE_K { p.take(us * 56 + 7); p.put(us, ROOK, us * 56 + 5); }
        if m.kind() == CASTLE_Q { p.take(us * 56); p.put(us, ROOK, us * 56 + 3); }
        if p.attacked(p.king(us), them) { return None; }
        for sq in [from, to] {
            p.castling &= !match sq { 4 => 3, 7 => 1, 0 => 2, 60 => 12, 63 => 4, 56 => 8, _ => 0 };
        }
        if m.kind() == DOUBLE { p.set_ep((from + to) / 2, them); }
        p.hash ^= castle_key(p.castling) ^ SIDE_KEY;
        p.side = them;
        if us == 1 { p.full += 1; }
        Some(p)
    }

    /// Passa a vez (poda por lance nulo)
    pub fn make_null(&self) -> Position {
        let mut p = *self;
        p.hash ^= ep_key(p.ep) ^ SIDE_KEY;
        p.ep = NO_SQ;
        p.side ^= 1;
        p.half += 1;
        p
    }

    pub fn captures(&self) -> Vec<Move> {
        let mut v = Vec::with_capacity(32);
        self.pseudo(&mut v, true);
        v
    }
    pub fn pseudo_legal(&self) -> Vec<Move> {
        let mut v = Vec::with_capacity(64);
        self.pseudo(&mut v, false);
        v
    }
    pub fn legal_moves(&self) -> Vec<Move> {
        let mut v = self.pseudo_legal();
        v.retain(|&m| self.make(m).is_some());
        v
    }
    pub fn find(&self, uci: &str) -> Option<Move> { self.legal_moves().into_iter().find(|m| m.uci() == uci) }

    pub fn san(&self, m: Move) -> String {
        let Some((_, piece)) = self.piece_at(m.from()) else { return String::new() };
        let mut s = match m.kind() {
            CASTLE_K => "O-O".to_string(),
            CASTLE_Q => "O-O-O".to_string(),
            _ => {
                let mut s = String::new();
                if piece == PAWN {
                    if m.is_capture() { s.push((b'a' + (m.from() % 8) as u8) as char); }
                } else {
                    s.push(PIECE_CHARS[piece].to_ascii_uppercase() as char);
                    let others: Vec<Move> = self.legal_moves().into_iter()
                        .filter(|o| o.to() == m.to() && o.from() != m.from() && self.piece_at(o.from()).map(|x| x.1) == Some(piece))
                        .collect();
                    if !others.is_empty() {
                        let name = square_name(m.from());
                        if others.iter().all(|o| o.from() % 8 != m.from() % 8) { s += &name[..1]; }
                        else if others.iter().all(|o| o.from() / 8 != m.from() / 8) { s += &name[1..]; }
                        else { s += &name; }
                    }
                }
                if m.is_capture() { s.push('x'); }
                s += &square_name(m.to());
                if let Some(p) = m.promotion() { s.push('='); s.push(PIECE_CHARS[p].to_ascii_uppercase() as char); }
                s
            }
        };
        if let Some(next) = self.make(m) {
            if next.in_check() { s.push(if next.legal_moves().is_empty() { '#' } else { '+' }); }
        }
        s
    }

    pub fn insufficient_material(&self) -> bool {
        if self.pieces[PAWN] | self.pieces[ROOK] | self.pieces[QUEEN] != 0 { return false; }
        let minors = self.pieces[KNIGHT] | self.pieces[BISHOP];
        const DARK: u64 = 0xaa55_aa55_aa55_aa55;
        minors.count_ones() <= 1
            || (self.pieces[KNIGHT] == 0 && (minors & DARK == 0 || minors & !DARK == 0))
    }

    /// history = hashes das posições anteriores da partida (sem a atual)
    pub fn status(&self, history: &[u64]) -> Status {
        if self.legal_moves().is_empty() {
            return if self.in_check() { Status::Checkmate } else { Status::Stalemate };
        }
        if self.insufficient_material() { return Status::Material; }
        if history.iter().filter(|&&h| h == self.hash).count() >= 2 { return Status::Repetition; }
        if self.half >= 100 { return Status::FiftyMoves; }
        Status::Playing
    }

    pub fn perft(&self, depth: u32) -> u64 {
        if depth == 0 { return 1; }
        self.pseudo_legal().into_iter().filter_map(|m| self.make(m)).map(|p| p.perft(depth - 1)).sum()
    }
}
