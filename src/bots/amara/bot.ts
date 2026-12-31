import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'amara',
  name: 'Amara Pressão',
  bio: {
    pt: 'Advogada nigeriana. Tira os seus melhores lances um a um: melhora a pior peça, impede o seu plano e aperta até alguma coisa ceder.',
    en: 'A lawyer from Nigeria. Takes your good moves away one by one: improves her worst piece, stops your plan and squeezes until something gives.',
  },
  rating: 2000,
  country: 'ng',
  category: 'master',
  traits: {
    calculation: { depth: 6, noise: 15 },
    blind: { threats: 0.02, backward: 0.04, longRange: 0.04, knights: 0.03 },
    habits: {  },
    style: { prophylaxis: 1, endgame: 0.6 },
    temperament: {
      composure: 0.95,
      tilt: 0.05,
      impulsive: 0.03,
      complacency: 0,
      swindler: 0.2,
      timeTrouble: 0.05,
      resigns: 0.5,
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
