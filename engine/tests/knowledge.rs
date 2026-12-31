use engine::knowledge::{hanging, in_line, plans, shapes, threats};
use engine::position::{Move, Position};

fn line(fen: &str, moves: &str) -> (Position, Vec<Move>) {
    let start = Position::from_fen(fen).unwrap();
    let mut p = start;
    let list = moves.split_whitespace().map(|t| {
        let m = p.find(t).unwrap_or_else(|| panic!("{t} em {fen}"));
        p = p.make(m).unwrap();
        m
    }).collect();
    (start, list)
}
fn themes(fen: &str, m: &str) -> Vec<&'static str> {
    let (p, l) = line(fen, m);
    shapes(&p, l[0]).into_iter().map(|s| s.0).collect()
}

#[test]
fn formas() {
    assert!(themes("r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1", "d5c7").contains(&"fork"));
    assert!(themes("6r1/8/4k3/8/8/8/8/5B1K w - - 0 1", "f1c4").contains(&"skewer"));
    assert!(themes("6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1", "a1a8").contains(&"backRank"));
    assert!(themes("4k3/8/8/3r4/8/8/8/3RK3 w - - 0 1", "d1d5").contains(&"hanging"));
    assert!(themes("4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1", "f1b5").contains(&"pin"));
    assert!(themes("4k3/8/8/8/8/8/4N3/4R1K1 w - - 0 1", "e2c3").contains(&"discovered"));
    assert!(themes("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", "e2e4").is_empty());
}

#[test]
fn linha_confirma_o_garfo() {
    let (p, l) = line("r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1", "d5c7 e8d7 c7a8");
    assert_eq!(in_line(&p, &l, None).map(|f| f.name), Some("fork"));
    assert_eq!(in_line(&p, &l[..1], None).map(|f| f.name), Some("fork"), "um lance só basta");
}

#[test]
fn ameaca_e_peca_solta() {
    let (p, _) = line("r3k3/8/8/8/1n6/8/8/R3K3 w - - 0 1", "");
    assert!(threats(&p).iter().any(|f| f.name == "fork" && f.color == 1));
    let (p, _) = line("4k3/8/8/3r4/8/8/8/3RK3 w - - 0 1", "");
    assert_eq!(hanging(&p, 1), vec![35]);
}

#[test]
fn planos() {
    let (p, l) = line("4k3/pp3ppp/8/8/8/8/PP3PPP/R3K3 w - - 0 1", "a1d1");
    assert!(plans(&p, &l).iter().any(|x| x.name == "openFile"));
}
