/* Retrato desenhado dos bots, com expressões. */
import type { Look, Mood } from '../bots';

const INK = '#2a1f18';
/* sobrancelhas e boca de cada expressão */
const FACE: Record<Mood, { brows: string; mouth: string; open?: boolean }> = {
  neutral: { brows: 'M16 22h6M28 22h6', mouth: 'M20 34h10' },
  happy: { brows: 'M16 21q3-2 6 0M28 21q3-2 6 0', mouth: 'M18 32q7 8 14 0z', open: true },
  sad: { brows: 'M16 23l6-3M28 20l6 3', mouth: 'M19 36q6-5 12 0' },
  surprised: { brows: 'M16 19q3-2 6 0M28 19q3-2 6 0', mouth: 'M22 35a3 3.5 0 1 0 6 0a3 3.5 0 1 0-6 0', open: true },
  thinking: { brows: 'M16 22h6M28 19l6 1', mouth: 'M21 35q5-1 8-3' },
  smug: { brows: 'M16 21h6M28 22l6-3', mouth: 'M19 33q7 5 13-2' },
  angry: { brows: 'M16 19l7 4M27 23l7-4', mouth: 'M19 36q6-4 12 0' },
};

export function Avatar({ look: l, mood = 'neutral', size = 46 }: { look: Look; mood?: Mood; size?: number }) {
  const f = FACE[mood];
  return (
    <svg className="face" width={size} height={size} viewBox="0 0 50 50" aria-hidden="true">
      <rect width="50" height="50" rx="8" fill={l.bg} />
      {l.style === 'cat' ? <Cat look={l} mood={mood} /> : <>
      {l.style === 'long' && <path d="M9 24q0-19 16-19t16 19v21H9z" fill={l.hair} />}
      {l.style === 'bun' && <circle cx="25" cy="8" r="7" fill={l.hair} />}
      <path d="M11 50q2-9 14-9t14 9z" fill="rgba(0,0,0,.3)" />
      {l.robot
        ? <><path d="M25 10V4" stroke={l.hair} strokeWidth="2" /><circle cx="25" cy="4" r="2.5" fill="#ffd34d" /><rect x="10" y="10" width="30" height="33" rx="8" fill={l.skin} /></>
        : <ellipse cx="25" cy="27" rx="14.5" ry="17" fill={l.skin} />}
      {l.beard && <path d="M11 29q1 17 14 17t14-17q-6 6-14 4q-8 2-14-4z" fill={l.hair} />}
      {(l.style === 'short' || l.style === 'long' || l.style === 'bun') && <path d="M10 25q-2-17 15-17t15 17q-3-9-9-10q-8 6-21 10z" fill={l.hair} />}
      {l.style === 'curly' && [[12, 19], [16, 12], [24, 9], [32, 11], [38, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={l.hair} />)}
      {l.style === 'bald' && !l.robot && <path d="M11 30q-2-8 3-13q-1 8 0 11zM39 30q2-8-3-13q1 8 0 11z" fill={l.hair} />}
      {l.style === 'cap' && <path d="M10 18q1-13 15-13t15 13h7v3H10z" fill={INK} />}
      <circle cx="19" cy="27" r="2.3" fill={INK} /><circle cx="31" cy="27" r="2.3" fill={INK} />
      {l.glasses && <path d="M13.5 27a5.5 5 0 1 0 11 0a5.5 5 0 1 0-11 0M25.500 27a5.5 5 0 1 0 11 0a5.5 5 0 1 0-11 0M24.500 26h1" fill="none" stroke={INK} strokeWidth="1.2" />}
      <path d={f.brows} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <path d={f.mouth} fill={f.open ? '#7a2c28' : 'none'} stroke={l.beard ? '#1c120c' : INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>}
    </svg>
  );
}

/* gato: orelhas, listras e olhos de fenda; quanto mais "satisfeito", mais fechados */
function Cat({ look: l, mood }: { look: Look; mood: Mood }) {
  const f = FACE[mood], wide = mood === 'surprised' || mood === 'happy', narrow = mood === 'smug' || mood === 'angry';
  return (
    <>
      <path d="M9 22L11 4l12 9zM41 22L39 4l-12 9z" fill={l.skin} />
      <path d="M12.500 16L13.500 9l5 4zM37.500 16l-1-7-5 4z" fill="#f4a6a0" />
      <ellipse cx="25" cy="29" rx="18" ry="16" fill={l.skin} />
      <path d="M25 13v7M19 14l2 6M31 14l-2 6M7.500 27h5M42.500 27h-5" stroke={l.hair} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="25" cy="36" rx="9" ry="6.500" fill="#fbe3c4" />
      {[18, 32].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="27" rx="4.500" ry={narrow ? 2 : wide ? 4.800 : 3.600} fill="#c8e05a" />
          <ellipse cx={x} cy="27" rx={wide ? 2.600 : 1} ry={narrow ? 1.900 : wide ? 3.600 : 3.200} fill={INK} />
        </g>
      ))}
      <path d="M22.500 32h5L25 35z" fill="#d9707a" />
      <path d="M25 35q-1 3-5 2M25 35q1 3 5 2" fill="none" stroke={INK} strokeWidth="1.200" strokeLinecap="round" />
      <path d="M15 34L5 32M15 37L6 39M35 34l10-2M35 37l9 2" stroke="#fff6e6" strokeWidth=".8" strokeLinecap="round" />
      <path d={f.brows} fill="none" stroke={l.hair} strokeWidth="1.400" strokeLinecap="round" transform="translate(0 -1)" />
    </>
  );
}
