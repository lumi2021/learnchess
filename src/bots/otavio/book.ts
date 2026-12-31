import type { Book } from '../../layers/types.ts';

export default {
  d4: { weight: 3, next: {
    d5: { weight: 3, next: {
      Nf3: { weight: 3, next: {
        Nf6: { weight: 0, next: {
          Bf4: { weight: 3 },
        } },
      } },
    } },
  } },
  e4: { weight: 0, next: {
    c6: { weight: 3 },
    e6: { weight: 1 },
  } },
  c4: { weight: 1 },
} satisfies Book;
