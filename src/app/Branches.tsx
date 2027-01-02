/* O que pode vir daqui: respostas do livro, contra-ataques e, quando o livro acaba, continuações da engine.
   Cada uma com o porquê: o texto escrito, quando existe, e o que o lance faz no tabuleiro. */
import type { LegalMove } from '../engine/protocol';
import { effects } from '../layers/branches';
import type { Placed } from '../layers/explain';
import { bare, bookMoves } from '../layers/openings';
import type { Lang } from '../layers/types';
import { COUNTERS, NOTES, type Plan } from '../training/lessons';
import { t, type Key } from '../i18n';
import { piecesAfter } from './position';
import type { Ideas } from './use-position';

/* os lances escritos para esta posição: contra-ataques, respostas e o que o livro conhece */
export function writtenAt(sans: string[]) {
  const key = sans.map(bare).join(' ');
  return [...new Set([...(COUNTERS.get(key) ?? []).map((c) => c.san), ...(NOTES.get(key)?.replies ?? []), ...bookMoves(sans).map((b) => b.san)])];
}

export function Branches({ moves, sans, legal, ideas, plan, lang, onPlay, onHover }: {
  moves: string[]; sans: string[]; legal: LegalMove[]; ideas: Ideas | null; plan: Plan | null; lang: Lang;
  onPlay: (uci: string) => void; onHover: (uci: string | null) => void;
}) {
  const key = sans.map(bare).join(' '), book = bookMoves(sans), counters = COUNTERS.get(key) ?? [];
  const written = writtenAt(sans);
  const list = written.length
    ? written.flatMap((san) => legal.filter((m) => bare(m.san) === san))
    : (ideas?.options.slice(0, 3) ?? []).flatMap((o) => legal.filter((m) => m.uci === o.uci));
  const color = t(lang, `color.${moves.length % 2 ? 'black' : 'white'}`);
  const general = NOTES.get(key)?.counter[lang];
  const before = piecesAfter(moves);

  const name = (p: Placed) => `${t(lang, `explain.piece.${p.type}` as Key)} ${p.square}`;
  const facts = (uci: string) => {
    const found = effects(uci, before, piecesAfter([...moves, uci]));
    const step = plan && (plan.side === 'w') === (moves.length % 2 === 0) ? plan.steps.findIndex((s) => s.path.includes(uci.slice(0, 4))) : -1;
    return [
      found.captures && `${t(lang, 'branches.captures')} ${name(found.captures)}`,
      found.hits.length > 0 && `${t(lang, 'branches.hits')} ${found.hits.map(name).join(', ')}`,
      found.pins.length > 0 && `${t(lang, 'branches.pins')} ${found.pins.map(name).join(', ')}`,
      found.saves.length > 0 && `${t(lang, 'branches.saves')} ${found.saves.map(name).join(', ')}`,
      found.centre.length > 0 && `${t(lang, 'explain.centre')} ${found.centre.join(', ')}`,
      step >= 0 && `${t(lang, 'branches.plan')} ${plan!.steps[step].title[lang]}`,
    ].filter(Boolean).join(' · ');
  };

  return (
    <div className="branches">
      <h2>{t(lang, written.length ? 'branches.replies' : 'branches.after')} · {color}</h2>
      {general && <p>{general}</p>}
      {!written.length && !ideas && <p className="caption">{t(lang, 'puzzles.checking')}</p>}
      {list.map((m) => {
        const san = bare(m.san);
        const why = counters.find((c) => c.san === san)?.why[lang] ?? NOTES.get(key ? key + ' ' + san : san)?.why[lang];
        return (
          <button key={m.uci} onClick={() => onPlay(m.uci)} onPointerEnter={() => onHover(m.uci)} onPointerLeave={() => onHover(null)}>
            <b>{m.san} <em>{book.find((b) => b.san === san)?.name[lang]}</em></b>
            {why && <span>{why}</span>}
            <small>{facts(m.uci)}</small>
          </button>
        );
      })}
    </div>
  );
}
