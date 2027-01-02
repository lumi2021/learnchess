//! Motor no terminal (UCI), para medir força contra outros motores e depurar.
//! Uso: engine [rede.nnue]
use engine::nnue::Network;
use engine::protocol::{info, Engine};
use std::io::{BufRead, Write};
use std::time::Instant;

fn main() {
    let mut e = Engine::new(64);
    if let Some(path) = std::env::args().nth(1) {
        e.search.net = Some(Network::load(&std::fs::read(&path).expect("rede")).expect("formato da rede"));
    }
    let out = std::io::stdout();
    for line in std::io::stdin().lock().lines() {
        let line = line.unwrap_or_default();
        let words: Vec<&str> = line.split_whitespace().collect();
        let mut out = out.lock();
        match words.first().copied().unwrap_or("") {
            "uci" => writeln!(out, "id name learnchess\nuciok").unwrap(),
            "isready" => writeln!(out, "readyok").unwrap(),
            "quit" => break,
            "setoption" => {}
            // várias linhas de uma vez (scripts/gen-previews.mjs)
            "go" if words.contains(&"multipv") => writeln!(out, "{}", e.command(&line)).unwrap(),
            "go" => {
                let get = |k: &str| words.iter().position(|&w| w == k).and_then(|i| words.get(i + 1)).and_then(|v| v.parse::<u64>().ok());
                let time = get("movetime");
                let max = get("depth").unwrap_or(if time.is_some() { 64 } else { 8 });
                let start = Instant::now();
                let mut best = e.position.legal_moves().first().copied().unwrap_or_default();
                let nodes0 = e.search.nodes;
                for depth in 1..=max as i32 {
                    // uma estimativa do que ainda cabe no tempo, em nós
                    let spent = start.elapsed().as_millis() as u64;
                    let budget = match time {
                        Some(t) if depth > 1 => {
                            if spent * 2 >= t { break; }
                            (e.search.nodes - nodes0).max(1000) * (t - spent) / spent.max(1)
                        }
                        _ => u64::MAX,
                    };
                    let Some(lines) = e.search.search_depth(&e.position, &e.history, depth, 1, budget) else { break };
                    let Some(top) = lines.first() else { break };
                    best = top.pv[0];
                    writeln!(out, "{}", info(depth, 0, top, e.search.nodes - nodes0)).unwrap();
                }
                writeln!(out, "bestmove {}", best.uci()).unwrap();
            }
            _ => { let reply = e.command(&line); if reply != "ok" { writeln!(out, "{reply}").unwrap(); } }
        }
        out.flush().unwrap();
    }
}
