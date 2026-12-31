import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'lia',
  name: 'Lia',
  bio: {
    pt: 'Estudou aberturas em vídeo e joga o começo direitinho. Depois do repertório, se perde um pouco.',
    en: 'Studied openings on video and starts well. Gets a bit lost once theory ends.',
  },
  rating: 950,
  country: 'br',
  category: 'intermediate',
  traits: {
    calculation: { depth: 3, noise: 80 },
    blind: { hanging: 0.21, threats: 0.24, backward: 0.28, longRange: 0.28, knights: 0.24 },
    habits: { captureHappy: 0.3, checkHappy: 0.2, tradeHappy: 0.1 },
    style: { aggression: 0.1, tactician: 0.5, simplifyAhead: 0.1 },
    temperament: {
      composure: 0.3,
      tilt: 0.6,
      impulsive: 0.25,
      complacency: 0.14,
      swindler: 0.2,
      timeTrouble: 0.7,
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
