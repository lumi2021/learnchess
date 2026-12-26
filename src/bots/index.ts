/* Registro dos bots. Os ratings são uma referência relativa entre eles, não um Elo medido. */
import { storage } from '../app/config';
import { base } from './shared';
import type { BotDef, Category } from './types';

export type * from './types';
export type Bot = Omit<BotDef, 'category'> & { category: Category | 'custom' };

/* cada bot fica numa pasta (bots/<id>/<id>.ts, com as falas em lines.pt.ts e lines.en.ts) e entra sozinho */
const files = import.meta.glob<BotDef>(
    [
        './**/*.ts',
        '!./**/lines.*.ts',
        '!./**/evil.*.ts',
        '!./**/openings.ts',
        '!./*.ts',
        '!./index.ts',
        '!./types.ts',
        '!./shared.ts',
        '!./_*.ts',
    ],
    { eager: true, import: 'default'},
);
/* rating em texto ("????") fica depois dos numéricos */
const order = (b: BotDef) => (typeof b.rating === 'number' ? b.rating : Infinity);
export const BOTS: BotDef[] = Object.values(files).sort((a, b) => order(a) - order(b) || 0);
export const CATEGORIES: Category[] = [
    'special',
    'beginner',
    'intermediate',
    'advanced',
    'master',
    'grandmaster',
];

/* ---------- bot personalizado ---------- */
export const TRAITS = [
    'depth',
    'discipline',
    'precision',
    'tunnel',
    'longSight',
    'aggression',
    'greed',
    'trades',
    'checks',
    'tilt',
    'composure',
    'endgame',
] as const;
export type Trait = (typeof TRAITS)[number];
export const RANGE: Record<Trait, [number, number, number]> = {
    depth: [1, 8, 1],
    discipline: [0, 1, 0.05],
    precision: [0, 1, 0.05],
    tunnel: [0, 1, 0.05],
    longSight: [0, 1, 0.05],
    aggression: [-1, 1, 0.1],
    greed: [0, 1, 0.05],
    trades: [-1, 1, 0.1],
    checks: [0, 1, 0.05],
    tilt: [0, 1, 0.05],
    composure: [0, 1, 0.05],
    endgame: [0, 1, 0.05],
};
/* aberturas que podem receber peso no bot personalizado (o nome vem do livro) */
export const REPERTOIRE = [
    'e4 e5 Nf3 Nc6 Bc4',
    'e4 e5 Nf3 Nc6 Bb5',
    'e4 e5 Nf3 Nc6 d4',
    'e4 e5 f4',
    'e4 c5',
    'e4 e6',
    'e4 c6',
    'e4 d5',
    'd4 d5 c4',
    'd4 d5 Nf3 Nf6 Bf4',
    'd4 Nf6 c4 g6',
    'c4',
    'Nf3',
];

export interface Custom {
    profile: ChessNS.BotProfile;
    weights: Record<string, number>;
}
export const custom: Custom = storage.get<Custom>('customBot', {
    profile: { ...base },
    weights: {},
});
const customBot: Bot = {
    id: 'custom',
    name: 'Meu bot',
    rating: 0,
    category: 'custom',
    pace: 4,
    look: { bg: '#769656', skin: '#aeb8c4', hair: '#6b7280', style: 'bald', robot: true },
    bio: { pt: 'Do seu jeito: ajuste cada característica.', en: 'Your way: tune every trait.' },
    profile: custom.profile,
    lines: (BOTS.find((b) => b.category === 'grandmaster') ?? BOTS[0]).lines,
};
export function saveCustom() {
    customBot.profile = {
        ...custom.profile,
        bookDepth: 8,
        openings: Object.entries(custom.weights)
            .filter(([, w]) => w > 0)
            .map(([moves, weight]) => ({ moves, weight })),
    };
    storage.set('customBot', custom);
}
saveCustom();

export const findBot = (id: string): Bot | undefined =>
    id === 'custom' ? customBot : BOTS.find((b) => b.id === id);
export const getBot = (id: string): Bot => findBot(id) ?? findBot('lia') ?? BOTS[0];
