/* A explicação de uma abertura: PGN, o plano passo a passo, variações e defesas. */
import { useState } from 'react';
import { effects } from '../layers/branches';
import type { Placed } from '../layers/explain';
import { bare, lessonOf, mainLine, openingAt, openingById, OPENINGS, openingsBelow, parentOf, planView, repliesAt, type Opening } from '../layers/openings';
import type { Lang } from '../layers/types';
import { NOTES, PLANS, REPLY_WHY } from '../openings/lessons';
import { t, type Key } from '../i18n';
import { Board } from './Board';
import type { Engine } from './game';
import { kinds, Legend, PlanArrows } from './Plan';
import { piecesAfter } from './position';
import { ReachArrows } from './Reach';
import { useStepped } from './use-stepped';
import { useIdeas, usePosition, useUci } from './use-position';

const moveLabel = (ply: number, san: string) => Math.ceil(ply / 2) + (ply % 2 ? '.' : '...') + san;
const href = (o: Opening) => '#/train/openings/' + o.id;
const starts = (seq: string[], prefix: string[]) => prefix.every((x, i) => seq[i] === x);
const whyOf = (sans: string[], lang: Lang) =>
  REPLY_WHY.get(openingAt(sans)?.id ?? sans.join(' '))?.[lang] ?? NOTES.get(sans.join(' '))?.why[lang];

/* variações: as primeiras sub-aberturas, em cada ramo, que o próprio dono da abertura escolhe */
function variationsOf(opening: Opening) {
  const owner = opening.seq.length % 2;
  const own = OPENINGS.filter((o) => o.seq.length > opening.seq.length && o.seq.length % 2 === owner && starts(o.seq, opening.seq));
  return own.filter((o) => !own.some((m) => m.seq.length < o.seq.length && starts(o.seq, m.seq)));
}

export function Lesson({ engine, lang, opening, from, flipped, onPractice }: {
  engine: Engine; lang: Lang; opening: Opening; from?: number; flipped: boolean; onPractice: () => void;
}) {
  const line = mainLine(opening), steps = lessonOf(opening, from), plan = PLANS[opening.id];
  const [index, setIndex] = useState(() => (from === undefined ? steps.findIndex((s) => s.ply === opening.seq.length) : 0));
  /* lances anteriores ao primeiro passo são de outra abertura: o toque leva até ela */
  const first = steps[0].ply, openingOf = (ply: number) => {
    let found = parentOf(opening);
    while (found && (parentOf(found)?.seq.length ?? 0) >= ply) found = parentOf(found);
    return found!;
  };
  const [hover, setHover] = useState<string | null>(null);

  const step = steps[Math.max(0, index)], { ply, extra } = step;
  const uci = useUci(engine, line);
  const sans = line.slice(0, ply), moves = uci.slice(0, ply);
  const view = plan && extra !== undefined ? planView(opening.id, extra) : null;
  const drawing = view && { path: view.route, aim: plan!.steps[extra!].aim };
  const target = view ? [...moves, ...view.before] : moves;
  const shown = useStepped(target);
  const ready = moves.length === ply;
  /* as setas só aparecem quando as peças terminam de andar */
  const settled = ready && shown.join() === target.join();
  const position = usePosition(engine, moves);

  /* quem é o dono da abertura joga o último lance que a forma */
  const owner = (opening.seq.length - 1) % 2;
  const ownerToMove = ply % 2 === owner;
  const opponentAt = ownerToMove ? sans.slice(0, -1) : sans;

  /* cada resposta leva à abertura com nome mais próxima; sem nome, é a própria linha */
  const options = (from: string[]) => repliesAt(from).flatMap((r) =>
    (r.opening ? [r.opening] : openingsBelow([...from, r.san])).filter((o) => o.id !== opening.id)
      .map((o) => ({ moves: [...from, r.san], opening: o })));
  const defenses = ply > 0 ? options(opponentAt) : [];
  const variations = [
    ...(ownerToMove ? options(sans) : []),
    ...variationsOf(opening).map((o) => ({ moves: o.seq, opening: o })),
  ].filter((v, i, all) => all.findIndex((x) => x.opening.id === v.opening.id) === i && !defenses.some((d) => d.opening.id === v.opening.id));
  const ended = !defenses.length && !variations.length;
  const ideas = useIdeas(engine, moves, ended && position?.status === 'playing');

  /* o que a resposta imediata faz no tabuleiro */
  const facts = (path: string[]) => {
    const at = uci.slice(0, ply), immediate = path.length === ply + 1 && starts(path, sans);
    const move = immediate ? position?.legal.find((m) => bare(m.san) === path[ply])?.uci : undefined;
    if (!move) return '';
    const found = effects(move, piecesAfter(at), piecesAfter([...at, move]));
    const name = (p: Placed) => `${t(lang, `explain.piece.${p.type}` as Key)} ${p.square}`;
    return [
      found.captures && `${t(lang, 'branches.captures')} ${name(found.captures)}`,
      found.hits.length > 0 && `${t(lang, 'branches.hits')} ${found.hits.map(name).join(', ')}`,
      found.pins.length > 0 && `${t(lang, 'branches.pins')} ${found.pins.map(name).join(', ')}`,
      found.saves.length > 0 && `${t(lang, 'branches.saves')} ${found.saves.map(name).join(', ')}`,
      found.centre.length > 0 && `${t(lang, 'explain.centre')} ${found.centre.join(', ')}`,
    ].filter(Boolean).join(' · ');
  };

  const title = extra !== undefined ? plan!.steps[extra].title[lang] : openingAt(sans)?.name[lang] ?? opening.name[lang];
  const text = extra !== undefined ? plan!.steps[extra].text[lang] : whyOf(sans, lang);
  /* os lances que levam à resposta, a partir de onde ela se separa */
  const label = (path: string[], base: number) =>
    path.slice(base).map((san, i) => (i && (base + i) % 2 ? san : moveLabel(base + i + 1, san))).join(' ');
  const branch = (title: Key, list: typeof defenses, base: (path: string[]) => number) => (
    <div className="branches">
      <h2>{t(lang, title)}</h2>
      {list.map(({ moves: path, opening: o }) => (
        <a key={o.id} href={`${href(o)}/${base(path)}`}>
          <b>{label(path, base(path))} <em>{o.name[lang]}</em></b>
          {(whyOf(path, lang) ?? whyOf(o.seq, lang)) && <span>{whyOf(path, lang) ?? whyOf(o.seq, lang)}</span>}
          <small>{facts(path)}</small>
        </a>
      ))}
      {!list.length && <p className="caption">{t(lang, 'lesson.none')}</p>}
    </div>
  );
  const go = (i: number) => { setIndex(Math.max(0, Math.min(i, steps.length - 1))); setHover(null); };
  const drawn = drawing && settled ? kinds(drawing, shown) : null;

  return (
    <>
      <aside className="panel info lesson">
        <h1>{opening.name[lang]}</h1>
        <p className="tags">{t(lang, `lesson.type.${opening.type}`)}{!opening.official && ` · ${t(lang, 'lesson.unofficial')}`}</p>
        <hr />
        <p className="pgn">
          {line.map((san, i) => {
            const label = `${i % 2 === 0 ? `${i / 2 + 1}. ` : ''}${san}`;
            return i + 1 < first
              ? <a key={i} href={href(openingOf(i + 1))} title={openingOf(i + 1).name[lang]}>{label}</a>
              : <button key={i} className={i === ply - 1 ? 'on' : ''} onClick={() => go(steps.findIndex((s) => s.ply === i + 1))}>{label}</button>;
          })}
        </p>
        <div className="explain" aria-live="polite">
          <h3>{t(lang, plan ? 'lesson.plan' : 'lesson.study')}</h3>
          <h2><small>{index + 1}/{steps.length}</small> {moveLabel(ply, sans.at(-1)!)} - {title}</h2>
          <p>{text}</p>
          {view && (view.before.length > 0 || view.route.length > 0) && <p className="caption">{t(lang, 'lesson.preview')}</p>}
          {drawn && <Legend kinds={[...drawn.path, ...drawn.aim].map((a) => a.kind)} lang={lang} />}
        </div>
        {!plan && <p className="caption">{t(lang, 'lesson.noLesson')}</p>}
        <div className="replies">
          <button disabled={index <= 0} onClick={() => go(index - 1)}>{t(lang, 'lesson.prev')}</button>
          <button disabled={index >= steps.length - 1} onClick={() => go(index + 1)}>{t(lang, 'lesson.next')}</button>
        </div>
        {branch('lesson.variations', variations, (path) => Math.min(opening.seq.length, path.length - 1))}
        {branch('lesson.defenses', defenses, (path) => path.length - 1)}
        {ended && ideas && (
          <div className="branches">
            <p className="caption">{t(lang, 'lesson.engine')}</p>
            {ideas.options.slice(0, 3).map((i) => (
              <button key={i.uci} onClick={() => setHover(i.uci)}><b>{i.sans[0] ?? '…'}</b><small>{i.sans.slice(1).join(' ')}</small></button>
            ))}
          </div>
        )}
        <button className="main-button" onClick={onPractice}>{t(lang, 'openings.mode.practice')}</button>
      </aside>
      <section className="middle">
        <Board moves={shown} legal={[]} flipped={flipped} check={!view && !!position?.check} onMove={() => {}} hint={hover}>
          {settled && (drawing ? <PlanArrows step={drawing} moves={shown} flipped={flipped} /> : <ReachArrows moves={moves} flipped={flipped} />)}
        </Board>
      </section>
    </>
  );
}
