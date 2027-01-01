/* A proposta da abertura, passo a passo, e o desenho dos caminhos no tabuleiro. */
import type { Lang } from '../layers/types';
import type { Plan, Step } from '../training/lessons';
import { t } from '../i18n';

export function PlanSteps({ plan, name, lang, step, onStep }: {
  plan: Plan; name: string; lang: Lang; step: number | null; onStep: (step: number | null) => void;
}) {
  if (step === null) return <button className="main-button" onClick={() => onStep(0)}>{t(lang, 'plan.show')}</button>;
  const current = plan.steps[step];
  return (
    <div className="explain" aria-live="polite">
      <h2>{current.title[lang]} <small>{step + 1}/{plan.steps.length}</small></h2>
      <h3>{name} · {t(lang, `color.${plan.side === 'w' ? 'white' : 'black'}`)}</h3>
      <p>{current.text[lang]}</p>
      <div className="replies">
        <button disabled={!step} onClick={() => onStep(step - 1)}>{t(lang, 'action.previous')}</button>
        <button disabled={step === plan.steps.length - 1} onClick={() => onStep(step + 1)}>{t(lang, 'action.next')}</button>
        <button onClick={() => onStep(null)}>{t(lang, 'plan.close')}</button>
      </div>
    </div>
  );
}

/* setas numeradas no caminho; tracejado vermelho no que é mirado */
export function PlanArrows({ step, flipped }: { step: Step; flipped: boolean }) {
  const at = (s: string) => {
    const f = s.charCodeAt(0) - 97, r = 8 - +s[1];
    return { x: (flipped ? 7 - f : f) + 0.5, y: (flipped ? 7 - r : r) + 0.5 };
  };
  const line = (move: string) => {
    const a = at(move.slice(0, 2)), b = at(move.slice(2, 4)), length = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / length, uy = (b.y - a.y) / length;
    return { a, b, ux, uy };
  };
  return (
    <svg className="plan-arrows" viewBox="0 0 8 8" aria-hidden="true">
      {step.aim.map((move) => {
        const { a, b, ux, uy } = line(move);
        return (
          <g key={move} className="aim">
            <line x1={a.x + ux * 0.3} y1={a.y + uy * 0.3} x2={b.x - ux * 0.42} y2={b.y - uy * 0.42} />
            <circle cx={b.x} cy={b.y} r={0.42} />
          </g>
        );
      })}
      {step.path.map((move, i) => {
        const { a, b, ux, uy } = line(move), base = { x: b.x - ux * 0.35, y: b.y - uy * 0.35 };
        return (
          <g key={i + move} className="path">
            <line x1={a.x + ux * 0.25} y1={a.y + uy * 0.25} x2={base.x} y2={base.y} />
            <polygon points={`${b.x},${b.y} ${base.x - uy * 0.2},${base.y + ux * 0.2} ${base.x + uy * 0.2},${base.y - ux * 0.2}`} />
            <circle cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r={0.19} />
            <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}
