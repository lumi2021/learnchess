/* Página de treino de aberturas: a lista e o treino em andamento. */
import { useState } from 'react';
import { resumeGame } from '../app/game';
import { S } from '../app/state';
import { useGame } from '../app/store';
import { bookMoves, closeTrain, dueLines, exploreBack, exploreFromStart, explorePlay, explorePreview, findOpening, masteredCount, nextLine, openings, openTrain, restart, setMode, setSide, trainHint, trainName } from '../app/train';
import { getLang, t, tr } from '../i18n';
import { Choices } from './controls';
import { Icon } from './icons';

/* "1. e4 e5 2. Nf3" */
const numbered = (sans: string[]) => sans.map((s, i) => (i % 2 ? '' : i / 2 + 1 + '. ') + s).join(' ');
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function List() {
  const m = t().train, lang = getLang();
  const [query, setQuery] = useState('');
  const q = plain(query.trim());
  const list = openings().filter((o) => !q || plain(o.name[lang]).includes(q) || plain(numbered(o.seq)).includes(q) || plain(o.seq.join(' ')).startsWith(q));
  return (
    <div className="form">
      <p className="note">{m.intro}</p>
      <button className="btn sm" onClick={exploreFromStart}>{m.exploreStart}</button>
      <input type="text" aria-label={m.search} placeholder={m.search} value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="pz-list op-list">
        {list.map((o) => (
          <button key={o.id} className="pz-item" style={{ marginLeft: q ? 0 : Math.min(o.depth, 5) * 10 }} onClick={() => openTrain(o.id)}>
            <div><b>{o.name[lang]}</b><small>{numbered(o.seq)}</small></div>
            <span title={m.progressTitle}>{masteredCount(o)}/{o.lines.length}{dueLines(o) ? ' · ' + m.due(dueLines(o)) : ''}</span>
          </button>
        ))}
        {!list.length && <p className="note">{m.noResult}</p>}
      </div>
    </div>
  );
}

const signed = (cp: number) => (Math.abs(cp) > 90000 ? (cp > 0 ? '#' : '-#') : (cp >= 0 ? '+' : '') + (cp / 100).toFixed(1));

/* "ataca seu cavalo em f3" — "yours" é a cor estudada, "mover" quem faz o lance */
function reason(tag: ChessNS.Tag, byYou: boolean) {
  const x = t().train.tags, piece = t().train.pieces[tag.piece ?? 0], sq = tag.sq === undefined ? '' : Chess.sqName(tag.sq);
  return x[tag.kind](byYou, piece, sq);
}

function Explorer() {
  const m = t().train, p = S.train!;
  const book = bookMoves(p), yours = p.pos.turn === p.side, over = p.pos.status().over;
  const hover = (move: number) => ({ onMouseEnter: () => explorePreview(move), onMouseLeave: () => explorePreview(0), onFocus: () => explorePreview(move), onBlur: () => explorePreview(0) });
  return (
    <>
      <div className="form">
        <p className="pz-task" role="status">{over ? m.over : yours ? m.youToMove : m.theyToMove}</p>
        {!!p.sans.length && <p className="op-moves">{numbered(p.sans)}</p>}
        {p.sans.length > 0 && !Chess.Book.isBook(p.sans) && !book.length && <p className="note">{m.outOfBook}</p>}
        {!!book.length && <h4 className="op-title">{yours ? m.goTo : m.theyMay}</h4>}
        <div className="pz-list op-list">
          {book.map((b) => (
            <button key={b.san} className="pz-item" onClick={() => explorePlay(b.move)} {...hover(b.move)}>
              <div><b>{b.san} · {b.name}</b></div><span>{m.lines(b.lines)}</span>
            </button>
          ))}
        </div>
        {!over && <h4 className="op-title">{yours ? m.defend : m.breaks}</h4>}
        {!over && !p.options && <p className="note">{m.thinking}</p>}
        <div className="pz-list op-list">
          {p.options?.map((o) => (
            <button key={o.san} className="pz-item" onClick={() => explorePlay(o.move)} {...hover(o.move)}>
              <div>
                <b>{o.san}{o.tags.length ? ' · ' + o.tags.slice(0, 3).map((tag) => reason(tag, yours)).join(', ') : ''}</b>
                <small>{m.then} {o.line.slice(1).join(' ') || '—'}</small>
              </div>
              <span title={m.evalTitle}>{signed(yours ? o.score : -o.score)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="rv-bar pz-bar">
        <button className="btn sm" disabled={!p.sans.length} onClick={() => exploreBack(true)}>{m.fromStart}</button>
        <button className="btn sm" disabled={!p.sans.length} onClick={() => exploreBack()}><Icon name="prev" />{m.undo}</button>
      </div>
    </>
  );
}

function Drill() {
  const m = t().train, p = S.train!;
  const yours = !p.done && !p.busy && p.pos.turn === p.side;
  return (
    <>
      <div className="form">
        <p className="note">{p.mode === 'learn' ? m.learnHint : m.practiceHint}</p>
        <p className="pz-task" role="status">{p.done ? m.done : yours ? m.yourMove(p.mode === 'learn') : m.wait}</p>
        <div className="prog"><i style={{ width: (p.sans.length / p.target.length) * 100 + '%' }} /></div>
        {!!p.sans.length && <p className="op-moves">{numbered(p.sans)}</p>}
        {trainName(p) && <p className="note">{trainName(p)}</p>}
        {p.message && <p className={'pz-msg' + (p.done ? ' ok' : '')}>{tr(p.message)}</p>}
      </div>
      <div className="rv-bar pz-bar">
        {!p.done && <button className="btn sm" onClick={trainHint}>{m.hint}</button>}
        <button className="btn sm" onClick={restart}>{m.restart}</button>
        <button className={'btn sm' + (p.done ? ' primary-lite' : '')} onClick={nextLine}>{m.next}<Icon name="next" /></button>
      </div>
    </>
  );
}

function Training() {
  const m = t().train, p = S.train!, o = findOpening(p.id)!;
  return (
    <>
      <div className="form op-head">
        <button className="btn sm pz-back" onClick={() => closeTrain(resumeGame)}><Icon name="prev" />{m.back}</button>
        <div className="pz-head">
          <h3>{p.mode === 'explore' ? trainName(p) || m.start : o.name[getLang()]}</h3>
          {p.mode !== 'explore' && <span>{m.progress(masteredCount(o), o.lines.length)}{dueLines(o) ? ' · ' + m.due(dueLines(o)) : ''}</span>}
        </div>
        <Choices value={p.mode} onChange={setMode} options={[{ value: 'explore', label: m.explore }, { value: 'learn', label: m.learn }, { value: 'practice', label: m.practice }]} />
        <Choices value={p.side} onChange={setSide} options={[{ value: 0, label: m.asWhite }, { value: 1, label: m.asBlack }]} />
      </div>
      {p.mode === 'explore' ? <Explorer /> : <Drill />}
    </>
  );
}

export function OpeningPane() {
  useGame();
  return S.train ? <Training /> : <List />;
}
