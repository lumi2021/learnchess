/* Análise: barra de avaliação, nota de cada lance, precisão e explicações. */
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { CLS_ORDER, scoreText, winPct } from '../layers/analysis';
import { nameAt } from '../layers/openings';
import type { Lang } from '../layers/types';
import { MARKS, explain } from './analysis-text';
import { AnalysisSession } from './analysis';
import { Board } from './Board';
import { ClsIcon } from './ClsIcon';
import type { Engine } from './game';
import { t } from '../i18n';
import { fromReview } from '../layers/puzzles';
import { keepFound } from './puzzle-store';

export interface LastGame { moves: string[]; color: 'w' | 'b' }
export function lastGame(): LastGame | null {
  try { const g = JSON.parse(localStorage.getItem('lc-last') ?? '') as LastGame; return g.moves?.length ? g : null; } catch { return null; }
}

export function AnalysisPage({ engine, lang }: { engine: Engine; lang: Lang }) {
  const session = useMemo(() => new AnalysisSession(engine), [engine]);
  const view = useSyncExternalStore(session.subscribe, session.snapshot);
  const [pgn, setPgn] = useState('');
  const [flipped, setFlipped] = useState(() => lastGame()?.color === 'b');
  useEffect(() => {
    /* só dá para saber quais erros são seus numa partida contra um bot */
    const game = lastGame();
    session.onReviewed = (plies) => {
      if (game && plies.length === game.moves.length && plies.every((p, i) => p.uci === game.moves[i])) keepFound(fromReview(plies, game.color));
    };
    void session.load(game?.moves ?? []);
    return () => session.dispose();
  }, [session]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'TEXTAREA') return;
      const ply = session.snapshot().ply;
      if (e.key === 'ArrowLeft') session.go(ply - 1);
      if (e.key === 'ArrowRight') session.go(ply + 1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [session]);

  const moves = view.moves.slice(0, view.ply);
  const current = view.ply ? view.plies[view.ply - 1] : undefined;
  const score = view.scores[view.ply];
  const white = score === null || score === undefined ? 50 : winPct(score);
  const last = moves.at(-1);
  const checked = !!current && /[+#]/.test(current.san);
  const best = view.live?.best;
  const side = (color: 0 | 1) => view.plies.filter((_, i) => i % 2 === color);
  const accuracy = (color: 0 | 1) => { const list = side(color); return list.length ? (list.reduce((s, p) => s + p.accuracy, 0) / list.length).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : '–'; };
  const opening = nameAt(view.plies.slice(0, view.ply).map((p) => p.san))?.[lang];
  const rows = Array.from({ length: Math.ceil(view.moves.length / 2) }, (_, i) => [i * 2, i * 2 + 1]);
  const text = current && explain(current, lang);

  return (
    <main className="play analysis">
      <aside className="panel info">
        <h1>{t(lang, 'analysis.thisMove')}</h1>
        {opening && <p className="caption opening">{opening}</p>}
        <div className="verdict" aria-live="polite">
          {current && text ? (
            <>
              <h2><ClsIcon cls={current.cls} lang={lang} /> {current.san}: {MARKS[current.cls][lang]}</h2>
              {text.why.map((w) => <p key={w}>{w}</p>)}
              {current.best && current.cls !== 'book' && <p>{t(lang, 'analysis.bestWas')} <b>{current.best}</b></p>}
              {text.idea && <p>{text.idea}</p>}
            </>
          ) : <p>{view.error ? `${t(lang, 'analysis.badMove')} ${view.error}` : view.moves.length ? t(lang, 'analysis.pickMove') : t(lang, 'analysis.empty')}</p>}
        </div>
        {current && text && (
          <div className="strategy">
            {/* quem responde ao lance escolhido */}
            <h2>{t(lang, view.ply % 2 ? 'analysis.blackWants' : 'analysis.whiteWants')}</h2>
            <p>{text.answer ?? t(lang, 'analysis.noPlan')}</p>
            {current.reply && <p>{t(lang, 'analysis.likelyReply')} <b>{current.reply}</b></p>}
            {current.line.length > 1 && <p className="line">{t(lang, 'analysis.expected')} {current.line.join(' ')}</p>}
          </div>
        )}
      </aside>
      <section className="middle">
        <div className="evalboard">
          <div className={'evalbar' + (flipped ? ' flipped' : '')} role="img" aria-label={score === null || score === undefined ? '' : scoreText(score)}>
            <div style={{ height: white + '%' }} />
            {score !== null && score !== undefined && <span className={white >= 50 ? 'low' : 'high'}>{scoreText(score).replace(/^[+-]/, '')}</span>}
          </div>
          <Board moves={moves} legal={view.legal} flipped={flipped} check={checked} onMove={(m) => session.play(m)} hint={best ?? null}
            badge={current && last ? { square: last.slice(2, 4), icon: <ClsIcon cls={current.cls} lang={lang} /> } : null} />
        </div>
      </section>
      <aside className="panel side">
        <h1>{t(lang, 'analysis.summary')}</h1>
        <div className="summary">
          <div className="accuracy">
            {([0, 1] as const).map((c) => <div key={c} className={c ? 'black' : 'white'}><small>{t(lang, c ? 'color.black' : 'color.white')}</small><strong>{accuracy(c)}</strong></div>)}
          </div>
          <p className="caption">{t(lang, 'analysis.accuracy')}{view.reviewing && ` · ${t(lang, 'analysis.reviewing')} ${view.plies.length}/${view.moves.length}`}</p>
          <table>
            <tbody>
              {CLS_ORDER.map((cls) => {
                const n = [0, 1].map((c) => side(c as 0 | 1).filter((p) => p.cls === cls).length);
                if (!n[0] && !n[1]) return null;
                return <tr key={cls}><td>{n[0]}</td><th><ClsIcon cls={cls} lang={lang} /> {MARKS[cls][lang]}</th><td>{n[1]}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
        {view.live && <p className="caption">{t(lang, 'analysis.depth')} {view.live.depth}</p>}
        <ol className="moves">
          {rows.map((row, i) => (
            <li key={i}><i>{i + 1}.</i>
              {row.map((k) => {
                const p = view.plies[k];
                return k < view.moves.length ? (
                  <button key={k} className={k === view.ply - 1 ? 'on' : ''} onClick={() => session.go(k + 1)}>
                    {p ? <><ClsIcon cls={p.cls} lang={lang} /> {p.san}</> : '…'}
                  </button>
                ) : null;
              })}
            </li>
          ))}
        </ol>
        {view.variation && <button onClick={() => void session.backToGame()}>{t(lang, 'analysis.backToGame')}</button>}
        <details className="import">
          <summary>{t(lang, 'analysis.importGame')}</summary>
          <form onSubmit={(e) => { e.preventDefault(); void session.import(pgn).then((ok) => ok && setPgn('')); }}>
            <textarea value={pgn} onChange={(e) => setPgn(e.target.value)} placeholder={t(lang, 'analysis.pastePgn')} aria-label={t(lang, 'analysis.pastePgn')} />
            <button disabled={!pgn.trim()}>{t(lang, 'analysis.analyzeGame')}</button>
          </form>
        </details>
        <div className="buttons">
          <button onClick={() => session.go(0)} aria-label={t(lang, 'action.first')}><b>⏮</b></button>
          <button onClick={() => session.go(view.ply - 1)} aria-label={t(lang, 'action.previous')}><b>◀</b></button>
          <button onClick={() => session.go(view.ply + 1)} aria-label={t(lang, 'action.next')}><b>▶</b></button>
          <button onClick={() => session.go(view.moves.length)} aria-label={t(lang, 'action.last')}><b>⏭</b></button>
          <button onClick={() => setFlipped(!flipped)} aria-label={t(lang, 'action.flip')}><b>⇅</b></button>
        </div>
      </aside>
    </main>
  );
}
