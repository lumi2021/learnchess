import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 6, next: {
    e5: { weight: 0, next: {
      Qh5: { weight: 3 },
    } },
  } },
  h4: { weight: 1 },
  a4: { weight: 1 },
} satisfies Book;
