import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 9, next: {
    e5: { weight: 0, next: {
      f4: { weight: 4 },
      Nf3: { weight: 2, next: {
        Nc6: { weight: 0, next: {
          Bc4: { weight: 2, next: {
            Bc5: { weight: 0, next: {
              b4: { weight: 2 },
            } },
          } },
        } },
      } },
      Nc3: { weight: 1 },
    } },
    c5: { weight: 0, next: {
      d4: { weight: 2 },
    } },
    d5: { weight: 2 },
  } },
  d4: { weight: 0, next: {
    e5: { weight: 1 },
  } },
} satisfies Book;
