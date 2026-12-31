import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'diego',
  name: 'Diego Gambito',
  bio: {
    pt: 'Argentino de clube de bairro. Se há um peão para sacrificar na abertura, ele sacrifica. Ataca bonito e defende mal.',
    en: 'A club player from Argentina. If there is a pawn to sacrifice in the opening, he sacrifices it. Attacks beautifully, defends badly.',
  },
  rating: 1100,
  country: 'ar',
  category: 'intermediate',
  traits: {
    calculation: { depth: 3, noise: 47 },
    blind: { hanging: 0.24, threats: 0.18, backward: 0.21, longRange: 0.21, knights: 0.18 },
    habits: { captureHappy: 0.05, checkHappy: 0.6 },
    style: { aggression: 0.9, tactician: 0.7 },
    temperament: {
      composure: 0.5,
      tilt: 0.6,
      impulsive: 0.14,
      complacency: 0.16,
      swindler: 0.4,
      timeTrouble: 0.5,
      resigns: 0,
    },
  },
  coaching: { strategy: 0.6 },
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
