import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'pandora',
  name: 'Pandora',
  bio: {
    pt: 'Um gato laranja que só quer brincar. Não abra a caixa.',
    en: 'An orange cat that only wants to play. Do not open the box.',
  },
  rating: '???',
  category: 'special',
  traits: {
    calculation: { depth: 6, noise: 5 },
    blind: {  },
    habits: {  },
    style: { tactician: 0.8, sacrifice: 1, trappy: 1, endgame: 1 },
    temperament: { composure: 1, tilt: 0, impulsive: 0, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
  },
  coaching: { warn: { attacked: 0.35, loose: 0.35, coming: 0.4 }, strategy: 0.35 },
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
