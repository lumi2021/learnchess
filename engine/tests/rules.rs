use engine::position::{Position, Status, START_FEN};

#[test]
fn perft() {
    // posições e contagens de referência (chessprogramming.org/Perft_Results)
    for (fen, depth, nodes) in [
        (START_FEN, 5, 4_865_609),
        ("r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1", 4, 4_085_603),
        ("8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1", 5, 674_624),
        ("r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1", 4, 422_333),
        ("rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8", 4, 2_103_487),
    ] {
        assert_eq!(Position::from_fen(fen).unwrap().perft(depth), nodes, "{fen}");
    }
}

#[test]
fn fen_san_e_estado() {
    let p = Position::start();
    assert_eq!(p.fen(), START_FEN);
    assert_eq!(p.san(p.find("g1f3").unwrap()), "Nf3");
    let mut p = p;
    for m in ["f2f3", "e7e5", "g2g4", "d8h4"] {
        p = p.make(p.find(m).unwrap()).unwrap();
    }
    assert_eq!(p.status(&[]), Status::Checkmate);
    assert_eq!(Position::from_fen("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1").unwrap().status(&[]), Status::Stalemate);
    assert_eq!(Position::from_fen("7k/8/6K1/8/8/8/8/6B1 b - - 0 1").unwrap().status(&[]), Status::Material);
}

#[test]
fn hash_incremental_igual_ao_do_fen() {
    let mut p = Position::start();
    for m in ["e2e4", "g8f6", "e4e5", "d7d5", "e5d6", "c7d6", "g1f3", "g7g6", "f1c4", "f8g7", "e1g1", "e8g8"] {
        p = p.make(p.find(m).unwrap()).unwrap();
        assert_eq!(p.hash, Position::from_fen(&p.fen()).unwrap().hash, "{m}");
    }
}

#[test]
fn acha_mate_e_garfo() {
    let mut e = engine::protocol::Engine::new(8);
    e.command("position fen 6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1");
    let out = e.command("go depth 4");
    assert!(out.contains("score mate 1") && out.contains("pv a1a8"), "{out}");
    e.command("position fen r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1");
    let out = (1..=6).map(|d| e.command(&format!("go depth {d}"))).last().unwrap();
    assert!(out.contains("pv d5c7"), "{out}");
}

#[test]
fn nnue_incremental_igual_a_completa() {
    use engine::nnue::{Network, Output, HIDDEN, INPUTS};
    let mut seed = 7u32;
    let mut rnd = |n: i32| { seed = seed.wrapping_mul(1_103_515_245).wrapping_add(12345); ((seed >> 16) as i32 % n - n / 2) as i16 };
    let net = Network {
        features: (0..INPUTS * HIDDEN).map(|_| rnd(60)).collect(),
        bias: [20; HIDDEN],
        output: Output { weights: [3; 2 * HIDDEN], bias: 100 },
    };
    let mut p = Position::from_fen("r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1").unwrap();
    let mut acc = net.refresh(&p);
    for m in ["e1g1", "h3g2", "d5e6", "g2f1q", "g1f1", "e8c8", "e6f7"] {
        let next = p.make(p.find(m).unwrap_or_else(|| panic!("{m}"))).unwrap();
        acc = net.update(&acc, &p, &next);
        p = next;
        assert_eq!(acc.0, net.refresh(&p).0, "{m}");
    }
    let back = Network::load(&net.save()).unwrap();
    assert_eq!(back.features, net.features);
    assert_eq!(Output::load_bot(&net.output.save_bot()).unwrap().bias, 100);
}
