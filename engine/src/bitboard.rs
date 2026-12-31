//! Tabelas de ataque. Peças de salto são tabeladas; as de longo alcance usam "magic bitboards",
//! com os números mágicos procurados na inicialização (leva milissegundos).
use std::sync::OnceLock;

pub type Bitboard = u64;

pub fn pop(bb: &mut Bitboard) -> u8 {
    let s = bb.trailing_zeros() as u8;
    *bb &= *bb - 1;
    s
}

#[derive(Clone, Copy, Default)]
struct Magic {
    mask: u64,
    magic: u64,
    shift: u32,
    offset: usize,
}

pub struct Tables {
    pub knight: [Bitboard; 64],
    pub king: [Bitboard; 64],
    pub pawn: [[Bitboard; 64]; 2],
    bishop: [Magic; 64],
    rook: [Magic; 64],
    slides: Vec<Bitboard>,
}

const DIAG: [(i8, i8); 4] = [(1, 1), (-1, 1), (1, -1), (-1, -1)];
const LINE: [(i8, i8); 4] = [(1, 0), (-1, 0), (0, 1), (0, -1)];

fn step(sq: usize, deltas: &[(i8, i8)]) -> Bitboard {
    let (f, r) = ((sq % 8) as i8, (sq / 8) as i8);
    deltas.iter().fold(0, |bb, (df, dr)| {
        let (nf, nr) = (f + df, r + dr);
        if (0..8).contains(&nf) && (0..8).contains(&nr) { bb | 1u64 << (nr * 8 + nf) } else { bb }
    })
}

fn slow_slide(sq: usize, occupied: u64, dirs: &[(i8, i8)]) -> Bitboard {
    let mut out = 0;
    for &(df, dr) in dirs {
        let (mut f, mut r) = ((sq % 8) as i8 + df, (sq / 8) as i8 + dr);
        while (0..8).contains(&f) && (0..8).contains(&r) {
            let b = 1u64 << (r * 8 + f);
            out |= b;
            if occupied & b != 0 { break; }
            f += df;
            r += dr;
        }
    }
    out
}

fn find_magic(sq: usize, dirs: &[(i8, i8)], seed: &mut u64, table: &mut Vec<Bitboard>) -> Magic {
    let edges = |a: u64, on: bool| if on { 0 } else { a };
    let rank = 0xffu64 << (sq / 8 * 8);
    let file = 0x0101_0101_0101_0101u64 << (sq % 8);
    let border = edges(0xff, rank == 0xff) | edges(0xff << 56, rank == 0xff << 56)
        | edges(0x0101_0101_0101_0101, sq % 8 == 0) | edges(0x8080_8080_8080_8080, sq % 8 == 7);
    let _ = file;
    let mask = slow_slide(sq, 0, dirs) & !border;
    let bits = mask.count_ones();
    let size = 1usize << bits;
    let mut occ = Vec::with_capacity(size);
    let mut att = Vec::with_capacity(size);
    let mut sub = 0u64;
    loop {
        occ.push(sub);
        att.push(slow_slide(sq, sub, dirs));
        sub = sub.wrapping_sub(mask) & mask;
        if sub == 0 { break; }
    }
    let mut next = || {
        *seed ^= *seed << 13;
        *seed ^= *seed >> 7;
        *seed ^= *seed << 17;
        *seed
    };
    let shift = 64 - bits;
    let offset = table.len();
    table.resize(offset + size, 0);
    let mut used = vec![0u32; size];
    let mut attempt = 0u32;
    loop {
        let magic = next() & next() & next();
        attempt += 1;
        let mut ok = true;
        for i in 0..size {
            let k = (occ[i].wrapping_mul(magic) >> shift) as usize;
            if used[k] != attempt {
                used[k] = attempt;
                table[offset + k] = att[i];
            } else if table[offset + k] != att[i] {
                ok = false;
                break;
            }
        }
        if ok { return Magic { mask, magic, shift, offset }; }
    }
}

fn build() -> Tables {
    const N: [(i8, i8); 8] = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)];
    let mut t = Tables {
        knight: [0; 64], king: [0; 64], pawn: [[0; 64]; 2],
        bishop: [Magic::default(); 64], rook: [Magic::default(); 64], slides: Vec::new(),
    };
    let mut seed = 0x9e37_79b9_7f4a_7c15u64;
    for sq in 0..64 {
        t.knight[sq] = step(sq, &N);
        t.king[sq] = step(sq, &DIAG) | step(sq, &LINE);
        t.pawn[0][sq] = step(sq, &[(-1, 1), (1, 1)]);
        t.pawn[1][sq] = step(sq, &[(-1, -1), (1, -1)]);
        t.bishop[sq] = find_magic(sq, &DIAG, &mut seed, &mut t.slides);
        t.rook[sq] = find_magic(sq, &LINE, &mut seed, &mut t.slides);
    }
    t
}

pub fn tables() -> &'static Tables {
    static T: OnceLock<Tables> = OnceLock::new();
    T.get_or_init(build)
}

impl Tables {
    #[inline]
    fn slide(&self, m: &Magic, occ: u64) -> Bitboard {
        self.slides[m.offset + ((occ & m.mask).wrapping_mul(m.magic) >> m.shift) as usize]
    }
    #[inline]
    pub fn bishop(&self, sq: usize, occ: u64) -> Bitboard { self.slide(&self.bishop[sq], occ) }
    #[inline]
    pub fn rook(&self, sq: usize, occ: u64) -> Bitboard { self.slide(&self.rook[sq], occ) }
}
