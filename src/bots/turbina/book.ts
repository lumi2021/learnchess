import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 3, next: {
    c5: { weight: 3 },
    e5: { weight: 2 },
  } },
  d4: { weight: 3, next: {
    Nf6: { weight: 3 },
    d5: { weight: 2 },
  } },
  c4: { weight: 1 },
  Nf3: { weight: 1 },
} satisfies Book;
