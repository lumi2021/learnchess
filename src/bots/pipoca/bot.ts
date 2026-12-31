import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'pipoca',
  name: 'Pipoca',
  bio: {
    pt: 'Aprendeu a jogar semana passada. Adora dar xeque e quase nunca olha o tabuleiro inteiro.',
    en: 'Learned to play last week. Loves giving check and rarely looks at the whole board.',
  },
  rating: 250,
  country: 'br',
  category: 'beginner',
  traits: {
    calculation: { depth: 1, noise: 118 },
    blind: { hanging: 0.54, threats: 0.63, backward: 0.6, longRange: 0.6, knights: 0.51 },
    habits: { captureHappy: 0.8, checkHappy: 1, earlyQueen: 0.6, exposedKing: 0.5 },
    style: { aggression: 0.3 },
    temperament: {
      composure: 0.2,
      tilt: 0.5,
      impulsive: 0.38,
      complacency: 0.36,
      swindler: 0.2,
      timeTrouble: 0.8,
      resigns: 0,
    },
  },
  coaching: {  },
  /* a partir do terceiro xeque, ele conta em voz alta */
  quirk: (moment, { checksGiven = 0 }) => (moment === 'me.check' && checksGiven >= 3
    ? { pt: `xeque número ${checksGiven}!! tô contando`, en: `check number ${checksGiven}!! i’m counting` } : undefined),
  book: async () => (await import('./book.ts')).default,
  portrait: {
    sheet: 'portraits/placeholder.png',
    size: 200,
    columns: 4,
    faces: { neutral: 0, happy: 1, sad: 2, surprised: 3, thinking: 4, smug: 5, angry: 6 },
  },
  faceFor: FACES,
  lines: async (lang) => (lang === 'pt' ? (await import('./lines.pt.ts')).LINES_PT : (await import('./lines.en.ts')).LINES_EN),
} satisfies BotDescriptor;
