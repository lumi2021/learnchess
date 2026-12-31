//! Treina a rede base, ou só a camada de saída de um bot (ajuste fino).
//! Uso: train base <rede.nnue> <dados...>
//!      train bot  <rede.nnue> <bot.bin> <dados...>
use engine::nnue::{feature, Network, Output, HIDDEN, INPUTS, QA, QB, SCALE};
use engine::position::Position;
use std::io::BufRead;

const H: usize = HIDDEN;
const OUT_W: usize = INPUTS * H + H; // início dos pesos de saída no vetor de parâmetros
const OUT_B: usize = OUT_W + 2 * H;
const PARAMS: usize = OUT_B + 1;
const BATCH: usize = 8192;

struct Sample {
    stm: [u16; 32],
    other: [u16; 32],
    n: u8,
    target: f32,
}

fn sigmoid(x: f32) -> f32 { 1.0 / (1.0 + (-x).exp()) }

/// a posição e o seu espelho horizontal (quando não há roque, valem o mesmo)
fn samples(line: &str, out: &mut Vec<Sample>) {
    let mut parts = line.split(';');
    let (Some(fen), Some(score)) = (parts.next(), parts.next()) else { return };
    let (Ok(p), Ok(cp)) = (Position::from_fen(fen), score.trim().parse::<f32>()) else { return };
    let cp = if p.side == 0 { cp } else { -cp };
    let target = sigmoid(cp / SCALE as f32);
    for flip in [0usize, 7] {
        if flip != 0 && p.castling != 0 { break; }
        let mut s = Sample { stm: [0; 32], other: [0; 32], n: 0, target };
        for sq in 0..64 {
            if let Some((color, piece)) = p.piece_at(sq) {
                if s.n == 32 { return; }
                s.stm[s.n as usize] = feature(p.side, color, piece, sq ^ flip) as u16;
                s.other[s.n as usize] = feature(p.side ^ 1, color, piece, sq ^ flip) as u16;
                s.n += 1;
            }
        }
        out.push(s);
    }
}

/// soma o gradiente de um lote em `grad`; devolve o erro somado
fn backward(params: &[f32], batch: &[&Sample], grad: &mut [f32], train_features: bool) -> f32 {
    let mut loss = 0.0;
    let mut acc = [[0f32; H]; 2];
    for s in batch {
        let sets = [&s.stm[..s.n as usize], &s.other[..s.n as usize]];
        for (a, set) in acc.iter_mut().zip(sets) {
            a.copy_from_slice(&params[INPUTS * H..OUT_W]);
            for &f in set {
                for (v, w) in a.iter_mut().zip(&params[f as usize * H..(f as usize + 1) * H]) { *v += w; }
            }
        }
        let mut y = params[OUT_B];
        for side in 0..2 {
            for i in 0..H { y += acc[side][i].clamp(0.0, 1.0) * params[OUT_W + side * H + i]; }
        }
        let p = sigmoid(y);
        let diff = p - s.target;
        loss += diff * diff;
        let d = 2.0 * diff * p * (1.0 - p);
        grad[OUT_B] += d;
        for side in 0..2 {
            let mut delta = [0f32; H];
            for i in 0..H {
                let a = acc[side][i];
                grad[OUT_W + side * H + i] += d * a.clamp(0.0, 1.0);
                delta[i] = if a > 0.0 && a < 1.0 { d * params[OUT_W + side * H + i] } else { 0.0 };
            }
            if train_features {
                for (g, x) in grad[INPUTS * H..OUT_W].iter_mut().zip(delta) { *g += x; }
                for &f in sets[side] {
                    for (g, x) in grad[f as usize * H..(f as usize + 1) * H].iter_mut().zip(delta) { *g += x; }
                }
            }
        }
    }
    loss
}

fn quantize(params: &[f32]) -> Network {
    // 32 peças somadas não podem estourar i16, e o peso de saída tem de caber em ±127/64
    let q = |v: f32, s: i32| (v * s as f32).round().clamp(-1000.0, 1000.0) as i16;
    let mut weights = [0i16; 2 * H];
    for (w, &v) in weights.iter_mut().zip(&params[OUT_W..OUT_B]) { *w = q(v, QB); }
    let mut bias = [0i16; H];
    for (w, &v) in bias.iter_mut().zip(&params[INPUTS * H..OUT_W]) { *w = q(v, QA); }
    Network {
        features: params[..INPUTS * H].iter().map(|&v| q(v, QA)).collect(),
        bias,
        output: Output { weights, bias: (params[OUT_B] * (QA * QB) as f32).round() as i32 },
    }
}

fn dequantize(net: &Network) -> Vec<f32> {
    let mut p = Vec::with_capacity(PARAMS);
    p.extend(net.features.iter().map(|&v| v as f32 / QA as f32));
    p.extend(net.bias.iter().map(|&v| v as f32 / QA as f32));
    p.extend(net.output.weights.iter().map(|&v| v as f32 / QB as f32));
    p.push(net.output.bias as f32 / (QA * QB) as f32);
    p
}

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let bot = match args.first().map(String::as_str) {
        Some("base") => false,
        Some("bot") => true,
        _ => panic!("uso: train base <rede> <dados...> | train bot <rede> <bot> <dados...>"),
    };
    let files = &args[if bot { 3 } else { 2 }..];
    let mut data = Vec::new();
    for f in files {
        let file = std::fs::File::open(f).expect("dados");
        for line in std::io::BufReader::new(file).lines() { samples(&line.unwrap(), &mut data); }
    }
    assert!(!data.is_empty(), "nenhuma posição");

    let mut seed = 0x1234_5678_9abc_def0u64;
    let mut rnd = move || {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        seed
    };
    let mut order: Vec<u32> = (0..data.len() as u32).collect();
    for i in (1..order.len()).rev() { order.swap(i, (rnd() % (i as u64 + 1)) as usize); }
    let held = (order.len() / 40).max(1).min(order.len() / 2);
    let (valid, train) = order.split_at_mut(held);
    let valid: Vec<&Sample> = valid.iter().map(|&i| &data[i as usize]).collect();

    let mut params: Vec<f32> = if bot {
        dequantize(&Network::load(&std::fs::read(&args[1]).expect("rede base")).expect("formato"))
    } else {
        let mut uniform = move |range: f32| (rnd() as f32 / u64::MAX as f32 - 0.5) * 2.0 * range;
        let mut p: Vec<f32> = (0..PARAMS).map(|_| uniform(0.05)).collect();
        p[INPUTS * H..OUT_W].fill(0.2);
        p[OUT_B] = 0.0;
        p
    };
    let first = if bot { OUT_W } else { 0 };

    let threads = std::thread::available_parallelism().map_or(2, |n| n.get());
    let (mut m, mut v) = (vec![0f32; PARAMS], vec![0f32; PARAMS]);
    let mut grads = vec![vec![0f32; PARAMS]; threads];
    let epochs = if bot { 8 } else { std::env::var("EPOCHS").ok().and_then(|e| e.parse().ok()).unwrap_or(30) };
    let mut step = 0;
    let mut best = f32::MAX;
    for epoch in 0..epochs {
        let lr = if bot { 0.001 } else { 0.004 } * if epoch * 10 >= epochs * 8 { 0.1 } else if epoch * 10 >= epochs * 5 { 0.35 } else { 1.0 };
        for i in (1..train.len()).rev() {
            let j = (i as u64).wrapping_mul(0x9e37_79b9_7f4a_7c15).wrapping_add(epoch as u64 * 7919) % (i as u64 + 1);
            train.swap(i, j as usize);
        }
        let mut loss = 0.0;
        for chunk in train.chunks(BATCH) {
            let batch: Vec<&Sample> = chunk.iter().map(|&i| &data[i as usize]).collect();
            let params_ref = &params;
            loss += std::thread::scope(|s| {
                let handles: Vec<_> = grads.iter_mut().zip(batch.chunks(batch.len().div_ceil(threads)))
                    .map(|(g, part)| s.spawn(move || backward(params_ref, part, g, !bot)))
                    .collect();
                handles.into_iter().map(|h| h.join().unwrap()).sum::<f32>()
            });
            step += 1;
            let (b1, b2) = (0.9f32, 0.999f32);
            let rate = lr * (1.0 - b2.powi(step)).sqrt() / (1.0 - b1.powi(step));
            for i in first..PARAMS {
                let g: f32 = grads.iter().map(|g| g[i]).sum::<f32>() / batch.len() as f32;
                m[i] = b1 * m[i] + (1.0 - b1) * g;
                v[i] = b2 * v[i] + (1.0 - b2) * g * g;
                params[i] -= rate * m[i] / (v[i].sqrt() + 1e-8);
            }
            // mantém os pesos dentro do que a versão inteira representa
            for x in &mut params[OUT_W..OUT_B] { *x = x.clamp(-1.98, 1.98); }
            for g in &mut grads { g.fill(0.0); }
        }
        let mut scratch = vec![0f32; PARAMS];
        let check = backward(&params, &valid, &mut scratch, false) / valid.len() as f32;
        eprintln!("época {:>2}: treino {:.5} validação {:.5}", epoch + 1, loss / train.len() as f32, check);
        if check < best {
            best = check;
            let net = quantize(&params);
            let bytes = if bot { net.output.save_bot() } else { net.save() };
            std::fs::write(if bot { &args[2] } else { &args[1] }, bytes).expect("gravar");
        }
    }
    eprintln!("{} posições, melhor erro {best:.5}", data.len());
}
