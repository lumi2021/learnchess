/* Bandeiras dos personagens, desenhadas em SVG (30x20). */
import type { ReactNode } from 'react';
import type { Country, Lang } from '../layers/types';

const star = (cx: number, cy: number, r: number, fill: string, turn = 0) => (
  <polygon fill={fill} points={Array.from({ length: 10 }, (_, i) => {
    const a = (i * 36 - 90 + turn) * Math.PI / 180, d = i % 2 ? r * 0.4 : r;
    return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
  }).join(' ')} />
);
const bands = (colors: string[], vertical = false) => colors.map((c, i) => vertical
  ? <rect key={i} x={i * 30 / colors.length} width={30 / colors.length} height="20" fill={c} />
  : <rect key={i} y={i * 20 / colors.length} width="30" height={20 / colors.length} fill={c} />);
const cross = (field: string, outer: string, inner?: string) => (
  <>
    <rect width="30" height="20" fill={field} />
    <path d="M11 0V20M0 10H30" stroke={outer} strokeWidth={inner ? 5 : 4} />
    {inner && <path d="M11 0V20M0 10H30" stroke={inner} strokeWidth="2.5" />}
  </>
);

const FLAGS: Record<Country, { pt: string; en: string; draw: ReactNode }> = {
  br: { pt: 'Brasil', en: 'Brazil', draw: <><rect width="30" height="20" fill="#009b3a" /><path fill="#fedf00" d="M15 2 27.500 10 15 18 2.500 10z" /><circle cx="15" cy="10" r="4.600" fill="#002776" /><path fill="none" stroke="#fff" strokeWidth=".9" d="M10.600 9c3-.8 6.500-.1 8.800 2" /></> },
  us: { pt: 'Estados Unidos', en: 'United States', draw: <>{bands(Array.from({ length: 13 }, (_, i) => (i % 2 ? '#fff' : '#b22234')))}<rect width="13" height="10.77" fill="#3c3b6e" />{[2.2, 5.4, 8.6].flatMap((y) => [2.2, 5.4, 8.6, 11].map((x) => <circle key={x + '-' + y} cx={x} cy={y} r=".7" fill="#fff" />))}</> },
  no: { pt: 'Noruega', en: 'Norway', draw: cross('#ba0c2f', '#fff', '#00205b') },
  se: { pt: 'Suécia', en: 'Sweden', draw: cross('#006aa7', '#fecc00') },
  it: { pt: 'Itália', en: 'Italy', draw: <>{bands(['#008c45', '#f4f5f0', '#cd212a'], true)}</> },
  ar: { pt: 'Argentina', en: 'Argentina', draw: <>{bands(['#74acdf', '#fff', '#74acdf'])}<circle cx="15" cy="10" r="2.400" fill="#f6b40e" /></> },
  ng: { pt: 'Nigéria', en: 'Nigeria', draw: <>{bands(['#008751', '#fff', '#008751'], true)}</> },
  in: { pt: 'Índia', en: 'India', draw: <>{bands(['#ff9933', '#fff', '#138808'])}<circle cx="15" cy="10" r="2.600" fill="none" stroke="#000080" strokeWidth=".6" />{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d="M12.400 10h5.200" stroke="#000080" strokeWidth=".3" transform={`rotate(${a} 15 10)`} />)}</> },
  jp: { pt: 'Japão', en: 'Japan', draw: <><rect width="30" height="20" fill="#fff" /><circle cx="15" cy="10" r="6" fill="#bc002d" /></> },
  cn: { pt: 'China', en: 'China', draw: <><rect width="30" height="20" fill="#ee1c25" />{star(5, 5, 3, '#ffde00')}{star(10, 2, 1, '#ffde00', 25)}{star(12, 4, 1, '#ffde00', 46)}{star(12, 7, 1, '#ffde00')}{star(10, 9, 1, '#ffde00', 20)}</> },
};

export const countryName = (country: Country, lang: Lang) => FLAGS[country][lang];

export function Flag({ country, lang }: { country?: Country; lang: Lang }) {
  if (!country) return null;
  const flag = FLAGS[country];
  return <svg className="flag" viewBox="0 0 30 20" role="img" aria-label={flag[lang]}><title>{flag[lang]}</title>{flag.draw}</svg>;
}
