/* Página dos bots: lista, ficha e o bot personalizado. */
import { BOTS, CATEGORIES, custom, getBot, RANGE, REPERTOIRE, saveCustom, TRAITS, type Bot, type Trait } from '../bots';
import { cfg, setCfg, TCS } from '../app/config';
import { startGame } from '../app/game';
import { S } from '../app/state';
import { emit, useGame } from '../app/store';
import { getLang, t } from '../i18n';
import { Avatar } from './Avatar';
import { Choices } from './controls';

const select = (id: string) => {
  setCfg('bot', id); emit();
  /* a ficha fica abaixo da lista: traz para a vista */
  requestAnimationFrame(() => document.querySelector('.bot-sheet')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
};
const name = (b: Bot) => (b.id === 'custom' ? t().bots.custom : b.name);
const pct = (trait: Trait, v: number) => (v - RANGE[trait][0]) / (RANGE[trait][1] - RANGE[trait][0]);

function Sliders() {
  const m = t().bots;
  const change = () => { saveCustom(); emit(); };
  return (
    <div className="traits">
      {TRAITS.map((k) => (
        <label key={k} title={m.traitHint[k]}>
          <span>{m.trait[k]}</span>
          <input type="range" min={RANGE[k][0]} max={RANGE[k][1]} step={RANGE[k][2]} value={custom.profile[k]}
            onChange={(e) => { custom.profile[k] = +e.target.value; change(); }} />
          <b>{k === 'depth' ? custom.profile[k] : Math.round(custom.profile[k] * 100)}</b>
        </label>
      ))}
      <span className="lbl">{m.openings}</span>
      <p className="note">{m.openingsHint}</p>
      {REPERTOIRE.map((line) => (
        <label key={line}>
          <span>{Chess.Book.name(line.split(' '), getLang())}</span>
          <input type="range" min={0} max={5} step={1} value={custom.weights[line] ?? 0}
            onChange={(e) => { custom.weights[line] = +e.target.value; change(); }} />
          <b>{custom.weights[line] ?? 0}</b>
        </label>
      ))}
    </div>
  );
}

function Traits({ bot }: { bot: Bot }) {
  const m = t().bots;
  const names = [...bot.profile.openings].sort((a, b) => b.weight - a.weight)
    .map((o) => Chess.Book.name(o.moves.split(' '), getLang())).filter((v, i, all) => v && all.indexOf(v) === i).slice(0, 4);
  return (
    <div className="traits">
      {TRAITS.map((k) => (
        <div key={k} className="trait" title={m.traitHint[k]}>
          <span>{m.trait[k]}</span>
          <span className="meter"><i style={{ width: pct(k, bot.profile[k]) * 100 + '%' }} /></span>
        </div>
      ))}
      <p className="note">{m.openings}: {names.join(' · ')}</p>
    </div>
  );
}

export function BotsPane() {
  useGame();
  const m = t().bots, g = t().newGame, bot = getBot(cfg.bot);
  const play = () => { setCfg('mode', 'ai'); startGame(); };
  return (
    <>
      <div className="form">
        {[...CATEGORIES, 'custom' as const].map((cat) => (
          <div key={cat} className="bot-group">
            <span className="lbl">{m.category[cat]}</span>
            <div className="bot-grid">
              {(cat === 'custom' ? [getBot('custom')] : BOTS.filter((b) => b.category === cat)).map((b) => (
                <button key={b.id} className="bot-card" aria-pressed={b.id === bot.id} onClick={() => select(b.id)}>
                  <Avatar look={b.look} size={60} />
                  <b>{name(b)}</b>
                  <small>{b.rating || '—'}</small>
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="bot-sheet">
          <Avatar look={bot.look} mood="happy" size={104} />
          <div>
            <h3>{name(bot)} {!!bot.rating && <span>({bot.rating})</span>}</h3>
            <p>{bot.bio[getLang()]}</p>
          </div>
        </div>
        {bot.id === 'custom' ? <Sliders /> : <Traits bot={bot} />}
        <p className="note">{m.note}</p>
      </div>
      <div className="rv-bar bot-bar">
        <Choices value={cfg.color} onChange={(v) => { setCfg('color', v); emit(); }}
          options={[{ value: 'white', label: t().white }, { value: 'random', label: g.random }, { value: 'black', label: t().black }]} />
        <Choices className="chips" value={cfg.tc} onChange={(v) => { setCfg('tc', v); emit(); }} options={TCS.map((tc, i) => ({ value: i, label: tc.label ?? t().noClock }))} />
        <button className="btn primary" onClick={play}>{m.play(name(bot))}</button>
        {S.botId !== bot.id && S.plies.length > 0 && !S.over && <p className="note">{m.replaces}</p>}
      </div>
    </>
  );
}
