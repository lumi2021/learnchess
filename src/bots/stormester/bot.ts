import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'stormester',
  name: 'Magnus Stormester',
  bio: {
    pt: 'Grande mestre das geadas: melhora a pior peça, previne as suas ideias e aperta devagar até sobrar um erro.',
    en: 'The frost grandmaster: improves his worst piece, prevents your ideas and squeezes slowly until a mistake is left over.',
  },
  rating: 2450,
  country: 'no',
  category: 'grandmaster',
  traits: {
    calculation: { depth: 6, noise: 5 },
    blind: {  },
    habits: {  },
    style: { prophylaxis: 0.88, endgame: 1 },
    temperament: { composure: 1, tilt: 0, impulsive: 0, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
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
