/* O desenho de um passo do plano no tabuleiro e a legenda das cores. */
import { aimKind, centreOf, moveKind, pinnedTo, route, type ArrowKind } from '../layers/arrows';
import type { Lang } from '../layers/types';
import type { Step } from '../openings/lessons';
import { t } from '../i18n';
import { Arrow } from './Arrow';
import { piecesAfter } from './position';

type Drawing = Pick<Step, 'path' | 'aim'>;

/* a posição que o passo deixa e o tipo de cada seta dele */
export function kinds(step: Drawing, moves: string[]) {
  const path = step.path.map((move, i) => ({ move, kind: moveKind(move, piecesAfter([...moves, ...step.path.slice(0, i)])) }));
  const after = piecesAfter([...moves, ...step.path]);
  const aim = step.aim.map((move) => {
    const from = move.slice(0, 2), to = move.slice(2, 4);
    return { from, to, kind: aimKind(from, to, after), behind: pinnedTo(from, to, after) };
  });
  return { path, aim };
}

/* setas cheias numeradas no caminho; tracejadas no que a peça mira, com a cor do tipo */
export function PlanArrows({ step, moves, flipped }: { step: Drawing; moves: string[]; flipped: boolean }) {
  const { path, aim } = kinds(step, moves);
  return (
    <svg className="plan-arrows" viewBox="0 0 8 8" aria-hidden="true">
      {aim.map(({ from, to, kind, behind }) => {
        const target = centreOf(to, flipped);
        return (
          <g key={from + to} className={'aim a-' + kind}>
            <Arrow from={from} to={to} flipped={flipped} end={0.42} head={0} />
            <circle cx={target.x} cy={target.y} r={0.42} />
            {behind && <Arrow from={to} to={behind} flipped={flipped} start={0.42} end={0.3} head={0} />}
          </g>
        );
      })}
      {path.map(({ move, kind }, i) => {
        const points = route(move.slice(0, 2), move.slice(2, 4), flipped);
        const label = { x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 };
        return (
          <g key={i + move} className={'path a-' + kind}>
            <Arrow from={move.slice(0, 2)} to={move.slice(2, 4)} flipped={flipped} start={0.25} />
            <circle cx={label.x} cy={label.y} r={0.19} />
            <text x={label.x} y={label.y}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Legend({ kinds, lang }: { kinds: ArrowKind[]; lang: Lang }) {
  const order: ArrowKind[] = ['move', 'capture', 'attack', 'defend', 'control', 'pin'];
  return (
    <ul className="legend">
      {order.filter((k) => kinds.includes(k)).map((k) => <li key={k} className={'a-' + k}><i />{t(lang, `arrows.${k}`)}</li>)}
    </ul>
  );
}
