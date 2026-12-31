//! Gera posições calmas avaliadas pelo Stockfish, para treinar a rede.
//! Uso: STOCKFISH=/caminho datagen <saida.txt> <minutos> [threads]
//! Formato: "FEN;nota em cp do ponto de vista das brancas"
use engine::position::{Position, Status};
use std::io::{BufRead, BufReader, Write};
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant, SystemTime};

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let path = args.get(1).expect("arquivo de saída");
    let minutes: u64 = args.get(2).and_then(|v| v.parse().ok()).unwrap_or(10);
    let threads: usize = args.get(3).and_then(|v| v.parse().ok()).unwrap_or(2);
    let out = Arc::new(Mutex::new(std::fs::OpenOptions::new().create(true).append(true).open(path).unwrap()));
    let end = Instant::now() + Duration::from_secs(minutes * 60);
    let base = SystemTime::now().duration_since(SystemTime::UNIX_EPOCH).unwrap().as_nanos() as u64;
    std::thread::scope(|s| {
        for t in 0..threads {
            let out = out.clone();
            s.spawn(move || play(base ^ (t as u64 + 1) * 0x9e37_79b9, end, &out));
        }
    });
}

fn play(mut seed: u64, end: Instant, out: &Mutex<std::fs::File>) {
    let exe = std::env::var("STOCKFISH").unwrap_or_else(|_| "stockfish".into());
    let mut sf = Command::new(exe).stdin(Stdio::piped()).stdout(Stdio::piped()).spawn().expect("stockfish");
    let mut input = sf.stdin.take().unwrap();
    let mut lines = BufReader::new(sf.stdout.take().unwrap()).lines().map_while(Result::ok);
    let mut rnd = move |n: usize| {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        (seed % n as u64) as usize
    };
    while Instant::now() < end {
        writeln!(input, "ucinewgame").unwrap();
        let mut p = Position::start();
        let mut history = Vec::new();
        let opening = 6 + rnd(5);
        let mut buffer = String::new();
        for ply in 0..220 {
            if p.status(&history) != Status::Playing { break; }
            let legal = p.legal_moves();
            let mut m = legal[rnd(legal.len())];
            if ply >= opening {
                writeln!(input, "position fen {}\ngo nodes 4000", p.fen()).unwrap();
                let (mut score, mut best) = (None, None);
                for line in lines.by_ref() {
                    let w: Vec<&str> = line.split(' ').collect();
                    if let Some(i) = w.iter().position(|&x| x == "score") {
                        score = (w[i + 1] == "cp").then(|| w[i + 2].parse::<i32>().ok()).flatten();
                    }
                    if w[0] == "bestmove" { best = p.find(w[1]); break; }
                }
                let Some(best) = best else { break };
                if let Some(score) = score {
                    if score.abs() > 3000 { break; }
                    if !p.in_check() && best.is_quiet() {
                        buffer += &format!("{};{}\n", p.fen(), if p.side == 0 { score } else { -score });
                    }
                }
                // um lance aleatório de vez em quando: posições desequilibradas também ensinam
                if rnd(100) >= 6 { m = best; }
            }
            history.push(p.hash);
            p = p.make(m).unwrap();
        }
        out.lock().unwrap().write_all(buffer.as_bytes()).unwrap();
    }
    let _ = writeln!(input, "quit");
    let _ = sf.wait();
}
