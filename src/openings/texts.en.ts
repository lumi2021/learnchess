/* Textos das aberturas em inglês, cada abertura com o que é dela: why (por que ela funciona como resposta),
   moves [porquê, como combater] dos lances que a formam ou continuam, e plan (passos [título, texto]). */
import type { Texts } from './lessons.ts';

const TEXTS: Texts = {
  openings: {
    'kings-pawn-opening': {
      moves: {
        'e4': [
          'Takes the centre, controls d5 and f5 and frees queen and bishop at once.',
          'Contest d4 and d5 with ...e5, ...c5, ...e6 or ...c6.'],
      },
      plan: [
        ['Open lines', 'e4 frees the queen and the f1 bishop at once. Bc4 and the queen already look at the kingside.'],
        ['The ideal: two central pawns', 'If Black allows it, d4 next to e4 takes squares from Black\'s pieces.'],
      ],
    },
    'open-game': {
      moves: {
        'e4 e5': [
          'Meets the centre head on and frees queen and bishop.',
          'Nf3 attacks e5 while developing.'],
      },
      plan: [
        ['A shared centre', 'e5 stops a free d4 and opens the queen and f8 bishop.'],
        ['Watch d4, aim at f2', 'The knight defends e5 and watches d4; the bishop looks at f2, White\'s weak spot.'],
      ],
    },
    'kings-knight-opening': {
      moves: {
        'e4 e5 Nf3': [
          'Attacks e5, develops and nears castling.',
          '...Nc6 defends by developing; ...Nf6 counterattacks e4.'],
      },
      plan: [
        ['Develop with a threat', 'Nf3 attacks e5 and forces Black to answer first.'],
        ['Bring the other knight', 'Nc3 protects e4 and fights for d5.'],
      ],
    },
    'kings-knight-normal-variation': {
      moves: {
        'e4 e5 Nf3 Nc6': [
          'Defends e5 with development and watches d4.',
          'Bb5 goes after the defender; d4 opens; Bc4 aims at f7.'],
      },
      plan: [
        ['Hit back at e4', 'With e5 defended, ...Nf6 returns pressure on White\'s centre.'],
        ['Active bishop, safe king', '...Bc5 aims at f2 and Black castles quickly.'],
      ],
    },
    'italian-game': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4': [
          'Italian: the bishop aims at f7 and controls d5.',
          '...Bc5 mirrors; ...Nf6 hits e4.'],
      },
      plan: [
        ['The target: f7', 'The theme is the c4 bishop pressing f7, the pawn only the king defends. One attacker wins nothing: you need a second one.'],
        ['Second attacker: the knight', 'Nf3–g5 puts two attackers on f7. It works best after ...Nf6, which cuts the black queen off from g5; Black then has to block the bishop with ...d5.'],
        ['Alternative: queen to b3', 'c3 clears the way and Qb3 lines up behind the bishop. c3 also prepares d4.'],
        ['If f7 is well defended', 'Once Black castles, the rook helps f7. Reroute the queen knight d2–f1–g3 to f5, where it eyes g7 next to the king.'],
        ['Break in the centre', 'With c3 and d4 you hit e5 and open lines for the bishop. Do it with your king already safe.'],
      ],
    },
    'giuoco-piano': {
      why: 'Puts the bishop on an equally active diagonal aiming at f2, and covers d4.',
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5': [
          'The bishop eyes f2 and controls d4.',
          'c3 prepares d4 with tempo on the bishop.'],
      },
      plan: [
        ['Press e4', 'With the bishop aiming at f2, ...Nf6 attacks White\'s pawn.'],
        ['Hold e5', '...d6 supports the pawn, frees the c8 bishop, and castling completes development.'],
      ],
    },
    'evans-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4': [
          'Evans Gambit: a pawn for time to play c3 and d4.',
          '...Bb6 declines safely.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4': [
          'Accepts the gambit.',
          'c3 gains a tempo on the bishop.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3': [
          'Attacks the bishop and prepares d4.',
          '...Ba5 pins c3; ...Be7 is most solid.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5': [
          'The bishop keeps c3 pinned.',
          'd4 rips open the centre.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4': [
          'The centre the gambit bought.',
          '...d6 takes the sting out and holds e5.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4': 'Takes the pawn. It works if you then retreat the bishop carefully.',
      },
      plan: [
        ['Deflect the bishop', 'The b-pawn is bait: by taking it the bishop leaves the f2 diagonal and you gain time.'],
        ['A centre with tempo', 'c3 hits the bishop and prepares d4.'],
        ['Battery on f7', 'Qb3 behind the bishop puts two attackers on f7.'],
        ['Stop castling', 'Ba3 controls f8: while the diagonal is open the king stays in the centre.'],
      ],
    },
    'evans-gambit-bb6': {
      why: 'Declines the gambit: the bishop still aims at f2 and White gains no time.',
    },
    'jerome-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7': [
          'Jerome Gambit: a speculative sacrifice that does not hold up.',
          'Take it and, after Nxe5+ Nxe5, keep the king covered.'],
      },
    },
    'giuoco-piano-m-ller-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': [
          'Prepares d4 to form the centre.',
          '...Nf6 hits e4 before d4.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': [
          'Attacks e4.',
          'd4 is aggressive; d3 the calm route.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4': [
          'Breaks the centre at once.',
          '...exd4 avoids giving up the centre.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4': [
          'Trades to avoid pressure.',
          'cxd4 forms the pawn duo.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4': [
          'Two central pawns abreast.',
          '...Bb4+ first, then ...d5.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4': [
          'A check that saves the bishop with tempo.',
          'Nc3 is the Møller, offering e4; Bd2 is safe.'],
      },
    },
    'giuoco-pianissimo': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': [
          'Pianissimo: defends e4 and manoeuvres slowly.',
          '...d6 and ...a6 copy the plan and save the bishop.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6': [
          'Holds e5 and frees the c8 bishop.',
          'White prepares Nbd2-f1-g3.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O': [
          'King safe before manoeuvring.',
          '...h6 stops Bg5.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O': [
          'Full symmetry; the fight is over d4 or ...d5.',
          'A prepared ...d5 solves Black\'s problems.'],
      },
    },
    'two-knights-defense': {
      why: 'Hits the undefended e4 pawn: White must spend a move or enter sharp Ng5 lines.',
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6': [
          'Two Knights: counterattacks e4.',
          'Ng5 attacks f7; d3 is quiet.'],
      },
      plan: [
        ['The answer to Ng5', 'If the knight goes after f7, ...d5 blocks the c4 bishop and opens the game.'],
        ['The quiet option', '...Be7 controls g5 and prepares castling, avoiding sharp lines.'],
      ],
    },
    'italian-giuoco-pianissimo': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3': [
          'Defends e4 and avoids complications.',
          '...Bc5 or ...Be7 finishes development.'],
      },
      plan: [
        ['Prepare d4 slowly', 'd3 secures e4; c3 takes d4 away and gives the bishop a retreat.'],
        ['The knight tour', 'Castle, rook to e1 and the queen\'s knight travels to g3, eyeing f5 near the king.'],
      ],
    },
    'two-knights-traxler-counterattack': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5': [
          'Hits f7 with knight and bishop.',
          '...d5 blocks the bishop, then ...Na5 trades it.'],
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5': [
          'Traxler: ignores f7 and counterattacks f2.',
          'Bxf7+ is safer than Nxf7.'],
      },
      plan: [
        ['Ignore the threat', 'If Nxf7, ...Bxf2+ drags the white king out.'],
        ['The knights join', '...Nxe4+ keeps attacking. It is sharp: accurate play keeps White fine.'],
      ],
    },
    'two-knights-knight-attack-ng5': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': [
          'Shuts the bishop\'s diagonal to f7.',
          'exd5 is the only way to keep the idea.'],
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': [
          'Wins a pawn and attacks the c6 knight.',
          '...Na5 is correct; ...Nxd5 allows the Fried Liver.'],
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5': [
          'Regains the pawn but permits the sacrifice on f7.',
          'd4 is strong; Nxf7 is the Fegatello.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': 'Blocks the bishop’s path to f7 with a pawn and frees the c8 bishop.',
      },
      plan: [
        ['The fork on f7', 'The g5 knight and c4 bishop look at f7 and d5. Nxf7 would hit queen and rook at once.'],
        ['Sacrifice to drag the king out', 'Nxf7 forces the king to take and leave its shelter.'],
        ['Qf3+: double attack', 'The queen checks along the f-file and adds an attacker on the d5 knight.'],
        ['Third attacker', 'The king must go to e6 to defend d5. Nc3 hits the pinned piece again.'],
      ],
    },
    'two-knights-fried-liver-attack': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7': [
          'Fegatello: sacrifices to pull the king into the centre.',
          'After Qf3+, guard d5 with ...Ke6 and ...Ncb4.'],
      },
      plan: [
        ['Queen to f3 with check', 'After ...Kxf7, Qf3+ forces the king to e6 to save the d5 knight.'],
        ['Pile up on d5', 'Nc3 attacks the pinned piece. The exposed king is the compensation for the piece.'],
      ],
    },
    'two-knights-defense-na5': {
      why: 'Hits the bishop, the main attacker of f7, and avoids the sacrifice that follows ...Nxd5. It costs a pawn but gains time.',
    },
    'blackburne-shilling-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nd4': [
          'Blackburne Shilling: bait for Nxe5.',
          'Leave e5 alone: Nxd4 or O-O leaves White better.'],
      },
      plan: [
        ['The bait', 'If Nxe5??, ...Qg5 hits the knight and g2 at once.'],
        ['Collect the rook', 'The queen enters on g2 and wins material. If White simply takes on d4, there is no trap.'],
      ],
    },
    'italian-rousseau-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 f5': [
          'Rousseau: strikes e4 early, weakening the king.',
          'd4 opens the centre against the king.'],
      },
    },
    'hungarian-defense': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Be7': [
          'Hungarian: a quiet defence that avoids Ng5 and tactics.',
          'd4 uses the passivity to take space.'],
      },
      plan: [
        ['Develop safely', 'With the bishop on e7, Ng5 is impossible and ...Nf6 calmly hits e4.'],
        ['A solid setup', 'Castle and ...d6: a bit cramped but without weaknesses.'],
      ],
    },
    'ruy-lopez-spanish-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5': [
          'Ruy Lopez: pressures the knight that holds e5.',
          '...a6 questions the bishop; ...Nf6 counterattacks e4.'],
      },
      plan: [
        ['Pressure the defender', 'The bishop attacks the c6 knight, which defends e5. The threat is indirect: remove the defender, then win the pawn.'],
        ['King safe, e4 covered', 'Castling and Re1 defend e4 and free f1 for the knight manoeuvre.'],
        ['Keep the bishop', 'Chased by ...a6 and ...b5, the bishop retreats via a4 and b3. After c3 it can go to c2 to back e4.'],
        ['Take the centre', 'With c3 in place, d4 hits e5 with a pawn ready to recapture.'],
        ['Knight to f5', 'The queen knight goes d2–f1–g3–f5 and starts hitting the castled king.'],
      ],
    },
    'ruy-lopez-morphy-defense': {
      why: 'Asks the bishop its intentions: trading drops the pressure, retreating lets you gain space with ...b5.',
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6': [
          'Morphy: asks the bishop to trade or retreat.',
          'Ba4 keeps the tension; Bxc6 trades.'],
      },
      plan: [
        ['Chase the bishop', '...a6 asks the question; ...b5 gains space when it suits.'],
        ['Develop and castle', '...Nf6 hits e4, ...Be7 shields the e-file and the king leaves the centre.'],
      ],
    },
    'ruy-lopez-exchange-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6': [
          'Exchange: doubles the pawns for a better endgame.',
          '...dxc6 activates the pieces.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6': [
          'Recaptures, freeing queen and bishop and keeping the bishop pair.',
          'O-O and d4: trading queens suits White.'],
      },
      plan: [
        ['Use the bishop pair', 'The doubled pawns hurt in endgames, but two bishops compensate in the middlegame.'],
        ['Reinforce e5', '...f6 supports the pawn and lets the knight go via e7.'],
      ],
    },
    'ruy-lopez-marshall-attack': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4': [
          'Retreats without letting go of the knight.',
          'A timely ...b5 breaks the pin.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6': [
          'Develops while attacking e4.',
          'O-O lets e4 be taken with compensation.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O': [
          'King safe; Re1 will defend e4.',
          '...Be7 closes the e-file; ...Nxe4 is the Open line.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7': [
          'Develops, shields the king on the e-file and prepares castling.',
          'Re1 guards e4 and renews the threat to e5.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1': [
          'Defends e4, so Bxc6 now really threatens e5.',
          '...b5 drives the bishop off before e5 falls.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5': [
          'Kicks the bishop and saves e5.',
          'Bb3 now aims at f7.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3': [
          'The bishop takes the f7 diagonal.',
          '...Na5 trades off the Spanish bishop.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O': [
          'Castles before choosing between ...d6 and ...d5.',
          'c3 prepares d4; h3 or a4 avoid the Marshall.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3': [
          'Prepares d4 and gives the bishop c2.',
          '...d5 is the Marshall.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5': [
          'Marshall: a pawn for a strong king attack.',
          'Take with exd5 and defend with d4, or sidestep with d4.'],
      },
      plan: [
        ['Give up the pawn', 'After exd5 Nxd5 Black gives a pawn for lines and initiative.'],
        ['Everything at the king', '...c6, ...Bd6 and ...Qh4 build the attack on h2.'],
      ],
    },
    'ruy-lopez-closed-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6': [
          'Closed: holds e5 firmly.',
          'c3 and d4 build the centre.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3': [
          'Prepares d4.',
          '...Na5 and ...c5 counter on the queenside.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O': [
          'Completes development.',
          'h3 stops the ...Bg4 pin before d4.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3': [
          'Prevents ...Bg4 so d4 comes in peace.',
          '...Na5 or ...Nb8-d7 regroups for ...c5.'],
      },
      plan: [
        ['Keep the bishop', 'h3 stops ...Bg4; on c2 the bishop guards e4 and aims at the king again.'],
        ['Centre and knight to g3', 'd4 takes the centre and the knight heads d2–f1–g3 towards f5.'],
      ],
    },
    'ruy-lopez-schliemann-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 f5': [
          'Schliemann: strikes e4 at once, very sharp.',
          'Nc3 or d3 keep the edge without risk.'],
      },
    },
    'ruy-lopez-birds-defense': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 Nd4': [
          'Bird\'s: swaps off the knight and challenges the bishop.',
          'Nxd4 exd4 and castling leave d4 as a target.'],
      },
    },
    'ruy-lopez-berlin-defense': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 Nf6': [
          'Berlin: counterattacks e4 instead of defending e5.',
          'O-O offers e4; d3 avoids the Berlin endgame.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O': [
          'Castles, readying Re1 and leaving e4 as bait.',
          '...Nxe4 accepts; ...Bc5 develops actively.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4': [
          'Takes the pawn, meaning to give it back for solidity.',
          'd4 opens the centre before Black castles.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4': [
          'Attacks e5 and opens lines at the uncastled king.',
          '...Nd6 hits the bishop.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6': [
          'The knight retreats, hitting the b5 bishop.',
          'Bxc6 dxc6 dxe5 heads to the Berlin endgame.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6': [
          'Trades to damage Black\'s pawns.',
          '...dxc6 frees the c8 bishop.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6': [
          'Recaptures, opening lines for bishop and queen.',
          'dxe5 hits the knight.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5': [
          'Gains space and attacks the knight.',
          '...Nf5 is the square; after Qxd8+ the black king centralises.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5': [
          'The knight takes a fine square; Black trusts the bishop pair.',
          'Qxd8+ removes castling; use the kingside majority.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Bb5 Nf6': 'Instead of defending e5, hits e4 and hands the problem back.',
      },
    },
    'scotch-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 d4': [
          'Scotch: opens the centre at once.',
          '...exd4 is practically forced.'],
      },
      plan: [
        ['Open the centre now', 'd4 forces the exchange instead of preparing slowly. White gets space and free pieces.'],
        ['Support the centre', 'Nc3 guards e4 and Be3 reinforces the d4 knight.'],
        ['Castle long', 'Qd2 and O-O-O put a rook on the d-file and free the kingside pawns to advance.'],
      ],
    },
    'scotch-game': {
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4': [
          'Removes the d-pawn rather than losing e5.',
          'Nxd4 regains; Bc4 or c3 are gambits.'],
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4': [
          'Regains the pawn with a central knight.',
          '...Nf6 or ...Bc5 pressure the centre at once.'],
      },
      plan: [
        ['Develop in the open centre', 'The d4 knight is strong; Nc3 guards e4 and eyes d5.'],
        ['Castle long', 'Be3, Qd2 and long castling put a rook straight on the d-file.'],
      ],
    },
    'scotch-game-schmidt-variation': {
      why: 'Develops while hitting e4, so White must respond.',
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6': [
          'Schmidt: attacks e4.',
          'Nxc6 bxc6 e5 gains space.'],
      },
    },
    'scotch-game-classical-variation': {
      why: 'Hits the centralised d4 knight and forces White to defend it.',
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5': [
          'Classical: attacks the d4 knight.',
          'Be3 defends, or Nxc6 trades.'],
      },
    },
    'scotch-game-steinitz-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4': [
          'Steinitz: the queen hits e4 early, grabbing a pawn at some risk.',
          'Nc3 and Nb5 use the queen as a target.'],
      },
    },
    'scotch-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Bc4': [
          'Scotch Gambit: develops instead of recapturing, aiming at f7.',
          '...Nf6 hits e4 and returns the pawn peacefully.'],
      },
      plan: [
        ['c3 opens the centre', 'Offers the pawn to open lines; the c4 bishop already aims at f7.'],
        ['Kick the knight', 'e5 advances and attacks the f6 knight.'],
        ['Bb5 instead of retreating', '...d5 attacks the bishop, which steps away pinning the c6 knight.'],
        ['Win the pawn back', 'cxd4 regains the pawn and hits the bishop: a strong centre and equal development.'],
      ],
    },
    'three-knights-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3': [
          'Three Knights: guards e4 without committing the bishop.',
          '...Nf6 makes it Four Knights; ...Bb4 presses.'],
      },
      plan: [
        ['Press the defender', 'Bb5 attacks the defender of e5, as in the Ruy Lopez.'],
        ['Open the centre', 'd4 turns it into a Scotch with the knights already out.'],
      ],
    },
    'four-knights-game': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6': [
          'Four Knights: develops and hits e4.',
          'Bb5 Spanish style or d4 Scotch style.'],
      },
      plan: [
        ['Pressure the defender', 'Bb5 hits the knight guarding e5.'],
        ['Prepare', 'King safe and e4 supported.'],
        ['Pin the other knight', 'Bg5 ties the f6 knight to the queen.'],
        ['Pile on the pin', 'Nd5 is a second attacker on f6 and can wreck the king pawns.'],
      ],
    },
    'four-knights-game-halloween-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5': [
          'Halloween Gambit: a knight for a pawn centre.',
          'Accept, retreat the knights and give back if needed.'],
      },
    },
    'halloween-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5': [
          'Keeps the piece.',
          'd4 kicks the knight.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4': [
          'Gains the centre with tempo.',
          '...Ng6 or ...Nc6, then ...d5, holds the attack.'],
      },
      plan: [
        ['Chase the knights', 'The d and e pawns advance with tempo on the black knights.'],
        ['The pawn roller', 'f4 makes three pawns. You are a piece down: if Black gives back at the right time, Black is better.'],
      ],
    },
    'four-knights-spanish-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5': [
          'Presses the defender of e5.',
          '...Nd4 (Rubinstein) challenges the bishop.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4': [
          'Mirrors the pressure on c3, the e4 defender.',
          'O-O and d3 keep everything covered.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O': [
          'King safe.',
          'In the symmetry, whoever breaks first leads.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O': [
          'Completes the mirror.',
          'd3 and Bg5 break the mirror with a pin.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3': [
          'Defends e4 and frees the c1 bishop.',
          '...Bxc3 doubles the pawns before Bg5.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6': [
          'Holds e5 and frees the bishop.',
          'Bg5 pins and threatens Nd5.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5': [
          'Pins the knight and prepares Nd5.',
          '...Bxc3 removes the knight before it reaches d5.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3': [
          'Eliminates the knight headed for d5.',
          'bxc3 reinforces d4.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3': [
          'Doubled pawns, but control of d4.',
          '...Qe7 and ...Nd8-e6 (Metger) undo the pin.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7': [
          'Clears d8 so the knight reaches e6 and evicts the bishop.',
          'Re1 and d4 use the stronger centre.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5': 'Pressures the knight defending e5 without opening lines for Black.',
      },
    },
    'four-knights-game-d4': {
      why: 'Breaks in the centre before Black can keep mirroring.',
    },
    'ponziani-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 c3': [
          'Ponziani: prepares d4 but takes c3 from the knight.',
          '...d5 or ...Nf6 hit e4 at once.'],
      },
      plan: [
        ['c3 prepares d4', 'The idea is two central pawns. The price is that the queen\'s knight loses c3.'],
        ['Pin the defender', 'Qa4 pins the c6 knight once the d-pawn moves.'],
      ],
    },
    'konstantinopolsky-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 g3': [
          'A quiet fianchetto for the g2 bishop.',
          '...d5 opens the centre before Bg2.'],
      },
    },
    'petrovs-russian-defense': {
      moves: {
        'e4 e5 Nf3 Nf6': [
          'Petrov: answers by attacking e4 rather than defending e5.',
          'Nxe5 is the main line; then centralise.'],
      },
      plan: [
        ['Counterattack', 'Instead of defending e5, Black attacks e4.'],
        ['Chase first, then take', 'Play ...d6 before ...Nxe4. Taking at once allows Qe2, pinning on the e-file.'],
        ['Support the knight, eye h2', '...d5 secures the knight and the bishop points at the castled king.'],
        ['Rook on the open file', 'The rook backs the knight and presses the e-file.'],
      ],
    },
    'stafford-gambit': {
      moves: {
        'e4 e5 Nf3 Nf6 Nxe5': [
          'Takes the pawn.',
          '...d6 first; ...Nxe4 immediately runs into Qe2.'],
        'e4 e5 Nf3 Nf6 Nxe5 Nc6': [
          'Stafford: a pawn for open lines and traps.',
          'After Nxc6 dxc6, play d3 and Be2 calmly.'],
      },
      replies: {
        'e4 e5 Nf3 Nf6 Nxe5': 'Wins the pawn for a moment; Black must chase the knight before regaining it.',
      },
      plan: [
        ['Recapture and open lines', '...dxc6 frees the queen and the c8 bishop for a pawn.'],
        ['Bishop to c5', 'Aims at f2, the weak spot before castling.'],
        ['The bait', 'If Bg5??, ...Nxe4! leaves the queen hanging.'],
        ['Check on f2', 'After Bxd8?? comes Bxf2+ and the king is forced to e2.'],
        ['Mate', '...Bg4 is mate. With Be2 instead of Bg5 there is no trap and Black is a pawn down.'],
      ],
    },
    'cochrane-gambit': {
      moves: {
        'e4 e5 Nf3 Nf6 Nxe5 d6': [
          'Chases the knight before regaining the pawn.',
          'Nf3 is solid; the Nxf7 sacrifice (Cochrane) is a gamble.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7': [
          'Cochrane: a knight for two pawns and an exposed king.',
          'Take and develop fast with ...Be7 and ...Re8.'],
      },
      plan: [
        ['A piece for two pawns and the king', 'After ...Kxf7, d4 takes the centre while the black king cannot castle.'],
        ['Attack the king', 'Nc3 and Bc4+ keep the pressure. With accurate defence the piece is worth more.'],
      ],
    },
    'petrovs-defense-main-line': {
      moves: {
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3': [
          'The knight returns to its good square.',
          '...Nxe4 regains the pawn equally.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4': [
          'Regains the pawn with a central knight.',
          'd4 and Bd3 challenge the advanced knight.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4': [
          'Takes the centre and controls e5.',
          '...d5 supports the knight.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5': [
          'Supports the e4 knight.',
          'Bd3 and c4 attack both supports.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3': [
          'Questions the central knight.',
          '...Nc6 keeps the knight active.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7': [
          'Prepares castling.',
          'O-O and c4 hit d5.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O': [
          'King safe before the c4 break.',
          '...Nc6 presses d4.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6': [
          'Develops and presses d4.',
          'c4 and Re1 undermine the e4 knight.'],
      },
    },
    'petrovs-russian-defense-d4': {
      why: 'Opens the centre before Black has castled.',
    },
    'philidor-defense': {
      moves: {
        'e4 e5 Nf3 d6': [
          'Philidor: defends e5 with a pawn, solid and passive.',
          'd4 takes space immediately.'],
      },
      plan: [
        ['Hold e5 with a pawn', 'Black defends e5 without exposing pieces.'],
        ['Keep the centre', 'Nbd7 adds a second defender to e5 and Nf6 hits e4.'],
        ['Castle first', 'f7 is the weak spot; get the king out of the centre early.'],
        ['Deny squares', 'c6 takes d5 and b5 away from White.'],
      ],
    },
    'philidor-hanham-variation': {
      moves: {
        'e4 e5 Nf3 d6 d4': [
          'Hits e5, exploiting the passivity.',
          '...Nf6 counterattacks e4.'],
        'e4 e5 Nf3 d6 d4 Nf6': [
          'Attacks e4 without ceding the centre.',
          'Nc3 defends and keeps the tension.'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3': [
          'Defends e4.',
          '...Nbd7 holds e5 (Hanham).'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7': [
          'Hanham: reinforces e5 so it need not trade.',
          'Bc4 eyes f7 and exploits the cramped space.'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4': [
          'The bishop aims at f7, guarded only by the king.',
          '...Be7 is needed: early ...h6 or ...c6 allows tricks on f7.'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7': [
          'Shields the king and prepares castling.',
          'O-O, a4 and Qe2 keep space and pressure.'],
      },
      replies: {
        'e4 e5 Nf3 d6 d4': 'Attacks e5 twice and forces Black to trade or get cramped.',
      },
    },
    'elephant-gambit': {
      moves: {
        'e4 e5 Nf3 d5': [
          'Elephant Gambit: counterattacks e4, ignoring e5.',
          'exd5 leaves Black with unclear compensation.'],
      },
      plan: [
        ['Bishop backs the centre', 'If exd5, ...e4 or ...Bd6 keep the initiative instead of recapturing.'],
        ['Calm recovery', '...Nf6 eyes d5. Objectively White is better.'],
      ],
    },
    'latvian-gambit': {
      moves: {
        'e4 e5 Nf3 f5': [
          'Latvian Gambit: a risky counterattack that weakens the king.',
          'Nxe5 or Bc4 punish the open diagonal.'],
      },
      plan: [
        ['Counter at once', '...f5 attacks e4; the pieces come out to support it.'],
        ['Recover with the queen', 'After Nxe5, ...Qf6 is the queen\'s square. It is risky: the king is loose.'],
      ],
    },
    'kings-gambit': {
      moves: {
        'e4 e5 f4': [
          'King\'s Gambit: the f-pawn to lure e5 away and open the file.',
          'Accept, decline with ...Bc5 or counter with ...d5.'],
      },
      plan: [
        ['Offer the f-pawn', 'The idea is to lure the e5 pawn out of the centre to play d4, and open the f-file against f7.'],
        ['Stop the check, take the centre', 'Nf3 stops ...Qh4+ and d4 occupies the centre.'],
        ['Win it back, attack f7', 'Bxf4 regains the pawn; Bc4, castling and the f1 rook aim at f7.'],
      ],
    },
    'kings-gambit-classical-defense': {
      moves: {
        'e4 e5 f4 Bc5': [
          'Declines and uses the diagonal that stops White castling.',
          'Nf3 and c3 with d4 evict the bishop; taking e5 allows ...Qh4+.'],
      },
    },
    'kings-gambit-accepted': {
      moves: {
        'e4 e5 f4 exf4': [
          'Takes the pawn.',
          'Nf3 stops ...Qh4+.'],
        'e4 e5 f4 exf4 Nf3': [
          'Stops ...Qh4+ and develops.',
          '...g5 defends the f4 pawn.'],
      },
      replies: {
        'e4 e5 f4 exf4': 'Takes the pawn and opens the way for ...Qh4, exploiting the king without its f-pawn.',
      },
      plan: [
        ['Centre and regain f4', 'd4 takes the centre and the bishop collects the f4 pawn.'],
      ],
    },
    'kings-gambit-kieseritzky-gambit': {
      moves: {
        'e4 e5 f4 exf4 Nf3 g5': [
          'Holds the gambit pawn and threatens ...g4.',
          'h4 undermines the chain at once.'],
        'e4 e5 f4 exf4 Nf3 g5 h4': [
          'Kieseritzky: attacks the pawn chain before it rolls.',
          '...g4, met by a central Ne5.'],
      },
      plan: [
        ['Knight to e5', 'h4 breaks the chain; after ...g4 the knight jumps to e5, eyeing g4 and f7.'],
        ['Win back f4', 'd4 and Bxf4 regain material with centre and development.'],
      ],
    },
    'kings-gambit-muzio-gambit': {
      moves: {
        'e4 e5 f4 exf4 Nf3 g5 Bc4': [
          'Develops toward f7.',
          '...Bg7 is solid; ...g4 invites complications.'],
        'e4 e5 f4 exf4 Nf3 g5 Bc4 g4': [
          'Kicks the knight.',
          'O-O (Muzio) gives the knight for an f-file attack.'],
        'e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O': [
          'Muzio: gives up the piece and throws everything at f7.',
          'Take and bring the queen to f6 to defend.'],
      },
    },
    'kings-gambit-bishops-gambit': {
      moves: {
        'e4 e5 f4 exf4 Bc4': [
          'Bishop\'s Gambit: aims at f7 and allows the check.',
          '...Nf6 or ...d5 strikes the centre.'],
      },
    },
    'kings-gambit-d5': {
      why: 'Countergambit: hits e4 and opens lines while White’s king is more exposed.',
    },
    'vienna-game': {
      moves: {
        'e4 e5 Nc3': [
          'Vienna: guards e4 and keeps f4 in reserve.',
          '...Nf6 presses e4 and prepares ...d5.'],
      },
      plan: [
        ['Guard e4 first', 'Nc3 protects e4 and leaves the f-pawn free to advance, which Nf3 would block.'],
        ['Hit e5 from the side', 'f4 challenges e5 and, if traded, opens the f-file.'],
        ['Aim at f7', 'Bc4 and Nf3 develop while pointing at the kingside.'],
      ],
    },
    'vienna-classical-variation': {
      moves: {
        'e4 e5 Nc3 Nc6': [
          'Develops and controls d4.',
          'Bc4 eyes f7; f4 attacks e5.'],
        'e4 e5 Nc3 Nc6 Bc4': [
          'Aims at f7 and controls d5.',
          '...Na5 can trade off the bishop later.'],
      },
      replies: {
        'e4 e5 Nc3 Nc6': 'Reinforces e5 before f4 and controls d4.',
      },
    },
    'vienna-mieses-variation': {
      moves: {
        'e4 e5 Nc3 Nf6': [
          'Hits e4 and prepares ...d5.',
          'f4 is the Vienna Gambit.'],
        'e4 e5 Nc3 Nf6 Bc4': [
          'Aims at f7 and d5.',
          '...Nxe4 is a trick: after Nxe4, ...d5 wins the piece back.'],
      },
      replies: {
        'e4 e5 Nc3 Nf6': 'Hits e4 and prepares ...d5, the best answer to f4.',
      },
    },
    'vienna-frankenstein-dracula-variation': {
      moves: {
        'e4 e5 Nc3 Nf6 Bc4 Nxe4': [
          'Gives the knight to regain it with the ...d5 fork.',
          'Qh5 threatens mate first; Nxe4 allows ...d5.'],
      },
    },
    'vienna-vienna-gambit': {
      moves: {
        'e4 e5 Nc3 Nf6 f4': [
          'Vienna Gambit: hits e5 to open the f-file.',
          'Answer in the centre with ...d5, do not take on f4.'],
      },
    },
    'bishops-opening': {
      moves: {
        'e4 e5 Bc4': [
          'The bishop aims at f7, Black\'s weakest point.',
          '...Nf6 hits e4 and keeps the queen out of h5.'],
      },
      plan: [
        ['Keep the knight back', 'Bc4 aims at f7; d3 holds e4 and keeps the f-pawn free.'],
        ['Battery on f7', 'Queen and bishop aim at f7. ...Nf6 stops it easily.'],
      ],
    },
    'scholars-mate': {
      moves: {
        'e4 e5 Bc4 Nc6': [
          'Develops and defends e5.',
          'Qh5 threatens mate but comes out too early.'],
        'e4 e5 Bc4 Nc6 Qh5': [
          'Threatens Qxf7 mate (Scholar\'s Mate).',
          '...g6 chases the queen; then ...Nf6 gains more time.'],
        'e4 e5 Bc4 Nc6 Qh5 Nf6': [
          'Attacks the queen but leaves f7: a fatal mistake.',
          'Qxf7 is mate; ...g6 or ...Qe7 was right.'],
        'e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7': [
          'Mate: the queen backed by the c4 bishop.',
          'The defence was a move earlier: ...g6.'],
      },
    },
    'leonardis-opening': {
      moves: {
        'e4 e5 d3': [
          'A quiet move propping up e4.',
          '...d5 or ...Nf6 takes the initiative.'],
      },
    },
    'bongcloud': {
      moves: {
        'e4 e5 Ke2': [
          'Bongcloud: a joke that forfeits castling and traps the bishop.',
          'Open the centre: the white king is in the way.'],
      },
    },
    'double-bongcloud': {
      moves: {
        'e4 e5 Ke2 Ke7': [
          'Double Bongcloud: repeats the same problem.',
          'd4 opens lines at the black king first.'],
      },
    },
    'wayward-queen-attack': {
      moves: {
        'e4 e5 Qh5': [
          'The queen comes out early, hitting e5 (Wayward Queen).',
          '...Nc6 defends; then ...g6 gains time.'],
      },
      plan: [
        ['Two threats', 'The queen hits e5 and eyes f7. ...Nc6 defends e5.'],
        ['Threaten mate', 'Bc4 threatens Qxf7#. With ...g6 Black chases the queen and gains time.'],
      ],
    },
    'portuguese-opening': {
      moves: {
        'e4 e5 Bb5': [
          'Leonardis: the bishop comes out with nothing to pin yet.',
          '...c6 kicks the bishop with tempo.'],
      },
    },
    'center-game': {
      moves: {
        'e4 e5 d4': [
          'Center Game: opens lines on move two.',
          'Take and then gain time on the queen with ...Nc6.'],
        'e4 e5 d4 exd4': [
          'Removes the central pawn.',
          'Qxd4 exposes the queen; c3 is the Danish Gambit.'],
      },
      plan: [
        ['Tempo on the queen', 'If Qxd4, ...Nc6 hits the queen and develops for free.'],
        ['Fast development', '...Nf6, ...Be7 and castle; then ...d5 or ...Re8 against e4.'],
      ],
    },
    'danish-gambit': {
      moves: {
        'e4 e5 d4 exd4 c3': [
          'Danish Gambit: pawns for open bishops.',
          '...d5 returns material and blunts the bishops.'],
      },
      plan: [
        ['Offer pawns', 'The goal is open diagonals, not material.'],
        ['First bishop', 'Bc4 aims at f7.'],
        ['Both bishops', 'The b2 bishop sweeps all the way to g7.'],
        ['Battery', 'Qb3 adds the second attacker on f7.'],
      ],
    },
    'danish-gambit-d5': {
      why: 'Returns the pawn to free your pieces and take the sting out of the attack.',
    },
    'scotch-gambit-napoleon-variation': {
      moves: {
        'e4 e5 d4 exd4 Nf3': [
          'Regains the pawn by developing, without the queen.',
          '...Nc6 or ...Bb4+ reaches good positions.'],
      },
    },
    'sicilian-defense': {
      moves: {
        'e4 c5': [
          'Sicilian: controls d4 with a wing pawn for an unbalanced game.',
          'Nf3 and d4 open it with a lead in development; c3 prepares d4 keeping a central pawn.'],
      },
      plan: [
        ['Contest d4 from the flank', 'The c-pawn controls d4. If traded for a central pawn, Black keeps an extra centre pawn and the c-file.'],
        ['Open the c-file', 'After d4 cxd4, the pieces can press along the half-open file.'],
        ['Knight to c4', 'From c6 the knight jumps via e5 to c4, backed by the rook.'],
        ['Push the queenside', '...a6, ...b5 and ...b4 chase away the c3 knight that defends e4.'],
        ['Hit e4', 'Nf6 attacks e4 and makes White defend before attacking.'],
      ],
    },
    'sicilian-2-nf3': {
      why: 'Prepares d4 and develops without committing.',
      moves: {
        'e4 c5 Nf3': [
          'Develops and prepares d4.',
          'Each reply handles d4 differently: ...d6, ...Nc6 or ...e6.'],
      },
      plan: [
        ['Prepare d4', 'Nf3 develops and supports d4, opening the position where White is better developed.'],
        ['Develop before deciding', 'Nc3 guards e4 and keeps the central choice open.'],
      ],
    },
    'sicilian-hyperaccelerated-dragon': {
      moves: {
        'e4 c5 Nf3 g6': [
          'Hyperaccelerated Dragon: the fianchetto comes first.',
          'd4 and, after the trade, c4 or Nc3 with a strong centre.'],
      },
    },
    'sicilian-okelly-defense': {
      moves: {
        'e4 c5 Nf3 a6': [
          'O\'Kelly: denies White b5 before anything else.',
          'c3 or c4 exploit that ...a6 develops nothing.'],
      },
    },
    'sicilian-rossolimo-attack': {
      moves: {
        'e4 c5 Nf3 Nc6': [
          'Controls d4 and e5 while developing.',
          'd4 opens the game; Bb5 (Rossolimo) goes after the d4 defender.'],
        'e4 c5 Nf3 Nc6 Bb5': [
          'Rossolimo: threatens to take on c6 and double the pawns without opening up.',
          '...g6, or ...e6 with ...Nge7, recaptures without doubling.'],
      },
      plan: [
        ['Castle quickly', 'No need to open the centre: castle and Re1 support e4.'],
        ['Prepare d4 later', 'c3 allows d4 recapturing with a pawn; Bxc6 may double the pawns first.'],
      ],
    },
    'sicilian-accelerated-dragon': {
      moves: {
        'e4 c5 Nf3 Nc6 d4': [
          'Opens the centre while ahead in development.',
          '...cxd4 trades a wing pawn for a central one.'],
        'e4 c5 Nf3 Nc6 d4 cxd4': [
          'Gets the central pawn majority and the c-file.',
          'Nxd4 recaptures and dominates the centre.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4': [
          'The centralised knight gives White space.',
          '...Nf6 hits e4, forcing Nc3 and preventing c4.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6': [
          'Accelerated Dragon: a fast fianchetto to play ...d5 in one go.',
          'c4 (Maroczy) stops ...d5 for good.'],
      },
      plan: [
        ['Bishop on the diagonal', 'Bg7 presses d4 before ...d6.'],
        ['...d5 in one go', 'Without ...d6 played, Black can break with ...d5 without losing time.'],
      ],
    },
    'sicilian-kalashnikov-variation': {
      moves: {
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5': [
          'Kalashnikov: ejects the knight early and takes space, weakening d5.',
          'Nb5 targets d6 and c4 locks down d5.'],
      },
    },
    'sicilian-sveshnikov': {
      moves: {
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6': [
          'Attacks e4 so White plays Nc3 rather than c4.',
          'Nc3 defends e4 and develops.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3': [
          'Defends e4 and controls d5.',
          '...e5 drives the knight away but concedes d5.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5': [
          'Sveshnikov: kicks the knight for time, accepting the hole on d5.',
          'Ndb5 targets d6; then plant a knight on d5.'],
      },
      plan: [
        ['Support e5', 'The knight goes to b5 and ...d6 holds the pawn. d5 is weak, but Black gets activity.'],
        ['Kick the knight', '...a6 sends the knight to a3 and ...b5 takes space.'],
      ],
    },
    'sicilian-four-knights': {
      moves: {
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e6': [
          'Four Knights: holds d5 and frees the f8 bishop.',
          'Ndb5 exploits d6.'],
      },
    },
    'sicilian-moscow-variation': {
      moves: {
        'e4 c5 Nf3 d6': [
          'Controls e5 and prepares ...Nf6.',
          'd4 is the main line; Bb5+ (Moscow) keeps it simple.'],
        'e4 c5 Nf3 d6 Bb5': [
          'A developing check that trades pieces and avoids theory.',
          '...Bd7 swaps bishops without concessions.'],
      },
    },
    'sicilian-najdorf': {
      moves: {
        'e4 c5 Nf3 d6 d4': [
          'Opens the centre and frees queen and bishop.',
          'Exchange on d4 to keep two central pawns against one.'],
        'e4 c5 Nf3 d6 d4 cxd4': [
          'Swaps the wing pawn for the central one.',
          'Nxd4 keeps the space.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4': [
          'A strong central knight.',
          '...Nf6 hits e4 before c4 comes.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6': [
          'Attacks e4 and forces Nc3.',
          'Nc3 is the natural defence.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3': [
          'Defends e4 and controls d5.',
          'Black\'s choice now names the variation: ...a6, ...g6, ...e6 or ...Nc6.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6': [
          'Najdorf: stops Nb5 and prepares ...e5 and ...b5.',
          'Be3 with f3 and long castling strikes first; watch d5.'],
      },
      plan: [
        ['Control b5', 'a6 keeps White pieces off b5.'],
        ['Gain space', '...e5 kicks the knight.'],
        ['Chase the e4 defender', '...b4 hits c3.'],
        ['Rook against c3', 'The c-file rook threatens Rxc3, a sacrifice that wrecks the queenside.'],
      ],
    },
    'sicilian-najdorf-bg5': {
      why: 'Pins the f6 knight, which guards d5 and presses e4.',
    },
    'sicilian-najdorf-be3': {
      why: 'Supports d4 and prepares Qd2 and long castling.',
    },
    'sicilian-dragon': {
      moves: {
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6': [
          'Dragon: the g7 bishop will rule the long diagonal down to b2.',
          'Be3, Qd2, long castling and h4-h5; trade the g7 bishop with Bh6.'],
      },
      plan: [
        ['The dragon bishop', 'Bg7 rules the long diagonal.'],
        ['Second attacker on d4', 'Nc6 adds pressure.'],
        ['The c-file', 'The rook targets c3.'],
        ['Knight to c4', 'Via e5 to c4, backed by the rook.'],
      ],
    },
    'sicilian-dragon-be3': {
      why: 'Reinforces d4, the g7 bishop’s target, and prepares long-castling attack.',
    },
    'sicilian-dragon-be2': {
      why: 'The calm route: short castling with d4 well defended.',
    },
    'sicilian-scheveningen': {
      moves: {
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6': [
          'Scheveningen: a d6-e6 wall controlling d5 and f5.',
          'g4 (Keres Attack) grabs space before Black castles.'],
      },
      plan: [
        ['The small centre', 'Pawns on d6 and e6 control d5 and e5; the king goes to g8.'],
        ['Queenside play', '...a6, ...Qc7 and ...b5 counterattack along the c-file.'],
      ],
    },
    'sicilian-classical-defense': {
      moves: {
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6': [
          'Classical: natural development with pressure on d4.',
          'Bg5 with Qd2 and long castling hits d6.'],
      },
    },
    'sicilian-taimanov': {
      moves: {
        'e4 c5 Nf3 e6': [
          'Frees the f8 bishop and stays flexible before ...Nc6 or ...a6.',
          'd4 gains space; against c3 Black answers ...d5.'],
        'e4 c5 Nf3 e6 d4': [
          'Opens the centre.',
          'Capture to avoid being cramped.'],
        'e4 c5 Nf3 e6 d4 cxd4': [
          'Trades the wing pawn.',
          'Nxd4 keeps the initiative.'],
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4': [
          'The knight rules the centre.',
          '...Nc6 (Taimanov) or ...a6 (Kan) press without creating weaknesses.'],
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6': [
          'Taimanov: presses d4 and minds the dark squares.',
          'Nb5 targets d6, the line\'s weak spot.'],
      },
      plan: [
        ['Bishop against e4', '...a6, ...b5 and ...Bb7 attack e4 along the diagonal.'],
      ],
    },
    'sicilian-taimanov-main-line': {
      moves: {
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3': [
          'Develops and defends e4.',
          '...Qc7 controls e5 and the c-file.'],
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7': [
          'The queen controls e5, preparing ...a6 and ...Nf6.',
          'Be3, Qd2 and long castling strike before ...b4 arrives.'],
      },
    },
    'sicilian-kan': {
      moves: {
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6': [
          'Kan: denies b5 to knight and bishop and keeps options.',
          'c4 stops ...d5 and takes space; Bd3 aims at the king.'],
      },
      plan: [
        ['Flexibility', '...a6 takes b5 away; ...Qc7 takes the c-file.'],
        ['Expand', '...b5 and ...Bb7 press e4 without committing the knights.'],
      ],
    },
    'sicilian-alapin': {
      why: 'Prepares d4 so a pawn can recapture, keeping two centre pawns.',
      moves: {
        'e4 c5 c3': [
          'Alapin: prepares d4 so a pawn can recapture.',
          '...d5 or ...Nf6 hit e4 while c3 takes the knight\'s square.'],
      },
      plan: [
        ['A supported centre', 'c3 prepares d4 so a pawn recaptures.'],
        ['Two centre pawns', 'd4 and e4 side by side.'],
        ['Develop to attack', 'Bd3 aims at the castled king.'],
      ],
    },
    'sicilian-alapin-d5': {
      why: 'Strikes e4 now: with c3 taking the knight’s square, the queen recaptures safely.',
    },
    'sicilian-alapin-nf6': {
      why: 'Hits e4 and provokes e5, which becomes a target.',
    },
    'closed-sicilian': {
      moves: {
        'e4 c5 Nc3': [
          'Closed Sicilian: supports e4 and keeps the centre shut.',
          '...g6 and ...Bg7 target d4, then ...b5 advances on the queenside.'],
      },
      plan: [
        ['Kingside attack', 'd3 holds the centre and f4 gains space to attack.'],
      ],
    },
    'closed-sicilian-classical-variation': {
      moves: {
        'e4 c5 Nc3 Nc6': [
          'Controls d4 and e5.',
          'f4 prepares a king attack; g3 plays positionally.'],
        'e4 c5 Nc3 Nc6 g3': [
          'A fianchetto to back e4 and press d5.',
          '...g6, ...Bg7 and ...Rb8 with ...b5 attack the queenside.'],
      },
    },
    'closed-sicilian-grand-prix-attack': {
      moves: {
        'e4 c5 Nc3 d6': [
          'Controls e5 and frees the c8 bishop.',
          'f4 is the Grand Prix, attacking the king directly.'],
        'e4 c5 Nc3 d6 f4': [
          'Takes kingside space and prepares f5.',
          '...g6 and ...e6 stop f5; ...d5 counterattacks.'],
      },
    },
    'sicilian-grand-prix-attack': {
      moves: {
        'e4 c5 f4': [
          'Direct Grand Prix: kingside space.',
          '...d5 exploits the missing knight on c3.'],
      },
      plan: [
        ['Pieces for the attack', 'With f4 in, Nf3 and Bc4 aim at f7.'],
        ['Break with f5', 'f5 opens the f-file. Watch for ...d5 in the centre.'],
      ],
    },
    'sicilian-bowdler-attack': {
      moves: {
        'e4 c5 Bc4': [
          'The bishop eyes f7 but runs into ...e6 (Bowdler).',
          '...e6 and ...d5 gain time on the bishop.'],
      },
    },
    'smith-morra-gambit': {
      moves: {
        'e4 c5 d4': [
          'Smith-Morra: offers a pawn for quick development.',
          'Take it; Black is fine with careful development.'],
        'e4 c5 d4 cxd4': [
          'Accepts the pawn.',
          'c3 opens the c- and d-files for the rooks.'],
        'e4 c5 d4 cxd4 c3': [
          'Opens lines in return for the pawn.',
          'Take with ...dxc3 and ...e6, or return it with ...d3 to kill the initiative.'],
      },
      plan: [
        ['A pawn for time', 'White gives a pawn and opens the c- and d-files.'],
        ['Active pieces', 'Bc4 aims at f7.'],
        ['Rook against the queen', 'The d1 rook presses the file where the black queen sits.'],
        ['Break through', 'e5 opens lines at the right moment.'],
      ],
    },
    'smith-morra-gambit-dxc3': {
      why: 'Takes the pawn; watch out for f7 and the d-file.',
    },
    'smith-morra-gambit-nf6': {
      why: 'Declines and hits e4, steering into calmer positions.',
    },
    'french-defense': {
      moves: {
        'e4 e6': [
          'French: prepares ...d5 with firm support, shutting in the c8 bishop.',
          'd4 takes the whole centre.'],
      },
      plan: [
        ['Preparing ...d5', '...e6 supports ...d5: Black hits e4 next move, at the price of shutting in the c8 bishop.'],
      ],
    },
    'french-defense-main-line': {
      moves: {
        'e4 e6 d4': [
          'Builds the centre.',
          '...d5 hits e4.'],
        'e4 e6 d4 d5': [
          'Challenges e4.',
          'Nc3, Nd2, e5 or exd5: each shapes a different structure.'],
      },
      plan: [
        ['Hit e4', '...d5 challenges e4 with e6 behind it. White must trade, defend or push.'],
        ['Attack the base: d4', 'If e4–e5, the white chain rests on d4. Hit it there with ...c5.'],
        ['Pile up on d4', 'Nc6 and Qb6 add pressure; the queen also eyes b2.'],
        ['King knight to f5', 'Via e7 to f5, one more attacker on d4.'],
        ['The bad bishop', 'The c8 bishop is stuck behind e6. With ...b6 and ...Ba6 you trade it for White\'s good bishop.'],
      ],
    },
    'french-defense-advance-variation': {
      why: 'Gains space and locks the c8 bishop behind e6.',
      moves: {
        'e4 e6 d4 d5 e5': [
          'Advance: fixes the d4-e5 chain for space.',
          '...c5, ...Nc6 and ...Qb6 pile onto d4, the base.'],
      },
      plan: [
        ['Hold the base', 'Black hits d4 with ...c5; c3 supports the pawn chain.'],
        ['One more defender', 'Nf3 protects d4 and e5, the two pawns that cramp Black.'],
        ['Bishop for the attack', 'On d3 the bishop points at h7, where the black king usually castles.'],
      ],
    },
    'french-defense-tarrasch': {
      why: 'Defends e4 while avoiding the ...Bb4 pin, since c3 stays free.',
      moves: {
        'e4 e6 d4 d5 Nd2': [
          'Tarrasch: defends e4 without allowing the pin.',
          '...c5 exploits the lack of pressure on d5.'],
      },
      plan: [
        ['No pin to worry about', 'Nd2 avoids ...Bb4 and keeps c3 free to support d4.'],
        ['Hold d4', 'c3 recaptures on d4 if Black plays ...c5.'],
      ],
    },
    'french-defense-tarrasch-advance-variation': {
      moves: {
        'e4 e6 d4 d5 Nd2 Nf6': [
          'Attacks e4.',
          'e5 pushes the knight to d7.'],
        'e4 e6 d4 d5 Nd2 Nf6 e5': [
          'Gains space.',
          '...Nfd7, ...c5 and ...f6 take the chain apart.'],
      },
    },
    'french-defense-winawer': {
      moves: {
        'e4 e6 d4 d5 Nc3': [
          'Defends e4 with active development.',
          '...Bb4 pins; ...Nf6 presses.'],
        'e4 e6 d4 d5 Nc3 Bb4': [
          'Winawer: pins the e4 defender.',
          'e5 closes, then a3 forces the trade on c3.'],
      },
      replies: {
        'e4 e6 d4 d5 Nc3': 'Defends e4 while developing and keeps the tension.',
      },
      plan: [
        ['Pin plus ...c5', 'The bishop pins c3, e4\'s defender, and ...c5 attacks d4.'],
        ['Add to c3', '...Ne7 and ...Qa5 pile on the pinned knight.'],
      ],
    },
    'french-defense-winawer-advance-variation': {
      moves: {
        'e4 e6 d4 d5 Nc3 Bb4 e5': [
          'Takes space for a kingside attack.',
          '...c5 attacks the base of the chain.'],
      },
    },
    'french-defense-classical': {
      moves: {
        'e4 e6 d4 d5 Nc3 Nf6': [
          'Classical: the knight attacks e4.',
          'Bg5 pins; e5 kicks.'],
      },
      plan: [
        ['After e5, strike', 'If White advances, the knight retreats and ...c5 hits d4.'],
        ['More pressure', '...Nc6 attacks d4 and the e7 bishop breaks the pin.'],
      ],
    },
    'french-defense-exchange-variation': {
      moves: {
        'e4 e6 d4 d5 exd5': [
          'Exchange: a symmetrical open position.',
          '...exd5 finally frees the bishop.'],
        'e4 e6 d4 d5 exd5 exd5': [
          'Recaptures, freeing the c8 bishop.',
          'c4 unbalances by pressing d5.'],
      },
      plan: [
        ['Develop freely', 'With no chain, the c8 bishop is free; ...Bd6 aims at h2.'],
        ['Active pieces', '...Bf5 and ...Nc6 fight for e4 and d4.'],
      ],
    },
    'french-defense-exchange-variation-with-c4': {
      moves: {
        'e4 e6 d4 d5 exd5 exd5 c4': [
          'Hits d5 to avoid symmetry.',
          '...Bb4+ and ...Nf6 develop with tempo.'],
      },
    },
    'caro-kann-defense': {
      moves: {
        'e4 c6': [
          'Caro-Kann: prepares ...d5 without shutting in the c8 bishop.',
          'd4 takes the whole centre before ...d5.'],
      },
      plan: [
        ['Preparing ...d5', 'c6 lets a pawn recapture on d5 and the c8 bishop stays free.'],
      ],
    },
    'caro-kann-defense-hillbilly-attack': {
      moves: {
        'e4 c6 Bc4': [
          'The bishop eyes f7, but ...d5 gains time (Hillbilly).',
          '...d5 blocks the diagonal with tempo.'],
      },
    },
    'caro-kann-defense-main-line': {
      moves: {
        'e4 c6 d4': [
          'Occupies the centre with two pawns.',
          '...d5 is the point of ...c6: hit e4.'],
        'e4 c6 d4 d5': [
          'Attacks e4 with the c-pawn\'s support.',
          'e5 takes space; exd5 simplifies; Nc3 keeps the tension.'],
      },
      plan: [
        ['d5 backed by c6', 'Like the French it hits e4, but without locking in the c8 bishop.'],
        ['Bishop out first', 'Once e5 closes the centre, get the bishop to f5 before playing ...e6.'],
        ['Consolidate, then break', '...e6 holds the structure and ...c5 hits d4, the base of e5.'],
        ['Second attacker on d4', 'The c6 square is now free for the knight.'],
      ],
    },
    'caro-kann-advance-variation': {
      moves: {
        'e4 c6 d4 d5 e5': [
          'Advance: gains space and denies the g8 knight f6.',
          '...Bf5 frees the bishop, then ...e6 and ...c5 hit the base.'],
        'e4 c6 d4 d5 e5 Bf5': [
          'The bishop gets out before ...e6: the big edge over the French.',
          'h4, or Nc3 with g4, chases the bishop.'],
      },
      replies: {
        'e4 c6 d4 d5 e5': 'Gains space before Black can ease the position.',
      },
      plan: [
        ['...e6 after the bishop', 'With the bishop already out, ...e6 builds the chain without shutting anything in.'],
        ['Hit the base', '...c5 strikes d4, the pawn that supports e5.'],
        ['Add pressure', 'The c6 knight attacks d4 too; White has to keep defenders there.'],
      ],
    },
    'caro-kann-exchange-variation': {
      moves: {
        'e4 c6 d4 d5 exd5': [
          'Exchanges to play an open position.',
          '...cxd5 keeps a central pawn.'],
        'e4 c6 d4 d5 exd5 cxd5': [
          'Recaptures, opening the c-file.',
          'c4 (Panov) presses d5; Bd3 plays quietly.'],
      },
      plan: [
        ['Develop', 'Symmetrical structure: ...Nc6 eyes d4.'],
        ['Pin, then e6', '...Bg4 comes out before ...e6, staying active.'],
      ],
    },
    'caro-kann-panov-botvinnik-attack': {
      moves: {
        'e4 c6 d4 d5 exd5 cxd5 c4': [
          'Panov Attack: challenges d5, accepting an isolated d-pawn for activity.',
          '...Nf6 and ...e6; then blockade d5 and attack the isolani.'],
      },
      plan: [
        ['Press d5', 'Nc3 joins c4 against d5.'],
        ['Play the isolated pawn', 'An isolated d-pawn gives the pieces room: bishop at h7 and castle.'],
      ],
    },
    'caro-kann-classical': {
      moves: {
        'e4 c6 d4 d5 Nc3': [
          'Defends e4 while developing.',
          '...dxe4 gives up the centre to free the bishop.'],
        'e4 c6 d4 d5 Nc3 dxe4': [
          'Trades in the centre before developing the bishop.',
          'Nxe4 centralises the knight.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4': [
          'An active central knight.',
          '...Bf5 attacks the knight while developing.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5': [
          'Classical: the bishop gets out before ...e6, hitting the knight.',
          'Ng3 turns the attack back on the bishop.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3': [
          'Retreats while attacking the bishop.',
          '...Bg6 keeps the bishop active.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6': [
          'The bishop stays on the diagonal, controlling e4.',
          'h4 threatens h5, trapping the bishop.'],
      },
      replies: {
        'e4 c6 d4 d5 Nc3': 'Defends e4 with development and welcomes the trade on good terms.',
      },
      plan: [
        ['Prepare ...Ngf6', '...Nd7 allows recapturing on f6 without doubled pawns.'],
        ['Close the structure', 'With the bishop already out, ...e6 is safe.'],
      ],
    },
    'caro-kann-classical-attack': {
      moves: {
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4': [
          'Advances to gain space and force ...h6.',
          '...h6 gives the bishop a home on h7.'],
      },
    },
    'caro-kann-alien-gambit': {
      moves: {
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6': [
          'Challenges the knight, accepting doubled pawns if traded.',
          'Nxf6+ damages the structure; Ng5 is the aggressive bet.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5': [
          'Alien Gambit: baits ...h6 to sacrifice on f7.',
          'Skip ...h6: play ...e6 or ...Bg4 and kick later.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6': [
          'Kicks the knight too early, allowing the sacrifice.',
          'Nxf7 drags the king out; ...e6 a move earlier prevented it.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': [
          'Sacrifices the knight to expose the black king.',
          'Accept and give material back calmly: ...Kxf7, ...e6 and develop.'],
      },
      plan: [
        ['Bc4+: no rest for the king', 'Black takes with ...Kxf7, which is correct. Bc4+ checks along the diagonal and forces a choice of how to cover f7.'],
        ['Develop with tempo', '...e6 blocks the diagonal. Nf3 joins in and eyes e5, from where the knight bothers the king again.'],
        ['Pressure on e6', 'Castle and Qe2: the queen aims at e6, the pawn that keeps the c4 bishop out. The compensation is a black king that cannot castle.'],
        ['Honestly: it is a bluff', 'Ne5 keeps attacking, but it is a piece for a pawn. If Black defends calmly, Black is better; the gambit lives on mistakes.'],
      ],
    },
    'caro-kann-alien-gambit-nd2-variation': {
      moves: {
        'e4 c6 d4 d5 Nd2': [
          'Defends e4 without blocking the c-pawn.',
          '...dxe4 returns to the main line; ...g6 hits d4 from the diagonal.'],
        'e4 c6 d4 d5 Nd2 dxe4': [
          'Trades to free the bishop.',
          'Nxe4 centralises.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4': [
          'Knight in the centre.',
          '...Nd7 prepares ...Ngf6 without doubled pawns.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6': [
          'Questions the central knight.',
          'Nxf6+ is the simple choice.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5': [
          'The Alien trap: waits for ...h6.',
          '...e6 develops and holds f7.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5 h6': [
          'The move the gambit wanted: f7 is open to the sacrifice.',
          'Nxf7 exploits it; the cure was ...e6 the move before.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': [
          'Drags the black king out for a piece.',
          'Take, play ...e6 and cover g6; the extra piece counts.'],
      },
    },
    'scandinavian-defense': {
      moves: {
        'e4 d5': [
          'Scandinavian: attacks e4 on move one.',
          'exd5 is the test; the black queen will lose time.'],
      },
      plan: [
        ['Trade e4 at move 1', '...d5 removes the central pawn; the queen recaptures.'],
        ['Step the queen aside', 'When Nc3 hits, ...Qa5 keeps the queen active, looking at c3.'],
        ['Solid setup', '...c6 gives the queen a retreat and ...Bf5 develops before ...e6.'],
      ],
    },
    'tennison-gambit': {
      moves: {
        'e4 d5 Nf3': [
          'Tennison Gambit: ignores the pawn to hit f7 with Ng5.',
          'Accept and mind f7; ...e6 is the safe move later.'],
      },
      plan: [
        ['Ng5 after the pawn', 'The knight hits e4 and already looks at f7, the square only the king defends.'],
        ['Open the bishop', 'd3 offers a second pawn so the f1 bishop comes out with tempo.'],
        ['The missile launch pad', 'The bishop aims at h7 and the knight at f7. If ...h6??, Nxf7! Kxf7 Bg6+ wins the queen.'],
      ],
    },
    'intercontinental-ballistic-missile-opening': {
      moves: {
        'e4 d5 Nf3 dxe4': [
          'Takes the pawn.',
          'Ng5 recovers the pawn while eyeing f7.'],
        'e4 d5 Nf3 dxe4 Ng5': [
          'Attacks e4 and looks at f7.',
          '...Nf6 or ...Bf5 defend without weaknesses.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6': [
          'Defends e4 while developing.',
          'd3 offers another pawn for the trap.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3': [
          'Invites ...exd3 so the bishop comes out aiming at h7.',
          '...Bg4 or ...e5 return the pawn safely.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3': [
          'Takes the second pawn.',
          'Bxd3 develops with both threats loaded.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3': [
          'The bishop aims at g6 and h7; the trap is set.',
          '...Nc6 or ...e6 holds; ...h6 and ...g6 lose to the f7 sacrifice.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6': [
          'The blunder: kicks the knight and opens g6.',
          'Nxf7 starts the combination (the "missile").'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7': [
          'A sacrifice to lure the king to f7.',
          'The capture looks forced, and then comes Bg6+.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7': [
          'The king captures, about to be pulled off the queen\'s defence.',
          'Bg6+ deflects the king.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6': [
          'Deflection: forces the king away from the queen.',
          'Declining is bad too; ...h6 was the problem.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6 Kxg6': [
          'The king takes the bishop and lets go of the queen.',
          'Qxd8 collects the queen.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6 Kxg6 Qxd8': [
          'Takes the queen: the goal of the whole sequence.',
          'No repair; the lesson is not to play ...h6.'],
      },
      plan: [
        ['What the missile won', 'A queen for knight, bishop and a pawn. The queen already hits c7 and c8 before Black is organised.'],
        ['Do not get the queen trapped', 'Drop back to d3: the queen leaves enemy ground and aims at the king on g6 again.'],
        ['Finish developing', 'Nc3 and Bf4 come out. Uncoordinated minor pieces lose to an active queen.'],
        ['Castle long', 'The king gets safe and the rook comes to the d-file. The trap only works against ...h6; against ...Nc6 or ...e6 White is worse.'],
      ],
    },
    'modern-scandinavian-defense': {
      moves: {
        'e4 d5 exd5': [
          'Wins the pawn and makes Black spend time regaining it.',
          '...Qxd5 regains at once; ...Nf6 regains later with the knight.'],
        'e4 d5 exd5 Nf6': [
          'Regains the pawn with the knight, keeping the queen home.',
          'd4 and Nf3 give the pawn back for a centre; c4 tries to keep it.'],
      },
      replies: {
        'e4 d5 exd5': 'Gains time later: the black queen that recaptures will be hit by Nc3.',
      },
      plan: [
        ['Recover with the knight', '...Nxd5 regains the pawn without exposing the queen.'],
        ['Bring the bishop out', '...Bg4 comes out early and disturbs White.'],
      ],
    },
    'scandinavian-icelandic-gambit': {
      moves: {
        'e4 d5 exd5 Nf6 c4': [
          'Tries to hold on to d5.',
          '...c6 or ...e6 offers the pawn for development (Icelandic).'],
      },
    },
    'scandinavian-defense-main-line': {
      moves: {
        'e4 d5 exd5 Qxd5': [
          'Regains the pawn but brings the queen out early.',
          'Nc3 hits the queen and gains a tempo.'],
        'e4 d5 exd5 Qxd5 Nc3': [
          'Develops with tempo on the queen.',
          'The queen must choose: ...Qa5 or ...Qd6 stay active.'],
        'e4 d5 exd5 Qxd5 Nc3 Qa5': [
          'The queen stays active and will pin the knight once d4 is played.',
          'd4 and Bd2 set up a discovered attack on the queen.'],
      },
      plan: [
        ['A home for the queen', '...c6 gives the queen a retreat; ...Bf5 activates the bishop.'],
        ['Pin c3', 'The a5 queen and ...Bb4 hit the knight.'],
      ],
    },
    'scandinavian-modern-variation': {
      moves: {
        'e4 d5 exd5 Qxd5 Nc3 Qa5 d4': [
          'Takes the centre and frees the c1 bishop.',
          '...c6 gives the queen a retreat; ...Nf6 develops.'],
      },
    },
    'alekhines-defense': {
      moves: {
        'e4 Nf6': [
          'Alekhine: provokes e5 to attack the centre later.',
          'e5 accepts the invitation; Nc3 is the calm route.'],
      },
      plan: [
        ['Provoke', 'The knight hits e4 and invites the pawn forward.'],
        ['Let it advance', 'Every advance creates a target.'],
        ['Hit the spearhead', '...d6 challenges e5.'],
        ['Remove the defender', 'Bg4 pins the knight supporting e5 and Nc6 adds pressure.'],
      ],
    },
    'alekhines-defense-main-line': {
      moves: {
        'e4 Nf6 e5': [
          'Gains space and kicks the knight.',
          '...Nd5 then ...d6 undermine the advanced pawn.'],
        'e4 Nf6 e5 Nd5': [
          'The knight centralises and waits for the pawns to become targets.',
          'd4 supports e5 without overreaching.'],
        'e4 Nf6 e5 Nd5 d4': [
          'Supports e5 and frees the c1 bishop.',
          '...d6 attacks the spearhead at once.'],
        'e4 Nf6 e5 Nd5 d4 d6': [
          'Challenges e5 to trade the cramping pawn.',
          'Nf3 calmly holds e5; do not trade without reason.'],
      },
      replies: {
        'e4 Nf6 e5': 'Kicks the knight and gains space.',
      },
    },
    'alekhines-defense-four-pawns-attack': {
      moves: {
        'e4 Nf6 e5 Nd5 c4': [
          'Grabs more space by chasing the knight (Four Pawns).',
          'Retreat and attack the base with ...d6.'],
        'e4 Nf6 e5 Nd5 c4 Nb6': [
          'The knight retreats, hitting c4.',
          'd4 holds the centre together.'],
        'e4 Nf6 e5 Nd5 c4 Nb6 d4': [
          'Builds the big centre; the pieces still need developing.',
          '...d6, ...dxe5 and ...Nc6 surround d4.'],
      },
    },
    'alekhines-defense-nc3': {
      why: 'Calmly defends e4 and gives Black no targets.',
    },
    'pirc-defense': {
      moves: {
        'e4 d6': [
          'Pirc: lets White take the centre to attack it later.',
          'd4 accepts the space on offer.'],
      },
      plan: [
        ['Invite the centre', 'Black lets White advance and strikes later. Nf6 starts by hitting e4.'],
        ['Bishop on the long diagonal', '...g6 and ...Bg7 press d4.'],
        ['Castle and break', 'With the king safe, ...e5 (or ...c5) attacks d4.'],
      ],
    },
    'pirc-defense-main-line': {
      moves: {
        'e4 d6 d4': [
          'Builds the full centre.',
          '...Nf6 and ...g6 start the pressure.'],
        'e4 d6 d4 Nf6': [
          'Hits e4, forcing Nc3.',
          'Nc3 defends e4 naturally.'],
        'e4 d6 d4 Nf6 Nc3': [
          'Defends e4.',
          '...g6 and ...Bg7 target d4.'],
        'e4 d6 d4 Nf6 Nc3 g6': [
          'Prepares the g7 bishop.',
          'Be3 with Qd2 and Bh6 trades the bishop; f4 attacks.'],
      },
      replies: {
        'e4 d6 d4': 'Takes the whole centre while Black plays slowly.',
      },
    },
    'pirc-defense-austrian-attack': {
      moves: {
        'e4 d6 d4 Nf6 Nc3 g6 f4': [
          'Austrian Attack: three central pawns.',
          '...Bg7 then ...c5 breaks d4.'],
      },
    },
    'pirc-defense-150-attack': {
      moves: {
        'e4 d6 d4 Nf6 Nc3 g6 Be3': [
          '150 Attack: prepares Qd2, Bh6 and long castling.',
          '...c6 and ...b5 race on the queenside first.'],
      },
    },
    'modern-defense': {
      moves: {
        'e4 g6': [
          'Modern: a fianchetto to strike the centre from afar.',
          'd4 and Nc3 take the full centre.'],
      },
      plan: [
        ['Bishop against the centre', 'The g7 bishop presses d4 from afar.'],
        ['Second attacker', 'Nc6 adds pressure on d4.'],
        ['Third blow', '...e5 forces the centre to commit.'],
      ],
    },
    'modern-defense-classical-variation': {
      moves: {
        'e4 g6 d4': [
          'Completes the centre.',
          '...Bg7 targets d4.'],
        'e4 g6 d4 Bg7': [
          'The bishop presses d4.',
          'Support d4 with Nc3 and Be3.'],
        'e4 g6 d4 Bg7 Nc3': [
          'Guards e4 and controls d5.',
          '...d6 and ...c6 prepare ...b5 or ...e5.'],
        'e4 g6 d4 Bg7 Nc3 d6': [
          'Stops e5 and prepares a break.',
          'Be3 and Qd2 prepare Bh6, trading the key bishop.'],
      },
      replies: {
        'e4 g6 d4': 'Takes the centre: the fianchetto is slow to pressure it.',
      },
    },
    'owens-defense': {
      moves: {
        'e4 b6': [
          'Owen\'s: a fianchetto to pressure e4 down the diagonal.',
          'd4 and Bd3 guard e4 and rule the centre.'],
      },
    },
    'barnes-defense': {
      moves: {
        'e4 f6': [
          'Barnes: steals the knight\'s best square and weakens the king.',
          'd4 and Bd3 aim at the weak diagonal.'],
      },
    },
    'nimzowitsch-defense': {
      moves: {
        'e4 Nc6': [
          'Nimzowitsch: develops and presses d4 before moving pawns.',
          'd4 takes the centre and the knight must justify itself.'],
      },
    },
    'queens-pawn-opening': {
      moves: {
        'd4': [
          'Takes the centre, controls e5 and c5 and frees the c1 bishop, already defended by the queen.',
          '...d5 or ...Nf6 stop e4 and contest the centre.'],
      },
      plan: [
        ['A protected centre', 'd4 controls e5 and c5 and is already defended by the queen.'],
        ['Bishop out first', 'The c1 bishop comes out before e3.'],
      ],
    },
    'queens-pawn-game': {
      moves: {
        'd4 d5': [
          'Stops e4 and claims the centre symmetrically.',
          'c4 attacks d5 to win the centre.'],
      },
      plan: [
        ['Control e4', '...d5 and ...Nf6 prevent e4.'],
        ['Answer in the centre', '...c5 is how Black challenges d4.'],
      ],
    },
    'queens-gambit': {
      moves: {
        'd4 d5 c4': [
          'Queen\'s Gambit: offers a wing pawn to lure the d5 pawn from the centre.',
          'Hold d5 with ...e6 or ...c6, or take and use the time for ...c5.'],
      },
      plan: [
        ['Deflect the d5 pawn', 'c4 attacks d5. If Black takes, the centre is yours.'],
        ['Second attacker', 'Nc3 adds pressure on d5.'],
        ['Pin the defender', 'The f6 knight defends d5. Bg5 ties it to the queen.'],
        ['Rook to the c-file', 'After cxd5 exd5, the rook presses c7.'],
        ['Minority attack', 'b4–b5 attacks c6 and leaves Black a weak pawn.'],
      ],
    },
    'queens-gambit-declined': {
      why: 'Holds d5 with a pawn: after a trade another pawn recaptures.',
      moves: {
        'd4 d5 c4 e6': [
          'Queen\'s Gambit Declined: holds d5 with a pawn and frees the f8 bishop.',
          'cxd5 exd5 fixes the structure and allows a b4-b5 minority attack.'],
      },
      plan: [
        ['Develop and castle', '...e6 holds d5; the price is a shut-in c8 bishop.'],
        ['Free yourself with ...c5', 'When ready, ...c5 challenges d4 and opens the game.'],
      ],
    },
    'queens-gambit-declined-orthodox': {
      moves: {
        'd4 d5 c4 e6 Nc3': [
          'Adds pressure on d5.',
          '...Nf6 defends d5 and keeps things firm.'],
        'd4 d5 c4 e6 Nc3 Nf6': [
          'A second defender of d5 and control of e4.',
          'Bg5 pins the defender.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5': [
          'Pins the knight that holds d5, preparing e3.',
          '...Be7 breaks the pin; ...h6 questions the bishop.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7': [
          'Breaks the pin and prepares castling.',
          'e3 and Rc1 prepare pressure on the c-file.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3': [
          'Supports c4 and d4 and frees the f1 bishop.',
          '...h6 with ...b6 or ...Ne4 eases the squeeze.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O': [
          'King safe before breaking with ...c5.',
          'Rc1 gets ready for the c-file opening.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3': [
          'Develops and controls e5.',
          '...Ne4 forces trades and relieves the cramp.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7': [
          'Supports ...c5 without blocking the c-pawn.',
          'Rc1 makes ...c5 costly on the open file.'],
      },
    },
    'queens-gambit-accepted': {
      moves: {
        'd4 d5 c4 dxc4': [
          'Accepts the gambit to develop and strike with ...c5, not to keep the pawn.',
          'e3 or e4 wins the pawn back and leaves White the centre.'],
      },
      plan: [
        ['Win the pawn back', 'e3 frees the bishop, which recaptures on c4 eyeing f7.'],
        ['Develop', 'King safe before advancing.'],
        ['Big centre', 'e4 takes space.'],
        ['Trap if they hold the pawn', 'After ...b5 and ...c6, trade on b5: Qf3 hits the a8 rook along the diagonal.'],
      ],
    },
    'queens-gambit-accepted-nf3': {
      why: 'Develops and stops ...e5 before winning the pawn back.',
    },
    'queens-gambit-accepted-e3': {
      why: 'Frees the bishop to recapture on c4 at once.',
    },
    'slav-defense': {
      why: 'Holds d5 without locking in the c8 bishop.',
      moves: {
        'd4 d5 c4 c6': [
          'Slav: supports d5 without shutting in the c8 bishop.',
          'Nc3 with e3 or Qb3 press while the bishop picks a square.'],
      },
      plan: [
        ['Support without locking in', 'c6 defends d5 and keeps the c8 bishop free.'],
        ['Bishop out', 'Develop the bishop before ...e6.'],
        ['Take and hold', 'With c6 in place, ...b5 can defend the c4 pawn.'],
        ['Pin c3', 'Bb4 pins the knight that wants to support e4.'],
      ],
    },
    'semi-slav-defense': {
      moves: {
        'd4 d5 c4 c6 Nf3': [
          'Develops and supports e5 without rushing the centre.',
          '...Nf6 and, when possible, ...dxc4 with ...Bf5.'],
        'd4 d5 c4 c6 Nf3 Nf6': [
          'Reinforces d5 and develops.',
          'Nc3 adds pressure on d5.'],
        'd4 d5 c4 c6 Nf3 Nf6 Nc3': [
          'Hits d5 a second time and prepares e4.',
          '...e6 (Semi-Slav) holds everything; ...dxc4 gains time before e4.'],
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6': [
          'Semi-Slav: a solid triangle preparing ...dxc4 with ...b5.',
          'Bg5 pins; e3 guards c4 before ...b5 pays off.'],
      },
      replies: {
        'd4 d5 c4 c6 Nf3': 'Develops and protects d4 before resolving the centre.',
      },
      plan: [
        ['Take and keep', 'The threat is to take on c4 and hold it with ...b5.'],
        ['Unleash the bishop', '...Bb7 and ...c5 activate everything at once.'],
      ],
    },
    'albin-countergambit': {
      why: 'Albin: strikes d4 and creates an annoying advanced pawn.',
      moves: {
        'd4 d5 c4 e5': [
          'Albin Countergambit: gives a pawn to wedge one on d4.',
          'Take with dxe5, but avoid an early e3.'],
      },
      plan: [
        ['A wedge pawn', '...d4 takes squares from White in return for the pawn.'],
        ['Regain the pawn', '...Nc6 hits e5 and the bishop supports the attack.'],
      ],
    },
    'albin-countergambit-lasker-trap': {
      moves: {
        'd4 d5 c4 e5 dxe5': [
          'Wins the offered pawn.',
          '...d4 is the point: a thorn in White\'s camp.'],
        'd4 d5 c4 e5 dxe5 d4': [
          'The advanced pawn takes c3 and e3 from White\'s pieces.',
          'Nf3 and g3 develop and surround d4; an immediate e3 falls into a trap.'],
        'd4 d5 c4 e5 dxe5 d4 e3': [
          'The known mistake: it seems to remove d4 but weakens the king\'s diagonal.',
          '...Bb4+ gains time with check and starts the Lasker Trap.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4': [
          'A check that forces a block before d4 can be taken.',
          'Bd2 is the natural block; after ...dxe3 play fxe3, never Bxb4.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2': [
          'Blocks the check and offers a bishop trade.',
          '...dxe3 ignores the attacked bishop because f2 matters more.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3': [
          'The pawn charges at f2, leaving the bishop hanging on purpose.',
          'fxe3 is correct: Bxb4 loses to ...exf2+.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4': [
          'Grabs the bishop and falls in: f2 is left undefended.',
          '...exf2+ drags the king to e2 and sets up the underpromotion.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2': [
          'Check: capturing with the king would drop the queen.',
          'Only Ke2 remains; the lesson is not to take on b4.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2 Ke2': [
          'The king steps out while keeping the queen guarded.',
          '...fxg1=N+ is the blow: promoting to a knight gives check.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2 Ke2 fxg1=N': [
          'Underpromotes to a knight to give check; a queen would not check and the attack would stall.',
          'Ke1 is the least bad; the real defence was fxe3 earlier.'],
      },
    },
    'queens-pawn-game-2-nf3': {
      moves: {
        'd4 d5 Nf3': [
          'Develops and controls e5, keeping c4 available.',
          '...c5 is the natural break against d4.'],
      },
    },
    'london-system': {
      moves: {
        'd4 d5 Bf4': [
          'London: the bishop controls e5 before e3.',
          '...c5 and ...Qb6 attack d4 and b2.'],
      },
      plan: [
        ['Bishop outside the chain', 'The bishop comes out before e3 and eyes c7.'],
        ['Pyramid', 'e3 and c3 hold d4; the setup works against almost anything.'],
        ['Knight to e5', 'Backed by d4 and the bishop, the knight settles on e5 and eyes f7.'],
        ['Point at h7', 'Bd3 aims at the black castled king.'],
        ['Reinforcements', 'Nd2 and Qf3 bring more pieces into the attack.'],
      ],
    },
    'london-system-c5': {
      why: 'Hits d4, the base of the London setup, before it settles.',
    },
    'london-system-nf6': {
      why: 'Develops and controls e4 while keeping options open.',
    },
    'blackmar-diemer-gambit': {
      moves: {
        'd4 d5 e4': [
          'Blackmar-Diemer Gambit: a pawn for open lines and development.',
          'Accepting is fine: give material back if needed. ...c6 transposes to a Caro-Kann.'],
      },
      plan: [
        ['Offer the e-pawn', 'Nc3 presses e4.'],
        ['Open the f-file', 'f3 challenges the pawn.'],
        ['Development for a pawn', 'Pieces come out fast, aiming at f7.'],
        ['Second attacker on f7', 'The knight goes from f3 to e5.'],
      ],
    },
    'blackmar-diemer-gambit-main-line': {
      moves: {
        'd4 d5 e4 dxe4': [
          'Takes the pawn.',
          'Nc3 attacks e4 and prepares f3.'],
        'd4 d5 e4 dxe4 Nc3': [
          'Hits e4 while developing.',
          '...Nf6 guards the pawn and develops.'],
        'd4 d5 e4 dxe4 Nc3 Nf6': [
          'Defends e4 and controls d5.',
          'f3 opens the f-file for the attack.'],
        'd4 d5 e4 dxe4 Nc3 Nf6 f3': [
          'Challenges e4 to open the f-file and gain development.',
          '...exf3 takes, then ...g6 or ...e6 shuts the lines; ...e3 returns the pawn and closes things.'],
      },
      replies: {
        'd4 d5 e4 dxe4': 'Takes the pawn: with care, the extra material counts later.',
      },
    },
    'indian-defense': {
      moves: {
        'd4 Nf6': [
          'Stops e4 and keeps every Indian defence available.',
          'c4 takes space and prepares Nc3 with e4.'],
      },
      plan: [
        ['Control e4 with pieces', '...Nf6 already stops e4; Black chooses the system later.'],
      ],
    },
    'london-system-2': {
      moves: {
        'd4 Nf6 Bf4': [
          'The bishop gets out before e3 shuts it in, controlling e5 (London).',
          '...c5 and ...Qb6 attack b2, left behind by the bishop.'],
      },
    },
    'london-system-2-c5': {
      why: 'Hits d4 early; the queen can later aim at b2, left behind by the bishop.',
    },
    'trompowsky-attack': {
      moves: {
        'd4 Nf6 Bg5': [
          'Threatens to take on f6 and damage Black\'s pawns (Trompowsky).',
          '...Ne4 dodges the trade and hits the bishop with tempo.'],
      },
      plan: [
        ['Threaten to double', 'Bxf6 would damage Black’s structure.'],
        ['Use the pin', 'With f6 tied to the queen, e4 gets in.'],
        ['Castle long', 'Rook on the d-file and kingside pawns free.'],
      ],
    },
    'trompowsky-attack-ne4': {
      why: 'Avoids the trade on f6 and hits the bishop, gaining time.',
    },
    'trompowsky-attack-e6': {
      why: 'The queen now guards f6, so no doubled pawns.',
    },
    'kings-indian-defense': {
      moves: {
        'd4 Nf6 c4': [
          'Gains space, controls d5 and prepares Nc3 with e4.',
          'Strike back at the centre with ...c5, ...e5 or ...d5.'],
        'd4 Nf6 c4 g6': [
          'Lets White build the centre, to attack it later with the g7 bishop.',
          'Take the centre but keep d4 defended.'],
      },
      plan: [
        ['Centre later', 'The king gets safe before attacking White\'s pawns.'],
        ['The ...e5 strike', '...d6 and ...e5 challenge d4 with the bishop behind.'],
      ],
    },
    'grunfeld-defense': {
      moves: {
        'd4 Nf6 c4 g6 Nc3': [
          'Prepares e4.',
          '...d5 (Grünfeld) attacks the centre immediately.'],
        'd4 Nf6 c4 g6 Nc3 d5': [
          'Grünfeld: challenges the centre at once, letting White enlarge it.',
          'cxd5 and e4 build the centre; keep d4 firm against ...c5.'],
      },
      plan: [
        ['Strike at once', '...d5 challenges c4.'],
        ['Let the centre grow', 'White gets a big centre, which becomes a target.'],
        ['Two attackers on d4', 'Bg7 and c5 aim at the same square.'],
        ['Third attacker and pin', 'Nc6 hits d4 and Bg4 pins its defender.'],
      ],
    },
    'grunfeld-defense-cxd5': {
      why: 'Trades the c-pawn for a centre pawn and allows d4 plus e4.',
    },
    'kings-indian-classical-variation': {
      moves: {
        'd4 Nf6 c4 g6 Nc3 Bg7': [
          'The bishop aims at d4 and c3 and lets Black castle.',
          'e4 takes maximum space before Black\'s breaks.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4': [
          'A three pawn centre: huge space, but every pawn needs support.',
          '...d6 followed by ...e5 or ...c5 strikes at d4.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6': [
          'Stops e5 and prepares the ...e5 break (King\'s Indian).',
          'Support the centre with Nf3 and Be2 before pushing.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3': [
          'Develops and guards d4 and e5 against the break.',
          '...Bg4 pins the defender of d4.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O': [
          'Gets the king safe before opening the centre.',
          'Be2 and O-O finish development; h3 stops ...Bg4.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2': [
          'A quiet developing move that readies castling without blocking the centre.',
          '...e5 is the main break, followed by ...Nc6 and ...f5.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5': [
          'The break: hits d4 and opens the way for ...f5 on the kingside.',
          'd5 closes the centre and shifts play to the queenside with c5.'],
      },
      plan: [
        ['Challenge d4', '...e5, with the g7 bishop behind, forces White to commit in the centre.'],
        ['Centre closed: prepare ...f5', 'After d5, move the f6 knight and push the f-pawn at e4.'],
        ['Kingside storm', '...f4 and ...g5 gain space where the white king lives.'],
        ['Crack the king open', 'The knight returns to f6 and ...g4 opens lines.'],
      ],
    },
    'kings-indian-classical-variation-castle': {
      why: 'Shelters the king and keeps the tension, without freeing the g7 bishop.',
    },
    'kings-indian-classical-variation-d5': {
      why: 'Closes the centre, silences the g7 bishop and gains queenside space.',
    },
    'budapest-gambit': {
      moves: {
        'd4 Nf6 c4 e5': [
          'Budapest Gambit: hits d4 at once for fast piece play.',
          'Take with dxe5 and develop rather than cling to the pawn.'],
      },
      plan: [
        ['Regain the pawn', 'The knight goes to g4 to hit e5.'],
        ['Add attackers', 'Nc6 hits e5 again and Bc5 eyes f2.'],
        ['Smothered mate trap', 'If White takes the bishop with axb4, ...Nd3 is mate: the e2 pawn is pinned by the queen.'],
      ],
    },
    'budapest-gambit-dxe5': {
      why: 'Takes the pawn; returning it at the right moment gives a good game.',
    },
    'catalan-opening': {
      moves: {
        'd4 Nf6 c4 e6': [
          'Prepares ...Bb4 or ...b6 and keeps ...d5 in hand.',
          'Nc3 allows ...Bb4; Nf3 or g3 avoid it.'],
        'd4 Nf6 c4 e6 g3': [
          'Catalan: the g2 bishop will press d5 and the queenside.',
          '...d5 and a timely ...dxc4 make White spend time on the pawn.'],
      },
      plan: [
        ['Long diagonal', 'Bg2 presses the centre and queenside.'],
        ['King safe', 'Finish developing.'],
        ['Regain the pawn', 'After ...dxc4, Qa4 goes to collect it.'],
        ['Discovered attack', 'Moving the f3 knight opens the bishop to b7.'],
      ],
    },
    'catalan-opening-d5': {
      why: 'Occupies the centre before the g2 bishop rules it.',
    },
    'catalan-opening-c5': {
      why: 'Attacks d4 and undermines White’s structure.',
    },
    'nimzo-indian-defense': {
      moves: {
        'd4 Nf6 c4 e6 Nc3': [
          'Supports e4, White\'s main goal.',
          '...Bb4 pins the knight and prevents e4.'],
        'd4 Nf6 c4 e6 Nc3 Bb4': [
          'Nimzo-Indian: pins the knight to hold e4 and, by capturing, double the c-pawns.',
          'Qc2 recaptures with the queen; a3 puts the question to the bishop.'],
      },
      plan: [
        ['The pin', 'The bishop pins c3 and stops e4.'],
        ['Double the pawns', 'Taking on c3 leaves White with doubled pawns.'],
        ['Attack the weak pawn', 'The a6 bishop aims at c4, which no pawn can defend.'],
        ['Second attacker on c4', 'The knight travels via c6 to a5.'],
      ],
    },
    'nimzo-indian-defense-qc2': {
      why: 'Guards c3 with the queen, so a trade does not double the pawns.',
    },
    'nimzo-indian-defense-e3': {
      why: 'Finishes development and supports d4, accepting doubled pawns.',
    },
    'queens-indian-defense': {
      moves: {
        'd4 Nf6 c4 e6 Nf3': [
          'Develops without allowing the Nimzo pin.',
          '...b6 and ...Bb7 then contest e4 from afar.'],
        'd4 Nf6 c4 e6 Nf3 b6': [
          'Queen\'s Indian: the bishop goes to b7 or a6 to control e4.',
          'g3 and Bg2 oppose a bishop on the same diagonal.'],
      },
      plan: [
        ['Bishop owns e4', 'The b7 bishop controls the square White wants.'],
        ['Occupy e4', 'After castling the knight jumps to e4.'],
      ],
    },
    'benoni-defense': {
      moves: {
        'd4 Nf6 c4 c5': [
          'Hits d4 from the side, inviting it to advance and leave weak squares (Benoni).',
          'd5 gains space and avoids the trade.'],
        'd4 Nf6 c4 c5 d5': [
          'Advances rather than trades, cramping Black.',
          '...e6 or ...b5 undermine the d5 pawn.'],
      },
      plan: [
        ['Unbalance', 'The trade gives Black a queenside majority.'],
        ['Active bishop', 'Bg7 presses c3, a defender of e4.'],
        ['Press e4', 'The rook is another attacker on e4.'],
        ['Push the majority', '...b5 gains space.'],
      ],
    },
    'benko-gambit': {
      why: 'Benko: offers a pawn to open the a- and b-files.',
      moves: {
        'd4 Nf6 c4 c5 d5 b5': [
          'Benko Gambit: gives a pawn to open the a- and b-files for the rooks.',
          'Take with cxb5 and give material back when the pressure bites, or decline with Nf3.'],
      },
      plan: [
        ['A pawn for open files', 'Black trades a pawn for lasting pressure.'],
        ['Diagonal on b2', 'Bg7 targets b2.'],
        ['Second attacker on b2', 'The queen joins on the b-file.'],
        ['Rooks on a and b', 'Both rooks press a2 and b2.'],
      ],
    },
    'benko-gambit-cxb5': {
      why: 'Takes the pawn and makes Black prove compensation.',
    },
    'benko-gambit-nf3': {
      why: 'Declines to open the files and develops.',
    },
    'benoni-defense-e6': {
      why: 'Attacks the d5 spearhead at once.',
    },
    'kings-indian-2-nf3': {
      moves: {
        'd4 Nf6 Nf3': [
          'Develops, controls e5 and delays choosing a setup.',
          '...c5 or ...d5 contest d4 before White settles.'],
        'd4 Nf6 Nf3 g6': [
          'Prepares Bg7 to press d4 down the long diagonal.',
          'c4 and e4 limit the bishop; in the London, c3 blunts it.'],
      },
    },
    'london-system-3': {
      moves: {
        'd4 Nf6 Nf3 e6': [
          'Frees the f8 bishop and prepares ...d5 or ...c5.',
          'c4 heads to the Queen\'s Indian; Bg5 pins the knight.'],
        'd4 Nf6 Nf3 e6 Bf4': [
          'London: the bishop controls e5 from outside the pawn chain.',
          '...c5 with ...Qb6 presses b2 and d4; ...Bd6 trades the good bishop.'],
      },
    },
    'jobava-london-system': {
      moves: {
        'd4 Nf6 Nc3': [
          'Prepares e4 or a Bf4 system (Jobava), accepting a blocked c-pawn.',
          '...d5 holds e4; then ...c5 hits d4, which c3 can no longer support.'],
        'd4 Nf6 Nc3 d5': [
          'Prevents e4 and plants a pawn in the centre.',
          'Bf4 and Nb5 target c7, the weak square.'],
        'd4 Nf6 Nc3 d5 Bf4': [
          'Jobava London: bishop and knight (via b5) target c7.',
          '...a6 denies b5 and ...c5 strikes at d4.'],
      },
    },
    'dutch-defense': {
      moves: {
        'd4 f5': [
          'Dutch: controls e4 and seeks a kingside attack.',
          'g3 and Bg2 contest e4; the black king is airier.'],
      },
      plan: [
        ['Control e4', 'f5 stops White advancing in the centre.'],
        ['Develop and castle', 'The rook lands on the f-file.'],
        ['Knight on e4', 'Backed by d5 and f5, the knight rules the centre.'],
        ['Queen to the attack', 'Qe8–h5 points at h2.'],
      ],
    },
    'dutch-defense-g3': {
      why: 'The g2 bishop fights for e4, the square the Dutch wants.',
    },
    'french-defense-queens-pawn': {
      moves: {
        'd4 e6': [
          'Prepares ...d5 or ...c5, happy to enter a French.',
          'e4 transposes to the French.'],
      },
    },
    'anti-indian-defense': {
      moves: {
        'd4 d6': [
          'Controls e5 and c5 and waits, heading to a King\'s Indian or Pirc.',
          'e4 takes the whole centre.'],
      },
    },
    'englund-gambit': {
      moves: {
        'd4 e5': [
          'Englund Gambit: hits d4 on move one, betting on traps.',
          'Take it and be willing to give the pawn back.'],
      },
      plan: [
        ['Attack e5', '...Nc6 and ...Qe7 win the pawn back.'],
      ],
    },
    'englund-gambit-trap': {
      moves: {
        'd4 e5 dxe5': [
          'Wins a central pawn.',
          '...Nc6 and ...Qe7 try to regain it.'],
        'd4 e5 dxe5 Nc6': [
          'Attacks e5 while developing.',
          'Nf3 defends the pawn while developing.'],
        'd4 e5 dxe5 Nc6 Nf3': [
          'Defends e5.',
          '...Qe7 is the second attacker and sets the b4 trick.'],
        'd4 e5 dxe5 Nc6 Nf3 Qe7': [
          'Presses e5 and prepares ...Qb4+.',
          'Qd5 or Nc3 avoid the fork; Bf4 allows the check.'],
        'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4': [
          'Defends e5 but abandons b2 and allows the b4 check.',
          '...Qb4+ hits king and b2; answer Bd2 and then Nc3.'],
        'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4': [
          'A check that also hits b2 and the f4 bishop.',
          'Bd2, and against ...Qxb2 play Nc3, never Bc3.'],
      },
    },
    'english-opening': {
      moves: {
        'c4': [
          'Controls d5 from the flank, leaving d4 and the setup for later (English).',
          '...e5 takes d4; ...e6 with ...d5 fights for the square c4 wants.'],
      },
      plan: [
        ['Control d5 from the side', 'c4 fights for d5 without occupying the centre.'],
        ['Add to d5', 'Nc3, g3 and Bg2 put three units on the same square.'],
        ['Push the queenside', 'Rb1 and b4–b5 gain space with the bishop raking the diagonal.'],
      ],
    },
    'english-reversed-sicilian': {
      why: 'Takes the centre White left free.',
      moves: {
        'c4 e5': [
          'A reversed Sicilian: takes the centre and denies White d4.',
          'White plays a tempo up: g3 and Bg2 target d5.'],
      },
      plan: [
        ['Reversed Sicilian', 'Black plays a Sicilian with colours reversed, a tempo down.'],
        ['Break now', '...d5 takes the centre.'],
      ],
    },
    'english-four-knights': {
      moves: {
        'c4 e5 Nc3': [
          'Develops while controlling d5, the key square of the position.',
          '...Bb4 trades off the knight that guards d5.'],
        'c4 e5 Nc3 Nf6': [
          'Develops, supports ...d5 and presses e4.',
          'Nf3 hits e5 and forces ...Nc6 before anything else.'],
        'c4 e5 Nc3 Nf6 Nf3': [
          'Attacks e5 and prepares to castle.',
          '...e4 kicks the knight, though the pawn can become a target.'],
        'c4 e5 Nc3 Nf6 Nf3 Nc6': [
          'Defends e5, reaching the English Four Knights.',
          'd4 trades in the centre; g3 prefers long range pressure on d5.'],
        'c4 e5 Nc3 Nf6 Nf3 Nc6 g3': [
          'The bishop heads to g2 to cover d5 without locking the d-pawn.',
          '...d5 opens the centre before Bg2 settles in.'],
      },
    },
    'english-reversed-dragon': {
      moves: {
        'c4 e5 Nc3 Nf6 g3': [
          'Prepares Bg2 before developing the king\'s knight.',
          'An immediate ...d5 frees Black\'s pieces.'],
        'c4 e5 Nc3 Nf6 g3 d5': [
          'The central break: hits c4 and frees the c8 bishop before Bg2 arrives.',
          'cxd5 trades a wing pawn for a central one and gets White the c-file.'],
        'c4 e5 Nc3 Nf6 g3 d5 cxd5': [
          'Removes Black\'s central pawn and prepares pressure with Bg2.',
          'Recapturing with the knight keeps the pieces active.'],
        'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5': [
          'The knight wins back the pawn and sits in the centre.',
          'Bg2 hits the knight down the diagonal, forcing it to retreat or trade.'],
        'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2': [
          'The bishop presses d5 and b7, gaining time on the knight.',
          '...Nb6 steps away and eyes c4, a future outpost.'],
      },
    },
    'symmetrical-english': {
      why: 'Mirrors the control of d4 and stops an easy advance.',
      moves: {
        'c4 c5': [
          'Copies the idea, controlling d4 so White cannot own the centre.',
          'A well timed d4 breaks the symmetry a tempo up.'],
      },
      plan: [
        ['Watch d4', 'Black mirrors and controls d4.'],
      ],
    },
    'symmetrical-english-double-fianchetto-variation': {
      moves: {
        'c4 c5 Nc3': [
          'Reinforces d5 and prepares a g3 and Bg2 setup.',
          '...Nc6 and ...g6 fight for d4, which Nc3 does not cover.'],
        'c4 c5 Nc3 Nc6': [
          'Controls d4 and e5, matching the fight for the central squares.',
          'e3 and d4 open the centre while Black is still developing.'],
        'c4 c5 Nc3 Nc6 g3': [
          'Prepares Bg2 to press d5 and c6 down the long diagonal.',
          'Black\'s own fianchetto neutralises the g2 bishop.'],
        'c4 c5 Nc3 Nc6 g3 g6': [
          'Prepares Bg7 to aim at d4 and c3, mirroring the plan.',
          'e3 and Nge2 prepare d4, breaking symmetry first.'],
        'c4 c5 Nc3 Nc6 g3 g6 Bg2': [
          'The bishop takes the long diagonal and backs the grip on d5.',
          'The mirror reply is enough: the d4 square decides who gets the initiative.'],
        'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7': [
          'The bishop presses c3 and d4 and clears the way to castle.',
          'a3 with b4, or e3 with d4, are White\'s breaks.'],
      },
    },
    'english-anglo-indian-defense': {
      moves: {
        'c4 Nf6': [
          'Develops and stops an immediate e4, keeping several defences open.',
          'Nc3 and e4 build a broad centre if Black delays.'],
      },
    },
    'english-dutch-defense': {
      moves: {
        'c4 f5': [
          'Controls e4 and prepares kingside play (Dutch).',
          'g3 and Bg2 contest e4; a prepared e4 opens up the black king.'],
      },
    },
    'english-modern-defense': {
      moves: {
        'c4 g6': [
          'Prepares Bg7 to attack the centre from afar (Modern setup).',
          'Occupy the centre with e4 and d4 and keep d4 well supported.'],
      },
    },
    'english-neo-catalan': {
      moves: {
        'c4 e6': [
          'Prepares ...d5 with support, Queen\'s Gambit style.',
          'd4 transposes into queen\'s pawn openings.'],
        'c4 e6 Nf3': [
          'Develops and controls d4 and e5 without showing the centre yet.',
          '...d5 occupies the centre at once.'],
        'c4 e6 Nf3 d5': [
          'Occupies the centre with the pawn backed by e6.',
          'g3 and Bg2 pressure d5 (Catalan).'],
        'c4 e6 Nf3 d5 g3': [
          'Prepares Bg2 against the d5 pawn.',
          '...dxc4 grabs the pawn once the f1 bishop has left the c4 diagonal.'],
        'c4 e6 Nf3 d5 g3 Nf6': [
          'Develops, reinforces d5 and prepares to castle.',
          'Bg2 and castling keep the pressure without hurry.'],
        'c4 e6 Nf3 d5 g3 Nf6 Bg2': [
          'Aims at d5 and b7: the Neo-Catalan setup.',
          '...dxc4 or ...c5 question the centre before d4.'],
      },
    },
    'reti-opening': {
      moves: {
        'Nf3': [
          'Develops, stops ...e5 and prepares castling while keeping the pawns flexible.',
          'Claim the centre with ...d5 and ...c5 before White picks a setup.'],
      },
      plan: [
        ['Attack from the side', 'c4 challenges d5 without occupying the centre.'],
      ],
    },
    'reti-main-line': {
      moves: {
        'Nf3 d5': [
          'Takes the centre and controls e4 while White has no pawn there.',
          'c4 hits d5 at once, forcing Black to support, trade or push.'],
      },
    },
    'reti-reversed-queens-gambit': {
      moves: {
        'Nf3 d5 c4': [
          'Hits d5 from the side, inviting a trade or an advance (Réti).',
          '...d4 gains space; ...c6 or ...e6 keeps the centre solid.'],
      },
      plan: [
        ['Strike from the side', 'c4 challenges d5 without occupying the centre.'],
        ['Second attacker', 'Bg2 looks at d5 through f3.'],
        ['Double fianchetto', 'Both bishops cross the centre.'],
      ],
    },
    'reti-d4-advance': {
      why: 'Gains space and takes squares from the queen knight.',
      moves: {
        'Nf3 d5 c4 d4': [
          'Black pushes on to gain space and deny the b1 knight c3.',
          'e3 or b4 attack the head of the chain before ...c5 cements it.'],
      },
    },
    'reti-reversed-queens-gambit-e6': {
      why: 'Holds d5 with a pawn and develops safely.',
    },
    'reti-kings-indian-attack-g3': {
      moves: {
        'Nf3 d5 g3': [
          'Starts the King\'s Indian Attack: Bg2, castle, then e4.',
          'With ...c5 and ...Nc6 Black grabs the queenside before e4 arrives.'],
      },
    },
    'reti-sicilian-variation': {
      moves: {
        'Nf3 c5': [
          'Fights for d4 from the flank, Sicilian style.',
          'e4 turns it into a Sicilian; c4 makes a symmetrical English.'],
      },
    },
    'reti-kings-indian-attack': {
      moves: {
        'Nf3 Nf6': [
          'Mirrors the development, watching e4 and d5 until White commits.',
          'c4 and d4 grab space Black is not yet contesting with pawns.'],
        'Nf3 Nf6 g3': [
          'Prepares Bg2, where the bishop aims at d5 down the long diagonal.',
          '...d5 backed by ...c6 builds a wall that blunts the g2 bishop.'],
      },
    },
    'larsens-opening': {
      moves: {
        'b3': [
          'Prepares Bb2 to pressure e5 and the long diagonal (Larsen).',
          'A well defended pawn on e5 shuts the diagonal.'],
      },
      plan: [
        ['Bishop against e5', 'The b2 bishop hits e5 from the start.'],
        ['Attack the defender', 'Bb5 presses the knight guarding e5.'],
        ['Second attacker', 'Nf3 adds to e5.'],
      ],
    },
    'larsens-opening-main-line': {
      moves: {
        'b3 e5': [
          'Takes the centre, planting a pawn right on the future Bb2 diagonal.',
          'Bb2 attacks e5 and makes Black spend moves defending it.'],
        'b3 e5 Bb2': [
          'The bishop eyes e5 from afar and supports a later c4 or f4.',
          'Defend e5 with a piece and keep the diagonal closed.'],
        'b3 e5 Bb2 Nc6': [
          'Defends e5 while developing, without shutting in the f8 bishop.',
          'e3 and Bb5 go after the very defender of e5.'],
        'b3 e5 Bb2 Nc6 e3': [
          'Frees the f1 bishop to reach b5 and pin the knight holding e5.',
          '...d5 reinforces the centre and ...Bd6 gives e5 a second guard.'],
      },
      replies: {
        'b3 e5': 'Takes the centre and limits the bishop headed to b2.',
      },
    },
    'birds-opening': {
      moves: {
        'f4': [
          'Bird: controls e5 from the flank and prepares a king attack.',
          '...d5 is solid; ...e5 is From\'s Gambit.'],
      },
      plan: [
        ['Own e5', 'f4 and Nf3 control e5.'],
        ['Reinforce on the diagonal', 'Bb2 backs e5 and eyes g7.'],
        ['Knight to the outpost', 'Plant the knight on e5.'],
        ['Two attackers on h7', 'Queen and bishop aim at h7.'],
      ],
    },
    'froms-gambit': {
      why: 'From Gambit: opens the queen’s diagonal against the king weakened by f4.',
      moves: {
        'f4 e5': [
          'From\'s: a pawn to attack the king down the diagonal f4 opened.',
          'fxe5 and, after ...d6, Nf3 to stop ...Qh4+; e4 gives a King\'s Gambit.'],
      },
    },
    'birds-opening-main-line': {
      moves: {
        'f4 d5': [
          'Takes the centre and watches e4.',
          'b3 with Bb2 adds control of e5.'],
        'f4 d5 Nf3': [
          'Develops and controls e5.',
          '...g6 and ...Bg7 meet the e5 plan.'],
        'f4 d5 Nf3 Nf6': [
          'Develops and controls e4.',
          'e3 and Be2 form a reversed Dutch.'],
        'f4 d5 Nf3 Nf6 e3': [
          'Supports f4 and frees the f1 bishop.',
          '...c5 and ...Nc6 contest d4 and e5.'],
      },
      replies: {
        'f4 d5': 'Controls e4, a square White wants besides e5.',
      },
    },
    'benkos-opening': {
      moves: {
        'g3': [
          'Prepares Bg2 and flexible play on the long diagonal.',
          'Occupy the centre and back it with ...c6.'],
      },
      plan: [
        ['Fianchetto first', 'The bishop aims at d5 and b7; central pawns come later.'],
        ['Early king safety', 'Nf3 and castle: flexible against any setup.'],
      ],
    },
    'polish-opening': {
      moves: {
        'b4': [
          'Grabs wing space and prepares Bb2, offering the pawn to the f8 bishop (Polish).',
          '...e5 opens the line to b4: after Bb2 Black can play ...Bxb4.'],
      },
      plan: [
        ['Bishop to b2', 'b4 gains space and opens the long diagonal.'],
        ['Push the pawn', 'b5 takes c6 from the black knight.'],
      ],
    },
    'vant-kruijs-opening': {
      moves: {
        'e3': [
          'A modest move that frees queen and bishop and waits.',
          'Black may take the whole centre.'],
      },
    },
    'cow-opening': {
      moves: {
        'e3 e5': [
          'Takes the centre White conceded.',
          'c4 or d4 hit Black\'s centre like a reversed opening.'],
        'e3 e5 d3': [
          'A Cow-style setup: low pawns, knights manoeuvring behind.',
          'Take space with ...d5 and develop actively.'],
        'e3 e5 d3 d5': [
          'Completes the broad centre.',
          'd4 or c4 must come early or White gets cramped.'],
        'e3 e5 d3 d5 Ne2': [
          'The knight goes via e2 heading for g3.',
          'Develop quickly: White is slow.'],
        'e3 e5 d3 d5 Ne2 Nc6': [
          'Develops and supports the centre.',
          'White looks for a c4 break.'],
        'e3 e5 d3 d5 Ne2 Nc6 Nd2': [
          'The second knight stays back, ready for b3.',
          'Grab kingside space before White regroups.'],
        'e3 e5 d3 d5 Ne2 Nc6 Nd2 Nf6': [
          'Develops and prepares castling.',
          'The black centre is firm; only c4 or f4 shake it.'],
        'e3 e5 d3 d5 Ne2 Nc6 Nd2 Nf6 Ng3': [
          'Completes the manoeuvre, controlling f5 and e4.',
          '...h5-h4 drives the g3 knight away.'],
      },
    },
    'dunst-opening': {
      moves: {
        'Nc3': [
          'The knight watches d5 and e4 and supports a later e4 without committing pawns.',
          '...d5 takes e4 away, and the knight blocks its own c-pawn.'],
      },
    },
    'grobs-attack': {
      moves: {
        'g4': [
          'Grob: wing space at the price of holes around the king.',
          '...d5 hits g4 with the bishop; then ...c6 and ...e5.'],
      },
    },
    'anderssens-opening': {
      moves: {
        'a3': [
          'Takes b4 away from Black and waits to see the enemy centre.',
          'Use the free tempo: put two pawns in the centre.'],
      },
    },
    'clemenz-opening': {
      moves: {
        'h3': [
          'A waiting move that controls g4 without fighting for the centre.',
          'Take the centre with both pawns.'],
      },
    },
    'amar-opening': {
      moves: {
        'Nh3': [
          'The knight heads for f4 or g5 and leaves the f-pawn free.',
          'Take the centre; the c8 bishop may even capture on h3 and damage the pawns.'],
      },
    },
    'durkin-opening': {
      moves: {
        'Na3': [
          'The knight goes to the rim, meaning to continue to c4 or c2 without showing a plan yet.',
          'Take the centre: from the rim the knight fights for neither d4 nor e4.'],
      },
    },
    'barnes-opening': {
      moves: {
        'f3': [
          'A weak move: takes f3 from the knight and opens White\'s own king diagonal.',
          'Take the centre and watch the h4-e1 diagonal.'],
      },
    },
    'hammerschlag-opening': {
      moves: {
        'f3 e5': [
          'Takes the centre and opens the queen\'s path to the weak diagonal.',
          'Do not play g4: e4 or Nc3 limit the damage.'],
        'f3 e5 Kf2': [
          'The king covers the diagonal by walking forward, losing castling.',
          '...Bc5+ and ...d5 open lines at the king.'],
      },
    },
    'fools-mate': {
      moves: {
        'f3 e5 g4': [
          'The worst move: opens the king\'s diagonal completely.',
          '...Qh4 is immediate mate.'],
        'f3 e5 g4 Qh4': [
          'Fool\'s Mate: nothing can cover the diagonal.',
          'No defence; f3 followed by g4 was the mistake.'],
      },
    },
    'desprez-opening': {
      moves: {
        'h4': [
          'Pushes on the wing before developing, weakening future castling.',
          'Play in the centre: the wing attack has no pieces behind it.'],
      },
    },
    'crab-opening': {
      moves: {
        'a4': [
          'Gains queenside space but does nothing for the centre or development.',
          'Centre and quick development: the flank move threatens nothing.'],
        'a4 e5': [
          'Takes the centre and frees queen and bishop while White plays on the wing.',
          'White has to react in the centre with e4, c4 or d3.'],
        'a4 e5 h4': [
          'The idea is to lift the rooks via a3 and h3 (Crab), slow and fragile.',
          'Develop and open the centre; the white king has no good shelter.'],
      },
    },
  },
};

export default TEXTS;
