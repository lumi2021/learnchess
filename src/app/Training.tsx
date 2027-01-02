/* Treino: aberturas, leitura do tabuleiro e estratégia ao vivo, cada um no seu endereço. */
import type { Lang } from '../layers/types';
import type { Engine } from './game';
import { OpeningTraining } from './TrainOpenings';
import { ReadTraining } from './TrainRead';
import { StrategyTraining } from './TrainStrategy';

export const TRAININGS = ['openings', 'read', 'strategy'] as const;

export function TrainingPage({ engine, lang, sound, mode, item, from }: { engine: Engine; lang: Lang; sound: boolean; mode: string; item?: string; from?: string }) {
  if (mode === 'read') return <ReadTraining engine={engine} lang={lang} sound={sound} />;
  if (mode === 'strategy') return <StrategyTraining engine={engine} lang={lang} sound={sound} />;
  return <OpeningTraining key={`${item ?? ''}/${from ?? ''}`} engine={engine} lang={lang} sound={sound} id={item} from={from ? Number(from) : undefined} />;
}
