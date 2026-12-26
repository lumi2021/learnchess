/* Retrato próprio do professor (look.style 'coach'): rosto comprido, topete cacheado, óculos finos, cavanhaque,
   olhar arregalado e moletom vermelho no escuro. Com glow, os olhos acendem em vermelho. */
import type { Look, Mood } from '../bots';

const INK = '#1b1210';
const BROWS: Record<Mood, string> = {
  neutral: 'M31.500 28.500q7-3 14 0M54.500 28.500q7-3 14 0',
  happy: 'M31.500 27q7-4 14-.5M54.500 26.500q7-3.500 14 .5',
  sad: 'M31.500 30q7-1 13-5M55.500 25q6 4 13 5',
  surprised: 'M31.500 25.500q7-5 14-1M54.500 24.500q7-4 14 1',
  thinking: 'M31.500 29q7-2 14 .5M54.500 26q7-4 14-.5',
  smug: 'M31.500 29q7-1 14 .5M54.500 27q7-4 14-2',
  angry: 'M31.500 24.500l14 6M68.500 24.500l-14 6',
};
const MOUTH: Record<Mood, string> = {
  neutral: 'M44.500 57.500q5.500 1.400 11 0', happy: 'M43 56.500q7 5 14 0', sad: 'M44 59q6-3.500 12 0',
  surprised: 'M47 58a3 3 0 1 0 6 0a3 3 0 1 0-6 0', thinking: 'M45 58.500l10-2', smug: 'M44 57.500q7 3 13-2.500', angry: 'M44 59q6-4 12 0',
};

export function Coach({ look: l, mood, glow, id }: { look: Look; mood: Mood; glow?: boolean; id: string }) {
  const shirt = l.shirt ?? '#7d1118';
  const stare = !!l.stare;
  return (
    <>
      <rect width="100" height="100" fill={l.bg} />
      <g style={stare ? { filter: 'grayscale(.85) contrast(1.25) brightness(.85)' } : undefined}>
      {/* moletom */}
      <path d="M0 100q2-13 17-20l18-12q6 11 15 18q9-7 15-18l18 12q15 7 17 20z" fill={shirt} />
      <path d="M35 68q3 14 15 24q12-10 15-24" fill="none" stroke="#000" strokeWidth="2.500" opacity=".35" />
      <path d="M35 68q-9 9-8 17q10 0 23 11q13-11 23-11q1-8-8-17" fill="none" stroke="#fff" strokeWidth="1" opacity=".14" />

      {/* pescoço e orelhas */}
      <path d="M37 58l-1 13q6 11 14 14q8-3 14-14l-1-13z" fill="#b9836f" />
      <path d="M29 32q-6-3-5.500 6t6.500 11zM71 32q6-3 5.500 6t-6.500 11z" fill="#d29b88" />
      <path d="M27.500 36q-2 3 1 8M72.500 36q2 3-1 8" fill="none" stroke="#9c6252" strokeWidth=".9" />

      {/* rosto comprido, com as bochechas fundas */}
      <path d="M29 30q0-18 21-18t21 18l-1 17q-2 12-9 20q-5 6-11 6t-11-6q-7-8-9-20z" fill={l.skin} />
      <path d="M31 45q2 11 9 17q-3-9-1-14zM69 45q-2 11-9 17q3-9 1-14z" fill="#8d5347" opacity=".22" />
      <path d="M31.500 46q3 18 18.500 26q15.500-8 18.500-26q-5 7-10 6q-8.500-4-17 0q-5 1-10-6z" fill="#3a2a26" opacity=".16" />

      {/* cabelo: laterais curtas e topo alto, cacheado */}
      <path d="M28.500 35l-1-17q1-9 7-12l31-1q8 4 7 14l-1 16l-2.500-11q-1-6-7-7q-12-2-24 0q-6 1-7 7z" fill={l.hair} />
      {[[33, 10], [38, 6], [44, 4.500], [50, 5], [56, 4], [62, 5.500], [67, 9], [69, 14], [31, 15], [41, 10], [53, 9], [61, 11], [47, 12]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="4.600" fill={l.hair} />)}
      {[[36, 9], [45, 6], [55, 7], [64, 10], [40, 13], [51, 12], [59, 14]].map(([x, y]) => <path key={x + '-' + y} d={`M${x - 2} ${y}q1-3 4-1`} fill="none" stroke="#5a463c" strokeWidth=".9" strokeLinecap="round" />)}

      {/* olhos arregalados, com olheiras */}
      {[40, 60].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="37" rx="7.800" ry="6.400" fill="#6d3a44" opacity=".36" />
          <ellipse cx={x} cy="36.500" rx="5" ry={stare ? 2.400 : mood === 'smug' || mood === 'angry' ? 2.900 : 3.900} fill={glow ? '#3a0306' : '#f2ebe4'} />
          <circle cx={x} cy="36.800" r="2.300" fill={glow ? '#ff2a1f' : '#66767a'} />
          <circle cx={x} cy="36.800" r="1.050" fill={glow ? '#fff1c2' : INK} />
          <circle cx={x + 0.9} cy="35.800" r=".6" fill="#fff" />
          <path d={`M${x - 5.400} 35.500q5.400-5 10.800 0`} fill="none" stroke="#7a4a40" strokeWidth=".9" strokeLinecap="round" />
          <path d={`M${x - 4} 42.500q4 1.600 8 0`} fill="none" stroke="#8d5347" strokeWidth=".7" opacity=".7" />
        </g>
      ))}
      <path d={stare ? 'M31.500 30.500l14 2M68.500 30.500l-14 2' : BROWS[mood]} fill="none" stroke={l.hair} strokeWidth="2.300" strokeLinecap="round" />

      {/* nariz */}
      <path d="M48.500 36l-1.500 10q-2 3.500 1 4q2 1 4 0q3-.5 1-4l-1.500-10" fill="none" stroke="#9c6252" strokeWidth=".9" strokeLinejoin="round" />

      {/* bigode, cavanhaque e boca */}
      <path d="M40 54.500q3-4.500 10-3q7-1.500 10 3q1.500 5.500-1 8q0-7.500-9-7.500t-9 7.500q-2.500-2.500-1-8z" fill={l.hair} />
      <path d={stare ? 'M43.500 58h13' : MOUTH[mood]} fill={!stare && (mood === 'surprised' || mood === 'happy') ? '#5a1d1c' : 'none'} stroke="#8a3f3c" strokeWidth="1.500" strokeLinecap="round" />
      <path d="M41 61q3 2 6.500.5q2.500-3 5 0q3.500 1.500 6.500-.5q1 9-4.500 11.500q-4.500 2.500-9 0q-5.500-2.500-4.500-11.500z" fill={l.hair} />

      {/* óculos de armação fina */}
      <g fill="#cfe6ff" fillOpacity=".08" stroke="#d9d2c2" strokeWidth=".95">
        <rect x="31.500" y="30.500" width="16.500" height="12.500" rx="4" />
        <rect x="52" y="30.500" width="16.500" height="12.500" rx="4" />
        <path d="M48 34q2-1.800 4 0M31.500 34l-4 1M68.500 34l4 1" fill="none" />
      </g>

      </g>

      {/* sombra de cima para baixo: a testa e as órbitas quase somem, como num retrato iluminado por baixo */}
      {stare && (
        <>
          <linearGradient id={id + 'shade'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity=".85" />
            <stop offset="0.35" stopColor="#000" stopOpacity=".6" />
            <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <rect width="100" height="100" fill={`url(#${id}shade)`} />
          {!glow && [40, 60].map((x) => <circle key={x} cx={x} cy="36.800" r=".9" fill="#fff" />)}
        </>
      )}

      {/* o brilho passa por cima das lentes */}
      {glow && [40, 60].map((x) => <circle key={x} cx={x} cy="36.800" r="11" fill={`url(#${id}glow)`} />)}
    </>
  );
}
