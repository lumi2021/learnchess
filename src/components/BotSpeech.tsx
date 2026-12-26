/* Fala do bot. Em telas largas fica junto da foto dele, na coluna ao lado do tabuleiro (ver Players);
   em telas estreitas, numa faixa acima ou abaixo do tabuleiro, do lado em que ele joga. */
import { dressed } from '../app/chat';
import { S } from '../app/state';
import { useGame } from '../app/store';
import { tr } from '../i18n';
import { Avatar } from './Avatar';

export const botOnTop = () => (S.human ^ 1) !== (S.flipped ? 1 : 0);
export const showSpeech = () => S.mode === 'ai' && !S.puzzle && !S.train;
export const botMood = () => S.chat?.mood ?? (S.thinking ? 'thinking' : 'neutral');

/* olhos acesos: do seu erro até o seu lance seguinte */
export const botLook = () => dressed().look;
export const botGlow = () => !!botLook().errorGlow && S.errorAt > 0 && S.plies.length >= S.errorAt && S.plies.length <= S.errorAt + 1;

/* a fala atual (ou os três pontinhos) e, logo abaixo, a anterior */
export function Bubbles() {
  const text = S.chat?.text, prev = S.prevChat;
  return (
    <div className="bubbles">
      <div role="status">
        {text ? <p className="bubble" key={text.pt}>{tr(text)}</p> : S.thinking && <p className="bubble dots" aria-hidden="true"><i /><i /><i /></p>}
      </div>
      {prev && prev.pt !== text?.pt && <p className="bubble old" key={prev.pt}>{tr(prev)}</p>}
    </div>
  );
}

export function BotSpeech() {
  useGame();
  return (
    <div className={'speech ' + (botOnTop() ? 'top' : 'bottom')}>
      <Avatar look={botLook()} mood={botMood()} glow={botGlow()} size={58} />
      <Bubbles />
    </div>
  );
}
