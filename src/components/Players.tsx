/* Cartões dos jogadores, relógios e peças capturadas. */
import { useSyncExternalStore } from 'react';
import { fmtClock, isLive } from '../app/game';
import { getBot } from '../bots';
import { S } from '../app/state';
import { clockStore, useGame } from '../app/store';
import { t as tx } from '../i18n';
import { Avatar } from './Avatar';
import { botGlow, botLook, botMood, Bubbles } from './BotSpeech';
import { Icon } from './icons';
import { Piece } from './pieces';

const VALUE = [0, 1, 3, 3, 5, 9, 0], INITIAL = [0, 8, 2, 2, 2, 1, 1];

function Clock({ color }: { color: number }) {
  useGame();
  const ms = useSyncExternalStore(clockStore.subscribe, () => S.clocks[color]);
  const on = !S.over && !S.awaiting && S.plies.length > 0 && S.pos.turn === color;
  const low = S.tc.base > 0 && ms < 20000;
  return <div className={'clock' + (on ? ' on' : '') + (low ? ' low' : '')} hidden={!S.tc.base}>{fmtClock(ms)}</div>;
}

export function Player({ position }: { position: 'top' | 'bottom' }) {
  useGame();
  if (S.puzzle || S.train) return <div className={'player ' + position} aria-hidden="true" />;
  const bottom = S.flipped ? 1 : 0, c = position === 'bottom' ? bottom : 1 - bottom, o = c ^ 1;
  const cnt = [[0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0]], mat = [0, 0];
  S.views[S.view].board.forEach((p) => { if (p) { cnt[p >> 3][p & 7]++; mat[p >> 3] += VALUE[p & 7]; } });

  let name: string, sub: string;
  let bot: ReturnType<typeof getBot> | null = null;
  const m = tx(), colorName = c === 0 ? m.white : m.black;
  if (S.mode === 'ai') {
    if (c === S.human) { name = m.you; sub = colorName; }
    else { bot = getBot(S.botId); name = bot.id === 'custom' ? m.bots.custom : bot.name; sub = colorName + (bot.rating ? ' · ' + bot.rating : ''); }
  } else if (S.names) { name = S.names[c] || colorName; sub = colorName; }
  else { name = colorName; sub = m.players.player(c + 1); }

  const captured: number[] = [];
  for (let t = Chess.Q; t >= Chess.P; t--) {
    for (let k = 0; k < INITIAL[t] - cnt[o][t]; k++) captured.push(t | (o << 3));
  }
  const adv = mat[c] - mat[o], turn = !S.over && S.pos.turn === c && isLive();

  return (
    <div className={'player ' + position + (turn ? ' turn' : '') + (bot ? ' bot' : '')}>
      {bot ? <Avatar look={botLook()} mood={botMood()} glow={botGlow()} /> : <div className="avatar"><Icon name="user" /></div>}
      <div className="pw">
        <div className="pname"><span className="dot" />{name}</div>
        <div className="psub">{sub}</div>
        <div className="cap">
          {captured.map((code, i) => <Piece key={i} code={code} />)}
          {adv > 0 && <span className="adv">+{adv}</span>}
        </div>
      </div>
      <Clock color={c} />
      {bot && <Bubbles />}
    </div>
  );
}
