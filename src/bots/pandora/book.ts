import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 8, next: {
    e5: { weight: 3, next: {
      Nf3: { weight: 0, next: {
        Nf6: { weight: 3, next: {
          Nxe5: { weight: 0, next: {
            Nc6: { weight: 3 },
          } },
        } },
      } },
      d4: { weight: 2, next: {
        exd4: { weight: 0, next: {
          c3: { weight: 2 },
        } },
      } },
      f4: { weight: 2 },
    } },
    c5: { weight: 2, next: {
      d4: { weight: 2, next: {
        cxd4: { weight: 0, next: {
          c3: { weight: 2 },
        } },
      } },
    } },
  } },
  d4: { weight: 2, next: {
    d5: { weight: 0, next: {
      e4: { weight: 2, next: {
        dxe4: { weight: 0, next: {
          Nc3: { weight: 2 },
        } },
      } },
    } },
    Nf6: { weight: 2, next: {
      c4: { weight: 0, next: {
        e5: { weight: 2 },
      } },
    } },
  } },
} satisfies Book;
