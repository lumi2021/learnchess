/* Aberturas: explorar o livro, aprender uma linha com a seta e praticar de memória (com revisão espaçada). */
import { useEffect, useState } from 'react';
import { bare, follow, nameAt, OPENINGS, pickLine, planAt, planMoves, type Opening } from '../layers/openings';
import type { Lang } from '../layers/types';
import { Board } from './Board';
import { Explanation, ReachArrows } from './Explanation';
import { START, type Engine } from './game';
import { t } from '../i18n';
import { Attention, Options } from './Ideas';
import { Branches, writtenAt } from './Branches';
import { PlanArrows, PlanSteps } from './Plan';
import { gradeLine, lineDue, mastered } from './puzzle-store';
import { sfx } from './sound';
import { TrainTabs } from './TrainTabs';
import { useIdeas, usePosition, useUci } from './use-position';

type Mode = 'explore' | 'learn' | 'practice';
interface Line { moves: string[]; sans: string[] }
const EMPTY: Line = { moves: [], sans: [] };

const numbered = (sans: string[]) => sans.map((s, i) => (i % 2 ? '' : i / 2 + 1 + '. ') + s).join(' ');
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nextLine = (o: Opening, current: string[] | null) => pickLine(o, current, lineDue, (l) => mastered().has(l.join(' ')), Math.random);

export function OpeningTraining({ engine, lang, sound, id }: { engine: Engine; lang: Lang; sound: boolean; id?: string }) {
  const opening = OPENINGS.find((o) => o.id === id);
  const [mode, setMode] = useState<Mode>('explore');
  /* por padrão você joga o lado que fez o lance que dá nome à abertura */
  const [side, setSide] = useState(opening ? (opening.seq.length + 1) % 2 : 0);
  const [line, setLine] = useState<Line>(EMPTY);
  const [target, setTarget] = useState<string[]>([]);
  const [wrong, setWrong] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [help, setHelp] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState<number | null>(null);      // explorando, um lance anterior em foco
  const [read, setRead] = useState(0);                            // aprendendo, até onde você já continuou
  /* o passo do plano vale só para o lance em que foi aberto */
  const [planStep, setPlanStep] = useState<{ key: string; index: number } | null>(null);
  const exploring = !opening || mode === 'explore';
  const at = exploring && cursor !== null ? Math.min(cursor, line.moves.length) : line.moves.length;
  const moves = line.moves.slice(0, at), sans = line.sans.slice(0, at);
  const position = usePosition(engine, moves);
  const done = !exploring && target.length > 0 && line.sans.length >= target.length;
  /* praticando de memória, plano e ramos só aparecem no fim */
  const open = exploring || mode === 'learn' || done;
  const ideas = useIdeas(engine, moves, position?.status === 'playing' && (exploring || (open && !writtenAt(sans).length)));
  const yours = !done && moves.length % 2 === side;
  /* aprendendo, o adversário só responde depois que você leu e pediu */
  const waiting = !exploring && mode === 'learn' && !done && !yours && line.moves.length > 0 && read < line.moves.length;
  const expected = !exploring && !done ? position?.legal.find((m) => bare(m.san) === target[moves.length])?.uci ?? null : null;

  const planned = !open ? null : planAt(!exploring && target.length ? target : sans) ?? (opening ? planAt(opening.seq) : null);
  const base = useUci(engine, planned?.seq ?? []);
  const key = moves.join(' ');
  const step = planned && base.length && planStep?.key === key ? planStep.index : null;
  const before = step === null ? base : [...base, ...planMoves(planned!.plan, step)];
  /* na posição em que a abertura se forma, o primeiro passo já vem desenhado */
  const live = step === null && !!planned && base.length > 0 && base.join(' ') === key;

  /* explorar uma abertura começa já na posição dela */
  useEffect(() => {
    if (!opening) return;
    let live = true;
    void (async () => {
      const moves: string[] = [], sans: string[] = [];
      for (const san of opening.seq) {
        const found = (await engine.legalMoves({ fen: START, moves })).find((m) => bare(m.san) === san);
        if (!found || !live) break;
        moves.push(found.uci);
        sans.push(found.san);
      }
      if (live) setLine({ moves, sans });
    })();
    return () => { live = false; };
  }, []);

  const push = (uci: string) => {
    const move = position?.legal.find((m) => m.uci === uci);
    if (!move) return;
    if (sound) sfx(/[+#]/.test(move.san) ? 'check' : move.san.includes('x') ? 'capture' : 'move');
    setHover(null); setHelp(0); setWrong('');
    setCursor(null);
    setLine({ moves: [...moves, uci], sans: [...sans, move.san] });
  };

  /* o outro lado responde com o lance da linha */
  useEffect(() => {
    if (exploring || yours || !expected || waiting) return;
    const timer = setTimeout(() => push(expected), 500);
    return () => clearTimeout(timer);
  }, [exploring, yours, expected, waiting]);

  useEffect(() => {
    if (!done) return;
    if (mode === 'practice' && !mistakes) gradeLine(target, true);
    if (sound) sfx('good');
  }, [done]);

  const miss = () => {
    if (mode === 'practice' && !mistakes) gradeLine(target, false);
    setMistakes((n) => n + 1);
  };
  const attempt = (uci: string) => {
    if (exploring) return push(uci);
    const move = position?.legal.find((m) => m.uci === uci);
    if (!move || !yours) return;
    const next = follow(opening!, target, [...sans, move.san]);
    if (next) { setTarget(next); return push(uci); }
    miss();
    setWrong(move.san);
    if (mistakes) setHelp(2);
    if (sound) sfx('bad');
  };
  const drill = (wanted: Mode, color = side, keep = false) => {
    setMode(wanted); setSide(color); setCursor(null); setRead(0); setMistakes(0); setHelp(0); setWrong('');
    if (wanted === 'explore') return;          // explora a partir do que está no tabuleiro
    setLine(EMPTY);
    setTarget(keep && target.length ? target : nextLine(opening!, target.length ? target : null));
  };
  const go = (n: number) => setCursor(Math.max(0, Math.min(n, line.moves.length)));

  const name = nameAt(sans)?.[lang];
  const arrow = !exploring && yours && (mode === 'learn' || help > 1) ? expected : null;
  const q = plain(query.trim());
  const list = OPENINGS.filter((o) => !q || plain(o.name[lang]).includes(q) || plain(numbered(o.seq)).includes(q));
  const known = mastered();
  /* escolher um ramo sai da linha decorada e passa a explorar */
  const branch = (uci: string) => { setMode('explore'); push(uci); };

  return (
    <main className="play train">
      <aside className="panel info">
        <h1>{name ?? t(lang, 'training.openings')}</h1>
        {line.sans.length > 0 && (
          <ol className="steps" aria-label={t(lang, 'explain.list')}>
            {line.sans.map((san, i) => (
              <li key={i}>
                {i % 2 === 0 && <span>{i / 2 + 1}.</span>}
                <button className={i === at - 1 ? 'on' : ''} disabled={!exploring} onClick={() => go(i + 1)}>{san}</button>
              </li>
            ))}
          </ol>
        )}
        {!exploring && (
          <div className="verdict">
            <h2>{done ? t(lang, mode === 'learn' ? 'openings.lineSeen' : mistakes ? 'openings.lineDone' : 'openings.lineMastered') : yours || waiting ? t(lang, 'game.yourTurn') : t(lang, 'game.thinking')}</h2>
            <p>{t(lang, mode === 'learn' ? 'openings.learnHelp' : 'openings.practiceHelp')}</p>
            {wrong && <p className="error"><b>{wrong}</b> {t(lang, 'openings.offBook')}</p>}
            {done && mistakes > 0 && <p>{t(lang, 'openings.mistakeCount')} {mistakes}</p>}
            {waiting && <button className="main-button" onClick={() => setRead(line.moves.length)}>{t(lang, 'explain.next')}</button>}
          </div>
        )}
        {planned && <PlanSteps plan={planned.plan} moves={base} name={planned.name[lang]} lang={lang} step={step} onStep={(index) => setPlanStep(index === null ? null : { key, index })} />}
        <Explanation moves={moves} sans={sans} lang={lang} />
        {open && position?.status === 'playing' && (
          <Branches moves={moves} sans={sans} legal={position.legal} ideas={ideas} plan={planned?.plan ?? null} lang={lang} onPlay={branch} onHover={setHover} />
        )}
        {exploring && (
          <>
            <details className="engine">
              <summary>{t(lang, 'explain.engine')}</summary>
              {position?.status === 'playing' && <Options ideas={ideas} lang={lang} onPlay={push} onHover={setHover} />}
              <Attention ideas={ideas} lang={lang} />
            </details>
          </>
        )}
      </aside>
      <section className="middle">
        {step !== null ? (
          <Board moves={before} legal={[]} flipped={side === 1} check={false} onMove={attempt}>
            <PlanArrows step={planned!.plan.steps[step]} moves={before} flipped={side === 1} />
          </Board>
        ) : (
          <Board moves={moves} legal={exploring || yours ? position?.legal ?? [] : []} flipped={side === 1} check={!!position?.check} onMove={attempt}
            hint={hover ?? arrow} mark={!exploring && yours && help === 1 ? expected?.slice(0, 2) : null}>
            {live ? <PlanArrows step={planned!.plan.steps[0]} moves={base} flipped={side === 1} /> : <ReachArrows moves={moves} flipped={side === 1} />}
          </Board>
        )}
      </section>
      <aside className="panel side">
        <TrainTabs lang={lang} current="openings" />
        {opening ? (
          <>
            <div className="chosen">
              <a href="#/train/openings">← {t(lang, 'openings.all')}</a>
              <h2>{opening.name[lang]}</h2>
              <p className="line">{numbered(opening.seq)}</p>
              <small>{opening.lines.filter((l) => known.has(l.join(' '))).length}/{opening.lines.length} {t(lang, 'openings.linesMastered')}</small>
            </div>
            <div className="colors">
              {(['explore', 'learn', 'practice'] as const).map((m) => <button key={m} className={mode === m ? 'on' : ''} aria-pressed={mode === m} onClick={() => drill(m)}>{t(lang, `openings.mode.${m}`)}</button>)}
            </div>
            <div className="colors">
              {(['white', 'black'] as const).map((c, i) => <button key={c} className={side === i ? 'on' : ''} aria-pressed={side === i} onClick={() => (exploring ? setSide(i) : drill(mode, i, true))}>{t(lang, `color.${c}`)}</button>)}
            </div>
            <span className="grow" />
            {done && <button className="main-button" onClick={() => drill(mode)}>{t(lang, 'openings.nextLine')}</button>}
          </>
        ) : (
          <>
            <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(lang, 'openings.search')} aria-label={t(lang, 'openings.search')} />
            <div className="openings">
              {list.map((o) => (
                <a key={o.id} href={'#/train/openings/' + o.id} style={{ marginLeft: q ? 0 : Math.min(o.depth, 4) * 10 }}>
                  <span>{o.name[lang]}<small>{numbered(o.seq)}</small></span>
                  <i>{o.lines.filter((l) => known.has(l.join(' '))).length}/{o.lines.length}{o.lines.some(lineDue) && ' •'}</i>
                </a>
              ))}
            </div>
          </>
        )}
        <div className="buttons">
          {exploring && <button onClick={() => go(0)} disabled={!at}><b>⏮</b>{t(lang, 'action.first')}</button>}
          {exploring && <button onClick={() => go(at - 1)} disabled={!at}><b>◀</b>{t(lang, 'action.previous')}</button>}
          {exploring && <button onClick={() => go(at + 1)} disabled={at >= line.moves.length}><b>▶</b>{t(lang, 'action.next')}</button>}
          {!exploring && <button onClick={() => { setHelp(help + 1); miss(); }} disabled={!yours || help > 1}><b>?</b>{t(lang, 'action.hint')}</button>}
          {!exploring && <button onClick={() => drill(mode, side, true)}><b>⏮</b>{t(lang, 'openings.again')}</button>}
          {!exploring && <button onClick={() => drill(mode)}><b>⏭</b>{t(lang, 'action.skip')}</button>}
          <button onClick={() => setSide(1 - side)} disabled={!exploring}><b>⇅</b>{t(lang, 'action.flip')}</button>
        </div>
      </aside>
    </main>
  );
}
