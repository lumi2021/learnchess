import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'angler',
  name: 'Angler Bob',
  bio: {
    pt: 'Pescador paciente: restringe suas peças, toma espaço, ocupa as casas fracas e só dá xeque quando o resto do cardume já chegou.',
    en: 'A patient angler: restricts your pieces, grabs space, settles on weak squares and only checks once the rest of the shoal has arrived.',
  },
  rating: 2400,
  country: 'us',
  category: 'grandmaster',
  traits: {
    calculation: { depth: 6, noise: 5 },
    blind: {  },
    habits: {  },
    style: { tactician: 0.9, prophylaxis: 0.5, endgame: 1 },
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
