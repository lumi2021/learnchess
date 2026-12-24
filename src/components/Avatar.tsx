/* Retrato desenhado dos bots, com expressões. */
import type { Look, Mood } from '../app/bots';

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
    </svg>
  );
}
