/* Estratégia ao vivo: jogue os dois lados e veja os melhores lances, a vantagem e os pontos de atenção. */
import { useState } from 'react';
import type { Lang } from '../layers/types';
import { Board } from './Board';
import type { Engine } from './game';
import { t } from '../i18n';
import { Attention, Options } from './Ideas';
import { sfx } from './sound';
import { TrainTabs } from './TrainTabs';
import { useIdeas, usePosition } from './use-position';

export function StrategyTraining({ engine, lang, sound }: { engine: Engine; lang: Lang; sound: boolean }) {
  const [line, setLine] = useState<{ moves: string[]; sans: string[] }>({ moves: [], sans: [] });
  const [flip, setFlip] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const position = usePosition(engine, line.moves);
  const ideas = useIdeas(engine, line.moves, position?.status === 'playing');
  const play = (uci: string) => {
    const move = position?.legal.find((m) => m.uci === uci);
    if (!move) return;
    if (sound) sfx(move.san.includes('x') ? 'capture' : 'move');
    setHover(null);
    setLine({ moves: [...line.moves, uci], sans: [...line.sans, move.san] });
  };
  const back = (n: number) => setLine({ moves: line.moves.slice(0, n), sans: line.sans.slice(0, n) });

  return (
    <main className="play train">
      <aside className="panel info">
        <h1>{t(lang, line.moves.length % 2 ? 'puzzles.blackMoves' : 'puzzles.whiteMoves')}</h1>
        {position && position.status !== 'playing' && <div className="verdict"><p>{t(lang, `end.${position.status}`)}</p></div>}
        <Attention ideas={ideas} lang={lang} />
        {position?.status === 'playing' && <Options ideas={ideas} lang={lang} onPlay={play} onHover={setHover} />}
      </aside>
      <section className="middle">
        <Board moves={line.moves} legal={position?.legal ?? []} flipped={flip} check={!!position?.check} onMove={play} hint={hover ?? ideas?.options[0]?.uci ?? null} />
      </section>
      <aside className="panel side">
        <TrainTabs lang={lang} current="strategy" />
        <p className="caption">{t(lang, 'strategy.help')}</p>
        <ol className="moves">
          {Array.from({ length: Math.ceil(line.sans.length / 2) }, (_, i) => <li key={i}><i>{i + 1}.</i><span>{line.sans[i * 2]}</span><span>{line.sans[i * 2 + 1]}</span></li>)}
        </ol>
        <div className="buttons">
          <button onClick={() => back(0)} disabled={!line.moves.length}><b>⏮</b>{t(lang, 'action.first')}</button>
          <button onClick={() => back(line.moves.length - 1)} disabled={!line.moves.length}><b>↩</b>{t(lang, 'action.undo')}</button>
          <button onClick={() => setFlip(!flip)}><b>⇅</b>{t(lang, 'action.flip')}</button>
        </div>
      </aside>
    </main>
  );
}
