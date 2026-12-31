import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'samuel',
  name: 'samuel',
  bio: {
    pt: 'Um larper completo. Surpreendentemente, aprendeu a jogar xadrez ontem.',
    en: 'A complete larper. Surprisingly, learned how to play chess yesterday.',
  },
  rating: '???',
  country: 'br',
  category: 'intermediate',
  traits: {
    calculation: { depth: 5, noise: 50 },
    blind: { hanging: 0.03, threats: 0.7, backward: 0.04, longRange: 0.04, knights: 0.03 },
    habits: { captureHappy: 0.1 },
    style: { tactician: 0.2, endgame: 0.6 },
    temperament: {
      composure: 0.9,
      tilt: 0.05,
      impulsive: 0.15,
      complacency: 0.02,
      swindler: 0.2,
      timeTrouble: 0.1,
      resigns: 0.5,
    },
  },
  coaching: {  },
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
