import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 5, next: {
    c5: { weight: 5, next: {
      Nf3: { weight: 4, next: {
        d6: { weight: 0, next: {
          d4: { weight: 4, next: {
            cxd4: { weight: 0, next: {
              Nxd4: { weight: 4, next: {
                Nf6: { weight: 0, next: {
                  Nc3: { weight: 4 },
                } },
              } },
            } },
          } },
        } },
      } },
    } },
    e5: { weight: 0, next: {
      Nf3: { weight: 1, next: {
        Nc6: { weight: 0, next: {
          d4: { weight: 1 },
        } },
      } },
    } },
  } },
  d4: { weight: 0, next: {
    Nf6: { weight: 3, next: {
      c4: { weight: 0, next: {
        g6: { weight: 3 },
      } },
    } },
  } },
} satisfies Book;
