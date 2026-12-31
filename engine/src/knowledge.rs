//! Conhecimento: fatos sobre uma posição (temas táticos, planos, peças soltas).
//! Devolve dados, nunca frases. Só usa a camada de regras.
use crate::bitboard::{pop, tables};
use crate::position::{square_name, Move, Position, BISHOP, CASTLE_K, CASTLE_Q, EN_PASSANT, KING, KNIGHT, PAWN, QUEEN, ROOK};

const VALUE: [i32; 6] = [100, 300, 320, 500, 900, 10_000];
const MATE: i32 = 100_000;
/// quanto a linha precisa render para o tema valer
const GAIN: i32 = 150;

pub struct Found {
    pub name: &'static str,
    pub color: usize,
    /// quem ataca primeiro, depois os alvos
    pub squares: Vec<usize>,
    pub line: Vec<Move>,
}

fn kind_at(p: &Position, sq: usize) -> Option<usize> { p.piece_at(sq).map(|x| x.1) }

fn attacks_from(p: &Position, sq: usize) -> u64 {
    let Some((color, piece)) = p.piece_at(sq) else { return 0 };
    let (t, occ) = (tables(), p.occupied());
    match piece {
        PAWN => t.pawn[color][sq],
        KNIGHT => t.knight[sq],
        BISHOP => t.bishop(sq, occ),
        ROOK => t.rook(sq, occ),
        QUEEN => t.bishop(sq, occ) | t.rook(sq, occ),
        _ => t.king[sq],
    }
}

/// quanto quem tem a vez ganha capturando em `sq`, trocando até onde compensa
pub fn exchange(p: &Position, sq: usize) -> i32 {
    let Some(victim) = kind_at(p, sq) else { return 0 };
    if victim == KING { return 0; }
    let best = p.captures().into_iter()
        .filter(|m| m.to() == sq)
        .filter_map(|m| p.make(m).map(|next| (VALUE[kind_at(p, m.from()).unwrap()], next)))
        .min_by_key(|x| x.0);
    best.map_or(0, |(_, next)| (VALUE[victim] - exchange(&next, sq)).max(0))
}

/// peças de `color` que o adversário ganharia se fosse a vez dele
pub fn hanging(p: &Position, color: usize) -> Vec<usize> {
    let view = if p.side != color { *p } else if p.in_check() { return Vec::new() } else { p.make_null() };
    let mut set = view.colors[color] & !view.pieces[KING];
    let mut out = Vec::new();
    while set != 0 {
        let sq = pop(&mut set) as usize;
        if exchange(&view, sq) > 0 { out.push(sq); }
    }
    out
}

fn balance(p: &Position, color: usize) -> i32 {
    (0..5).map(|k| (p.of(color, k).count_ones() as i32 - p.of(color ^ 1, k).count_ones() as i32) * VALUE[k]).sum()
}

/// busca curta só de material, para quem tem a vez: `depth` lances livres e depois só capturas
fn material(p: &Position, depth: u32, mut alpha: i32, beta: i32) -> i32 {
    let moves = if depth > 0 {
        let all = p.legal_moves();
        if all.is_empty() { return if p.in_check() { -MATE } else { 0 }; }
        all
    } else {
        alpha = alpha.max(balance(p, p.side));
        if alpha >= beta { return alpha; }
        p.captures()
    };
    for m in moves {
        let Some(next) = p.make(m) else { continue };
        alpha = alpha.max(-material(&next, depth.saturating_sub(1), -beta, -alpha));
        if alpha >= beta { break; }
    }
    alpha
}

/// espeto e cravada: o que há atrás da primeira peça em cada direção do atacante
fn rays(p: &Position, from: usize, out: &mut Vec<(&'static str, Vec<usize>)>) {
    let Some((us, piece)) = p.piece_at(from) else { return };
    let dirs: &[(i32, i32)] = match piece {
        BISHOP => &[(1, 1), (-1, 1), (1, -1), (-1, -1)],
        ROOK => &[(1, 0), (-1, 0), (0, 1), (0, -1)],
        QUEEN => &[(1, 1), (-1, 1), (1, -1), (-1, -1), (1, 0), (-1, 0), (0, 1), (0, -1)],
        _ => return,
    };
    for &(df, dr) in dirs {
        let (mut f, mut r, mut front) = ((from % 8) as i32 + df, (from / 8) as i32 + dr, None);
        while (0..8).contains(&f) && (0..8).contains(&r) {
            let sq = (r * 8 + f) as usize;
            (f, r) = (f + df, r + dr);
            let Some((color, kind)) = p.piece_at(sq) else { continue };
            if color == us { break; }
            let Some((first, first_kind)) = front else { front = Some((sq, kind)); continue };
            if VALUE[first_kind] > VALUE[piece] && VALUE[kind] >= VALUE[KNIGHT] && VALUE[kind] < VALUE[first_kind] {
                out.push(("skewer", vec![from, first, sq]));
            } else if first_kind != PAWN && first_kind != KING && VALUE[kind] > VALUE[first_kind] && VALUE[kind] > VALUE[piece] {
                out.push(("pin", vec![from, first, sq]));
            }
            break;
        }
    }
}

/// a peça em `sq` (do lado que tem a vez) está atacada e não tem para onde ir
fn trapped(p: &Position, sq: usize) -> bool {
    let view = if p.in_check() { return false } else { p.make_null() };
    if exchange(&view, sq) == 0 { return false; }
    p.legal_moves().into_iter().filter(|m| m.from() == sq).all(|m| {
        let next = p.make(m).unwrap();
        let taken = kind_at(p, m.to()).map_or(0, |k| VALUE[k]);
        exchange(&next, m.to()) > taken
    })
}

/// os temas que o lance desenha no tabuleiro (só geometria; quem confirma é a linha)
pub fn shapes(p: &Position, m: Move) -> Vec<(&'static str, Vec<usize>)> {
    let mut out = Vec::new();
    let Some(next) = p.make(m) else { return out };
    let (us, them, from, to) = (p.side, p.side ^ 1, m.from(), m.to());
    let piece = kind_at(&next, to).unwrap();
    let king = next.king(them);
    let mut checkers = next.attackers(king, us, next.occupied());
    let safe = exchange(&next, to) == 0;

    if next.in_check() && next.legal_moves().is_empty() && king / 8 == if them == 0 { 0 } else { 7 } {
        let heavy = checkers & (next.pieces[ROOK] | next.pieces[QUEEN]) & (0xffu64 << (king / 8 * 8));
        if heavy != 0 { out.push(("backRank", vec![heavy.trailing_zeros() as usize, king])); }
    }
    if checkers.count_ones() > 1 {
        let mut list = Vec::new();
        while checkers != 0 { list.push(pop(&mut checkers) as usize); }
        list.push(king);
        out.push(("doubleCheck", list));
    } else if checkers != 0 && checkers & (1 << to) == 0 && !matches!(m.kind(), CASTLE_K | CASTLE_Q) {
        out.push(("discovered", vec![checkers.trailing_zeros() as usize, king]));
    }
    // o garfo conta mesmo se quem ataca puder cair: a linha é que diz se ele rende
    if piece != KING {
        let mut set = attacks_from(&next, to) & next.colors[them] & !next.pieces[PAWN];
        let mut targets = vec![to];
        while set != 0 {
            let sq = pop(&mut set) as usize;
            if VALUE[kind_at(&next, sq).unwrap()] > VALUE[piece] || !next.attacked(sq, them) { targets.push(sq); }
        }
        if targets.len() > 2 { out.push(("fork", targets)); }
        if safe { rays(&next, to, &mut out); }
    }
    // ataque descoberto em peça valiosa (sem ser xeque)
    let mut sliders = next.colors[us] & (next.pieces[BISHOP] | next.pieces[ROOK] | next.pieces[QUEEN]) & !(1 << to);
    while sliders != 0 {
        let s = pop(&mut sliders) as usize;
        if attacks_from(p, s) >> from & 1 == 0 { continue; }
        let mut new = attacks_from(&next, s) & !attacks_from(p, s) & next.colors[them] & !next.pieces[KING];
        while new != 0 {
            let sq = pop(&mut new) as usize;
            if VALUE[kind_at(&next, sq).unwrap()] > VALUE[kind_at(&next, s).unwrap()] { out.push(("discovered", vec![s, sq])); }
        }
    }
    let victim = if m.kind() == EN_PASSANT { Some(PAWN) } else { kind_at(p, to) };
    if let Some(v) = victim {
        if VALUE[v] >= VALUE[KNIGHT] && !p.attacked(to, them) { out.push(("hanging", vec![to])); }
        // retirada do defensor: uma peça que a capturada protegia passa a cair
        let before = hanging(p, them);
        let mut guarded = attacks_from(p, to) & next.colors[them] & !next.pieces[KING] & !next.pieces[PAWN];
        while guarded != 0 {
            let sq = pop(&mut guarded) as usize;
            if !before.contains(&sq) && hanging(&next, them).contains(&sq) { out.push(("removeDefender", vec![to, sq])); }
        }
    }
    let mut pieces = next.colors[them] & !next.pieces[KING] & !next.pieces[PAWN];
    while pieces != 0 {
        let sq = pop(&mut pieces) as usize;
        if attacks_from(&next, to) >> sq & 1 == 1 && trapped(&next, sq) { out.push(("trappedPiece", vec![to, sq])); }
    }
    out
}

/// desvio e sobrecarga: o 1º lance obriga um defensor a sair, e o que ele guardava cai no 3º.
/// Sobrecarga é quando o 1º lance já tomou outra peça que o mesmo defensor guardava.
fn lured(p: &Position, line: &[Move]) -> Option<(&'static str, Vec<usize>)> {
    let [first, reply, then] = [*line.first()?, *line.get(1)?, *line.get(2)?];
    let after = p.make(first)?;
    let (defender, target) = (reply.from(), then.to());
    // o defensor responde no lugar onde foi chamado e larga o alvo
    if reply.to() != first.to() || target == first.to() || target == defender { return None; }
    if attacks_from(&after, defender) >> target & 1 == 0 { return None; }
    let next = after.make(reply)?;
    if attacks_from(&next, reply.to()) >> target & 1 == 1 { return None; }
    let last = next.make(then)?;
    let mates = last.in_check() && last.legal_moves().is_empty();
    if kind_at(&next, target).is_none() && !mates { return None; }
    let took = kind_at(p, first.to()).is_some();
    Some((if took { "overload" } else { "deflection" }, vec![first.to(), defender, target]))
}

/// lance intermediário: dava para retomar em `last`, mas vem antes um xeque ou uma ameaça, e a retomada fica para depois
fn zwischenzug(p: &Position, line: &[Move], last: usize) -> Option<(&'static str, Vec<usize>)> {
    let first = *line.first()?;
    if first.to() == last || exchange(p, last) < VALUE[KNIGHT] { return None; }
    let next = p.make(first)?;
    let threat = next.in_check() || kind_at(p, first.to()).is_some_and(|k| VALUE[k] >= VALUE[KNIGHT]);
    let later = line.iter().skip(2).step_by(2).any(|m| m.to() == last);
    (threat && later).then(|| ("zwischenzug", vec![first.to(), last]))
}

/// o tema da linha esperada (line[0] é de quem tem a vez), se ela de fato rende material ou mate.
/// Olha o primeiro lance e o segundo de quem ataca (o que prepara antes de dar o golpe).
/// `last`: a casa onde o adversário acabou de capturar, se foi o caso
pub fn in_line(p: &Position, line: &[Move], last: Option<usize>) -> Option<Found> {
    let (us, before) = (p.side, balance(p, p.side));
    let combo = last.and_then(|sq| zwischenzug(p, line, sq)).or_else(|| lured(p, line));
    let mut q = *p;
    let mut found = None;
    for (i, &m) in line.iter().take(7).enumerate() {
        if !q.legal_moves().contains(&m) { break; }
        if found.is_none() && (i == 0 || i == 2) {
            found = shapes(&q, m).into_iter().find(|s| i == 0 || s.0 != "hanging").map(|s| (s, i));
        }
        q = q.make(m).unwrap();
    }
    // os temas de sequência contam mais que o desenho de um lance só
    let ((name, squares), at) = combo.map(|c| (c, 0)).or(found)?;
    let score = material(&q, 2, -MATE, MATE);
    let gain = if q.side == us { score } else { -score } - before;
    // no lance intermediário, tem de render mais do que simplesmente retomar
    let needed = if name == "zwischenzug" { last.map_or(0, |sq| exchange(p, sq)) + 90 } else { GAIN };
    (gain >= needed.max(GAIN)).then(|| Found { name, color: us, squares, line: line[..line.len().min(at + if name == "zwischenzug" { 5 } else { 3 })].to_vec() })
}

/// golpes que o adversário daria se quem tem a vez passasse
pub fn threats(p: &Position) -> Vec<Found> {
    if p.in_check() { return Vec::new(); }
    let view = p.make_null();
    let mut out: Vec<Found> = Vec::new();
    for m in view.legal_moves() {
        if let Some(found) = in_line(&view, &[m], None) {
            if !out.iter().any(|f| f.name == found.name && f.squares[1..] == found.squares[1..]) { out.push(found); }
        }
        if out.len() == 3 { break; }
    }
    out
}

pub struct Plan {
    pub name: &'static str,
    pub color: usize,
    pub squares: Vec<usize>,
    pub line: Vec<Move>,
}

const FILE_A: u64 = 0x0101_0101_0101_0101;

fn neighbours(file: usize) -> u64 {
    let f = FILE_A << file;
    ((f & !FILE_A) >> 1) | ((f & !(FILE_A << 7)) << 1)
}
/// casas à frente de `sq`, do ponto de vista de `color`
fn ahead(sq: usize, color: usize) -> u64 {
    if color == 0 { if sq / 8 == 7 { 0 } else { !0u64 << ((sq / 8 + 1) * 8) } } else { (1u64 << (sq / 8 * 8)) - 1 }
}

/// o que a linha esperada mostra que quem tem a vez quer fazer
pub fn plans(p: &Position, line: &[Move]) -> Vec<Plan> {
    let (us, them) = (p.side, p.side ^ 1);
    let mut out: Vec<Plan> = Vec::new();
    let mut q = *p;
    let mut near_king = Vec::new();
    let mut last: Option<(usize, i32)> = None; // casa e valor da última captura
    for (i, &m) in line.iter().take(6).enumerate() {
        if !q.legal_moves().contains(&m) { break; }
        let next = q.make(m).unwrap();
        let (from, to) = (m.from(), m.to());
        let piece = kind_at(&q, from).unwrap();
        let victim = kind_at(&q, to).map(|k| VALUE[k]);
        let mut add = |name: &'static str, squares: Vec<usize>| {
            if !out.iter().any(|x| x.name == name) { out.push(Plan { name, color: us, squares, line: line[..=i].to_vec() }); }
        };
        if let (Some((sq, value)), Some(v)) = (last, victim) {
            if sq == to && (value - v).abs() <= 30 { add("trade", vec![to]); }
        }
        last = victim.map(|v| (to, v));
        if i % 2 == 0 {
            let rank = if us == 0 { to / 8 } else { 7 - to / 8 };
            let file = to % 8;
            let pawns = next.of(them, PAWN);
            match piece {
                ROOK if file != from % 8 && next.of(us, PAWN) & (FILE_A << file) == 0 => add("openFile", vec![to]),
                KNIGHT | BISHOP if (3..=5).contains(&rank)
                    && tables().pawn[them][to] & next.of(us, PAWN) != 0
                    && pawns & neighbours(file) & ahead(to, us) == 0 => add("outpost", vec![to]),
                PAWN => {
                    if pawns & (neighbours(file) | FILE_A << file) & ahead(to, us) == 0 { add("passedPawn", vec![to]); }
                    else if (2..=5).contains(&file) && (3..=4).contains(&rank) && tables().pawn[us][to] & pawns != 0 { add("centerBreak", vec![to]); }
                }
                _ => {}
            }
            let king = next.king(them);
            if piece != KING && (to % 8).abs_diff(king % 8) <= 2 && (to / 8).abs_diff(king / 8) <= 2 { near_king.push(to); }
            if i == 0 {
                let before = hanging(p, us);
                if !before.is_empty() && hanging(&next, us).len() < before.len() { add("defend", before); }
            }
        }
        q = next;
    }
    if near_king.len() >= 2 {
        let name = if p.king(them) % 8 >= 4 { "kingsideAttack" } else { "queensideAttack" };
        out.push(Plan { name, color: us, squares: near_king, line: line[..line.len().min(5)].to_vec() });
    }
    out
}

/// Resposta em texto: uma linha por fato.
///   theme <nome> <w|b> <line|shape|threat> <casas> <lances>
///   plan <nome> <w|b> <casas> <lances>
///   hanging <casas>
/// "line": a linha confirma; "shape": o 1º lance desenha o tema mas não rende; "threat": do adversário.
pub fn facts(p: &Position, pv: &[Move], last: Option<usize>) -> String {
    let squares = |v: &[usize]| v.iter().map(|&s| square_name(s)).collect::<Vec<_>>().join(",");
    let moves = |v: &[Move]| v.iter().map(|m| m.uci()).collect::<Vec<_>>().join(",");
    let color = |c: usize| if c == 0 { 'w' } else { 'b' };
    let theme = |f: &Found, status: &str| format!("theme {} {} {status} {} {}", f.name, color(f.color), squares(&f.squares), moves(&f.line));
    let mut out = vec!["facts".to_string()];
    let confirmed = in_line(p, pv, last);
    if let Some(f) = &confirmed { out.push(theme(f, "line")); }
    if let Some(&m) = pv.first() {
        for (name, list) in shapes(p, m) {
            if confirmed.as_ref().is_some_and(|f| f.name == name) { continue; }
            out.push(theme(&Found { name, color: p.side, squares: list, line: vec![m] }, "shape"));
        }
    }
    for f in threats(p) { out.push(theme(&f, "threat")); }
    for plan in plans(p, pv) {
        out.push(format!("plan {} {} {} {}", plan.name, color(plan.color), squares(&plan.squares), moves(&plan.line)));
    }
    let loose: Vec<usize> = (0..2).flat_map(|c| hanging(p, c)).collect();
    if !loose.is_empty() { out.push(format!("hanging {}", squares(&loose))); }
    out.join("\n")
}

/// a captura mais barata em `sq`: (atacante, casa de origem)
fn cheapest(p: &Position, sq: usize) -> Option<(usize, usize)> {
    p.captures().into_iter().filter(|m| m.to() == sq && p.make(*m).is_some())
        .map(|m| (kind_at(p, m.from()).unwrap(), m.from()))
        .min_by_key(|x| VALUE[x.0])
}

/// a captura anda para trás, do ponto de vista de quem captura
fn backwards(color: usize, from: usize, to: usize) -> bool {
    if color == 0 { to / 8 < from / 8 } else { to / 8 > from / 8 }
}

/// O que um lance faz, para o comportamento dos bots. `full` calcula também as ameaças dos dois lados (mais caro).
///   move <uci> piece=<pnbrqk> takes=<cp> check= castle= gain=<cp> back= loss=<cp> at=<casa> by=<peça> lossback= old= setups= allows=
pub fn describe(p: &Position, m: Move, full: bool) -> Option<String> {
    let next = p.make(m)?;
    let (us, from, to) = (p.side, m.from(), m.to());
    let letter = |k: usize| b"pnbrqk"[k] as char;
    let takes = if m.kind() == EN_PASSANT { VALUE[PAWN] } else { kind_at(p, to).map_or(0, |k| VALUE[k]) };
    // o que o adversário ganha depois do lance, e onde
    let mut set = next.colors[us] & !next.pieces[KING];
    let (mut loss, mut at) = (0, 64);
    while set != 0 {
        let sq = pop(&mut set) as usize;
        let value = exchange(&next, sq);
        if value > loss { (loss, at) = (value, sq); }
    }
    let attacker = if at < 64 { cheapest(&next, at) } else { None };
    let (by, lossback) = attacker.map_or(('-', false), |(k, f)| (letter(k), backwards(us ^ 1, f, at)));
    let net = (takes - if at == to { loss } else { 0 }).max(0);
    let old = at < 64 && at != to && hanging(p, us).contains(&at);
    let (setups, allows) = if !full || next.in_check() { (0, 0) } else {
        (if loss == 0 { threats(&next).len() } else { 0 },
         next.legal_moves().into_iter().filter(|&r| in_line(&next, &[r], None).is_some()).count())
    };
    Some(format!("move {} piece={} takes={takes} check={} castle={} gain={net} back={} loss={loss} at={} by={by} lossback={} old={} setups={setups} allows={allows}",
        m.uci(), letter(kind_at(p, from).unwrap()), next.in_check() as u8, matches!(m.kind(), CASTLE_K | CASTLE_Q) as u8,
        (takes > 0 && backwards(us, from, to)) as u8, if at < 64 { square_name(at) } else { "-".into() },
        lossback as u8, old as u8))
}

/* ---------- leitura do tabuleiro: quem faz o quê, dos dois lados ---------- */

/// a peça em `from` pode ir a `to` sem deixar o próprio rei atacado (cravada não ataca nem defende fora da linha)
fn legal_reach(p: &Position, from: usize, to: usize) -> bool {
    let (color, piece) = p.piece_at(from).unwrap();
    let occ = (p.occupied() & !(1u64 << from)) | 1u64 << to;
    let king = if piece == KING { to } else { p.king(color) };
    p.attackers(king, color ^ 1, occ) & !(1u64 << to) == 0
}

/// o rei protege a casa se puder recapturar depois de alguma captura nela (ou se ninguém a ataca)
fn king_defends(p: &Position, king: usize, to: usize) -> bool {
    let color = p.piece_at(king).unwrap().0;
    let mut takers = p.attackers(to, color ^ 1, p.occupied());
    if takers == 0 { return true; }
    while takers != 0 {
        let a = pop(&mut takers) as usize;
        let occ = (p.occupied() & !(1u64 << a) & !(1u64 << king)) | 1u64 << to;
        if p.attackers(to, color ^ 1, occ) & !(1u64 << a) & !(1u64 << to) == 0 { return true; }
    }
    false
}

/// cravadas: atacante de longe, peça na frente e, atrás, o rei ou algo que vale mais que as duas
fn pins(p: &Position) -> Vec<(usize, usize, usize)> {
    let mut out = Vec::new();
    for from in 0..64 {
        let Some((color, piece)) = p.piece_at(from) else { continue };
        if piece != BISHOP && piece != ROOK && piece != QUEEN { continue; }
        for (df, dr) in [(1i32, 0i32), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)] {
            let diagonal = df != 0 && dr != 0;
            if (piece == BISHOP && !diagonal) || (piece == ROOK && diagonal) { continue; }
            let (mut f, mut r) = ((from % 8) as i32 + df, (from / 8) as i32 + dr);
            let mut front: Option<(usize, usize)> = None;
            while (0..8).contains(&f) && (0..8).contains(&r) {
                let sq = (r * 8 + f) as usize;
                if let Some((c, k)) = p.piece_at(sq) {
                    if c == color { break; }
                    match front {
                        None if k == KING => break,
                        None => front = Some((sq, k)),
                        Some((via, first)) => {
                            if k == KING || (VALUE[k] > VALUE[first] && VALUE[k] > VALUE[piece]) { out.push((from, sq, via)); }
                            break;
                        }
                    }
                }
                f += df;
                r += dr;
            }
        }
    }
    out
}

/// uma relação por linha: "<check|active|passive|defense|loose|pin> <de> <para> [atravessa]"
pub fn relations(p: &Position) -> String {
    let mut out = Vec::new();
    let row = |kind: &str, a: usize, b: usize| format!("{kind} {} {}", square_name(a), square_name(b));
    if p.in_check() {
        let mut set = p.attackers(p.king(p.side), p.side ^ 1, p.occupied());
        while set != 0 { out.push(row("check", pop(&mut set) as usize, p.king(p.side))); }
    }
    // capturas de quem joga agora que ganham material
    let mut active: Vec<(usize, usize)> = Vec::new();
    for m in p.captures() {
        let Some(next) = p.make(m) else { continue };
        let mover = kind_at(p, m.from()).unwrap();
        let to = if m.kind() == EN_PASSANT { if p.side == 0 { m.to() - 8 } else { m.to() + 8 } } else { m.to() };
        let taken = kind_at(p, to).map_or(0, |k| VALUE[k]);
        let promoted = m.promotion().map_or(0, |k| VALUE[k] - VALUE[PAWN]);
        let after = m.promotion().unwrap_or(mover);
        let risk = exchange(&next, m.to()).min(VALUE[after]);
        if taken + promoted - risk >= 90 && !active.contains(&(m.from(), to)) {
            active.push((m.from(), to));
            if m.kind() == EN_PASSANT { out.push(row("active", m.from(), to)); }
        }
    }
    for to in 0..64 {
        let Some((color, piece)) = p.piece_at(to) else { continue };
        if piece == KING { continue; }
        let mut defended = false;
        for from in 0..64 {
            let Some((c, k)) = p.piece_at(from) else { continue };
            if from == to || attacks_from(p, from) >> to & 1 == 0 { continue; }
            let ok = if c == color && k == KING { king_defends(p, from, to) } else { legal_reach(p, from, to) };
            if !ok { continue; }
            if c == color {
                defended = true;
                out.push(row("defense", from, to));
            } else {
                out.push(row(if active.contains(&(from, to)) { "active" } else { "passive" }, from, to));
            }
        }
        if !defended { out.push(row("loose", to, to)); }
    }
    for (from, to, via) in pins(p) { out.push(format!("{} {}", row("pin", from, to), square_name(via))); }
    out.join("\n")
}
