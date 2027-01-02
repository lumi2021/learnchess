/* O livro de aberturas: uma árvore de lances (SAN). Cada posição com nome tem um id, que é a chave
   do nome (names.*.ts), da explicação (lessons.ts) e pode ser usada nos livros dos bots.
   official: false marca linhas sem nome reconhecido, documentadas para o treino. */
export type OpeningType = 'opening' | 'defense' | 'gambit' | 'system' | 'counterattack' | 'trap';
export interface BookEntry { id?: string; type?: OpeningType; official?: false; next?: OpeningBook }
export type OpeningBook = Record<string, BookEntry>;

export const BOOK: OpeningBook = {
  'e4': { id: 'kings-pawn-opening', type: 'opening', next: {
    'e5': { id: 'open-game', type: 'opening', next: {
      'Nf3': { id: 'kings-knight-opening', type: 'opening', next: {
        'Nc6': { id: 'kings-knight-normal-variation', type: 'opening', next: {
          'Bc4': { id: 'italian-game', type: 'opening', next: {
            'Bc5': { id: 'giuoco-piano', type: 'opening', next: {
              'b4': { id: 'evans-gambit', type: 'gambit', next: {
                'Bxb4 c3 Ba5 d4': {  },
                'Bb6': { id: 'evans-gambit-bb6', type: 'defense', official: false },
              }},
              'Bxf7+': { id: 'jerome-gambit', type: 'gambit' },
              'c3 Nf6': { next: {
                'd4 exd4 cxd4 Bb4+': { id: 'giuoco-piano-m-ller-variation', type: 'opening' },
                'd3 d6 O-O O-O': { id: 'giuoco-pianissimo', type: 'opening' },
              }},
            }},
            'Nf6': { id: 'two-knights-defense', type: 'defense', next: {
              'd3': { id: 'italian-giuoco-pianissimo', type: 'opening' },
              'Ng5': { next: {
                'Bc5': { id: 'two-knights-traxler-counterattack', type: 'counterattack' },
                'd5 exd5': { next: {
                  'Nxd5': { id: 'two-knights-knight-attack-ng5', type: 'opening', next: {
                    'Nxf7': { id: 'two-knights-fried-liver-attack', type: 'opening' },
                  }},
                  'Na5': { id: 'two-knights-defense-na5', type: 'defense', official: false },
                }},
              }},
            }},
            'Nd4': { id: 'blackburne-shilling-gambit', type: 'gambit' },
            'f5': { id: 'italian-rousseau-gambit', type: 'gambit' },
            'Be7': { id: 'hungarian-defense', type: 'defense' },
          }},
          'Bb5': { id: 'ruy-lopez-spanish-opening', type: 'opening', next: {
            'a6': { id: 'ruy-lopez-morphy-defense', type: 'defense', next: {
              'Bxc6 dxc6': { id: 'ruy-lopez-exchange-variation', type: 'opening' },
              'Ba4 Nf6 O-O Be7 Re1 b5 Bb3': { next: {
                'O-O c3 d5': { id: 'ruy-lopez-marshall-attack', type: 'opening' },
                'd6 c3 O-O h3': { id: 'ruy-lopez-closed-variation', type: 'opening' },
              }},
            }},
            'f5': { id: 'ruy-lopez-schliemann-gambit', type: 'gambit' },
            'Nd4': { id: 'ruy-lopez-birds-defense', type: 'defense' },
            'Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5': { id: 'ruy-lopez-berlin-defense', type: 'defense' },
          }},
          'd4': { id: 'scotch-opening', type: 'opening', next: {
            'exd4': { next: {
              'Nxd4': { id: 'scotch-game', type: 'opening', next: {
                'Nf6': { id: 'scotch-game-schmidt-variation', type: 'opening' },
                'Bc5': { id: 'scotch-game-classical-variation', type: 'opening' },
                'Qh4': { id: 'scotch-game-steinitz-gambit', type: 'gambit' },
              }},
              'Bc4': { id: 'scotch-gambit', type: 'gambit' },
            }},
          }},
          'Nc3': { id: 'three-knights-opening', type: 'opening', next: {
            'Nf6': { id: 'four-knights-game', type: 'opening', next: {
              'Nxe5': { id: 'four-knights-game-halloween-gambit', type: 'gambit', next: {
                'Nxe5 d4': { id: 'halloween-gambit', type: 'gambit' },
              }},
              'Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7': { id: 'four-knights-spanish-variation', type: 'opening' },
              'd4': { id: 'four-knights-game-d4', type: 'defense', official: false },
            }},
          }},
          'c3': { id: 'ponziani-opening', type: 'opening' },
          'g3': { id: 'konstantinopolsky-opening', type: 'opening' },
        }},
        'Nf6': { id: 'petrovs-russian-defense', type: 'defense', next: {
          'Nxe5': { next: {
            'Nc6': { id: 'stafford-gambit', type: 'gambit' },
            'd6': { next: {
              'Nxf7': { id: 'cochrane-gambit', type: 'gambit' },
              'Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6': { id: 'petrovs-defense-main-line', type: 'defense' },
            }},
          }},
          'd4': { id: 'petrovs-russian-defense-d4', type: 'defense', official: false },
        }},
        'd6': { id: 'philidor-defense', type: 'defense', next: {
          'd4 Nf6 Nc3 Nbd7 Bc4 Be7': { id: 'philidor-hanham-variation', type: 'opening' },
        }},
        'd5': { id: 'elephant-gambit', type: 'gambit' },
        'f5': { id: 'latvian-gambit', type: 'gambit' },
      }},
      'f4': { id: 'kings-gambit', type: 'gambit', next: {
        'Bc5': { id: 'kings-gambit-classical-defense', type: 'gambit' },
        'exf4': { next: {
          'Nf3': { id: 'kings-gambit-accepted', type: 'gambit', next: {
            'g5': { next: {
              'h4': { id: 'kings-gambit-kieseritzky-gambit', type: 'gambit' },
              'Bc4': { id: 'kings-gambit-muzio-gambit', type: 'gambit', next: {
                'g4 O-O': {  },
              }},
            }},
          }},
          'Bc4': { id: 'kings-gambit-bishops-gambit', type: 'gambit' },
        }},
        'd5': { id: 'kings-gambit-d5', type: 'defense', official: false },
      }},
      'Nc3': { id: 'vienna-game', type: 'opening', next: {
        'Nc6 Bc4': { id: 'vienna-classical-variation', type: 'opening' },
        'Nf6': { next: {
          'Bc4': { id: 'vienna-mieses-variation', type: 'opening', next: {
            'Nxe4': { id: 'vienna-frankenstein-dracula-variation', type: 'opening' },
          }},
          'f4': { id: 'vienna-vienna-gambit', type: 'gambit' },
        }},
      }},
      'Bc4': { id: 'bishops-opening', type: 'opening', next: {
        'Nc6 Qh5 Nf6 Qxf7#': { id: 'scholars-mate', type: 'trap' },
      }},
      'd3': { id: 'leonardis-opening', type: 'opening' },
      'Ke2': { id: 'bongcloud', type: 'opening', next: {
        'Ke7': { id: 'double-bongcloud', type: 'opening' },
      }},
      'Qh5': { id: 'wayward-queen-attack', type: 'opening' },
      'Bb5': { id: 'portuguese-opening', type: 'opening' },
      'd4 exd4': { id: 'center-game', type: 'opening', next: {
        'c3': { id: 'danish-gambit', type: 'gambit', next: {
          'd5': { id: 'danish-gambit-d5', type: 'defense', official: false },
        }},
        'Nf3': { id: 'scotch-gambit-napoleon-variation', type: 'gambit' },
      }},
    }},
    'c5': { id: 'sicilian-defense', type: 'defense', next: {
      'Nf3': { id: 'sicilian-2-nf3', type: 'opening', next: {
        'g6': { id: 'sicilian-hyperaccelerated-dragon', type: 'opening' },
        'a6': { id: 'sicilian-okelly-defense', type: 'defense' },
        'Nc6': { next: {
          'Bb5': { id: 'sicilian-rossolimo-attack', type: 'opening' },
          'd4 cxd4 Nxd4': { next: {
            'g6': { id: 'sicilian-accelerated-dragon', type: 'opening' },
            'e5': { id: 'sicilian-kalashnikov-variation', type: 'opening' },
            'Nf6 Nc3': { next: {
              'e5': { id: 'sicilian-sveshnikov', type: 'opening' },
              'e6': { id: 'sicilian-four-knights', type: 'opening' },
            }},
          }},
        }},
        'd6': { next: {
          'Bb5+': { id: 'sicilian-moscow-variation', type: 'opening' },
          'd4 cxd4 Nxd4 Nf6 Nc3': { next: {
            'a6': { id: 'sicilian-najdorf', type: 'opening', next: {
              'Bg5': { id: 'sicilian-najdorf-bg5', type: 'defense', official: false },
              'Be3': { id: 'sicilian-najdorf-be3', type: 'defense', official: false },
            }},
            'g6': { id: 'sicilian-dragon', type: 'opening', next: {
              'Be3': { id: 'sicilian-dragon-be3', type: 'defense', official: false },
              'Be2': { id: 'sicilian-dragon-be2', type: 'defense', official: false },
            }},
            'e6': { id: 'sicilian-scheveningen', type: 'opening' },
            'Nc6': { id: 'sicilian-classical-defense', type: 'defense' },
          }},
        }},
        'e6 d4 cxd4 Nxd4': { next: {
          'Nc6': { id: 'sicilian-taimanov', type: 'opening', next: {
            'Nc3 Qc7': { id: 'sicilian-taimanov-main-line', type: 'opening' },
          }},
          'a6': { id: 'sicilian-kan', type: 'opening' },
        }},
      }},
      'c3': { id: 'sicilian-alapin', type: 'opening', next: {
        'd5': { id: 'sicilian-alapin-d5', type: 'defense', official: false },
        'Nf6': { id: 'sicilian-alapin-nf6', type: 'defense', official: false },
      }},
      'Nc3': { id: 'closed-sicilian', type: 'opening', next: {
        'Nc6 g3': { id: 'closed-sicilian-classical-variation', type: 'opening' },
        'd6 f4': { id: 'closed-sicilian-grand-prix-attack', type: 'opening' },
      }},
      'f4': { id: 'sicilian-grand-prix-attack', type: 'opening' },
      'Bc4': { id: 'sicilian-bowdler-attack', type: 'opening' },
      'd4 cxd4 c3': { id: 'smith-morra-gambit', type: 'gambit', next: {
        'dxc3': { id: 'smith-morra-gambit-dxc3', type: 'defense', official: false },
        'Nf6': { id: 'smith-morra-gambit-nf6', type: 'defense', official: false },
      }},
    }},
    'e6': { id: 'french-defense', type: 'defense', next: {
      'd4 d5': { id: 'french-defense-main-line', type: 'defense', next: {
        'e5': { id: 'french-defense-advance-variation', type: 'defense' },
        'Nd2': { id: 'french-defense-tarrasch', type: 'defense', next: {
          'Nf6 e5': { id: 'french-defense-tarrasch-advance-variation', type: 'defense' },
        }},
        'Nc3': { next: {
          'Bb4': { id: 'french-defense-winawer', type: 'defense', next: {
            'e5': { id: 'french-defense-winawer-advance-variation', type: 'defense' },
          }},
          'Nf6': { id: 'french-defense-classical', type: 'defense' },
        }},
        'exd5 exd5': { id: 'french-defense-exchange-variation', type: 'defense', next: {
          'c4': { id: 'french-defense-exchange-variation-with-c4', type: 'defense' },
        }},
      }},
    }},
    'c6': { id: 'caro-kann-defense', type: 'defense', next: {
      'Bc4': { id: 'caro-kann-defense-hillbilly-attack', type: 'defense' },
      'd4 d5': { id: 'caro-kann-defense-main-line', type: 'defense', next: {
        'e5 Bf5': { id: 'caro-kann-advance-variation', type: 'opening' },
        'exd5 cxd5': { id: 'caro-kann-exchange-variation', type: 'opening', next: {
          'c4': { id: 'caro-kann-panov-botvinnik-attack', type: 'opening' },
        }},
        'Nc3 dxe4 Nxe4': { next: {
          'Bf5 Ng3 Bg6': { id: 'caro-kann-classical', type: 'opening', next: {
            'h4': { id: 'caro-kann-classical-attack', type: 'opening' },
          }},
          'Nf6 Ng5 h6 Nxf7': { id: 'caro-kann-alien-gambit', type: 'gambit' },
        }},
        'Nd2 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': { id: 'caro-kann-alien-gambit-nd2-variation', type: 'gambit' },
      }},
    }},
    'd5': { id: 'scandinavian-defense', type: 'defense', next: {
      'Nf3': { id: 'tennison-gambit', type: 'gambit', next: {
        'dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6+ Kxg6 Qxd8': { id: 'intercontinental-ballistic-missile-opening', type: 'opening' },
      }},
      'exd5': { next: {
        'Nf6': { id: 'modern-scandinavian-defense', type: 'defense', next: {
          'c4': { id: 'scandinavian-icelandic-gambit', type: 'gambit' },
        }},
        'Qxd5 Nc3 Qa5': { id: 'scandinavian-defense-main-line', type: 'defense', next: {
          'd4': { id: 'scandinavian-modern-variation', type: 'opening' },
        }},
      }},
    }},
    'Nf6': { id: 'alekhines-defense', type: 'defense', next: {
      'e5 Nd5': { next: {
        'd4 d6': { id: 'alekhines-defense-main-line', type: 'defense' },
        'c4 Nb6 d4': { id: 'alekhines-defense-four-pawns-attack', type: 'defense' },
      }},
      'Nc3': { id: 'alekhines-defense-nc3', type: 'defense', official: false },
    }},
    'd6': { id: 'pirc-defense', type: 'defense', next: {
      'd4 Nf6 Nc3 g6': { id: 'pirc-defense-main-line', type: 'defense', next: {
        'f4': { id: 'pirc-defense-austrian-attack', type: 'defense' },
        'Be3': { id: 'pirc-defense-150-attack', type: 'defense' },
      }},
    }},
    'g6': { id: 'modern-defense', type: 'defense', next: {
      'd4 Bg7 Nc3 d6': { id: 'modern-defense-classical-variation', type: 'defense' },
    }},
    'b6': { id: 'owens-defense', type: 'defense' },
    'f6': { id: 'barnes-defense', type: 'defense' },
    'Nc6': { id: 'nimzowitsch-defense', type: 'defense' },
  }},
  'd4': { id: 'queens-pawn-opening', type: 'opening', next: {
    'd5': { id: 'queens-pawn-game', type: 'opening', next: {
      'c4': { id: 'queens-gambit', type: 'gambit', next: {
        'e6': { id: 'queens-gambit-declined', type: 'gambit', next: {
          'Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7': { id: 'queens-gambit-declined-orthodox', type: 'gambit' },
        }},
        'dxc4': { id: 'queens-gambit-accepted', type: 'gambit', next: {
          'Nf3': { id: 'queens-gambit-accepted-nf3', type: 'defense', official: false },
          'e3': { id: 'queens-gambit-accepted-e3', type: 'defense', official: false },
        }},
        'c6': { id: 'slav-defense', type: 'defense', next: {
          'Nf3 Nf6 Nc3 e6': { id: 'semi-slav-defense', type: 'defense' },
        }},
        'e5': { id: 'albin-countergambit', type: 'counterattack', next: {
          'dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+': { id: 'albin-countergambit-lasker-trap', type: 'trap' },
        }},
      }},
      'Nf3': { id: 'queens-pawn-game-2-nf3', type: 'opening' },
      'Bf4': { id: 'london-system', type: 'system', next: {
        'c5': { id: 'london-system-c5', type: 'defense', official: false },
        'Nf6': { id: 'london-system-nf6', type: 'defense', official: false },
      }},
      'e4': { id: 'blackmar-diemer-gambit', type: 'gambit', next: {
        'dxe4 Nc3 Nf6 f3': { id: 'blackmar-diemer-gambit-main-line', type: 'gambit' },
      }},
    }},
    'Nf6': { id: 'indian-defense', type: 'defense', next: {
      'Bf4': { id: 'london-system-2', type: 'system', next: {
        'c5': { id: 'london-system-2-c5', type: 'defense', official: false },
      }},
      'Bg5': { id: 'trompowsky-attack', type: 'opening', next: {
        'Ne4': { id: 'trompowsky-attack-ne4', type: 'defense', official: false },
        'e6': { id: 'trompowsky-attack-e6', type: 'defense', official: false },
      }},
      'c4': { next: {
        'g6': { id: 'kings-indian-defense', type: 'defense', next: {
          'Nc3': { next: {
            'd5': { id: 'grunfeld-defense', type: 'defense', next: {
              'cxd5': { id: 'grunfeld-defense-cxd5', type: 'defense', official: false },
            }},
            'Bg7 e4 d6 Nf3 O-O Be2 e5': { id: 'kings-indian-classical-variation', type: 'opening', next: {
              'O-O': { id: 'kings-indian-classical-variation-castle', type: 'defense', official: false },
              'd5': { id: 'kings-indian-classical-variation-d5', type: 'defense', official: false },
            }},
          }},
        }},
        'e5': { id: 'budapest-gambit', type: 'gambit', next: {
          'dxe5': { id: 'budapest-gambit-dxe5', type: 'defense', official: false },
        }},
        'e6': { next: {
          'g3': { id: 'catalan-opening', type: 'opening', next: {
            'd5': { id: 'catalan-opening-d5', type: 'defense', official: false },
            'c5': { id: 'catalan-opening-c5', type: 'defense', official: false },
          }},
          'Nc3 Bb4': { id: 'nimzo-indian-defense', type: 'defense', next: {
            'Qc2': { id: 'nimzo-indian-defense-qc2', type: 'defense', official: false },
            'e3': { id: 'nimzo-indian-defense-e3', type: 'defense', official: false },
          }},
          'Nf3 b6': { id: 'queens-indian-defense', type: 'defense' },
        }},
        'c5 d5': { id: 'benoni-defense', type: 'defense', next: {
          'b5': { id: 'benko-gambit', type: 'gambit', next: {
            'cxb5': { id: 'benko-gambit-cxb5', type: 'defense', official: false },
            'Nf3': { id: 'benko-gambit-nf3', type: 'defense', official: false },
          }},
          'e6': { id: 'benoni-defense-e6', type: 'defense', official: false },
        }},
      }},
      'Nf3': { next: {
        'g6': { id: 'kings-indian-2-nf3', type: 'opening' },
        'e6 Bf4': { id: 'london-system-3', type: 'system' },
      }},
      'Nc3 d5 Bf4': { id: 'jobava-london-system', type: 'system' },
    }},
    'f5': { id: 'dutch-defense', type: 'defense', next: {
      'g3': { id: 'dutch-defense-g3', type: 'defense', official: false },
    }},
    'e6': { id: 'french-defense-queens-pawn', type: 'defense' },
    'd6': { id: 'anti-indian-defense', type: 'defense' },
    'e5': { id: 'englund-gambit', type: 'gambit', next: {
      'dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+': { id: 'englund-gambit-trap', type: 'trap' },
    }},
  }},
  'c4': { id: 'english-opening', type: 'opening', next: {
    'e5': { id: 'english-reversed-sicilian', type: 'opening', next: {
      'Nc3 Nf6': { next: {
        'Nf3 Nc6 g3': { id: 'english-four-knights', type: 'opening' },
        'g3 d5 cxd5 Nxd5 Bg2': { id: 'english-reversed-dragon', type: 'opening' },
      }},
    }},
    'c5': { id: 'symmetrical-english', type: 'opening', next: {
      'Nc3 Nc6 g3 g6 Bg2 Bg7': { id: 'symmetrical-english-double-fianchetto-variation', type: 'opening' },
    }},
    'Nf6': { id: 'english-anglo-indian-defense', type: 'defense' },
    'f5': { id: 'english-dutch-defense', type: 'defense' },
    'g6': { id: 'english-modern-defense', type: 'defense' },
    'e6 Nf3 d5 g3 Nf6 Bg2': { id: 'english-neo-catalan', type: 'opening' },
  }},
  'Nf3': { id: 'reti-opening', type: 'opening', next: {
    'd5': { id: 'reti-main-line', type: 'opening', next: {
      'c4': { id: 'reti-reversed-queens-gambit', type: 'gambit', next: {
        'd4': { id: 'reti-d4-advance', type: 'opening' },
        'e6': { id: 'reti-reversed-queens-gambit-e6', type: 'defense', official: false },
      }},
      'g3': { id: 'reti-kings-indian-attack-g3', type: 'opening' },
    }},
    'c5': { id: 'reti-sicilian-variation', type: 'opening' },
    'Nf6 g3': { id: 'reti-kings-indian-attack', type: 'opening' },
  }},
  'b3': { id: 'larsens-opening', type: 'opening', next: {
    'e5 Bb2 Nc6 e3': { id: 'larsens-opening-main-line', type: 'opening' },
  }},
  'f4': { id: 'birds-opening', type: 'opening', next: {
    'e5': { id: 'froms-gambit', type: 'gambit' },
    'd5 Nf3 Nf6 e3': { id: 'birds-opening-main-line', type: 'opening' },
  }},
  'g3': { id: 'benkos-opening', type: 'opening' },
  'b4': { id: 'polish-opening', type: 'opening' },
  'e3': { id: 'vant-kruijs-opening', type: 'opening', next: {
    'e5 d3 d5 Ne2 Nc6 Nd2 Nf6 Ng3': { id: 'cow-opening', type: 'opening' },
  }},
  'Nc3': { id: 'dunst-opening', type: 'opening' },
  'g4': { id: 'grobs-attack', type: 'opening' },
  'a3': { id: 'anderssens-opening', type: 'opening' },
  'h3': { id: 'clemenz-opening', type: 'opening' },
  'Nh3': { id: 'amar-opening', type: 'opening' },
  'Na3': { id: 'durkin-opening', type: 'opening' },
  'f3': { id: 'barnes-opening', type: 'opening', next: {
    'e5': { next: {
      'Kf2': { id: 'hammerschlag-opening', type: 'opening' },
      'g4 Qh4#': { id: 'fools-mate', type: 'trap' },
    }},
  }},
  'h4': { id: 'desprez-opening', type: 'opening' },
  'a4 e5 h4': { id: 'crab-opening', type: 'opening' },
};
