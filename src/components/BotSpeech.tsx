/* Fala do bot, junto ao lado do tabuleiro em que ele joga. */
import { S } from '../app/state';
import { useGame } from '../app/store';
import { getBot } from '../bots';
import { tr } from '../i18n';
import { Avatar } from './Avatar';

export const botOnTop = () => (S.human ^ 1) !== (S.flipped ? 1 : 0);
export const showSpeech = () => S.mode === 'ai' && !S.puzzle && !S.train;

export function BotSpeech() {
  useGame();
  const bot = getBot(S.botId), mood = S.chat?.mood ?? (S.thinking ? 'thinking' : 'neutral');
  const text = S.chat?.text;
  return (
    <div className={'speech ' + (botOnTop() ? 'top' : 'bottom')}>
      <Avatar look={bot.look} mood={mood} size={58} />
      <div role="status" style={{ minWidth: 0 }}>
        {text ? <p className="bubble" key={text.pt}>{tr(text)}</p> : S.thinking && <p className="bubble dots" aria-hidden="true"><i /><i /><i /></p>}
      </div>
    </div>
  );
}
