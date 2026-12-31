import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'cida',
  name: 'Dona Cida',
  bio: {
    pt: 'Joga para proteger a família inteira de peças. Não gosta de trocar e raramente ataca.',
    en: 'Plays to keep her whole family of pieces safe. Dislikes trading and seldom attacks.',
  },
  rating: 750,
  country: 'br',
  category: 'beginner',
  traits: {
    calculation: { depth: 2, noise: 95 },
    blind: { hanging: 0.39, threats: 0.39, backward: 0.45, longRange: 0.45, knights: 0.39 },
    habits: { captureHappy: 0.1, earlyQueen: 0.6, exposedKing: 0.5 },
    style: {  },
    temperament: { composure: 0.4, tilt: 0.2, impulsive: 0.3, complacency: 0.26, swindler: 0.2, timeTrouble: 0.6, resigns: 0 },
  },
  coaching: { warn: { attacked: 0.9, loose: 0.7, coming: 0.7 } },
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
