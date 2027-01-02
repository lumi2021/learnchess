/* Tabuleiro: clicar ou arrastar. As peças animam porque mantêm o id enquanto andam. */
import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import type { LegalMove } from '../engine/protocol';
import { Arrow } from './Arrow';
import { Piece } from './pieces';
import { piecesAfter } from './position';

const TYPE = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 } as Record<string, number>;
const code = (type: string, color: string) => TYPE[type] | (color === 'b' ? 8 : 0);

export function Board({ moves, legal, flipped, check, onMove, hint, badge, fen, mark: marked, children }: {
  moves: string[]; legal: LegalMove[]; flipped: boolean; check: boolean; onMove: (uci: string) => void;
  hint?: string | null; fen?: string; mark?: string | null; badge?: { square: string; icon: ReactNode } | null; children?: ReactNode;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [promotion, setPromotion] = useState<{ from: string; to: string } | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const pieces = piecesAfter(moves, fen);
  const last = moves.at(-1);
  const first = fen?.split(' ')[1] === 'b' ? 1 : 0;
  const turn = (moves.length + first) % 2 === 0 ? 'w' : 'b';
  const targets = new Set(selected ? legal.filter((m) => m.uci.startsWith(selected)).map((m) => m.uci.slice(2, 4)) : []);

  const place = (square: string) => {
    const f = square.charCodeAt(0) - 97, r = 8 - +square[1];
    return { x: flipped ? 7 - f : f, y: flipped ? 7 - r : r };
  };
  const squareAt = (e: PointerEvent) => {
    const box = board.current!.getBoundingClientRect();
    let f = Math.floor(((e.clientX - box.left) / box.width) * 8), r = Math.floor(((e.clientY - box.top) / box.height) * 8);
    if (f < 0 || f > 7 || r < 0 || r > 7) return null;
    if (flipped) { f = 7 - f; r = 7 - r; }
    return 'abcdefgh'[f] + (8 - r);
  };
  const tryMove = (from: string, to: string) => {
    const found = legal.filter((m) => m.uci.startsWith(from + to));
    if (!found.length) return false;
    setSelected(null);
    if (found.length > 1) setPromotion({ from, to }); else onMove(found[0].uci);
    return true;
  };

  const down = (e: PointerEvent) => {
    const square = squareAt(e);
    if (!square || promotion) return;
    if (selected && tryMove(selected, square)) return;
    if (!legal.some((m) => m.uci.startsWith(square))) return setSelected(null);
    setSelected(square);
    board.current!.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!selected || !board.current!.hasPointerCapture(e.pointerId)) return;
    const box = board.current!.getBoundingClientRect();
    setDrag({ x: ((e.clientX - box.left) / box.width) * 8 - 0.5, y: ((e.clientY - box.top) / box.height) * 8 - 0.5 });
  };
  const up = (e: PointerEvent) => {
    const square = squareAt(e);
    if (drag && selected && square && square !== selected) tryMove(selected, square);
    setDrag(null);
  };

  const mark = (square: string, name: string) => {
    const { x, y } = place(square);
    return <div key={name + square} className={'mark ' + name} style={{ left: x * 12.5 + '%', top: y * 12.5 + '%' }} />;
  };
  const king = check ? pieces.find((p) => p.type === 'k' && p.color === turn) : undefined;

  return (
    <div className="board" ref={board} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDrag(null)}>
      <div className="squares">
        {Array.from({ length: 64 }, (_, i) => {
          const x = i % 8, y = Math.floor(i / 8), file = 'abcdefgh'[flipped ? 7 - x : x], rank = flipped ? y + 1 : 8 - y;
          return (
            <div key={i} className={'sq ' + ((x + y) % 2 ? 'dark' : 'light')}>
              {x === 0 && <i className="rank">{rank}</i>}
              {y === 7 && <i className="file">{file}</i>}
            </div>
          );
        })}
      </div>
      {last && [last.slice(0, 2), last.slice(2, 4)].map((s) => mark(s, 'last'))}
      {selected && legal.length > 0 && mark(selected, 'selected')}
      {marked && mark(marked, 'hinted')}
      {king && mark(king.square, 'check')}
      {[...targets].map((s) => mark(s, pieces.some((p) => p.square === s) ? 'capture' : 'dot'))}
      {pieces.map((p) => {
        const dragging = drag && p.square === selected;
        const { x, y } = dragging ? drag : place(p.square);
        return (
          // a orientação entra na chave: ao girar, as peças são recriadas no lugar em vez de deslizar
          <div key={(flipped ? 'b' : 'w') + p.id} className={'piece' + (dragging ? ' dragging' : '')} style={{ transform: `translate(${x * 100}%, ${y * 100}%)` }}>
            <Piece code={code(p.type, p.color)} />
          </div>
        );
      })}
      {hint && (
        <svg className="arrow a-move" viewBox="0 0 8 8" aria-hidden="true">
          <Arrow from={hint.slice(0, 2)} to={hint.slice(2, 4)} flipped={flipped} head={0.42} />
        </svg>
      )}
      {children}
      {badge && <div className="badge" style={{ left: place(badge.square).x * 12.5 + 8 + '%', top: place(badge.square).y * 12.5 + '%' }}>{badge.icon}</div>}
      {promotion && (
        <div className="promotion">
          {['q', 'r', 'b', 'n'].map((t) => (
            <button key={t} aria-label={t} onPointerDown={(e) => { e.stopPropagation(); setPromotion(null); onMove(promotion.from + promotion.to + t); }}>
              <Piece code={code(t, turn)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
