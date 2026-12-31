import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 13, next: {
    e5: { weight: 0, next: {
      Nf3: { weight: 10, next: {
        Nc6: { weight: 0, next: {
          Bc4: { weight: 10, next: {
            Bc5: { weight: 0, next: {
              c3: { weight: 6 },
            } },
            Nf6: { weight: 0, next: {
              d3: { weight: 4 },
            } },
          } },
        } },
      } },
      Bc4: { weight: 3 },
    } },
  } },
  d4: { weight: 1, next: {
    d5: { weight: 0, next: {
      Nf3: { weight: 1 },
    } },
  } },
} satisfies Book;
