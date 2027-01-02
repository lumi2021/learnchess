/* No tabuleiro: o que a peça que acabou de jogar ataca, crava, protege e controla no centro. */
import { aimKind, centreOf, pinnedTo } from '../layers/arrows';
import { reach } from '../layers/explain';
import { Arrow } from './Arrow';
import { piecesAfter } from './position';

export function ReachArrows({ moves, flipped }: { moves: string[]; flipped: boolean }) {
  const uci = moves.at(-1), found = uci ? reach(uci, piecesAfter(moves)) : null;
  if (!found || !uci) return null;
  const from = uci.slice(2, 4), pieces = piecesAfter(moves);
  const squares = [...new Set([...found.attacks, ...found.defends, ...found.centre])];
  return (
    <svg className="reach" viewBox="0 0 8 8" aria-hidden="true">
      {squares.map((s) => {
        const to = centreOf(s, flipped), behind = pinnedTo(from, s, pieces);
        return (
          <g key={s} className={'a-' + aimKind(from, s, pieces)}>
            <Arrow from={from} to={s} flipped={flipped} end={0.42} head={0} />
            <circle cx={to.x} cy={to.y} r={0.42} />
            {behind && <Arrow from={s} to={behind} flipped={flipped} start={0.42} end={0.3} head={0} />}
          </g>
        );
      })}
    </svg>
  );
}
