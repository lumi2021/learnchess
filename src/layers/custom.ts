/* O bot personalizado: os controles do jogador viram um BotDescriptor comum, com os traços
   que ele escolheu; o retrato, as falas e o livro vêm de um personagem existente. */
import type { BotDescriptor, Traits } from './types';

export type Group = 'calculation' | 'blind' | 'habits' | 'style' | 'temperament';
export const NETS = ['base', 'coach', 'angler', 'stormester', 'shogun'] as const;
export interface CustomBot {
  name: string; look: string; net: (typeof NETS)[number];
  traits: Record<Group, Record<string, number>>;
  warn: number; strategy: number;
}

/* [mínimo, máximo, passo, padrão] */
export type Range = [number, number, number, number];
const level = (start = 0): Range => [0, 1, 0.05, start];
export const CONTROLS: Record<Group, Record<string, Range>> = {
  calculation: { depth: [1, 10, 1, 4], noise: [0, 150, 5, 30] },
  blind: { hanging: level(0.1), threats: level(0.1), backward: level(), longRange: level(), knights: level() },
  habits: { earlyQueen: level(), checkHappy: level(), captureHappy: level(), tradeHappy: level(), pawnPusher: level(), samePiece: level(), exposedKing: level(), copycat: level() },
  style: { aggression: level(0.3), tactician: level(0.3), sacrifice: level(), trappy: level(), prophylaxis: level(), endgame: level(), simplifyAhead: level(0.3) },
  temperament: { composure: level(0.7), swindler: level(0.2), complacency: level(0.1), tilt: level(0.2), impulsive: level(0.1), timeTrouble: level(0.3), resigns: level() },
};

export const newCustom = (): CustomBot => ({
  name: '', look: 'lia', net: 'base', warn: 0.5, strategy: 0.5,
  traits: Object.fromEntries(Object.entries(CONTROLS).map(([g, keys]) => [g, Object.fromEntries(Object.entries(keys).map(([k, r]) => [k, r[3]]))])) as CustomBot['traits'],
});

/* o que veio do armazenamento pode ser antigo ou estar estragado: cada campo cai no padrão */
export function sanitize(saved: unknown): CustomBot {
  const out = newCustom(), from = (saved && typeof saved === 'object' ? saved : {}) as Partial<CustomBot>;
  const within = (x: unknown, [min, max, , fallback]: Range) => (typeof x === 'number' && Number.isFinite(x) ? Math.max(min, Math.min(max, x)) : fallback);
  if (typeof from.name === 'string') out.name = from.name.slice(0, 24);
  if (typeof from.look === 'string') out.look = from.look;
  if (NETS.includes(from.net!)) out.net = from.net!;
  out.warn = within(from.warn, level(out.warn));
  out.strategy = within(from.strategy, level(out.strategy));
  for (const [g, keys] of Object.entries(CONTROLS) as [Group, Record<string, Range>][])
    for (const [k, range] of Object.entries(keys)) out.traits[g][k] = within(from.traits?.[g]?.[k], range);
  return out;
}

export function buildCustom(custom: CustomBot, looks: BotDescriptor[]): BotDescriptor {
  const look = looks.find((b) => b.id === custom.look) ?? looks[0];
  return {
    ...look,
    id: 'custom',
    net: custom.net,
    name: custom.name.trim() || { pt: 'Seu bot', en: 'Your bot' },
    bio: { pt: 'Um adversário montado por você. Vamos ver como ele joga.', en: 'An opponent you put together. Let’s see how it plays.' },
    rating: '?',
    country: undefined,
    category: 'special',
    traits: custom.traits as unknown as Traits,
    coaching: { warn: { attacked: custom.warn }, strategy: custom.strategy },
    personas: undefined,
  };
}
