import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: 'arjun',
  name: 'Arjun Fianqueto',
  bio: {
    pt: 'Indiano, hipermoderno: deixa você ocupar o centro, aponta os bispos de longe e contra-ataca quando os seus peões já não podem voltar.',
    en: 'From India, a hypermodern player: lets you take the centre, aims his bishops from afar and strikes back once your pawns cannot return.',
  },
  rating: 1650,
  country: 'in',
  category: 'advanced',
  traits: {
    calculation: { depth: 4, noise: 29 },
    blind: { hanging: 0.09, threats: 0.07, backward: 0.04, longRange: 0.04, knights: 0.03 },
    habits: { captureHappy: 0.2, checkHappy: 0.2 },
    style: { aggression: 0.2, endgame: 0.2 },
    temperament: {
      composure: 0.75,
      tilt: 0.25,
      impulsive: 0.08,
      complacency: 0.06,
      swindler: 0.2,
      timeTrouble: 0.25,
      resigns: 0,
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
