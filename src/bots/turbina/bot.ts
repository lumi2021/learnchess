import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'turbina',
  name: 'Turbina',
  bio: {
    pt: 'O motor do jogo sem nenhuma limitação. Um robô que está aprendendo a jogar conversa fora.',
    en: 'The game engine with no handicaps. A robot still learning small talk.',
  },
  rating: 2500,
  category: 'grandmaster',
  traits: {
    calculation: { depth: 6, noise: 5 },
    blind: {  },
    habits: {  },
    style: { tactician: 0.5, endgame: 1 },
    temperament: { composure: 1, tilt: 0, impulsive: 0, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
  },
  coaching: {  },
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
