/* Telas separadas por URL: #/ (bots) e #/play/<bot>. */
import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { BOTS } from '../bots';
import { clockText, CONTROLS_OF_TIME, parseControl } from '../layers/clock';
import { CustomBotPage } from './CustomBot';
import { customBot } from './custom-store';
import { AnalysisPage } from './Analysis';
import { PuzzlesPage } from './Puzzles';
import { TrainingPage } from './Training';
import { KINDS, type Kind } from '../layers/puzzles';
import { createEngine } from '../engine/client';
import type { BotDescriptor, Lang } from '../layers/types';
import { Board } from './Board';
import { Flag, countryName } from './Flag';
import { BotGame, type Engine } from './game';
import { nameOf, t } from '../i18n';
import { Figurine, PieceDefs } from './pieces';
import { piecesAfter } from './position';
import { Portrait } from './Portrait';
import { Sidebar } from './Sidebar';

const BOARDS = ['brown', 'blue', 'green', 'plum'];
const PIECES = ['classic', 'wood', 'glass', 'geometric'];
const CATEGORIES = ['beginner', 'intermediate', 'advanced', 'master', 'grandmaster', 'special'] as const;

function useStored(key: string, fallback: string) {
  const [value, set] = useState(() => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } });
  useEffect(() => { try { localStorage.setItem(key, value); } catch { /* sem armazenamento */ } }, [key, value]);
  return [value, set] as const;
}

function useRoute() {
  const [hash, set] = useState(location.hash);
  useEffect(() => {
    const change = () => set(location.hash);
    addEventListener('hashchange', change);
    return () => removeEventListener('hashchange', change);
  }, []);
  return hash.replace(/^#\/?/, '').split('/');
}

/* uma engine só para o site todo */
let engine: Promise<Engine> | null = null;
function useEngine() {
  const [state, set] = useState<{ engine?: Engine; error?: string }>({});
  useEffect(() => {
    engine ??= createEngine();
    engine.then((e) => set({ engine: e }), (e) => set({ error: String(e) }));
  }, []);
  return state;
}

/* enquanto nenhum bot está liberado (ver src/bots/index.ts), o lugar de jogar só avisa */
function NoBots({ lang }: { lang: Lang }) {
  return (
    <main className="status">
      <p>{t(lang, 'lobby.noBots')}</p>
      <p><a href="#/train/openings">{t(lang, 'training.openings')}</a> · <a href="#/analysis">{t(lang, 'nav.analysis')}</a></p>
    </main>
  );
}

/* escolha do adversário: o personagem no palco, o tabuleiro e a lista de sócios do clube */
function Lobby({ lang }: { lang: Lang }) {
  const [id, setId] = useStored('lc-bot', BOTS[0].id);
  const [choice, setChoice] = useStored('lc-color', 'w');
  const mine = useMemo(customBot, []);
  const [time, setTime] = useStored('lc-time', 'off');
  const bot = id === 'custom' ? mine : BOTS.find((b) => b.id === id) ?? BOTS[0];
  const who = <>{nameOf(bot.name, lang)} <em>({bot.rating})</em> <Flag country={bot.country} lang={lang} /></>;
  return (
    <main className="play">
      <Stage bot={bot} lang={lang} name={nameOf(bot.name, lang)} face="happy" speech={bot.bio[lang]} />
      <section className="middle">
        <PlayerBar color={choice === 'b' ? 'w' : 'b'} moves={[]} active={false} avatar={<Portrait sheet={bot.portrait} face="neutral" size={44} />} name={who} />
        <Board moves={[]} legal={[]} flipped={choice === 'b'} check={false} onMove={() => {}} />
        <PlayerBar color={choice === 'b' ? 'b' : 'w'} moves={[]} active={false} avatar={<div className="you">♟</div>} name={t(lang, 'game.you')} />
      </section>
      <aside className="panel side">
        <h1>{t(lang, 'lobby.title')}</h1>
        <div className="roster">
          <section>
            <h2>{t(lang, 'custom.yourBot')}</h2>
            <div className="members">
              <button className={'member' + (bot === mine ? ' on' : '')} aria-pressed={bot === mine} onClick={() => setId('custom')}>
                <Portrait sheet={mine.portrait} face="neutral" size={40} />
                <span>{nameOf(mine.name, lang)}<small>?</small></span>
              </button>
              <a className="member edit" href="#/custom"><b>✎</b><span>{t(lang, 'custom.edit')}</span></a>
            </div>
          </section>
          {CATEGORIES.map((category) => (
            <section key={category}>
              <h2>{t(lang, `category.${category}`)}</h2>
              <div className="members">
                {BOTS.filter((b) => b.category === category).map((b) => (
                  <button key={b.id} className={'member' + (b === bot ? ' on' : '')} aria-pressed={b === bot} onClick={() => setId(b.id)}>
                    <Portrait sheet={b.portrait} face="neutral" size={40} />
                    <span>{nameOf(b.name, lang)}<small><Flag country={b.country} lang={lang} /> {b.rating}</small></span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
        <label className="time">{t(lang, 'clock.title')}
          <select value={time} onChange={(e) => setTime(e.target.value)}>{CONTROLS_OF_TIME.map((c) => <option key={c} value={c}>{c === 'off' ? t(lang, 'clock.none') : c}</option>)}</select>
        </label>
        <Colors lang={lang} choice={choice} onChoice={setChoice} />
        <a className="main-button" href={'#/play/' + bot.id}>{t(lang, 'nav.play')}</a>
      </aside>
    </main>
  );
}

/* o palco do adversário: retrato grande, plaquinha com o nome e a caixa de fala */
function Stage({ bot, lang, name, face, speech, thinking }: { bot: BotDescriptor; lang: Lang; name: string; face: string; speech?: string; thinking?: boolean }) {
  return (
    <aside className="panel info stage">
      <div className="who-is">
        <Portrait sheet={bot.portrait} face={face} size={112} />
        <div className="plate"><h2>{name}</h2><small>{bot.rating} · {t(lang, `category.${bot.category}`)}</small>{bot.country && <span className="nation"><Flag country={bot.country} lang={lang} />{countryName(bot.country, lang)}</span>}</div>
      </div>
      <p className={'bubble' + (speech || thinking ? '' : ' empty')} aria-live="polite">{speech ?? (thinking ? '…' : '')}</p>
    </aside>
  );
}

function Colors({ lang, choice, onChoice }: { lang: Lang; choice: string; onChoice: (c: string) => void }) {
  return (
    <div className="colors">
      {([['w', 'color.white', '♔'], ['r', 'color.random', '?'], ['b', 'color.black', '♚']] as const).map(([value, key, icon]) => (
        <button key={value} className={choice === value ? 'on' : ''} aria-pressed={choice === value} onClick={() => onChoice(value)}><b>{icon}</b> {t(lang, key)}</button>
      ))}
    </div>
  );
}

/* a barra de cada jogador: quem é, o que já capturou e quanto está na frente */
const START_COUNT = { q: 1, r: 2, b: 2, n: 2, p: 8 } as const;
const WORTH = { q: 9, r: 5, b: 3, n: 3, p: 1 } as const;
const FIGURE = { p: 1, n: 2, b: 3, r: 4, q: 5 } as const;
function PlayerBar({ avatar, name, moves, color, active, clock }: { avatar: ReactNode; name: ReactNode; moves: string[]; color: 'w' | 'b'; active: boolean; clock?: ReactNode }) {
  const pieces = piecesAfter(moves);
  const count = (c: string, type: string) => pieces.filter((p) => p.color === c && p.type === type).length;
  const other = color === 'w' ? 'b' : 'w';
  const types = Object.keys(START_COUNT) as (keyof typeof START_COUNT)[];
  const lead = types.reduce((sum, k) => sum + (count(color, k) - count(other, k)) * WORTH[k], 0);
  return (
    <div className={'player' + (active ? ' active' : '')}>
      {avatar}
      <div>
        <div className="who">{name}</div>
        <div className={'taken ' + other}>
          {types.flatMap((k) => Array.from({ length: Math.max(0, START_COUNT[k] - count(other, k)) }, (_, i) => <Figurine key={k + i} type={FIGURE[k]} />))}
          {lead > 0 && <b>+{lead}</b>}
        </div>
      </div>
      {clock}
    </div>
  );
}

/* o relógio se redesenha sozinho: a partida só muda de estado quando ele troca de lado */
function Clock({ game, color, running }: { game: BotGame; color: 'w' | 'b'; running: boolean }) {
  const [, tick] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => tick((n) => n + 1), 100);
    return () => clearInterval(id);
  }, [running]);
  const left = game.remaining(color);
  return <time className={'clock' + (running ? ' on' : '') + (left < 10_000 ? ' low' : '')}>{clockText(left)}</time>;
}

function squareStyle(square: string, flipped: boolean) {
  const f = square.charCodeAt(0) - 97, r = 8 - +square[1];
  return { left: (flipped ? 7 - f : f) * 12.5 + '%', top: (flipped ? 7 - r : r) * 12.5 + '%' };
}

function Play({ engine, bot, lang, sound }: { engine: Engine; bot: BotDescriptor; lang: Lang; sound: boolean }) {
  const [time] = useStored('lc-time', 'off');
  const game = useMemo(() => new BotGame(engine, bot, parseControl(time)), [engine, bot]);
  const view = useSyncExternalStore(game.subscribe, game.snapshot);
  const [choice] = useStored('lc-color', 'w');
  const [flip, setFlip] = useState(false);
  const newGame = (wanted = choice) => { setFlip(false); void game.start(wanted === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : (wanted as 'w' | 'b')); };
  useEffect(() => { game.sound = sound; }, [game, sound]);
  useEffect(() => { newGame(); return () => game.dispose(); }, [game]);

  const name = view.persona?.name ? nameOf(view.persona.name, lang) : nameOf(bot.name, lang);
  const flipped = (view.color === 'b') !== flip;
  const botColor = view.color === 'w' ? 'b' : 'w';
  const turn = view.moves.length % 2 === 0 ? 'w' : 'b';
  const clock = (color: 'w' | 'b') => view.clock && <Clock game={game} color={color} running={view.running === color} />;
  const bar = (color: 'w' | 'b') => color === botColor
    ? <PlayerBar color={color} moves={view.moves} active={!view.over && turn === color} clock={clock(color)} avatar={<Portrait sheet={bot.portrait} face={view.face} size={44} />}
        name={<>{name} <em>({bot.rating})</em> <Flag country={bot.country} lang={lang} />{view.thinking && <small>{t(lang, 'game.thinking')}</small>}</>} />
    : <PlayerBar color={color} moves={view.moves} active={!view.over && turn === color} clock={clock(color)} avatar={<div className="you">♟</div>} name={t(lang, 'game.you')} />;
  const rows = Array.from({ length: Math.ceil(view.sans.length / 2) }, (_, i) => view.sans.slice(i * 2, i * 2 + 2));

  return (
    <main className={'play' + (view.persona ? ' persona-' + view.persona.id : '')}>
      <Stage bot={bot} lang={lang} name={name} face={view.face} speech={view.bubble?.[lang]} thinking={view.thinking} />
      <section className="middle">
        {bar(flipped ? 'w' : 'b')}
        <Board moves={view.moves} legal={view.over ? [] : view.legal} flipped={flipped} check={view.check} onMove={(m) => void game.move(m)}>
          {view.marks.map((s) => <div key={s} className="mark hinted" style={squareStyle(s, flipped)} />)}
        </Board>
        {bar(flipped ? 'b' : 'w')}
      </section>
      <aside className="panel side">
        <h1>{t(lang, 'game.scoresheet')}</h1>
        <ol className="moves" ref={(el) => { if (el) el.scrollTop = el.scrollHeight; }}>
          {rows.map((r, i) => <li key={i}><i>{i + 1}.</i><span>{r[0]}</span><span>{r[1]}</span></li>)}
        </ol>
        {view.over && (
          <div className={'result ' + (view.over.winner ?? 'draw')}>
            <strong>{t(lang, view.over.winner === 'player' ? 'game.win' : view.over.winner === 'bot' ? 'game.lose' : 'game.draw')}</strong>
            <small>{t(lang, `end.${view.over.why as Exclude<typeof view.over.why, 'playing'>}`)}</small>
          </div>
        )}
        {view.error && <p className="error">{view.error}</p>}
        {view.over && <a className="main-button" href="#/analysis">{t(lang, 'analysis.analyzeGame')}</a>}
        <div className="buttons">
          <a className="button" href="#/"><b>☰</b>{t(lang, 'lobby.others')}</a>
          <button onClick={() => newGame()}><b>+</b>{t(lang, 'action.newGame')}</button>
          <button onClick={() => void game.undo()} disabled={!view.moves.length || view.over?.why === 'timeout'}><b>↩</b>{t(lang, 'action.undo')}</button>
          <button onClick={() => setFlip(!flip)}><b>⇅</b>{t(lang, 'action.flip')}</button>
          <button onClick={() => game.resign()} disabled={!!view.over || !view.moves.length}><b>⚑</b>{t(lang, 'action.resign')}</button>
        </div>
      </aside>
    </main>
  );
}

export function App() {
  const [page, id, item, from] = useRoute();
  const [lang, setLang] = useStored('lc-lang', navigator.language.startsWith('pt') ? 'pt' : 'en');
  const [theme, setTheme] = useStored('lc-theme', 'brown');
  const [sound, setSound] = useStored('lc-sound', 'on');
  const [pieces, setPieces] = useStored('lc-pieces', 'classic');
  const { engine, error } = useEngine();
  const bot = useMemo(() => (page !== 'play' || !BOTS.length ? undefined : id === 'custom' ? customBot() : BOTS.find((b) => b.id === id)), [page, id]);
  const language = lang as Lang;

  return (
    <div className="app" data-board={theme} data-pieces={pieces}>
      <PieceDefs set={pieces} />
      <Sidebar page={page === 'analysis' || page === 'puzzles' || page === 'train' ? page : 'play'} lang={language} onLang={() => setLang(language === 'pt' ? 'en' : 'pt')} theme={theme} themes={BOARDS} onTheme={setTheme} pieces={pieces} pieceSets={PIECES} onPieces={setPieces}
        sound={sound === 'on'} onSound={(on) => setSound(on ? 'on' : 'off')} />
      {page === 'analysis' && engine ? <AnalysisPage engine={engine} lang={language} />
        : page === 'puzzles' && engine ? <PuzzlesPage engine={engine} lang={language} sound={sound === 'on'} kind={KINDS.includes(id as Kind) ? (id as Kind) : 'mine'} />
        : !BOTS.length && (page === 'custom' || !['analysis', 'puzzles', 'train'].includes(page)) ? <NoBots lang={language} />
        : page === 'custom' ? <CustomBotPage lang={language} />
        : page === 'train' && engine ? <TrainingPage engine={engine} lang={language} sound={sound === 'on'} mode={id ?? 'openings'} item={item} from={from} />
        : page !== 'analysis' && page !== 'puzzles' && page !== 'train' && !bot ? <Lobby lang={language} />
        : engine && bot ? <Play key={bot.id} engine={engine} bot={bot} lang={language} sound={sound === 'on'} />
          : <p className="status">{error ? `${t(language, 'app.failed')}: ${error}` : t(language, 'app.loading')}</p>}
    </div>
  );
}
