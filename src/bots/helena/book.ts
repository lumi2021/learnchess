import type { Book } from '../../layers/types.ts';

export default {
  d4: { weight: 3, next: {
    Nf6: { weight: 2, next: {
      c4: { weight: 0, next: {
        e6: { weight: 2 },
      } },
    } },
    d5: { weight: 2, next: {
      c4: { weight: 0, next: {
        c6: { weight: 2 },
      } },
    } },
  } },
  e4: { weight: 2, next: {
    c5: { weight: 2 },
    e5: { weight: 2, next: {
      Nf3: { weight: 0, next: {
        Nc6: { weight: 2, next: {
          Bb5: { weight: 0, next: {
            a6: { weight: 2 },
          } },
        } },
      } },
    } },
  } },
} satisfies Book;
