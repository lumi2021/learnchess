import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 5, next: {
    e5: { weight: 1, next: {
      Nf3: { weight: 5, next: {
        Nc6: { weight: 1, next: {
          Bc4: { weight: 4 },
          d4: { weight: 1 },
          Bb5: { weight: 0, next: {
            a6: { weight: 1 },
          } },
        } },
      } },
    } },
    c5: { weight: 3 },
  } },
  d4: { weight: 2, next: {
    d5: { weight: 2, next: {
      c4: { weight: 2, next: {
        c6: { weight: 2 },
      } },
    } },
  } },
} satisfies Book;
