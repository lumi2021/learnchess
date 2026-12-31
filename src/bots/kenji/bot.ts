import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'kenji',
  name: 'Kenji',
  bio: {
    pt: 'Sólido e posicional. Erra pouco, não se abala e espera você errar.',
    en: 'Solid and positional. Rarely errs, never rattles, and waits for your mistake.',
  },
  rating: 1800,
  country: 'jp',
  category: 'advanced',
  traits: {
    calculation: { depth: 5, noise: 20 },
    blind: { hanging: 0.03, threats: 0.03, backward: 0.04, longRange: 0.04, knights: 0.03 },
    habits: { captureHappy: 0.1, tradeHappy: 0.2 },
    style: { endgame: 0.6, simplifyAhead: 0.2 },
    temperament: {
      composure: 0.9,
      tilt: 0.05,
      impulsive: 0.05,
      complacency: 0.02,
      swindler: 0.2,
      timeTrouble: 0.1,
      resigns: 0.5,
    },
  },
  coaching: { warn: { loose: 0.2 }, strategy: 0.3 },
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
