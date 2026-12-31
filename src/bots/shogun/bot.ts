import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'shogun',
  name: 'Shogun Nakamura',
  bio: {
    pt: 'Comandante veloz: deixa as peças sempre ativas, inventa problemas táticos e fica ainda mais perigoso quando está pior.',
    en: 'A fast commander: keeps every piece active, invents tactical problems and gets even more dangerous when worse off.',
  },
  rating: 2420,
  country: 'us',
  category: 'grandmaster',
  traits: {
    calculation: { depth: 6, noise: 5 },
    blind: {  },
    habits: {  },
    style: { tactician: 0.8, prophylaxis: 0.5, endgame: 1 },
    temperament: { composure: 1, tilt: 0, impulsive: 0, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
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
