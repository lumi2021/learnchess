/* Monte o seu adversário: cada controle é um peso da engine de comportamento. */
import { useState } from 'react';
import { BOTS } from '../bots';
import { buildCustom, CONTROLS, NETS, newCustom, type CustomBot, type Group } from '../layers/custom';
import type { Lang } from '../layers/types';
import { loadCustom, saveCustom } from './custom-store';
import { nameOf, t, type Key } from './i18n';
import { Portrait } from './Portrait';

export function CustomBotPage({ lang }: { lang: Lang }) {
  const [custom, set] = useState(loadCustom);
  const change = (next: CustomBot) => { set(next); saveCustom(next); };
  const bot = buildCustom(custom, BOTS);
  const slider = (label: Key, value: number, [min, max, step]: readonly number[], onChange: (v: number) => void) => (
    <label key={label} className="slider">
      <span>{t(lang, label)}<output>{max === 1 ? Math.round(value * 100) + '%' : value}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );

  return (
    <main className="play custom">
      <aside className="panel info stage">
        <div className="who-is">
          <Portrait sheet={bot.portrait} face="happy" size={112} />
          <div className="plate"><h2>{nameOf(bot.name, lang)}</h2><small>{t(lang, 'yourBot')}</small></div>
        </div>
        <label className="field">{t(lang, 'botName')}
          <input className="search" value={custom.name} maxLength={24} placeholder={t(lang, 'yourBot')} onChange={(e) => change({ ...custom, name: e.target.value })} />
        </label>
        <p className="caption">{t(lang, 'lookHelp')}</p>
        <div className="looks">
          {BOTS.map((b) => (
            <button key={b.id} className={b.id === custom.look ? 'on' : ''} aria-pressed={b.id === custom.look} aria-label={nameOf(b.name, lang)} title={nameOf(b.name, lang)} onClick={() => change({ ...custom, look: b.id })}>
              <Portrait sheet={b.portrait} face="neutral" size={44} />
            </button>
          ))}
        </div>
      </aside>
      <section className="middle">
        <div className="sheet">
          {(Object.keys(CONTROLS) as Group[]).map((group) => (
            <details key={group} open={group === 'calculation' || group === 'style'}>
              <summary>{t(lang, ('g_' + group) as Key)}</summary>
              <div>
                {Object.entries(CONTROLS[group]).map(([key, range]) => slider(('c_' + key) as Key, custom.traits[group][key], range,
                  (v) => change({ ...custom, traits: { ...custom.traits, [group]: { ...custom.traits[group], [key]: v } } })))}
              </div>
            </details>
          ))}
          <details>
            <summary>{t(lang, 'g_coaching')}</summary>
            <div>
              {slider('c_warn', custom.warn, [0, 1, 0.05], (warn) => change({ ...custom, warn }))}
              {slider('c_strategy', custom.strategy, [0, 1, 0.05], (strategy) => change({ ...custom, strategy }))}
            </div>
          </details>
        </div>
      </section>
      <aside className="panel side">
        <h1>{t(lang, 'yourBot')}</h1>
        <label className="field">{t(lang, 'network')}
          <select value={custom.net} onChange={(e) => change({ ...custom, net: e.target.value as CustomBot['net'] })}>
            {NETS.filter((n) => n === 'base' || BOTS.some((b) => b.id === n)).map((n) => <option key={n} value={n}>{n === 'base' ? t(lang, 'netBase') : nameOf(BOTS.find((b) => b.id === n)!.name, lang)}</option>)}
          </select>
        </label>
        <p className="caption">{t(lang, 'networkHelp')}</p>
        <span className="grow" />
        <button onClick={() => change({ ...newCustom(), name: custom.name, look: custom.look })}>{t(lang, 'resetBot')}</button>
        <a className="main-button" href="#/play/custom">{t(lang, 'play')}</a>
        <a className="button back" href="#/">{t(lang, 'others')}</a>
      </aside>
    </main>
  );
}
