import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'helena',
  name: 'Mestra Helena',
  bio: {
    pt: 'Ex-campeã regional. Joga de forma limpa, comenta como quem dá uma simultânea e quase não perdoa.',
    en: 'Former regional champion. Plays cleanly, chats like she’s giving a simul, and rarely forgives.',
  },
  rating: 2200,
  country: 'br',
  category: 'master',
  traits: {
    calculation: { depth: 6, noise: 10 },
    blind: {  },
    habits: {  },
    style: { tactician: 0.4, endgame: 1 },
    temperament: { composure: 1, tilt: 0, impulsive: 0.02, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
  },
  coaching: { warn: { loose: 0.25, coming: 0.35 }, strategy: 0.6 },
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
