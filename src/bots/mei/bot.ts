import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'mei',
  name: 'Mei Final',
  bio: {
    pt: 'Prodígio chinesa dos finais. Troca na hora certa, ativa o rei e converte vantagens que você nem percebeu que deu.',
    en: 'An endgame prodigy from China. Trades at the right moment, activates her king and converts edges you did not notice giving away.',
  },
  rating: 2300,
  country: 'cn',
  category: 'master',
  traits: {
    calculation: { depth: 6, noise: 7 },
    blind: {  },
    habits: {  },
    style: { prophylaxis: 0.5, endgame: 1 },
    temperament: { composure: 1, tilt: 0, impulsive: 0.01, complacency: 0, swindler: 0.2, timeTrouble: 0, resigns: 0.5 },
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
