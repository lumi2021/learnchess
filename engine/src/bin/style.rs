//! Ajuste fino de um bot por imitação: a camada de saída aprende a preferir o lance que o jogador fez.
//! Uso: style <rede.nnue> <bot.bin> <lances.txt...>   (arquivos de scripts/pgn-lances.mjs)
//! Só a camada de saída muda, então o problema é linear nela (e pequeno: 257 números).
use engine::nnue::{Network, Output, HIDDEN, QA, QB, SCALE};
use engine::position::Position;

const N: usize = 2 * HIDDEN;
const TEMPERATURE: f32 = 100.0; // cp: quão decidido o modelo é entre lances parecidos
const MAX_POSITIONS: usize = 80_000;

/// a folha calma depois das capturas, vista pela rede base (para não julgar no meio de uma troca)
fn quiet(net: &Network, p: &Position, mut alpha: i32, beta: i32, depth: u32) -> (i32, Position) {
    let stand = net.evaluate(&net.refresh(p), p.side, &net.output);
    let mut best = (stand, *p);
    if stand >= beta || depth == 0 { return best; }
    alpha = alpha.max(stand);
    for m in p.captures() {
        let Some(next) = p.make(m) else { continue };
        let (score, leaf) = quiet(net, &next, -beta, -alpha, depth - 1);
        if -score > best.0 { best = (-score, leaf); }
        alpha = alpha.max(-score);
        if alpha >= beta { break; }
    }
    best
}

struct Choice { x: Vec<u8>, sign: f32 }
struct Sample { moves: Vec<Choice>, played: usize, game: usize }

fn choice(net: &Network, root_side: usize, child: &Position) -> Choice {
    let (_, leaf) = quiet(net, child, -100_000, 100_000, 4);
    let acc = net.refresh(&leaf);
    let x = acc.0[leaf.side].iter().chain(acc.0[leaf.side ^ 1].iter()).map(|&v| v.clamp(0, QA as i16) as u8).collect();
    Choice { x, sign: if leaf.side == root_side { 1.0 } else { -1.0 } }
}

fn load(net: &Network, files: &[String]) -> Vec<Sample> {
    let text: String = files.iter().map(|f| std::fs::read_to_string(f).expect("lances")).collect();
    let games: Vec<&str> = text.lines().collect();
    // ~30 posições úteis por partida; com muitas partidas, pega uma a cada k, espalhadas
    let step = (games.len() * 30 / MAX_POSITIONS).max(1);
    let mut out = Vec::new();
    for (g, line) in games.iter().enumerate().step_by(step) {
        let Some((side, moves)) = line.split_once(';') else { continue };
        let mine = (side == "b") as usize;
        let mut p = Position::start();
        for (ply, san) in moves.split_whitespace().enumerate() {
            let legal = p.legal_moves();
            let Some(played) = legal.iter().position(|&m| p.san(m).trim_end_matches(['+', '#']) == san) else { break };
            // a abertura é do livro; lance único não ensina nada
            if ply >= 8 && p.side == mine && legal.len() > 1 {
                let list = legal.iter().map(|&m| choice(net, p.side, &p.make(m).unwrap())).collect();
                out.push(Sample { moves: list, played, game: g / step });
            }
            p = p.make(legal[played]).unwrap();
        }
    }
    out
}

/// logits dos lances (nota para quem joga, em unidades de temperatura)
fn logits(w: &[f32], s: &Sample, out: &mut Vec<f32>) {
    out.clear();
    for c in &s.moves {
        let y = w[N] + c.x.iter().zip(w).map(|(&x, &w)| x as f32 * w).sum::<f32>() / QA as f32;
        out.push(c.sign * y * SCALE as f32 / TEMPERATURE);
    }
}

/// fração em que o lance preferido é o do jogador, e o erro médio
fn score(w: &[f32], data: &[&Sample]) -> (f32, f32) {
    let (mut hits, mut loss, mut l) = (0, 0.0, Vec::new());
    for s in data {
        logits(w, s, &mut l);
        let top = l.iter().cloned().fold(f32::MIN, f32::max);
        if l[s.played] >= top { hits += 1; }
        loss += l.iter().map(|x| (x - top).exp()).sum::<f32>().ln() - (l[s.played] - top);
    }
    (hits as f32 / data.len() as f32, loss / data.len() as f32)
}

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    assert!(args.len() >= 3, "uso: style <rede> <bot> <lances...>");
    let net = Network::load(&std::fs::read(&args[0]).expect("rede base")).expect("formato");
    let data = load(&net, &args[2..]);
    assert!(data.len() > 500, "posições de menos");
    // separa partidas inteiras para conferir: posições da mesma partida se parecem demais
    let (valid, train): (Vec<&Sample>, Vec<&Sample>) = data.iter().partition(|s| s.game % 10 == 0);

    let base: Vec<f32> = net.output.weights.iter().map(|&v| v as f32 / QB as f32)
        .chain([net.output.bias as f32 / (QA * QB) as f32]).collect();
    let mut w = base.clone();
    let (mut m, mut v, mut step) = (vec![0f32; N + 1], vec![0f32; N + 1], 0);
    let before = score(&base, &valid);
    // puxa de volta para a rede base; com poucas posições, puxa mais
    let pull = 40.0 / train.len() as f32;
    let (mut best, mut best_w) = (before.1, base.clone());
    let (mut l, mut grad) = (Vec::new(), vec![0f32; N + 1]);
    for epoch in 0..24 {
        for batch in 0..(train.len() / 512).max(1) {
            grad.fill(0.0);
            let part: Vec<&&Sample> = train.iter().skip(batch).step_by((train.len() / 512).max(1)).collect();
            for s in &part {
                logits(&w, s, &mut l);
                let top = l.iter().cloned().fold(f32::MIN, f32::max);
                let total: f32 = l.iter().map(|x| (x - top).exp()).sum();
                for (i, c) in s.moves.iter().enumerate() {
                    let d = ((l[i] - top).exp() / total - (i == s.played) as u8 as f32) * c.sign * SCALE as f32 / TEMPERATURE;
                    if d.abs() < 1e-4 { continue; }
                    for (g, &x) in grad.iter_mut().zip(&c.x) { *g += d * x as f32 / QA as f32; }
                    grad[N] += d;
                }
            }
            step += 1;
            let rate = if epoch < 16 { 0.002 } else { 0.0005 } * (1.0 - 0.999f32.powi(step)).sqrt() / (1.0 - 0.9f32.powi(step));
            for i in 0..=N {
                let g = grad[i] / part.len() as f32 + pull * (w[i] - base[i]);
                m[i] = 0.9 * m[i] + 0.1 * g;
                v[i] = 0.999 * v[i] + 0.001 * g * g;
                w[i] -= rate * m[i] / (v[i].sqrt() + 1e-8);
            }
            for x in &mut w[..N] { *x = x.clamp(-1.98, 1.98); }
        }
        let now = score(&w, &valid);
        if now.1 < best { best = now.1; best_w.copy_from_slice(&w); }
    }
    let after = score(&best_w, &valid);
    let mut weights = [0i16; N];
    for (o, &x) in weights.iter_mut().zip(&best_w) { *o = (x * QB as f32).round() as i16; }
    let output = Output { weights, bias: (best_w[N] * (QA * QB) as f32).round() as i32 };
    std::fs::write(&args[1], output.save_bot()).expect("gravar");
    println!("{} posições | acerta o lance do jogador: {:.1}% -> {:.1}% | erro {:.3} -> {:.3}",
        data.len(), before.0 * 100.0, after.0 * 100.0, before.1, after.1);
}
