/* Aberturas: a lista, a explicação de cada uma (Lesson) e a prática de memória com revisão espaçada. */
import { useEffect, useState } from 'react';
import { bare, explained, follow, openingAt, openingById, OPENINGS, pickLine, type Opening } from '../layers/openings';
import type { Lang } from '../layers/types';
import { Board } from './Board';
import { START, type Engine } from './game';
import { t } from '../i18n';
import { Lesson } from './Lesson';
import { gradeLine, lineDue, mastered } from './puzzle-store';
import { sfx } from './sound';
import { TrainTabs } from './TrainTabs';
import { usePosition } from './use-position';

interface Line { moves: string[]; sans: string[] }
const EMPTY: Line = { moves: [], sans: [] };

const numbered = (sans: string[]) => sans.map((s, i) => (i % 2 ? '' : i / 2 + 1 + '. ') + s).join(' ');
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nextLine = (o: Opening, current: string[] | null) => pickLine(o, current, lineDue, (l) => mastered().has(l.join(' ')), Math.random);

export function OpeningTraining({ engine, lang, sound, id, from }: { engine: Engine; lang: Lang; sound: boolean; id?: string; from?: number }) {
  const opening = id ? openingById(id) : undefined;
  /* por padrão você vê o tabuleiro do lado que fez o lance que dá nome à abertura */
  const [side, setSide] = useState(opening ? (opening.seq.length + 1) % 2 : 0);
  const [practice, setPractice] = useState(false);
  return (
    <main className="play train">
      {opening && !practice && <Lesson key={opening.id} from={from} engine={engine} lang={lang} opening={opening} flipped={side === 1} onPractice={() => setPractice(true)} />}
      {opening && practice && <Practice engine={engine} lang={lang} sound={sound} opening={opening} side={side} onLeave={() => setPractice(false)} />}
      {!opening && <Start engine={engine} lang={lang} />}
      <aside className="panel side">
        <TrainTabs lang={lang} current="openings" />
        {opening ? (
          <>
            <div className="chosen">
              <a href="#/train/openings">← {t(lang, 'openings.all')}</a>
              <small>{opening.lines.filter((l) => mastered().has(l.join(' '))).length}/{opening.lines.length} {t(lang, 'openings.linesMastered')}</small>
            </div>
            <div className="colors">
              {(['white', 'black'] as const).map((c, i) => <button key={c} className={side === i ? 'on' : ''} aria-pressed={side === i} onClick={() => setSide(i)}>{t(lang, `color.${c}`)}</button>)}
            </div>
          </>
        ) : <Search lang={lang} />}
      </aside>
    </main>
  );
}

/* sem abertura escolhida: jogar um lance leva à abertura dele */
function Start({ engine, lang }: { engine: Engine; lang: Lang }) {
  const position = usePosition(engine, []);
  const play = (uci: string) => {
    const move = position?.legal.find((m) => m.uci === uci);
    const found = move && openingAt([bare(move.san)]);
    if (found) location.hash = '#/train/openings/' + found.id;
  };
  return (
    <>
      <aside className="panel info"><h1>{t(lang, 'training.openings')}</h1></aside>
      <section className="middle"><Board moves={[]} legal={position?.legal ?? []} flipped={false} check={false} onMove={play} /></section>
    </>
  );
}

function Search({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const q = plain(query.trim());
  const list = OPENINGS.filter((o) => !q || plain(o.name[lang]).includes(q) || plain(numbered(o.seq)).includes(q));
  const known = mastered();
  return (
    <>
            <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(lang, 'openings.search')} aria-label={t(lang, 'openings.search')} />
            <div className="openings">
              {list.map((o) => (
                <a key={o.id} className={explained(o) ? '' : 'unexplained'} href={'#/train/openings/' + o.id} style={{ marginLeft: q ? 0 : Math.min(o.depth, 4) * 10 }}>
                  <span>{o.name[lang]}<small>{numbered(o.seq)}</small>{!explained(o) && <em>{t(lang, 'lesson.badge')}</em>}</span>
                  <i>{o.lines.filter((l) => known.has(l.join(' '))).length}/{o.lines.length}{o.lines.some(lineDue) && ' •'}</i>
                </a>
              ))}
            </div>
    </>
  );
}

function Practice({ engine, lang, sound, opening, side, onLeave }: {
  engine: Engine; lang: Lang; sound: boolean; opening: Opening; side: number; onLeave: () => void;
}) {
  const [line, setLine] = useState<Line>(EMPTY);
  const [target, setTarget] = useState<string[]>(() => nextLine(opening, null));
  const [wrong, setWrong] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [help, setHelp] = useState(0);
  const { moves, sans } = line;
  const position = usePosition(engine, moves);
  const done = sans.length >= target.length;
  const yours = !done && moves.length % 2 === side;
  const expected = !done ? position?.legal.find((m) => bare(m.san) === target[moves.length])?.uci ?? null : null;

  const push = (uci: string) => {
    const move = position?.legal.find((m) => m.uci === uci);
    if (!move) return;
    if (sound) sfx(/[+#]/.test(move.san) ? 'check' : move.san.includes('x') ? 'capture' : 'move');
    setHelp(0); setWrong('');
    setLine({ moves: [...moves, uci], sans: [...sans, move.san] });
  };
  /* o outro lado responde com o lance da linha */
  useEffect(() => {
    if (yours || !expected) return;
    const timer = setTimeout(() => push(expected), 500);
    return () => clearTimeout(timer);
  }, [yours, expected]);
  useEffect(() => {
    if (!done) return;
    if (!mistakes) gradeLine(target, true);
    if (sound) sfx('good');
  }, [done]);

  const miss = () => {
    if (!mistakes) gradeLine(target, false);
    setMistakes((n) => n + 1);
  };
  const attempt = (uci: string) => {
    const move = position?.legal.find((m) => m.uci === uci);
    if (!move || !yours) return;
    const next = follow(opening, target, [...sans, move.san]);
    if (next) { setTarget(next); return push(uci); }
    miss();
    setWrong(move.san);
    if (mistakes) setHelp(2);
    if (sound) sfx('bad');
  };
  const restart = (next: string[]) => { setTarget(next); setLine(EMPTY); setWrong(''); setMistakes(0); setHelp(0); };

  return (
    <>
      <aside className="panel info">
        <h1>{opening.name[lang]}</h1>
        <p className="line">{numbered(sans)}</p>
        <div className="verdict">
          <h2>{done ? t(lang, mistakes ? 'openings.lineDone' : 'openings.lineMastered') : yours ? t(lang, 'game.yourTurn') : t(lang, 'game.thinking')}</h2>
          <p>{t(lang, 'openings.practiceHelp')}</p>
          {wrong && <p className="error"><b>{wrong}</b> {t(lang, 'openings.offBook')}</p>}
          {done && mistakes > 0 && <p>{t(lang, 'openings.mistakeCount')} {mistakes}</p>}
        </div>
        <div className="replies">
          <button onClick={() => { setHelp(help + 1); miss(); }} disabled={!yours || help > 1}>{t(lang, 'action.hint')}</button>
          <button onClick={() => restart(target)}>{t(lang, 'openings.again')}</button>
          <button onClick={() => restart(nextLine(opening, target))}>{t(lang, 'openings.nextLine')}</button>
        </div>
        <button className="main-button" onClick={onLeave}>{t(lang, 'lesson.study')}</button>
      </aside>
      <section className="middle">
        <Board moves={moves} legal={yours ? position?.legal ?? [] : []} flipped={side === 1} check={!!position?.check} onMove={attempt}
          hint={help > 1 ? expected : null} mark={yours && help === 1 ? expected?.slice(0, 2) : null} />
      </section>
    </>
  );
}
