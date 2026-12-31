/* menu lateral só de ícones, como o do chess.com (o nome aparece ao passar o mouse); os ícones são próprios (contorno, uma cor só) */
import { useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../layers/types';
import { t, type Key } from '../i18n';

const LINE = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const ICONS: Record<string, ReactNode> = {
  logo: <><rect x="3" y="3" width="8.5" height="8.5" rx="2.5" /><rect x="12.5" y="12.5" width="8.5" height="8.5" rx="2.5" /><g fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="13.25" y="3.75" width="7" height="7" rx="2" /><rect x="3.75" y="13.25" width="7" height="7" rx="2" /></g></>,
  play: <g {...LINE}><circle cx="12" cy="12" r="9" /><path d="M10 8.5v7l5.500-3.500z" /></g>,
  puzzles: <g {...LINE}><path d="M9 17c0-2.500-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5-3 7.500z" /><path d="M9.500 20.500h5" /></g>,
  analysis: <g {...LINE}><path d="M4 4v16h16" /><path d="m7.500 15 3.500-5 3 2.500 5-6.500" /></g>,
  training: <g {...LINE}><path d="M12 6.500C9.500 4.500 6 4.500 3 5.500v13c3-1 6.500-1 9 1 2.500-2 6-2 9-1v-13c-3-1-6.500-1-9 1zM12 6.500v13" /></g>,
  settings: <path fill="currentColor" fillRule="evenodd" d="m10 2h4l.5 2.600 1.700.7 2.200-1.500 2.800 2.800-1.500 2.200.7 1.700 2.600.5v4l-2.600.5-.7 1.700 1.500 2.200-2.800 2.800-2.200-1.500-1.700.7-.5 2.600h-4l-.5-2.600-1.700-.7-2.200 1.500-2.800-2.800 1.500-2.200-.7-1.700L1 14v-4l2.600-.5.7-1.700-1.500-2.200 2.800-2.800 2.200 1.500 1.700-.7zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z" />,
  language: <path fill="none" stroke="currentColor" strokeWidth="2" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18z" />,
};
const Icon = ({ name }: { name: string }) => <svg className="icon" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;

export function Sidebar({ page, lang, onLang, theme, themes, onTheme, pieces, pieceSets, onPieces, sound, onSound }: {
  page: 'play' | 'analysis' | 'puzzles' | 'train'; lang: Lang; onLang: () => void; theme: string; themes: string[]; onTheme: (t: string) => void;
  pieces: string; pieceSets: string[]; onPieces: (p: string) => void;
  sound: boolean; onSound: (on: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  // o popup de ajustes fecha ao tocar fora dele ou trocar de tela
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!(e.target as Element).closest('.bottom')) setOpen(false); };
    const close = () => setOpen(false);
    addEventListener('pointerdown', outside);
    addEventListener('hashchange', close);
    return () => { removeEventListener('pointerdown', outside); removeEventListener('hashchange', close); };
  }, [open]);
  return (
    <nav>
      <a className="logo" href="#/" aria-label="learnchess"><Icon name="logo" /><span>learnchess</span></a>
      <a className={'item' + (page === 'play' ? ' on' : '')} href="#/" aria-label={t(lang, 'nav.play')}><Icon name="play" /><small>{t(lang, 'nav.play')}</small></a>
      <a className={'item' + (page === 'analysis' ? ' on' : '')} href="#/analysis" aria-label={t(lang, 'nav.analysis')}><Icon name="analysis" /><small>{t(lang, 'nav.analysis')}</small></a>
      <a className={'item' + (page === 'puzzles' ? ' on' : '')} href="#/puzzles" aria-label={t(lang, 'nav.puzzles')}><Icon name="puzzles" /><small>{t(lang, 'nav.puzzles')}</small></a>
      <a className={'item' + (page === 'train' ? ' on' : '')} href="#/train/openings" aria-label={t(lang, 'nav.training')}><Icon name="training" /><small>{t(lang, 'nav.training')}</small></a>
      <div className="bottom">
        {open && (
          <div className="popup">
            <label>{t(lang, 'settings.board')}
              <select value={theme} onChange={(e) => onTheme(e.target.value)}>{themes.map((b) => <option key={b} value={b}>{t(lang, `boardTheme.${b}` as Key)}</option>)}</select>
            </label>
            <label>{t(lang, 'settings.pieces')}
              <select value={pieces} onChange={(e) => onPieces(e.target.value)}>{pieceSets.map((p) => <option key={p} value={p}>{t(lang, `pieceSet.${p}` as Key)}</option>)}</select>
            </label>
            <label>{t(lang, 'settings.sound')}<input type="checkbox" checked={sound} onChange={(e) => onSound(e.target.checked)} /></label>
          </div>
        )}
        <button aria-expanded={open} title={t(lang, 'settings.title')} onClick={() => setOpen(!open)}><Icon name="settings" /></button>
        <button title={lang === 'pt' ? 'English' : 'Português'} aria-label={lang === 'pt' ? 'English' : 'Português'} onClick={onLang}><Icon name="language" /></button>
      </div>
    </nav>
  );
}
