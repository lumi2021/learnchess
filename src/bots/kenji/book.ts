import type { Book } from '../../layers/types.ts';

export default {
  d4: { weight: 4, next: {
    d5: { weight: 0, next: {
      c4: { weight: 4 },
    } },
    Nf6: { weight: 3, next: {
      c4: { weight: 0, next: {
        e6: { weight: 3 },
      } },
    } },
  } },
  Nf3: { weight: 2 },
  c4: { weight: 2 },
  e4: { weight: 2, next: {
    e5: { weight: 0, next: {
      Nf3: { weight: 2, next: {
        Nc6: { weight: 0, next: {
          Bb5: { weight: 2 },
        } },
      } },
    } },
    c6: { weight: 2 },
  } },
} satisfies Book;
