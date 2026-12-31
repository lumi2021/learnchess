import type { Book } from '../../layers/types.ts';

export default {
  d4: { weight: 0, next: {
    Nf6: { weight: 9, next: {
      c4: { weight: 0, next: {
        g6: { weight: 9, next: {
          Nc3: { weight: 0, next: {
            Bg7: { weight: 6, next: {
              e4: { weight: 0, next: {
                d6: { weight: 6 },
              } },
            } },
            d5: { weight: 3 },
          } },
        } },
      } },
    } },
  } },
  e4: { weight: 0, next: {
    g6: { weight: 4, next: {
      d4: { weight: 0, next: {
        Bg7: { weight: 4 },
      } },
    } },
    c5: { weight: 3, next: {
      Nf3: { weight: 0, next: {
        d6: { weight: 3, next: {
          d4: { weight: 0, next: {
            cxd4: { weight: 3, next: {
              Nxd4: { weight: 0, next: {
                Nf6: { weight: 3, next: {
                  Nc3: { weight: 0, next: {
                    g6: { weight: 3 },
                  } },
                } },
              } },
            } },
          } },
        } },
      } },
    } },
  } },
  Nf3: { weight: 4, next: {
    d5: { weight: 0, next: {
      g3: { weight: 4 },
    } },
  } },
  c4: { weight: 2, next: {
    e5: { weight: 0, next: {
      g3: { weight: 2 },
    } },
  } },
} satisfies Book;
