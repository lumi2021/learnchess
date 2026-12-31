/* A bolinha de cada classificação: fundo colorido e símbolo branco (desenhos do app anterior). */
import type { Cls } from '../layers/analysis';
import type { Lang } from '../layers/types';
import { MARKS } from './analysis-text';

const GLYPHS = {
  book: 'M3 4.5c3-1.2 6-.9 8 .9v14.8c-2-1.6-5-1.9-8-.8zM21 4.500c-3-1.2-6-.9-8 .9v14.8c2-1.6 5-1.9 8-.8z',
  star: 'M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.6L12 17.1 6.1 20.5l1.4-6.6L2.6 9.4l6.6-.7z',
  thumb: 'M2.5 10.5h3.8v10H2.5zM8 10.8l3.4-7.1c1.5-.2 2.8 1.2 2.4 2.7l-.7 2.6h5.6c1.5 0 2.6 1.4 2.2 2.9l-1.7 6.4c-.3 1.1-1.3 1.9-2.4 1.9H8z',
  check: 'M3.6 12.6l2.6-2.6 3.6 3.6 8-8 2.6 2.6-10.6 10.6z',
  cross: 'M5.2 2.9L12 9.7l6.8-6.8 2.3 2.3-6.8 6.8 6.8 6.8-2.3 2.3-6.8-6.8-6.8 6.8-2.3-2.3 6.8-6.8-6.8-6.8z',
  arrow: 'M3 10h10V4.5L22 12l-9 7.500V14H3z',
};

export function ClsIcon({ cls, lang }: { cls: Cls; lang: Lang }) {
  const m = MARKS[cls];
  return (
    <span className="cls" style={{ background: m.color }} role="img" aria-label={m[lang]} title={m[lang]}>
      {m.glyph ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={GLYPHS[m.glyph]} /></svg> : m.sym}
    </span>
  );
}
