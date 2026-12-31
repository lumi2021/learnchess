import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 14, next: {
    e5: { weight: 0, next: {
      f4: { weight: 5 },
      Nf3: { weight: 4, next: {
        Nc6: { weight: 0, next: {
          Bc4: { weight: 4, next: {
            Bc5: { weight: 0, next: {
              b4: { weight: 4 },
            } },
          } },
        } },
      } },
      d4: { weight: 3, next: {
        exd4: { weight: 0, next: {
          c3: { weight: 3 },
        } },
      } },
    } },
    c5: { weight: 0, next: {
      b4: { weight: 2 },
    } },
    d5: { weight: 1 },
  } },
  d4: { weight: 3, next: {
    d5: { weight: 0, next: {
      e4: { weight: 3 },
    } },
    Nf6: { weight: 2, next: {
      c4: { weight: 0, next: {
        e5: { weight: 2 },
      } },
    } },
  } },
} satisfies Book;
