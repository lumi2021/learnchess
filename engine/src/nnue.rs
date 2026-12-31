//! Rede NNUE: (768 → H) para cada lado → 1. A camada de entrada é comum a todos; cada bot troca
//! apenas a camada de saída (2H pesos + viés), que é o seu "ajuste fino".
use crate::position::Position;

pub const HIDDEN: usize = 128;
pub const INPUTS: usize = 768;
pub const QA: i32 = 255;
pub const QB: i32 = 64;
pub const SCALE: i32 = 400;
const NET_MAGIC: &[u8; 4] = b"LCNN";
const BOT_MAGIC: &[u8; 4] = b"LCBL";

#[derive(Clone)]
pub struct Output {
    pub weights: [i16; 2 * HIDDEN],
    pub bias: i32,
}

pub struct Network {
    pub features: Vec<i16>, // INPUTS * HIDDEN
    pub bias: [i16; HIDDEN],
    pub output: Output,
}

/// Somas da camada escondida, do ponto de vista de cada cor. Atualizadas só com o que mudou.
#[derive(Clone, Copy)]
pub struct Accumulator(pub [[i16; HIDDEN]; 2]);

/// índice da entrada: (peça própria ou alheia, tipo, casa vista do próprio lado)
pub fn feature(view: usize, color: usize, piece: usize, sq: usize) -> usize {
    ((color != view) as usize * 6 + piece) * 64 + if view == 0 { sq } else { sq ^ 56 }
}

fn read_i16(data: &mut &[u8], out: &mut [i16]) -> Option<()> {
    let bytes = data.get(..out.len() * 2)?;
    for (v, b) in out.iter_mut().zip(bytes.chunks_exact(2)) {
        *v = i16::from_le_bytes([b[0], b[1]]);
    }
    *data = &data[out.len() * 2..];
    Some(())
}

fn header(data: &mut &[u8], magic: &[u8; 4]) -> Option<()> {
    let h = data.get(..8)?;
    if &h[..4] != magic || u32::from_le_bytes(h[4..8].try_into().ok()?) as usize != HIDDEN {
        return None;
    }
    *data = &data[8..];
    Some(())
}

fn read_output(data: &mut &[u8]) -> Option<Output> {
    let mut weights = [0i16; 2 * HIDDEN];
    read_i16(data, &mut weights)?;
    let bias = i32::from_le_bytes(data.get(..4)?.try_into().ok()?);
    *data = &data[4..];
    Some(Output { weights, bias })
}

impl Output {
    pub fn load_bot(mut data: &[u8]) -> Option<Output> {
        header(&mut data, BOT_MAGIC)?;
        read_output(&mut data).filter(|_| data.is_empty())
    }
    fn write(&self, out: &mut Vec<u8>) {
        for w in self.weights { out.extend(w.to_le_bytes()); }
        out.extend(self.bias.to_le_bytes());
    }
    pub fn save_bot(&self) -> Vec<u8> {
        let mut out = BOT_MAGIC.to_vec();
        out.extend((HIDDEN as u32).to_le_bytes());
        self.write(&mut out);
        out
    }
}

impl Network {
    pub fn load(mut data: &[u8]) -> Option<Network> {
        header(&mut data, NET_MAGIC)?;
        let mut features = vec![0i16; INPUTS * HIDDEN];
        read_i16(&mut data, &mut features)?;
        let mut bias = [0i16; HIDDEN];
        read_i16(&mut data, &mut bias)?;
        let output = read_output(&mut data)?;
        data.is_empty().then_some(Network { features, bias, output })
    }

    pub fn save(&self) -> Vec<u8> {
        let mut out = NET_MAGIC.to_vec();
        out.extend((HIDDEN as u32).to_le_bytes());
        for w in self.features.iter().chain(self.bias.iter()) { out.extend(w.to_le_bytes()); }
        self.output.write(&mut out);
        out
    }

    fn column(&self, f: usize) -> &[i16] { &self.features[f * HIDDEN..(f + 1) * HIDDEN] }

    pub fn refresh(&self, p: &Position) -> Accumulator {
        let mut acc = Accumulator([self.bias, self.bias]);
        let mut occ = p.occupied();
        while occ != 0 {
            let sq = crate::bitboard::pop(&mut occ) as usize;
            let (color, piece) = p.piece_at(sq).unwrap();
            for view in 0..2 {
                for (a, w) in acc.0[view].iter_mut().zip(self.column(feature(view, color, piece, sq))) { *a += w; }
            }
        }
        acc
    }

    /// acumulador do filho a partir do pai: só as peças que saíram ou entraram
    pub fn update(&self, parent: &Accumulator, before: &Position, after: &Position) -> Accumulator {
        let mut acc = *parent;
        for color in 0..2 {
            for piece in 0..6 {
                let (old, new) = (before.of(color, piece), after.of(color, piece));
                if old == new { continue; }
                for (mut set, add) in [(old & !new, false), (new & !old, true)] {
                    while set != 0 {
                        let sq = crate::bitboard::pop(&mut set) as usize;
                        for view in 0..2 {
                            let column = self.column(feature(view, color, piece, sq));
                            if add {
                                for (a, w) in acc.0[view].iter_mut().zip(column) { *a += w; }
                            } else {
                                for (a, w) in acc.0[view].iter_mut().zip(column) { *a -= w; }
                            }
                        }
                    }
                }
            }
        }
        acc
    }

    /// nota em centipeões para quem tem a vez
    pub fn evaluate(&self, acc: &Accumulator, side: usize, output: &Output) -> i32 {
        let half = |values: &[i16; HIDDEN], weights: &[i16]| -> i32 {
            values.iter().zip(weights).map(|(&v, &w)| (v.clamp(0, QA as i16) as i32) * w as i32).sum()
        };
        let sum = half(&acc.0[side], &output.weights[..HIDDEN]) + half(&acc.0[side ^ 1], &output.weights[HIDDEN..]) + output.bias;
        (sum as i64 * SCALE as i64 / (QA * QB) as i64) as i32
    }
}

/// avaliação de reserva, usada enquanto os pesos não chegaram
pub fn material(p: &Position) -> i32 {
    const VALUE: [i32; 5] = [100, 320, 330, 500, 900];
    let mut score = 0;
    for (piece, value) in VALUE.iter().enumerate() {
        score += value * (p.of(0, piece).count_ones() as i32 - p.of(1, piece).count_ones() as i32);
    }
    const CENTER: u64 = 0x0000_3c3c_3c3c_0000;
    score += 8 * ((p.colors[0] & CENTER).count_ones() as i32 - (p.colors[1] & CENTER).count_ones() as i32);
    if p.side == 0 { score } else { -score }
}
