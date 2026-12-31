/* Puzzles: a tarefa à esquerda, os tipos e os botões à direita. */
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { idOf, isDue, KINDS, type Kind } from '../layers/puzzles';
import type { Lang } from '../layers/types';
import { themeName } from './analysis-text';
import { Board } from './Board';
import type { Engine } from './game';
import { t, type Key } from './i18n';
import { PuzzleSession } from './puzzle';
import { puzzlesOf, reviews } from './puzzle-store';

export function PuzzlesPage({ engine, lang, kind, sound }: { engine: Engine; lang: Lang; kind: Kind; sound: boolean }) {
  const session = useMemo(() => new PuzzleSession(engine, kind), [engine, kind]);
  const view = useSyncExternalStore(session.subscribe, session.snapshot);
  const [flip, setFlip] = useState(false);
  useEffect(() => { session.sound = sound; }, [session, sound]);
  useEffect(() => { void session.next(); return () => session.dispose(); }, [session]);
  const { puzzle, status } = view;
  const black = puzzle?.fen.split(' ')[1] === 'b';
  const done = status === 'solved' || status === 'shown';
  const agenda = reviews();
  const counts = (k: Kind) => {
    const list = puzzlesOf(k);
    return { total: list.length, due: list.filter((p) => isDue(agenda[idOf(k, p)])).length };
  };
  const task = !puzzle ? '' : puzzle.n ? `${t(lang, 'mateIn')} ${puzzle.n}`
    : kind === 'mine' ? `${t(lang, 'youPlayed')} ${puzzle.played}. ${t(lang, 'findBetter')}`
      : t(lang, kind === 'themes' ? 'findTheme' : 'findBest');

  return (
    <main className="play puzzles">
      <aside className="panel info">
        <h1>{t(lang, kind as Key)}</h1>
        {puzzle ? (
          <>
            <div className="verdict">
              <h2>{t(lang, black ? 'blackMoves' : 'whiteMoves')}</h2>
              <p>{task}</p>
              {puzzle.theme && done && <p>{t(lang, 'theme')} <b>{themeName(puzzle.theme, lang)}</b></p>}
              {view.steps > 1 && <p>{Math.min(view.step + 1, view.steps)}/{view.steps}</p>}
            </div>
            <p className={'feedback ' + status} aria-live="polite">
              {status === 'wrong' ? t(lang, 'wrongMove') : status === 'solved' ? t(lang, view.missed ? 'solvedLate' : 'solved')
                : status === 'checking' ? t(lang, 'checking') : ''}
            </p>
            {view.sans.length > 0 && <p className="line">{view.sans.join(' ')}</p>}
          </>
        ) : status === 'empty' && (
          <>
            <p>{t(lang, 'noOwn')}</p>
            <a className="main-button" href="#/analysis">{t(lang, 'analyzeGame')}</a>
          </>
        )}
        {view.error && <p className="error">{view.error}</p>}
      </aside>
      <section className="middle">
        <Board key={puzzle?.fen} fen={puzzle?.fen} moves={view.moves} legal={status === 'solving' ? view.legal : []}
          flipped={black !== flip} check={view.check} mark={view.hint} onMove={(m) => void session.try(m)} />
      </section>
      <aside className="panel side">
        <h1>{t(lang, 'puzzles')}</h1>
        <div className="kinds">
          {KINDS.map((k) => {
            const c = counts(k);
            return (
              <a key={k} className={k === kind ? 'on' : ''} href={'#/puzzles/' + k}>
                <span>{t(lang, k as Key)}</span>
                <small>{c.total}{c.due > 0 && <b> · {c.due} {t(lang, 'toReview')}</b>}</small>
              </a>
            );
          })}
        </div>
        {view.own && <button onClick={() => void session.remove()}>{t(lang, 'removePuzzle')}</button>}
        {puzzle && <button className="main-button" onClick={() => void session.next()}>{t(lang, done ? 'nextPuzzle' : 'skip')}</button>}
        <div className="buttons">
          <button onClick={() => void session.hint()} disabled={status !== 'solving'}><b>?</b>{t(lang, 'hint')}</button>
          <button onClick={() => void session.solution()} disabled={status !== 'solving'}><b>▶</b>{t(lang, 'solution')}</button>
          <button onClick={() => setFlip(!flip)}><b>⇅</b>{t(lang, 'flip')}</button>
        </div>
      </aside>
    </main>
  );
}
