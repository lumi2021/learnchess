import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 0, next: {
    e6: { weight: 3 },
  } },
  d4: { weight: 0, next: {
    Nf6: { weight: 1, next: {
      c4: { weight: 0, next: {
        e6: { weight: 1 },
      } },
    } },
  } },
  d3: { weight: 2 },
  e3: { weight: 2 },
  Nf3: { weight: 1 },
} satisfies Book;
