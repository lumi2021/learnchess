/* Uma seta no tabuleiro (viewBox 0 0 8 8). A cor vem da classe do tipo: a-attack, a-defend... */
import { route } from '../layers/arrows';

export function Arrow({ from, to, flipped, start = 0.3, end = 0, head = 0.35, shift = 0 }: {
  from: string; to: string; flipped: boolean;
  start?: number; end?: number;     // folga nas pontas
  head?: number;                    // tamanho da ponta; 0 = sem ponta
  shift?: number;                   // afasta para o lado, para ida e volta não se sobreporem
}) {
  const ends = route(from, to, flipped), total = { x: ends.at(-1)!.x - ends[0].x, y: ends.at(-1)!.y - ends[0].y };
  const length = Math.hypot(total.x, total.y), ox = (-total.y / length) * shift, oy = (total.x / length) * shift;
  const points = route(from, to, flipped, start, end).map((p) => ({ x: p.x + ox, y: p.y + oy }));
  const tip = points.at(-1)!, before = points.at(-2)!, last = Math.hypot(tip.x - before.x, tip.y - before.y);
  const ux = (tip.x - before.x) / last, uy = (tip.y - before.y) / last, base = { x: tip.x - ux * head, y: tip.y - uy * head }, half = head * 0.65;
  return (
    <>
      <polyline fill="none" points={[...points.slice(0, -1), base].map((p) => `${p.x},${p.y}`).join(' ')} />
      {head > 0 && <polygon stroke="none" points={`${tip.x},${tip.y} ${base.x - uy * half},${base.y + ux * half} ${base.x + uy * half},${base.y - ux * half}`} />}
    </>
  );
}
