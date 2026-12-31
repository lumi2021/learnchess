import type { Book } from '../../layers/types.ts';

export default {
  d4: { weight: 13, next: {
    d5: { weight: 3, next: {
      Bf4: { weight: 6, next: {
        Nf6: { weight: 0, next: {
          e3: { weight: 6, next: {
            c5: { weight: 0, next: {
              c3: { weight: 6 },
            } },
          } },
        } },
      } },
      Nf3: { weight: 3, next: {
        Nf6: { weight: 0, next: {
          Bf4: { weight: 3, next: {
            e6: { weight: 0, next: {
              e3: { weight: 3 },
            } },
          } },
        } },
      } },
    } },
    Nf6: { weight: 0, next: {
      Bf4: { weight: 4 },
    } },
  } },
  e4: { weight: 0, next: {
    c6: { weight: 4 },
  } },
} satisfies Book;
