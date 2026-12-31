import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'otavio',
  name: 'Professor Otávio',
  bio: {
    pt: 'Joga o final como ninguém da praça. Troca tudo que puder para chegar lá.',
    en: 'The best endgame player in the park. Trades everything to get there.',
  },
  rating: 1200,
  country: 'br',
  category: 'intermediate',
  traits: {
    calculation: { depth: 3, noise: 58 },
    blind: { hanging: 0.15, threats: 0.18, backward: 0.24, longRange: 0.24, knights: 0.21 },
    habits: { captureHappy: 0.3, checkHappy: 0.1, tradeHappy: 1 },
    style: { endgame: 1, simplifyAhead: 1 },
    temperament: { composure: 0.7, tilt: 0.1, impulsive: 0.18, complacency: 0.1, swindler: 0.2, timeTrouble: 0.3, resigns: 0 },
  },
  coaching: { warn: { attacked: 0.9, loose: 0.5, coming: 0.9 }, strategy: 0.8 },
  book: async () => (await import('./book.ts')).default,
  portrait: {
    sheet: 'portraits/placeholder.png',
    size: 200,
    columns: 4,
    faces: { neutral: 0, happy: 1, sad: 2, surprised: 3, thinking: 4, smug: 5, angry: 6 },
  },
  faceFor: FACES,
  lines: async (lang) => (lang === 'pt' ? (await import('./lines.pt.ts')).LINES_PT : (await import('./lines.en.ts')).LINES_EN),
  /* no final ele calcula mais fundo */
  personas: [{
    id: 'endgame',
    when: (mind) => mind.pieces !== undefined && mind.pieces <= 4,
    traits: { calculation: { depth: 5, noise: 25 } },
  }],
} satisfies BotDescriptor;
