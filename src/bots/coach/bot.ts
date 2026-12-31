import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'coach',
  name: 'Chess Coach',
  bio: {
    pt: 'Um professor simpático de xadrez... que não perdoa erros.',
    en: 'A friendly chess coach... that doesn\'t forgives a mistake.',
  },
  rating: 2320,
  country: 'us',
  category: 'master',
  traits: {
    calculation: { depth: 6, noise: 5 },
    blind: {  },
    habits: {  },
    style: { tactician: 0.5, trappy: 1, prophylaxis: 0.63, endgame: 0.8 },
    temperament: { composure: 1, tilt: 0, impulsive: 0, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
  },
  coaching: { warn: { attacked: 0.9, loose: 0.5, coming: 0.9 }, strategy: 0.8 },
  book: async () => (await import('./book.ts')).default,
  portrait: {
    sheet: 'portraits/placeholder.png',
    size: 200,
    columns: 4,
    faces: { neutral: 0, happy: 1, sad: 2, surprised: 3, thinking: 4, smug: 5, angry: 6, evil: 7, evilGlow: 8, glow: 9 },
  },
  faceFor: FACES,
  lines: async (lang) => (lang === 'pt' ? (await import('./lines.pt.ts')).LINES_PT : (await import('./lines.en.ts')).LINES_EN),
  personas: [{
    id: 'evil',
    name: 'Evil Coach',
    /* assume quando a partida está contra você e só larga o lugar quando ela volta a equilibrar */
    when: (mind, _game, active) => mind.confidence > (active ? 0.5 : 0.65),
    face: 'evil',
    lines: async (lang) => (lang === 'pt' ? (await import('./evil.pt.ts')).EVIL_PT : (await import('./evil.en.ts')).EVIL_EN),
  }],
} satisfies BotDescriptor;
