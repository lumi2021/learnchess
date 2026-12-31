import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'ingrid',
  name: 'Ingrid Sistema',
  bio: {
    pt: 'Engenheira sueca. Monta a mesma estrutura contra qualquer coisa, não arrisca e troca peças até sobrar só o que ela entende.',
    en: 'An engineer from Sweden. Builds the same setup against anything, takes no risks and trades down until only what she understands is left.',
  },
  rating: 1350,
  country: 'se',
  category: 'intermediate',
  traits: {
    calculation: { depth: 4, noise: 40 },
    blind: { hanging: 0.06, threats: 0.08, backward: 0.18, longRange: 0.18, knights: 0.15 },
    habits: { captureHappy: 0.25, checkHappy: 0.1, tradeHappy: 0.7 },
    style: { endgame: 0.4, simplifyAhead: 0.7 },
    temperament: {
      composure: 0.85,
      tilt: 0.15,
      impulsive: 0.12,
      complacency: 0.04,
      swindler: 0.2,
      timeTrouble: 0.15,
      resigns: 0,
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
