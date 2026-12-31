import type { Lang } from '../layers/types';
import { t, type Key } from '../i18n';

const TABS: [string, Key][] = [['openings', 'training.openings'], ['read', 'training.reading'], ['strategy', 'training.strategy']];

export function TrainTabs({ lang, current }: { lang: Lang; current: string }) {
  return (
    <>
      <h1>{t(lang, 'nav.training')}</h1>
      <div className="tabs">
        {TABS.map(([path, key]) => <a key={path} className={path === current ? 'on' : ''} href={'#/train/' + path}>{t(lang, key)}</a>)}
      </div>
    </>
  );
}
