import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'marina',
  name: 'Marina Tática',
  bio: {
    pt: 'Caça garfos e cravadas. Calcula bem, mas confia demais no próprio ataque.',
    en: 'Hunts forks and pins. Calculates well but trusts her attack too much.',
  },
  rating: 1500,
  country: 'br',
  category: 'advanced',
  traits: {
    calculation: { depth: 4, noise: 43 },
    blind: { hanging: 0.15, threats: 0.11, backward: 0.14, longRange: 0.14, knights: 0.12 },
    habits: { captureHappy: 0.4, checkHappy: 0.4 },
    style: { aggression: 0.6, tactician: 1 },
    temperament: { composure: 0.6, tilt: 0.5, impulsive: 0.13, complacency: 0.1, swindler: 0.4, timeTrouble: 0.4, resigns: 0 },
  },
  coaching: { warn: { attacked: 0.2, coming: 0.4 }, strategy: 0.35 },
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
