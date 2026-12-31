import type { Book } from '../../layers/types.ts';

export default {
  d4: { weight: 104, next: {
    Nf6: { weight: 0, next: {
      Bg5: { weight: 56, next: {
        Ne4: { weight: 0, next: {
          Bf4: { weight: 10 },
        } },
        e6: { weight: 0, next: {
          e4: { weight: 6, next: {
            h6: { weight: 0, next: {
              Bxf6: { weight: 6, next: {
                Qxf6: { weight: 0 },
              } },
            } },
          } },
        } },
      } },
    } },
    d5: { weight: 24, next: {
      Bf4: { weight: 30, next: {
        Nf6: { weight: 0, next: {
          e3: { weight: 30, next: {
            c5: { weight: 0, next: {
              c3: { weight: 30, next: {
                Nc6: { weight: 0, next: {
                  Nd2: { weight: 30 },
                } },
              } },
            } },
          } },
        } },
        c5: { weight: 8 },
      } },
      Bg5: { weight: 8 },
      c4: { weight: 0, next: {
        c6: { weight: 16, next: {
          Nf3: { weight: 0, next: {
            Nf6: { weight: 16, next: {
              Nc3: { weight: 0, next: {
                dxc4: { weight: 16 },
              } },
            } },
          } },
        } },
      } },
    } },
    g6: { weight: 14, next: {
      e4: { weight: 10, next: {
        Bg7: { weight: 0, next: {
          Nc3: { weight: 10 },
        } },
      } },
      c4: { weight: 0, next: {
        Bg7: { weight: 14, next: {
          Nc3: { weight: 0, next: {
            d6: { weight: 14 },
          } },
        } },
      } },
    } },
    b6: { weight: 10, next: {
      c4: { weight: 0, next: {
        Bb7: { weight: 10 },
      } },
    } },
    Na6: { weight: 5 },
  } },
  e4: { weight: 68, next: {
    e5: { weight: 0, next: {
      Nf3: { weight: 34, next: {
        Nc6: { weight: 0, next: {
          Bc4: { weight: 22, next: {
            Bc5: { weight: 0, next: {
              c3: { weight: 22, next: {
                Nf6: { weight: 0, next: {
                  d3: { weight: 22 },
                } },
              } },
            } },
          } },
          d4: { weight: 12, next: {
            exd4: { weight: 0, next: {
              Nxd4: { weight: 12 },
            } },
          } },
        } },
      } },
    } },
    c5: { weight: 0, next: {
      c3: { weight: 8, next: {
        d5: { weight: 0, next: {
          exd5: { weight: 8, next: {
            Qxd5: { weight: 0, next: {
              d4: { weight: 8 },
            } },
          } },
        } },
      } },
      Nf3: { weight: 8, next: {
        d6: { weight: 0, next: {
          d4: { weight: 8, next: {
            cxd4: { weight: 0, next: {
              Nxd4: { weight: 8, next: {
                Nf6: { weight: 0, next: {
                  Nc3: { weight: 8 },
                } },
              } },
            } },
          } },
        } },
      } },
    } },
    c6: { weight: 52, next: {
      d4: { weight: 10, next: {
        d5: { weight: 46, next: {
          e5: { weight: 10, next: {
            Bf5: { weight: 24, next: {
              Nf3: { weight: 10, next: {
                e6: { weight: 24, next: {
                  Be2: { weight: 10, next: {
                    c5: { weight: 24 },
                  } },
                } },
              } },
            } },
          } },
          exd5: { weight: 0, next: {
            cxd5: { weight: 12, next: {
              Bd3: { weight: 0, next: {
                Nc6: { weight: 12, next: {
                  c3: { weight: 0 },
                } },
              } },
            } },
          } },
          Nc3: { weight: 0, next: {
            dxe4: { weight: 10, next: {
              Nxe4: { weight: 0, next: {
                Bf5: { weight: 10 },
              } },
            } },
          } },
        } },
      } },
      Nc3: { weight: 0, next: {
        d5: { weight: 6, next: {
          Nf3: { weight: 0, next: {
            Bg4: { weight: 6, next: {
              h3: { weight: 0 },
            } },
          } },
        } },
      } },
    } },
    e6: { weight: 28, next: {
      d4: { weight: 8, next: {
        d5: { weight: 28, next: {
          e5: { weight: 8, next: {
            c5: { weight: 12, next: {
              c3: { weight: 8, next: {
                Nc6: { weight: 12, next: {
                  Nf3: { weight: 8, next: {
                    Qb6: { weight: 12 },
                  } },
                } },
              } },
            } },
          } },
          Nc3: { weight: 0, next: {
            Nf6: { weight: 16, next: {
              e5: { weight: 0, next: {
                Nfd7: { weight: 16, next: {
                  f4: { weight: 0, next: {
                    c5: { weight: 16 },
                  } },
                } },
              } },
            } },
          } },
        } },
      } },
    } },
    d5: { weight: 28, next: {
      exd5: { weight: 0, next: {
        Qxd5: { weight: 22, next: {
          Nc3: { weight: 0, next: {
            Qa5: { weight: 22, next: {
              d4: { weight: 0, next: {
                Nf6: { weight: 22, next: {
                  Nf3: { weight: 0, next: {
                    c6: { weight: 22 },
                  } },
                } },
              } },
            } },
          } },
        } },
        Nf6: { weight: 6 },
      } },
    } },
    g6: { weight: 8, next: {
      d4: { weight: 0, next: {
        Bg7: { weight: 8 },
      } },
    } },
  } },
  c4: { weight: 18, next: {
    e5: { weight: 4, next: {
      Nc3: { weight: 18, next: {
        Nf6: { weight: 0, next: {
          g3: { weight: 18 },
        } },
      } },
    } },
    c6: { weight: 10, next: {
      Nc3: { weight: 0, next: {
        d5: { weight: 10 },
      } },
    } },
  } },
  b3: { weight: 12, next: {
    e5: { weight: 0, next: {
      Bb2: { weight: 12, next: {
        Nc6: { weight: 0, next: {
          e3: { weight: 12 },
        } },
      } },
    } },
  } },
  Na3: { weight: 4 },
  Nf3: { weight: 0, next: {
    d5: { weight: 24, next: {
      g3: { weight: 0, next: {
        c6: { weight: 14, next: {
          Bg2: { weight: 0, next: {
            Bg4: { weight: 14 },
          } },
        } },
      } },
      d4: { weight: 0, next: {
        Nf6: { weight: 10 },
      } },
    } },
  } },
} satisfies Book;
