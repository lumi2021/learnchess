import type { Book } from '../../layers/types.ts';

export default {
  e4: { weight: 0, next: {
    e5: { weight: 6, next: {
      Nf3: { weight: 0, next: {
        Nc6: { weight: 3, next: {
          Bb5: { weight: 0, next: {
            Nf6: { weight: 3, next: {
              'O-O': { weight: 0, next: {
                Nxe4: { weight: 3 },
              } },
            } },
          } },
        } },
        Nf6: { weight: 3 },
      } },
    } },
    c6: { weight: 2, next: {
      d4: { weight: 0, next: {
        d5: { weight: 2, next: {
          exd5: { weight: 0, next: {
            cxd5: { weight: 2 },
          } },
        } },
      } },
    } },
  } },
  d4: { weight: 0, next: {
    d5: { weight: 5, next: {
      c4: { weight: 0, next: {
        dxc4: { weight: 3 },
        c6: { weight: 2 },
      } },
    } },
  } },
  Nf3: { weight: 2, next: {
    d5: { weight: 0, next: {
      g3: { weight: 2 },
    } },
  } },
} satisfies Book;
