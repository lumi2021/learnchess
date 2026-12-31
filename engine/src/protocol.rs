//! Comandos em texto, no estilo UCI. É o mesmo protocolo no navegador (WASM) e no terminal.
use crate::position::{Move, Position, Status};
use crate::search::{Line, Searcher, MATE, MATE_BOUND};
use crate::tt::EXACT;

pub struct Engine {
    pub search: Searcher,
    pub position: Position,
    /// hashes das posições anteriores, para as repetições
    pub history: Vec<u64>,
    /// casa da captura feita no último lance
    pub captured_on: Option<usize>,
}

pub fn score_text(score: i32) -> String {
    if score > MATE_BOUND { format!("mate {}", (MATE - score + 1) / 2) }
    else if score < -MATE_BOUND { format!("mate -{}", (MATE + score + 1) / 2) }
    else { format!("cp {score}") }
}

pub fn info(depth: i32, k: usize, line: &Line, nodes: u64) -> String {
    let pv: Vec<String> = line.pv.iter().map(|m| m.uci()).collect();
    format!("info depth {depth} multipv {} score {} nodes {nodes} pv {}", k + 1, score_text(line.score), pv.join(" "))
}

fn value<'a>(words: &[&'a str], key: &str) -> Option<&'a str> {
    words.iter().position(|&w| w == key).and_then(|i| words.get(i + 1)).copied()
}

fn status_name(s: Status) -> &'static str {
    match s {
        Status::Playing => "playing",
        Status::Checkmate => "checkmate",
        Status::Stalemate => "stalemate",
        Status::FiftyMoves => "fifty",
        Status::Repetition => "repetition",
        Status::Material => "material",
    }
}

impl Engine {
    pub fn new(megabytes: usize) -> Engine {
        Engine { search: Searcher::new(megabytes), position: Position::start(), history: Vec::new(), captured_on: None }
    }

    fn set_position(&mut self, words: &[&str]) -> Result<(), String> {
        let moves_at = words.iter().position(|&w| w == "moves").unwrap_or(words.len());
        let mut p = match words.get(1) {
            Some(&"startpos") => Position::start(),
            Some(&"fen") => Position::from_fen(&words[2..moves_at].join(" ")).map_err(|e| e.to_string())?,
            _ => return Err("position".into()),
        };
        let mut history = Vec::new();
        let mut captured_on = None;
        for text in words.iter().skip(moves_at + 1) {
            let m: Move = p.find(text).ok_or_else(|| format!("illegal {text}"))?;
            history.push(p.hash);
            let next = p.make(m).unwrap();
            captured_on = (next.occupied().count_ones() < p.occupied().count_ones()).then(|| m.to());
            p = next;
        }
        self.position = p;
        self.history = history;
        self.captured_on = captured_on;
        Ok(())
    }

    /// Cada linha da resposta começa com o nome do que ela traz
    pub fn command(&mut self, text: &str) -> String {
        let words: Vec<&str> = text.split_whitespace().collect();
        match words.first().copied().unwrap_or("") {
            "position" => self.set_position(&words).map_or_else(|e| format!("error {e}"), |_| "ok".into()),
            "ucinewgame" => { self.search.clear(); "ok".into() }
            // uma profundidade só: quem chama aprofunda e pode parar entre uma e outra
            "go" => {
                let depth = value(&words, "depth").and_then(|v| v.parse().ok()).unwrap_or(6);
                let multipv = value(&words, "multipv").and_then(|v| v.parse().ok()).unwrap_or(1);
                let nodes = value(&words, "nodes").and_then(|v| v.parse().ok()).unwrap_or(u64::MAX);
                let start = self.search.nodes;
                match self.search.search_depth(&self.position, &self.history, depth, multipv, nodes) {
                    Some(lines) => lines.iter().enumerate().map(|(k, l)| info(depth, k, l, self.search.nodes - start)).collect::<Vec<_>>().join("\n"),
                    None => "stopped".into(),
                }
            }
            "legal" => {
                let p = &self.position;
                let list: Vec<String> = p.legal_moves().into_iter().map(|m| format!("{}:{}", m.uci(), p.san(m))).collect();
                format!("legal {}", list.join(" "))
            }
            "state" => format!("fen {}\nstatus {}\ncheck {}", self.position.fen(), status_name(self.position.status(&self.history)), self.position.in_check() as u8),
            // fatos sobre a posição; "pv" é a linha que a busca espera
            "facts" => {
                let mut p = self.position;
                let mut pv = Vec::new();
                for text in words.iter().skip(1) {
                    let Some(m) = p.find(text) else { break };
                    pv.push(m);
                    p = p.make(m).unwrap();
                }
                crate::knowledge::facts(&self.position, &pv, self.captured_on)
            }
            "relations" => crate::knowledge::relations(&self.position),
            // o que cada lance faz: "describe <0|1 completo> <lances>"
            "describe" => {
                let full = words.get(1) == Some(&"1");
                words.iter().skip(2).filter_map(|w| crate::knowledge::describe(&self.position, self.position.find(w)?, full)).collect::<Vec<_>>().join("\n")
            }
            "eval" => format!("eval {}", self.search.static_eval(&self.position)),
            // devolve à tabela uma análise salva de uma visita anterior
            "seed" => {
                let parsed = (words.get(1).and_then(|v| v.parse::<i32>().ok()), words.get(2).and_then(|v| v.parse::<i32>().ok()), words.get(3).and_then(|w| self.position.find(w)));
                match parsed {
                    (Some(depth), Some(score), Some(m)) => { self.search.tt.put(self.position.hash, m, score, depth, EXACT); "ok".into() }
                    _ => "error seed".into(),
                }
            }
            "perft" => format!("perft {}", self.position.perft(words.get(1).and_then(|v| v.parse().ok()).unwrap_or(1))),
            _ => "error unknown".into(),
        }
    }
}
