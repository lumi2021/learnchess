import { t as tx } from '../i18n';
import { getBot } from '../app/bots';
import { cfg, setCfg, TCS, type Config } from '../app/config';
import { navigate } from '../app/router';
import { Avatar } from './Avatar';
import { startGame } from '../app/game';
import { emit, useGame } from '../app/store';
import { Choices } from './controls';

function choose<K extends keyof Config>(key: K) {
  return (value: Config[K]) => { setCfg(key, value); emit(); };
}

export function NewGamePane() {
  useGame();
  const ai = cfg.mode === 'ai', m = tx(), g = m.newGame, bot = getBot(cfg.bot);
  return (
    <div className="form">
      <div className="field">
        <span className="lbl">{g.mode}</span>
        <Choices value={cfg.mode} onChange={choose('mode')} options={[{ value: 'ai', label: g.vsComputer }, { value: 'pvp', label: g.twoPlayers }]} />
      </div>
      {ai && (
        <>
          <div className="field">
            <span className="lbl">{g.playAs}</span>
            <Choices value={cfg.color} onChange={choose('color')}
              options={[{ value: 'white', label: m.white }, { value: 'random', label: g.random }, { value: 'black', label: m.black }]} />
          </div>
          <div className="field">
            <span className="lbl">{g.opponent}</span>
            <button className="bot-pick" onClick={() => navigate('/bots')}>
              <Avatar look={bot.look} size={40} />
              <span><b>{bot.id === 'custom' ? m.bots.custom : bot.name}</b>{!!bot.rating && <> ({bot.rating})</>}</span>
              <small>{g.change}</small>
            </button>
          </div>
        </>
      )}
      <div className="field">
        <span className="lbl">{g.time}</span>
        <Choices className="chips" value={cfg.tc} onChange={choose('tc')} options={TCS.map((tc, i) => ({ value: i, label: tc.label ?? m.noClock }))} />
      </div>
      <button className="btn primary" onClick={() => startGame()}>{g.play}</button>
      {ai && <p className="note">{g.note}</p>}
    </div>
  );
}
