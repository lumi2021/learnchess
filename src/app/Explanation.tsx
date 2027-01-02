/* O porquê de um lance de abertura: o que o livro diz, o que a peça faz dali e como o outro lado combate. */
import { aimKind, centreOf, pinnedTo } from '../layers/arrows';
import { reach, type Reach } from '../layers/explain';
import { bare } from '../layers/openings';
import type { Lang } from '../layers/types';
import { NOTES } from '../training/lessons';
import { t, type Key } from '../i18n';
import { Arrow } from './Arrow';
import { piecesAfter } from './position';

export const noteFor = (sans: string[]) => NOTES.get(sans.map(bare).join(' '));
export const reachOf = (moves: string[]) => (moves.length ? reach(moves.at(-1)!, piecesAfter(moves)) : null);

export function Explanation({ moves, sans, lang, breaking, onReply }: {
  moves: string[]; sans: string[]; lang: Lang;
  breaking: boolean;                         // praticando, os lances de resposta ficam escondidos
  onReply?: (san: string) => void;
}) {
  const uci = moves.at(-1);
  if (!uci) return <p className="caption">{t(lang, 'explain.start')}</p>;
  const pieces = piecesAfter(moves), found = reach(uci, pieces), note = noteFor(sans);
  const piece = pieces.find((p) => p.square === uci.slice(2, 4))!;
  const name = (type: string) => t(lang, `explain.piece.${type}` as Key);
  const list = (squares: string[]) => squares.map((s) => `${name(pieces.find((p) => p.square === s)!.type)} ${s}`).join(', ');
  const number = Math.ceil(moves.length / 2) + (moves.length % 2 ? '. ' : '… ');

  return (
    <div className="explain" aria-live="polite">
      <h2>{number}{sans.at(-1)} <small>{name(piece.type)} → {piece.square}</small></h2>
      <h3>{t(lang, 'explain.why')}</h3>
      <p>{note?.why[lang] ?? t(lang, 'explain.noNote')}</p>
      {found && <Doing found={found} list={list} lang={lang} />}
      {note && breaking && (
        <>
          <h3>{t(lang, 'explain.breaking')}</h3>
          <p>{note.counter[lang]}</p>
          {note.replies.length > 0 && (
            <div className="replies">
              {note.replies.map((r) => <button key={r} disabled={!onReply} onClick={() => onReply?.(r)}>{r}</button>)}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Doing({ found, list, lang }: { found: Reach; list: (squares: string[]) => string; lang: Lang }) {
  const rows: [string, Key, string][] = [];
  if (found.attacks.length) rows.push(['attack', 'explain.attacks', list(found.attacks)]);
  if (found.defends.length) rows.push(['defend', 'explain.defends', list(found.defends)]);
  if (found.centre.length) rows.push(['centre', 'explain.centre', found.centre.join(', ')]);
  if (!rows.length && !found.castles) return null;
  return (
    <>
      <h3>{t(lang, 'explain.doing')}</h3>
      {found.castles && <p>{t(lang, 'explain.castles')}</p>}
      <ul>{rows.map(([kind, key, text]) => <li key={kind} className={kind}><b>{t(lang, key)}</b> {text}</li>)}</ul>
    </>
  );
}

/* no tabuleiro: o que a peça que acabou de jogar ataca, crava, protege e controla no centro */
export function ReachArrows({ moves, flipped }: { moves: string[]; flipped: boolean }) {
  const found = reachOf(moves), uci = moves.at(-1);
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
