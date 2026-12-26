/* Retrato desenhado dos bots, com expressões. Tudo é SVG numa grade de 100 x 100, montado a partir de bot.look. */
import { useId } from 'react';
import type { Look, Mood } from '../bots';
import type { FaceShape } from '../bots/types';

const INK = '#2a1f18';

/* o rosto de cada expressão: sobrancelhas, abertura dos olhos (0..1), para onde olham e a boca */
interface Face {
  brows: string;
  lids: number;                       // quanto a pálpebra cobre o olho
  look: [number, number];             // deslocamento da pupila
  mouth: string;
  open?: boolean;
  teeth?: string;
}
const FACE: Record<Mood, Face> = {
  neutral: { brows: 'M34 42q6-3 12 0M54 42q6-3 12 0', lids: 0.12, look: [0, 0], mouth: 'M43 68q7 3 14 0' },
  happy: { brows: 'M34 40q6-5 12-1M54 39q6-4 12 1', lids: 0.05, look: [0, 0], mouth: 'M39 65q11 3 22 0q-3 11-11 11t-11-11z', open: true, teeth: 'M41 66q9 2 18 0l-1.500 3q-7.500 1.500-15 0z' },
  sad: { brows: 'M34 44q5-1 11-6M55 38q6 5 11 6', lids: 0.3, look: [0, 1.4], mouth: 'M42 71q8-7 16 0' },
  surprised: { brows: 'M34 37q6-6 12-1M54 36q6-5 12 1', lids: 0, look: [0, 0], mouth: 'M45 70a5 6 0 1 0 10 0a5 6 0 1 0-10 0', open: true },
  thinking: { brows: 'M34 42q6-2 12 1M54 38q6-5 12-1', lids: 0.18, look: [1.8, -1.6], mouth: 'M44 69q6-1 13-4' },
  smug: { brows: 'M34 42q6-1 12 1M54 40q6-6 12-3', lids: 0.48, look: [1.2, 0], mouth: 'M42 68q10 6 18-4' },
  angry: { brows: 'M34 37l13 7M66 37l-13 7', lids: 0.3, look: [0, 0], mouth: 'M41 71q9-6 18 0' },
};

/* contorno da cabeça de cada formato */
const HEAD: Record<FaceShape, string> = {
  oval: 'M27 47Q27 22 50 22T73 47q0 15-8 24q-7 8-15 8t-15-8q-8-9-8-24z',
  round: 'M23 50Q23 22 50 22t27 28q0 27-27 28q-27-1-27-28z',
  long: 'M31 44Q31 20 50 20t19 24l-1 27q-4 13-18 13t-18-13z',
  square: 'M26 45Q26 22 50 22t24 23v22l-10 13q-7 3-14 3t-14-3L26 67z',
  heart: 'M24 43Q25 21 50 21t26 22q-2 15-12 26q-8 11-14 11t-14-11q-10-11-12-26z',
  wide: 'M27 44Q28 22 50 22t23 22q8 18-2 28q-8 8-21 8t-21-8q-10-10-2-28z',
  diamond: 'M33 34Q38 22 50 22t17 12q12 15 6 25l-16 18q-7 5-14 0L27 59q-6-10 6-25z',
};

/* meia largura de cada cabeça na testa e na altura das orelhas, para cabelo, orelhas e acessórios acompanharem o formato
   (a oval é o molde: os desenhos são feitos sobre ela) */
const FIT: Record<FaceShape, { top: number; ear: number }> = {
  oval: { top: 23, ear: 22.5 }, round: { top: 26.5, ear: 26.5 }, long: { top: 19.5, ear: 18.8 }, square: { top: 24, ear: 23.8 },
  heart: { top: 26, ear: 23.5 }, wide: { top: 24, ear: 26 }, diamond: { top: 21, ear: 23.5 },
};
/* estica na largura, em volta do meio do rosto */
const widen = (k: number) => `translate(${50 - 50 * k} 0) scale(${k} 1)`;

/* clareia (t > 0) ou escurece (t < 0) uma cor #rrggbb */
function shade(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16), mix = t > 0 ? 255 : 0, k = Math.abs(t);
  const ch = (s: number) => Math.round(((n >> s) & 255) * (1 - k) + mix * k);
  return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
}

export function Avatar({ look: l, mood = 'neutral', size = 46, glow }: { look: Look; mood?: Mood; size?: number; glow?: boolean }) {
  const id = 'av' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const cat = l.style === 'cat';
  return (
    <svg className="face" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={id + 'bg'} cx="50%" cy="34%" r="75%">
          <stop offset="0" stopColor={shade(l.bg, 0.28)} />
          <stop offset="1" stopColor={shade(l.bg, -0.3)} />
        </radialGradient>
        <radialGradient id={id + 'sk'} cx="42%" cy="36%" r="70%">
          <stop offset="0" stopColor={shade(l.skin, 0.16)} />
          <stop offset="0.7" stopColor={l.skin} />
          <stop offset="1" stopColor={shade(l.skin, -0.16)} />
        </radialGradient>
        <radialGradient id={id + 'glow'}>
          <stop offset="0" stopColor="#ff2a1f" stopOpacity=".95" />
          <stop offset="0.45" stopColor="#ff2a1f" stopOpacity=".45" />
          <stop offset="1" stopColor="#ff2a1f" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id + 'c'}><rect width="100" height="100" rx="12" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="100" height="100" fill={`url(#${id}bg)`} />
        {cat ? <Cat look={l} mood={mood} skin={`url(#${id}sk)`} />
          : l.robot ? <Robot look={l} mood={mood} />
            : <Person look={l} mood={mood} skin={`url(#${id}sk)`} clip={id} />}
        {glow && (cat ? [35, 65] : l.robot ? [41, 59] : [40, 60]).map((x) => (
          <circle key={x} cx={x} cy={cat ? 52 : l.robot ? 49 : 50} r="11" fill={`url(#${id}glow)`} />
        ))}
      </g>
    </svg>
  );
}

function Person({ look: l, mood, skin, clip }: { look: Look; mood: Mood; skin: string; clip: string }) {
  /* cara parada e sombria: não muda com o humor */
  const f: Face = l.stare ? { brows: 'M34 42.500l12 2M66 42.500l-12 2', lids: 0.42, look: [0, 0], mouth: 'M43 69h14' } : FACE[mood];
  const head = HEAD[l.face ?? 'oval'], fit = FIT[l.face ?? 'oval'], hair = widen(fit.top / 23), hat = widen(Math.max(1.12, fit.top / 23));
  const line = shade(l.skin, -0.38), hairDark = shade(l.hair, -0.3), hairLight = shade(l.hair, 0.22);
  const extra = (x: string) => !!l.extras?.includes(x as never);
  const covered = l.style === 'cap' || extra('bucketHat');
  const beard = l.beardColor ?? l.hair;
  return (
    <>
      <g style={l.stare ? { filter: 'grayscale(.85) contrast(1.2) brightness(.8)' } : undefined}>
      {/* a barba é recortada pelo contorno da cabeça (e um pouco abaixo do queixo) */}
      <clipPath id={clip + 'b'}><path d={head} /><path d={head} transform="translate(0 3.500)" /></clipPath>
      {/* cabelo atrás da cabeça */}
      <g transform={hair}>
      {l.style === 'long' && <path d="M22 50Q20 16 50 16T78 50q3 24 6 36q-9 6-17 2H33q-8 4-17-2q3-12 6-36z" fill={hairDark} />}
      {l.style === 'bun' && <><circle cx="50" cy="15" r="12" fill={l.hair} /><path d="M41 13q9-8 18 0M42 19q8-5 16 0" fill="none" stroke={hairDark} strokeWidth="1.3" /></>}
      {l.style === 'curly' && [[27, 44], [73, 44], [25, 55], [75, 55]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="8" fill={hairDark} />)}

      {l.style === 'afro' && (
        <>
          <ellipse cx="50" cy="28" rx="26" ry="18" fill={l.hair} />
          {[[26, 33], [26, 24], [31, 17], [40, 12], [50, 10.5], [60, 12], [69, 17], [74, 24], [74, 33]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="5.500" fill={l.hair} />)}
        </>
      )}

      </g>

      <Outfit look={l} />

      {/* pescoço, orelhas e cabeça */}
      <path d="M42 68h16v14q-8 7-16 0z" fill={shade(l.skin, -0.14)} />
      {[50 - fit.ear, 50 + fit.ear].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="53" rx="4.500" ry="6.500" fill={l.skin} />
          <path d={x < 50 ? `M${x + 1} 50q-4 2-1 7` : `M${x - 1} 50q4 2 1 7`} fill="none" stroke={line} strokeWidth="1" />
        </g>
      ))}
      <path d={head} fill={skin} />

      <g clipPath={`url(#${clip}b)`}>
        {l.beard === true && (
          <>
            <path d="M0 46L28 49q3 13 12 14q4-5 10-2q6-3 10 2q9-1 12-14l28-3v54H0z" fill={beard} />
            <path d="M36 74q3 5 7 7M50 77v6M64 74q-3 5-7 7" fill="none" stroke={shade(beard, -0.25)} strokeWidth="1" strokeLinecap="round" />
          </>
        )}
        {l.beard === 'short' && <path d="M0 48L31 52q2 10 10 12q4-5 9-3q5-2 9 3q8-2 10-12l31-4v52H0z" fill={beard} opacity=".85" />}
        {l.beard === 'goatee' && <path d="M0 52L31 59q6 11 19 11t19-11l31-7v48H0z" fill={beard} opacity=".22" />}
        {l.beard === 'stubble' && <path d="M0 50L31 56q3 9 10 7q9-4 18 0q7 2 10-7l31-6v50H0z" fill={beard} opacity=".32" />}
      </g>
      {l.beard === 'goatee' && <path d="M42 63q8-4 16 0q2 5 0 9q-2 8-8 8t-8-8q-2-4 0-9zm2 3q-2 7 6 7t6-7q-6-2-12 0z" fillRule="evenodd" fill={beard} opacity=".92" />}
      {extra('muttonchops') && [false, true].map((mirror) => (
        /* costeletas largas, abertas para os lados, sem fechar no queixo */
        <g key={String(mirror)} transform={(mirror ? 'translate(100 0) scale(-1 1) ' : '') + hair}>
          <path d="M28 42h5q-2 12 1 19q3 7 10 8q-4 6-13 7l1-4q-7 2-13-1l5-3q-7-1-10-7l7 0q-4-5-2-11q3-6 9-8z" fill={l.hair} stroke={shade(l.hair, 0.34)} strokeWidth=".9" strokeLinejoin="round" />
          <path d="M25 49q-2 9 7 16M20 58q3 9 13 12" fill="none" stroke={hairLight} strokeWidth=".8" opacity=".6" strokeLinecap="round" />
        </g>
      ))}

      {/* bochechas */}
      {(extra('blush') || mood === 'happy') && [36, 64].map((x) => <ellipse key={x} cx={x} cy="61" rx="5.500" ry="3.200" fill="#e8695a" opacity=".32" />)}
      {extra('freckles') && [[34, 59], [38, 61], [33, 63], [62, 61], [66, 59], [67, 63]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r=".9" fill={line} opacity=".75" />)}

      {/* olhos: branco, íris, brilho e pálpebra */}
      {[40, 60].map((x) => {
        const ry = mood === 'surprised' ? 5.8 : 4.6, lid = ry * 2 * f.lids;
        return (
          <g key={x}>
            <clipPath id={clip + 'e' + x}><ellipse cx={x} cy="50" rx="6" ry={ry} /></clipPath>
            <g clipPath={`url(#${clip}e${x})`}>
              <rect x={x - 7} y={50 - ry - 1} width="14" height={ry * 2 + 2} fill="#fdfaf4" />
              <circle cx={x + f.look[0]} cy={50.400 + f.look[1]} r="3.300" fill={l.eyes ?? '#5b3a22'} />
              <circle cx={x + f.look[0]} cy={50.400 + f.look[1]} r="1.700" fill="#120c08" />
              <circle cx={x + f.look[0] + 1.200} cy={49 + f.look[1]} r="1" fill="#fff" />
              <rect x={x - 7} y={50 - ry - 1} width="14" height={lid + 1} fill={shade(l.skin, -0.06)} />
            </g>
            <path d={`M${x - 6} ${50 - ry + lid}q6-${f.lids > 0.3 ? 0.5 : 3 * (1 - f.lids)} 12 0`} fill="none" stroke={INK} strokeWidth="1.400" strokeLinecap="round" />
          </g>
        );
      })}

      <path d={f.brows} transform={extra('sunglasses') ? 'translate(0 -2.500)' : undefined} fill="none" stroke={l.style === 'bald' || l.hair === '#cfcfcf' || l.hair === '#e8e4dc' ? shade(l.hair, -0.35) : hairDark} strokeWidth="2.800" strokeLinecap="round" />
      <path d="M50 52q1 6-3 9q3 2.500 7 .5" fill="none" stroke={line} strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />

      {/* boca */}
      <path d={f.mouth} fill={f.open ? '#6d2420' : 'none'} stroke={l.beard ? '#1c120c' : shade(l.skin, -0.55)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {f.teeth && <path d={f.teeth} fill="#fff" />}
      {extra('mustache') && <path d="M50 63q-4-3-9 0q-4 3-8 1q3 6 10 4q4-1 7-3q3 2 7 3q7 2 10-4q-4 2-8-1q-5-3-9 0z" fill={shade(l.hair, -0.08)} />}

      {/* cabelo na frente */}
      <g transform={hair}>
      {l.style === 'short' && !covered && (
        <>
          <path d="M26 50Q21 18 50 17q30 0 24 33q-2-9-6-15q-8 6-20 6q-10 0-16-3q-5 5-6 12z" fill={l.hair} />
          <path d="M34 25q9-7 22-4M40 31q10-1 19-8" fill="none" stroke={hairLight} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {(l.style === 'long' || l.style === 'bun') && (
        <>
          <path d="M27 49Q23 19 50 19t23 30q-4-11-12-17q-8 9-28 11q-4 2-6 6z" fill={l.hair} />
          <path d="M35 27q10-7 22-3M32 36q14-2 24-10" fill="none" stroke={hairLight} strokeWidth="1.800" strokeLinecap="round" />
        </>
      )}
      {l.style === 'curly' && (
        <>
          {[[30, 36], [34, 25], [45, 19], [57, 19], [67, 26], [71, 37], [40, 29], [52, 26], [62, 32]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="9" fill={l.hair} />)}
          <path d="M30 26q3-4 7-3M46 16q5-3 9 0M64 23q4 1 5 5M48 27q3-2 6 0" fill="none" stroke={hairLight} strokeWidth="1.800" strokeLinecap="round" />
        </>
      )}
      {l.style === 'afro' && (
        <>
          <path d="M27 40Q25 19 50 19t23 21q-4-8-9-10q-14-4-28 0q-5 2-9 10z" fill={l.hair} />
          {[[32, 20], [43, 15], [57, 15], [68, 21], [28, 29], [39, 24], [52, 22], [63, 24], [72, 30]].map(([x, y]) => <path key={x + '-' + y} d={`M${x - 3} ${y}q3-4 6 0`} fill="none" stroke={shade(l.hair, 0.24)} strokeWidth="1.200" strokeLinecap="round" />)}
        </>
      )}
      {l.style === 'spiky' && !covered && (
        <>
          <path d="M27 45Q23 25 33 19l1 5l5-11l3 8l8-10l3 8l9-7l-1 8l9-2l-4 6q10 6 7 21q-3-10-9-13q-13 3-28 0q-7 3-9 13z" fill={l.hair} />
          <path d="M37 22l5-5M50 19l6-5M62 22l5-2" stroke={hairLight} strokeWidth="1.500" strokeLinecap="round" />
        </>
      )}
      {l.style === 'quiff' && (
        <>
          <path d="M27 48Q22 25 34 20q4-12 22-12q19 1 19 18q1 8-2 22q-1-12-7-17q-12 4-28 0q-8 4-11 17z" fill={l.hair} />
          <path d="M37 24q5-13 23-12M44 27q8-12 25-7M33 30q1-5 4-7" fill="none" stroke={hairLight} strokeWidth="2.200" strokeLinecap="round" />
        </>
      )}
      {l.style === 'bald' && (
        <>
          <path d="M27 52q-5-10 3-22q-1 10 3 15zM73 52q5-10-3-22q1 10-3 15z" fill={l.hair} />
          <ellipse cx="42" cy="30" rx="9" ry="4" fill="#fff" opacity=".22" transform="rotate(-24 42 30)" />
        </>
      )}
      {l.style === 'cap' && (
        <>
          <path d="M26 46q-1-8 3-12h42q4 4 3 12l-5-6H31z" fill={l.hair} />
          <path d="M27 37q-1-22 23-22t23 22z" fill={l.accent ?? '#26344d'} />
          <path d="M25 37q25-9 50 0q4 5-1 6q-24-7-48 0q-5-1-1-6z" fill={shade(l.accent ?? '#26344d', -0.3)} />
          <path d="M50 16v18M37 19q-5 7-5 15M63 19q5 7 5 15" fill="none" stroke="#fff" strokeWidth=".8" opacity=".3" />
          <circle cx="50" cy="27" r="4.500" fill="#f2eee5" />
        </>
      )}
      <g transform={hat}>
      {extra('bucketHat') && (
        <>
          <path d="M26 46q-1-7 2-10h44q3 3 2 10l-4-4H30z" fill={l.hair} />
          <path d="M31 36l4-19q15-6 30 0l4 19z" fill="#8a8a55" />
          <path d="M33 29q17-5 34 0l1 6q-18-5-36 0z" fill="#5f5f38" />
          <path d="M17 41q33-17 66 0q2 4-3 4q-30-12-60 0q-5 0-3-4z" fill="#74743f" />
          <path d="M62 27q6-1 5 5q-1 4-4 2" fill="none" stroke="#e8e4dc" strokeWidth="1.300" /><circle cx="62" cy="26" r="2" fill="#e05545" />
        </>
      )}
      </g>
      <g transform={hair}>
      {extra('headband') && (
        <>
          <path d="M27 36q23-8 46 0l1 7q-24-8-48 0z" fill="#f4efe4" />
          <circle cx="50" cy="35.500" r="3.200" fill="#c2352b" />
          <path d="M73 38q9 0 13 9l-6-2l1 9q-6-6-9-13z" fill="#f4efe4" />
        </>
      )}
      </g>

      {l.style === 'curlytop' && (
        /* laterais curtas e um topo alto de cachos miúdos */
        <>
          <path d="M27 48q-4-21 7-28q16-9 32 0q11 7 7 28q-2-11-6-17q-17-5-34 0q-4 6-6 17z" fill={l.hair} />
          {[[31, 27], [33, 20], [39, 16], [46, 14], [54, 14], [61, 16], [67, 20], [69, 27], [38, 24], [46, 22], [54, 22], [62, 24], [42, 27], [50, 27], [58, 27]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="6" fill={l.hair} />)}
          <path d="M34 20q2-4 6-2M46 11q4-3 8 0M62 15q4 0 5 4M45 23q3-3 6 0M55 25q3-2 5 1" fill="none" stroke={hairLight} strokeWidth="1.500" strokeLinecap="round" />
        </>
      )}
      </g>

      {l.glasses && (
        <g fill="none" stroke={INK} strokeWidth="1.800">
          <rect x="31" y="43" width="17" height="14" rx="6" fill="#bfe3ff" fillOpacity=".14" />
          <rect x="52" y="43" width="17" height="14" rx="6" fill="#bfe3ff" fillOpacity=".14" />
          <path d="M48 48q2-2 4 0M31 48l-5-2M69 48l5-2" />
          <path d="M34 47l4-2M55 47l4-2" stroke="#fff" strokeWidth="1.200" opacity=".7" strokeLinecap="round" />
        </g>
      )}
      {extra('sunglasses') && (
        <g stroke="#0b0b0d" strokeWidth="1.800">
          <path d="M31 44h16q2 0 1.500 3q-1 10-9 10t-9.500-10q-.5-3 1-3zM53 44h16q1.500 0 1 3q-1.500 10-9.500 10t-9-10q-.5-3 1.500-3z" fill="#16181d" />
          <path d="M48 47q2-2.500 4 0M31 46l-5-1M69 46l5-1" fill="none" />
          <path d="M34 48l5-2.500M56 48l5-2.500" fill="none" stroke="#fff" strokeWidth="1.400" opacity=".55" strokeLinecap="round" />
        </g>
      )}
      {extra('earrings') && [50 - fit.ear - 1, 50 + fit.ear + 1].map((x) => <g key={x}><circle cx={x} cy="61" r="2.300" fill="#ffd34d" /><circle cx={x - 0.7} cy="60.300" r=".7" fill="#fff" /></g>)}
      <g transform={hair}>
      {extra('headset') && (
        <>
          <path d="M25 50Q22 13 50 13t25 37" fill="none" stroke="#23262b" strokeWidth="4" />
          {[20, 72].map((x) => <rect key={x} x={x} y="44" width="8" height="18" rx="4" fill="#23262b" />)}
          <path d="M24 59q1 13 16 13" fill="none" stroke="#23262b" strokeWidth="2" /><rect x="39" y="69.500" width="7" height="5" rx="2.500" fill="#e05545" />
        </>
      )}
      </g>
      </g>
      {/* sombra de cima para baixo na cara parada */}
      {l.stare && (
        <>
          <linearGradient id={clip + 'd'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity=".8" />
            <stop offset="0.45" stopColor="#000" stopOpacity=".4" />
            <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <rect width="100" height="100" fill={`url(#${clip}d)`} />
          {[40, 60].map((x) => <circle key={x} cx={x} cy="50.500" r="1" fill="#fff" />)}
        </>
      )}
      {mood === 'surprised' && <path d="M78 33q5 7 0 9t0-9z" fill="#8fd0f5" />}
      {mood === 'angry' && <path d="M73 24l3 4 4-3M73 32l3-4 4 3" fill="none" stroke="#d8362a" strokeWidth="1.800" strokeLinecap="round" />}
    </>
  );
}

/* ombros e roupa */
function Outfit({ look: l }: { look: Look }) {
  const kind = l.outfit ?? 'tee', c = l.shirt ?? '#3a3f4a', dark = shade(c, -0.3), light = shade(c, 0.25);
  const body = 'M10 100q1-20 22-23l10-3h16l10 3q21 3 22 23z';
  return (
    <>
      {kind === 'hoodie' && <path d="M24 86q-4-22 26-22t26 22l-8 6H32z" fill={dark} />}
      <path d={body} fill={c} />
      {kind === 'tee' && <><path d="M41 74q9 9 18 0l3 1.500q-12 14-24 0z" fill={dark} /><path d="M26 84v16M74 84v16" stroke={dark} strokeWidth="1.200" /></>}
      {kind === 'hoodie' && (
        <>
          <path d="M39 74q11 12 22 0l4 3q-15 17-30 0z" fill={dark} />
          <path d="M45 83v12M55 83v12" stroke="#f2eee5" strokeWidth="1.500" strokeLinecap="round" />
          <circle cx="45" cy="96" r="1.500" fill="#f2eee5" /><circle cx="55" cy="96" r="1.500" fill="#f2eee5" />
        </>
      )}
      {kind === 'suit' && (
        <>
          <path d="M40 74h20L50 100z" fill="#f4f1ea" />
          <path d="M40 74l-7 6 7 6-2 4 12 10zM60 74l7 6-7 6 2 4-12 10z" fill={dark} />
          {l.extras?.includes('bowtie')
            ? <path d="M50 80l-9-5v10zM50 80l9-5v10z" fill={l.accent ?? '#a3302a'} />
            : <path d="M47 77h6l-1.500 4 3 13-4.500 6-4.500-6 3-13z" fill={l.accent ?? '#a3302a'} />}
          {l.extras?.includes('bowtie') && <circle cx="50" cy="80" r="2.200" fill={shade(l.accent ?? '#a3302a', -0.25)} />}
        </>
      )}
      {kind === 'sweater' && (
        <>
          <path d="M40 74l10 13 10-13-3-1H43z" fill="#f4f1ea" />
          <path d="M38 75l12 16 12-16" fill="none" stroke={light} strokeWidth="3.500" strokeLinejoin="round" />
          <path d="M22 88l4 12M32 82l2 18M68 82l-2 18M78 88l-4 12" stroke={dark} strokeWidth="1" opacity=".6" />
        </>
      )}
      {kind === 'turtleneck' && <><rect x="39" y="70" width="22" height="12" rx="5" fill={light} /><path d="M43 72v8M47 72.500v9M51 73v9M55 72.500v9" stroke={dark} strokeWidth=".9" opacity=".6" /></>}
      {kind === 'jacket' && (
        <>
          <path d="M41 74h18l-5 26h-8z" fill={l.accent ?? '#e8e4dc'} />
          <path d="M41 73l-6 8 11 9zM59 73l6 8-11 9z" fill={light} />
          <path d="M46 90v10M54 90v10" stroke={dark} strokeWidth="1.500" />
          <rect x="23" y="90" width="12" height="3" rx="1.500" fill={dark} />
        </>
      )}
      {kind === 'kimono' && (
        <>
          <path d="M40 74l14 26h10L57 74z" fill={dark} /><path d="M60 74L46 100H36l7-26z" fill={light} />
          <path d="M43 74l9 17M57 74l-9 17" stroke="#f4efe4" strokeWidth="2" />
        </>
      )}
      {l.extras?.includes('scarf') && (
        <>
          <path d="M36 72q14 10 28 0l3 8q-17 12-34 0z" fill={l.accent ?? '#c2463b'} />
          <path d="M58 82l9 18H56l-4-16z" fill={shade(l.accent ?? '#c2463b', -0.18)} />
          <path d="M38 78q12 7 24 0M57 92l8-2" fill="none" stroke="#fff" strokeWidth="1.200" opacity=".55" />
        </>
      )}
    </>
  );
}

/* robô: cabeça de metal, visor e boca de LEDs */
function Robot({ look: l, mood }: { look: Look; mood: Mood }) {
  const metal = l.skin, dark = shade(metal, -0.35), light = shade(metal, 0.35);
  const led = mood === 'angry' ? '#ff5a4d' : mood === 'sad' ? '#6fb4ff' : mood === 'smug' ? '#ffd34d' : '#7dffb0';
  const lid = FACE[mood].lids, [dx, dy] = FACE[mood].look;
  const mouth: Record<Mood, string> = {
    neutral: 'M38 68h24', happy: 'M37 65q13 11 26 0', sad: 'M38 71q12-9 24 0', surprised: 'M45 68a5 4 0 1 0 10 0a5 4 0 1 0-10 0',
    thinking: 'M38 68h4M48 68h4M58 68h4', smug: 'M39 69q14 4 23-5', angry: 'M37 70l6-5 7 5 7-5 6 5',
  };
  return (
    <>
      <path d="M14 100q2-18 20-20h32q18 2 20 20z" fill={dark} />
      <rect x="40" y="86" width="20" height="10" rx="2" fill="#23262b" /><circle cx="45" cy="91" r="2" fill={led} /><circle cx="55" cy="91" r="2" fill="#ffd34d" />
      <rect x="42" y="74" width="16" height="10" fill={shade(metal, -0.5)} />
      <path d="M50 25V12" stroke={dark} strokeWidth="3" /><circle cx="50" cy="10" r="5" fill="#ffd34d" /><circle cx="48.500" cy="8.500" r="1.500" fill="#fff" />
      {[19, 73].map((x) => <rect key={x} x={x} y="42" width="8" height="18" rx="3" fill={dark} />)}
      <rect x="25" y="24" width="50" height="54" rx="14" fill={metal} />
      <path d="M31 30q19-8 38 0" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" />
      <rect x="31" y="38" width="38" height="22" rx="10" fill="#131a22" />
      {[41, 59].map((x) => (
        <g key={x}>
          <ellipse cx={x + dx} cy={49 + dy} rx="4.500" ry={Math.max(1.4, 5.5 * (1 - lid))} fill={led} />
          <circle cx={x + dx - 1.500} cy={47.500 + dy} r="1.200" fill="#fff" opacity=".8" />
        </g>
      ))}
      <path d={mouth[mood]} fill="none" stroke="#131a22" strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
      {[[31, 72], [69, 72]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="2.200" fill={light} /><path d={`M${x - 1.5} ${y}h3`} stroke={dark} strokeWidth=".9" /></g>)}
    </>
  );
}

/* gato: pelo listrado, olhos grandes de fenda e coleira; quanto mais "satisfeito", mais fechados */
function Cat({ look: l, mood, skin }: { look: Look; mood: Mood; skin: string }) {
  const wide = mood === 'surprised' || mood === 'happy', narrow = mood === 'smug' || mood === 'angry';
  const ry = narrow ? 4 : wide ? 9 : 7, cream = '#fbe8cc', [dx, dy] = FACE[mood].look;
  const tilt = mood === 'angry' ? 14 : mood === 'smug' ? 8 : mood === 'sad' ? -12 : 0;
  return (
    <>
      {[[14, 16, 1.4], [84, 12, 1], [90, 40, 1.3], [9, 48, .9], [78, 27, .7], [22, 30, .7]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#fff" opacity=".75" />)}
      <path d="M20 100q4-26 30-26t30 26z" fill={l.skin} />
      <path d="M39 100q0-20 11-20t11 20z" fill={cream} />
      <path d="M17 48L20 9l27 19zM83 48L80 9L53 28z" fill={skin} />
      <path d="M23 36L24 18l14 11zM77 36l-1-18-14 11z" fill="#f4a6a0" />
      <path d="M26 30l5 3M74 30l-5 3" stroke={cream} strokeWidth="1.500" strokeLinecap="round" />
      <path d="M14 58q0-34 36-34t36 34q4 4 6 9l-9-1q-10 16-33 16T17 66l-9 1q2-5 6-9z" fill={skin} />
      <path d="M50 25v13M41 26l3 11M59 26l-3 11M16 52l11 2M16 60l10-1M84 52l-11 2M84 60l-10-1" stroke={l.hair} strokeWidth="3.500" strokeLinecap="round" />
      <ellipse cx="50" cy="69" rx="19" ry="12.500" fill={cream} />
      {[35, 65].map((x) => (
        <g key={x} transform={`rotate(${x < 50 ? tilt : -tilt} ${x} 52)`}>
          <ellipse cx={x} cy="52" rx="9.500" ry={ry + 1} fill={INK} />
          <ellipse cx={x} cy="52" rx="8.500" ry={ry} fill="#c8e05a" />
          <ellipse cx={x} cy={52 + ry * 0.25} rx="7" ry={ry * 0.6} fill="#e5f58a" />
          <ellipse cx={x + dx} cy={52 + dy} rx={wide ? 4.5 : 1.7} ry={ry * 0.9} fill="#120c08" />
          <circle cx={x + 3} cy={52 - ry * 0.45} r="2" fill="#fff" /><circle cx={x - 3} cy={52 + ry * 0.4} r=".9" fill="#fff" />
        </g>
      ))}
      <path d="M45 63q5-3 10 0l-5 5z" fill="#d9707a" />
      <path d="M50 68q-2 6-10 4M50 68q2 6 10 4" fill="none" stroke={INK} strokeWidth="1.700" strokeLinecap="round" />
      {(mood === 'surprised') && <ellipse cx="50" cy="75" rx="3.500" ry="4" fill="#6d2420" />}
      {(mood === 'smug' || mood === 'happy') && <path d="M42.500 72.500l2.500 5 2-4z" fill="#fff" />}
      <path d="M31 66L7 61M31 70L8 73M33 74L15 83M69 66l24-5M69 70l23 3M67 74l18 9" stroke="#fff6e6" strokeWidth="1" strokeLinecap="round" opacity=".9" />
      <path d="M27 80q23 13 46 0l-1 6q-22 13-44 0z" fill={l.accent ?? '#6d3fa8'} />
      <path d="M50 87l5 6-5 7-5-7z" fill="#7fe0ff" /><path d="M50 87v13M45 93h10" stroke="#fff" strokeWidth=".7" opacity=".7" />
    </>
  );
}
