import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'bruno',
  name: 'Bruno Ataque',
  bio: {
    pt: 'Só conhece uma direção: para a frente. Sacrifica primeiro e pensa depois.',
    en: 'Knows only one direction: forward. Sacrifices first, thinks later.',
  },
  rating: 550,
  country: 'br',
  category: 'beginner',
  traits: {
    calculation: { depth: 2, noise: 73 },
    blind: { hanging: 0.42, threats: 0.35, backward: 0.35, longRange: 0.35, knights: 0.3 },
    habits: { captureHappy: 0.2, checkHappy: 0.9, earlyQueen: 0.6, exposedKing: 0.5 },
    style: { aggression: 1, tactician: 0.6 },
    temperament: {
      composure: 0.4,
      tilt: 0.9,
      impulsive: 0.22,
      complacency: 0.28,
      swindler: 0.4,
      timeTrouble: 0.6,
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
