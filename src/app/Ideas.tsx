/* Os melhores lances da posição e o que merece atenção nela. */
import { scoreText } from '../layers/analysis';
import type { Lang, Theme } from '../layers/types';
import { planName, themeName } from './analysis-text';
import { t } from '../i18n';
import type { Ideas } from './use-position';

const unique = (themes: Theme[], lang: Lang) => [...new Set(themes.map((x) => themeName(x.theme, lang)))].join(', ');

export function Options({ ideas, lang, onPlay, onHover }: { ideas: Ideas | null; lang: Lang; onPlay: (uci: string) => void; onHover: (uci: string | null) => void }) {
  return (
    <div className="ideas">
      <h2>{t(lang, 'strategy.bestMoves')}</h2>
      {!ideas && <p className="caption">{t(lang, 'puzzles.checking')}</p>}
      {ideas?.options.map((o) => (
        <button key={o.uci} onClick={() => onPlay(o.uci)} onPointerEnter={() => onHover(o.uci)} onPointerLeave={() => onHover(null)}>
          <b>{o.sans[0] ?? '…'}</b>
          <span>{o.themes.length > 0 && <em>{unique(o.themes, lang)}</em>}<small>{o.sans.slice(1).join(' ')}</small></span>
          <strong className={o.white < 0 ? 'black' : 'white'}>{scoreText(o.white)}</strong>
        </button>
      ))}
    </div>
  );
}

export function Attention({ ideas, lang }: { ideas: Ideas | null; lang: Lang }) {
  if (!ideas?.done) return null;
  const plans = [...new Set(ideas.plans.map((p) => `${t(lang, p.by === 'white' ? 'color.white' : 'color.black')}: ${planName(p.plan, lang)}`))];
  const threats = [...new Set(ideas.threats.map((x) => `${t(lang, x.by === 'white' ? 'color.white' : 'color.black')}: ${themeName(x.theme, lang)} (${x.squares.join(', ')})`))];
  return (
    <div className="strategy">
      <h2>{t(lang, 'strategy.attention')}</h2>
      {ideas.hanging.length > 0 && <p>{t(lang, 'strategy.loosePieces')} <b>{ideas.hanging.join(', ')}</b></p>}
      {threats.map((x) => <p key={x}>{t(lang, 'strategy.threat')} {x}</p>)}
      {plans.map((x) => <p key={x}>{x}</p>)}
      {!ideas.hanging.length && !threats.length && !plans.length && <p>{t(lang, 'strategy.quiet')}</p>}
    </div>
  );
}
