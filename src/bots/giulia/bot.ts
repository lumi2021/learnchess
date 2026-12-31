import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'giulia',
  name: 'Nonna Giulia',
  bio: {
    pt: 'Italiana, aprendeu com o marido e só joga a Italiana. Faz o roque cedo, protege tudo e esquece uma peça de vez em quando.',
    en: 'From Italy, learned from her husband and only plays the Italian. Castles early, protects everything and forgets a piece now and then.',
  },
  rating: 400,
  country: 'it',
  category: 'beginner',
  traits: {
    calculation: { depth: 1, noise: 80 },
    blind: { hanging: 0.21, threats: 0.24, backward: 0.35, longRange: 0.35, knights: 0.3 },
    habits: { captureHappy: 0.2, checkHappy: 0.1, earlyQueen: 0.6, exposedKing: 0.5 },
    style: {  },
    temperament: {
      composure: 0.8,
      tilt: 0.1,
      impulsive: 0.25,
      complacency: 0.14,
      swindler: 0.2,
      timeTrouble: 0.2,
      resigns: 0,
    },
  },
  coaching: { warn: { attacked: 0.8, loose: 0.4, coming: 0.5 }, strategy: 0.4 },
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
