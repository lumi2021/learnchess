/* Leitura do tabuleiro: dois jogadores automáticos, a partida para de repente e você marca
   xeques, ameaças, defesas, cravadas e peças sem defesa. */
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { correct, keyOf, parseRelations, RELATIONS, score, type Item, type Relation } from '../layers/reading';
import type { Lang } from '../layers/types';
import { Board } from './Board';
import { START, type Engine } from './game';
import { t } from '../i18n';
import { piecesAfter } from './position';
import { sfx } from './sound';
import { TrainTabs } from './TrainTabs';

const COLOR: Record<Relation, string> = { check: '#e0403a', active: '#f08c2e', passive: '#e3c53a', defense: '#4caf6a', pin: '#9d6bd6', loose: '#3f9be0' };
const between = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const best = () => { try { return Number(localStorage.getItem('lc-read-best')) || 0; } catch { return 0; } };

interface Round {
  moves: string[]; pauseAt: number; items: Item[] | null; marks: Item[]; startedAt: number;
  result: { score: number; accuracy: number; par: number; seconds: number } | null;
}
const fresh = (): Round => ({ moves: [], pauseAt: between(12, 30), items: null, marks: [], startedAt: 0, result: null });

/* o centro da casa, em unidades de casa */
const centre = (square: string, flipped: boolean) => {
  const f = square.charCodeAt(0) - 97, r = 8 - +square[1];
  return { x: (flipped ? 7 - f : f) + 0.5, y: (flipped ? 7 - r : r) + 0.5 };
};

export function ReadTraining({ engine, lang, sound }: { engine: Engine; lang: Lang; sound: boolean }) {
  const [round, setRound] = useState(fresh);
  const [tool, setTool] = useState<Relation>('active');
  const [from, setFrom] = useState<string | null>(null);
  const [focus, setFocus] = useState<Relation | null>(null);
  const [session, setSession] = useState({ rounds: 0, total: 0 });
  const [flip, setFlip] = useState(false);
  const [now, setNow] = useState(0);
  const press = useRef<string | null>(null);
  const watching = !round.items;
  const solving = !!round.items && !round.result;
  const moves = round.moves;

  useEffect(() => { void engine.setBot(null); return () => void engine.stop(); }, [engine]);

  /* a partida: lances rápidos e nem sempre os melhores, para a posição ter o que ler */
  useEffect(() => {
    if (!watching) return;
    let live = true;
    const game = { fen: START, moves };
    void (async () => {
      const [analysis] = await Promise.all([engine.analyze(game, { depth: 3, multipv: 4, fresh: true }), wait(350)]);
      if (!live) return;
      if (!analysis || moves.length >= 80) return setRound(fresh());
      if (moves.length >= round.pauseAt) {
        const items = parseRelations(await engine.relations(game));
        if (live) { setRound((r) => ({ ...r, items, startedAt: performance.now() })); if (sound) sfx('check'); }
        return;
      }
      const lines = analysis.lines, pick = Math.random() < 0.55 ? lines[0] : lines[between(0, lines.length - 1)];
      if (sound) sfx('move');
      setRound((r) => ({ ...r, moves: [...r.moves, pick.pv[0]] }));
    })();
    return () => { live = false; };
  }, [engine, watching, moves]);

  useEffect(() => {
    if (!solving) return;
    const id = setInterval(() => setNow(performance.now()), 500);
    return () => clearInterval(id);
  }, [solving]);

  const pieces = piecesAfter(moves);
  const colorOf = (square: string) => pieces.find((p) => p.square === square)?.color;

  const toggle = (item: Item) => setRound((r) => ({ ...r, marks: r.marks.some((m) => keyOf(m) === keyOf(item)) ? r.marks.filter((m) => keyOf(m) !== keyOf(item)) : [...r.marks, item] }));
  /* arrasta (ou toca duas vezes) de quem faz até quem sofre */
  const draw = (start: string, end: string) => {
    if (tool === 'loose') {
      if (start === end && pieces.find((p) => p.square === end && p.type !== 'k')) toggle({ type: 'loose', from: end, to: end });
      return;
    }
    const origin = start !== end ? start : from;
    if (origin && origin !== end && colorOf(origin) && colorOf(end)) {
      if ((colorOf(origin) === colorOf(end)) === (tool === 'defense')) { toggle({ type: tool, from: origin, to: end }); return setFrom(null); }
      return setFrom(start === end ? end : null);
    }
    setFrom(start === end && colorOf(end) && from !== end ? end : null);
  };
  const squareAt = (e: PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    let f = Math.floor(((e.clientX - box.left) / box.width) * 8), r = Math.floor(((e.clientY - box.top) / box.height) * 8);
    if (f < 0 || f > 7 || r < 0 || r > 7) return null;
    if (flip) { f = 7 - f; r = 7 - r; }
    return 'abcdefgh'[f] + (8 - r);
  };

  const check = () => {
    const { right, wrong, missed } = correct(round.items!, round.marks);
    const seconds = (performance.now() - round.startedAt) / 1000;
    const result = { ...score(right.length, wrong.length, missed.length, seconds), seconds };
    setRound((r) => ({ ...r, result }));
    setSession((s) => ({ rounds: s.rounds + 1, total: s.total + result.score }));
    setFrom(null); setFocus(null);
    if (result.score > best()) { try { localStorage.setItem('lc-read-best', String(result.score)); } catch { /* sem armazenamento */ } }
    if (sound) sfx(result.accuracy >= 0.6 ? 'good' : 'bad');
  };
  const resume = () => { setRound((r) => ({ ...r, pauseAt: r.moves.length + between(4, 10), items: null, marks: [], result: null })); setFocus(null); };
  const restart = () => { setRound(fresh()); setFrom(null); setFocus(null); };

  const graded = round.result ? correct(round.items!, round.marks) : null;
  const shown: (Item & { state?: 'ok' | 'wrong' | 'miss' })[] = graded
    ? [...graded.missed.map((x) => ({ ...x, state: 'miss' as const })), ...graded.right.map((x) => ({ ...x, state: 'ok' as const })), ...graded.wrong.map((x) => ({ ...x, state: 'wrong' as const }))].filter((x) => !focus || x.type === focus)
    : round.marks;
  const seconds = Math.max(0, (now - round.startedAt) / 1000);
  const clock = (s: number) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const turn = moves.length % 2 ? 'blackMoves' : 'whiteMoves';

  return (
    <main className="play train">
      <aside className="panel info">
        <h1>{t(lang, 'training.reading')}</h1>
        <div className="verdict" aria-live="polite">
          <h2>{watching ? t(lang, 'read.watching') : t(lang, `puzzles.${turn}`)}</h2>
          {watching && <p>{t(lang, 'read.watchHelp')}</p>}
          {solving && <><p>{t(lang, 'read.markAll')}</p><p><b>{clock(seconds)}</b> · {round.marks.length} {t(lang, 'read.marked')}</p></>}
          {round.result && <><p className="points"><b>{round.result.score}</b> {t(lang, 'read.points')}</p><p>{Math.round(round.result.accuracy * 100)}% {t(lang, 'read.right')} · {clock(round.result.seconds)}</p></>}
        </div>
        {!watching && <p className="caption">{t(lang, `read.tip.${tool}`)}</p>}
        {session.rounds > 0 && <p className="caption">{session.rounds} × · {session.total} {t(lang, 'read.points')} · {t(lang, 'read.record')} {best()}</p>}
      </aside>
      <section className="middle">
        <Board moves={moves} legal={[]} flipped={flip} check={false} onMove={() => {}}>
          {!watching && (
            <svg className="marks" viewBox="0 0 8 8"
              onPointerDown={(e) => { press.current = squareAt(e); e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerUp={(e) => { const end = squareAt(e); if (solving && press.current && end) draw(press.current, end); press.current = null; }}>
              {from && <rect className="from" x={centre(from, flip).x - 0.5} y={centre(from, flip).y - 0.5} width="1" height="1" />}
              {shown.map((x) => {
                const a = centre(x.from, flip), b = centre(x.to, flip), color = x.state === 'wrong' ? '#111' : COLOR[x.type];
                const cls = 'rel ' + (x.state ?? '');
                if (x.type === 'loose') return <circle key={keyOf(x)} className={cls} cx={a.x} cy={a.y} r=".43" stroke={color} />;
                const length = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / length, uy = (b.y - a.y) / length;
                /* um pouco para o lado, para ida e volta não se sobreporem */
                const ox = -uy * 0.09, oy = ux * 0.09, tip = { x: b.x - ux * 0.22 + ox, y: b.y - uy * 0.22 + oy }, base = { x: tip.x - ux * 0.24, y: tip.y - uy * 0.24 };
                return (
                  <g key={keyOf(x)} className={cls} stroke={color} fill={color}>
                    <line x1={a.x + ux * 0.2 + ox} y1={a.y + uy * 0.2 + oy} x2={base.x} y2={base.y} />
                    <polygon stroke="none" points={`${tip.x},${tip.y} ${base.x - uy * 0.14},${base.y + ux * 0.14} ${base.x + uy * 0.14},${base.y - ux * 0.14}`} />
                  </g>
                );
              })}
            </svg>
          )}
        </Board>
      </section>
      <aside className="panel side">
        <TrainTabs lang={lang} current="read" />
        <div className="tools">
          {RELATIONS.map((r) => {
            const total = round.items?.filter((x) => x.type === r).length ?? 0;
            const found = graded?.right.filter((x) => x.type === r).length ?? 0;
            const extra = graded?.wrong.filter((x) => x.type === r).length ?? 0;
            const on = round.result ? focus === r : tool === r;
            return (
              <button key={r} className={on ? 'on' : ''} aria-pressed={on} onClick={() => { if (round.result) setFocus(focus === r ? null : r); else { setTool(r); setFrom(null); } }}>
                <i style={{ background: COLOR[r] }} />{t(lang, `read.tool.${r}`)}
                {round.result && <small>{found}/{total}{extra > 0 && <b> +{extra}</b>}</small>}
              </button>
            );
          })}
        </div>
        {round.result && <p className="caption">{t(lang, 'read.legend')}</p>}
        <span className="grow" />
        {solving && <button className="main-button" onClick={check}>{t(lang, 'read.verify')}</button>}
        {round.result && <button className="main-button" onClick={resume}>{t(lang, 'read.keepWatching')}</button>}
        <div className="buttons">
          <button onClick={restart}><b>+</b>{t(lang, 'action.newGame')}</button>
          <button onClick={() => { setRound((r) => ({ ...r, marks: [] })); setFrom(null); }} disabled={!solving || !round.marks.length}><b>✕</b>{t(lang, 'action.clear')}</button>
          <button onClick={() => setFlip(!flip)}><b>⇅</b>{t(lang, 'action.flip')}</button>
        </div>
      </aside>
    </main>
  );
}
