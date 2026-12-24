/* Fala do bot, junto ao lado do tabuleiro em que ele joga. */
import { getBot } from '../app/bots';
import { S } from '../app/state';
import { useGame } from '../app/store';
import { t, tr } from '../i18n';
import { Avatar } from './Avatar';

export const botOnTop = () => (S.human ^ 1) !== (S.flipped ? 1 : 0);
export const showSpeech = () => S.mode === 'ai' && !S.puzzle && !S.train;

export function BotSpeech() {
  useGame();
  const bot = getBot(S.botId), mood = S.thinking ? 'thinking' : S.chat?.mood ?? 'neutral';
  return (
    <div className={'speech ' + (botOnTop() ? 'top' : 'bottom')}>
      <Avatar look={bot.look} mood={mood} size={58} />
      <p className="bubble" role="status">{S.thinking ? <i>{t().players.thinking}</i> : S.chat ? tr(S.chat.text) : '…'}</p>
    </div>
  );
}
