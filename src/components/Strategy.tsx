/* "Estratégia do adversário": explica em frases o que o outro lado parece tramar na posição mostrada (engine/strategy.js). */
import { positionAt, settledScore, sideAt } from '../app/live';
import { reviewSide } from '../app/report';
import { S } from '../app/state';
import { emit } from '../app/store';
import { t } from '../i18n';
import { Icon } from './icons';

let open = false;   // fica aberto enquanto você navega entre lances e abas

/* de quem é o plano: o computador; na revisão, o outro lado; sem lados definidos, quem acabou de jogar */
function opponent() {
  if (S.mode === 'ai') return S.human ^ 1;
  const mine = S.tab === 'review' ? reviewSide() : -1;
  return mine >= 0 ? mine ^ 1 : sideAt(S.view) ^ 1;
}

function Plan() {
  const m = t().plan, k = S.view, e = S.an[k];
  if (e?.terminal) return <p className="note">{t().coachPane.over}</p>;
  if (!e || settledScore(k) === null || !e.pv.length) return <p className="note"><span className="spin" /> {m.waiting}</p>;
  const side = opponent();
  const pos = Chess.Position.fromFen(positionAt(k).toFen());
  const { ideas, moves } = Chess.strategy(pos, e.pv, side, sideAt(k) === side ? e.score : -e.score);
  const sq = (s?: number) => Chess.sqName(s!);
  const text = (i: ChessNS.Idea) => {
    switch (i.kind) {
      case 'mate': return m.mate(i.n!);
      case 'threat': return m.threat(m.pieces[i.piece!], sq(i.sq));
      case 'passer': return m.passer(sq(i.sq));
      case 'kingAttack': return m.kingAttack(i.moves!.join(', '));
      case 'break': return m.break(i.san!, i.centre!);
      case 'file': return m.file('abcdefgh'[i.file!], i.open!);
      case 'outpost': return m.outpost(sq(i.sq));
      case 'weakPawn': return m.weakPawn(sq(i.sq));
      case 'develop': return m.develop(i.castle!);
      default: return m[i.kind];
    }
  };
  return (
    <div className="lines">
      <div className="ln-head">{m.title(side === 0)}</div>
      <ul className="plan">{ideas.map((i, n) => <li key={n}>{text(i)}</li>)}</ul>
      {moves.length > 0 && <p className="note">{m.moves(moves.join(', '))}</p>}
    </div>
  );
}

export function Strategy() {
  if (!S.an[S.view] && S.tab !== 'coach') return null;
  return (
    <>
      <button className="btn sm" aria-expanded={open} onClick={() => { open = !open; emit(); }}><Icon name="target" />{t().plan.button}</button>
      {open && <Plan />}
    </>
  );
}
