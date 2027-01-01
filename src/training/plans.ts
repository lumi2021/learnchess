/* A proposta de cada abertura, em passos. Cada passo parte do tabuleiro deixado pelo anterior
   (ou, com reset, da posição da abertura) e mostra o caminho das peças e a casa que elas miram.
   Os textos ficam em um arquivo por idioma: plans.pt.ts e plans.en.ts. */
import type { Text } from '../layers/types';
import EN from './plans.en.ts';
import PT from './plans.pt.ts';

export type PlanId = 'CARO_KANN' | 'ENGLISH' | 'FRENCH' | 'ITALIAN' | 'KINGS_GAMBIT' | 'KINGS_INDIAN' | 'LONDON' | 'PIRC' | 'QUEENS_GAMBIT' | 'RUY_LOPEZ' | 'SCANDINAVIAN' | 'SCOTCH' | 'SICILIAN' | 'VIENNA';
export type PlanTexts = Record<PlanId, [title: string, text: string][]>;
export interface Step {
  title: Text; text: Text;
  path: string[];       // lances na ordem, "f3g5"
  aim: string[];        // "c4f7": a peça em c4 mira f7
  reset: boolean;       // é uma alternativa: volta à posição da abertura
}
export interface Plan { side: 'w' | 'b'; steps: Step[] }

type Moves = Pick<Step, 'path' | 'aim' | 'reset'>;
const words = (s: string) => (s ? s.split(' ') : []);
const step = (path = '', aim = '', reset = false): Moves => ({ path: words(path), aim: words(aim), reset });
const plan = (id: PlanId, side: Plan['side'], steps: Moves[]): Plan => ({
  side,
  steps: steps.map((s, i) => ({ ...s, title: { pt: PT[id][i][0], en: EN[id][i][0] }, text: { pt: PT[id][i][1], en: EN[id][i][1] } })),
});

export const CARO_KANN = plan('CARO_KANN', 'b', [
    step('', 'd5e4 c6d5'),
    step('e4e5 c8f5', 'f5c2'),
    step('e7e6 c6c5', 'c5d4'),
    step('b8c6', 'c6d4'),
]);

export const ENGLISH = plan('ENGLISH', 'w', [
    step('', 'c4d5'),
    step('b1c3 g2g3 f1g2', 'c3d5 g2d5 c4d5'),
    step('a1b1 b2b4 b4b5', 'g2b7'),
]);

export const FRENCH = plan('FRENCH', 'b', [
    step('', 'd5e4'),
    step('e4e5 c7c5', 'c5d4'),
    step('b8c6 d8b6', 'c6d4 b6d4 b6b2'),
    step('g8e7 e7f5', 'f5d4'),
    step('b7b6 c8a6', 'a6f1', true),
]);

export const ITALIAN = plan('ITALIAN', 'w', [
    step('', 'c4f7'),
    step('f3g5', 'g5f7 c4f7'),
    step('c2c3 d1b3', 'b3f7 c4f7', true),
    step('d2d3 b1d2 d2f1 f1g3 g3f5', 'f5g7', true),
    step('e1g1 c2c3 d2d4', 'd4e5', true),
]);

export const KINGS_GAMBIT = plan('KINGS_GAMBIT', 'w', [
    step('e5f4', 'f4g3'),
    step('g1f3 d2d4', 'f3h4'),
    step('c1f4 f1c4 e1g1', 'c4f7 f1f7'),
]);

export const KINGS_INDIAN = plan('KINGS_INDIAN', 'b', [
    step('', 'e5d4 g7d4'),
    step('d4d5 f6d7 f7f5', 'f5e4'),
    step('f5f4 g6g5', 'g5h4'),
    step('d7f6 g5g4', 'g4f3 f6g4'),
]);

export const LONDON = plan('LONDON', 'w', [
    step('', 'f4c7'),
    step('e2e3 c2c3', 'e3d4 c3d4'),
    step('g1f3 f3e5', 'e5f7 f4e5 d4e5'),
    step('f1d3', 'd3h7'),
    step('b1d2 d1f3', 'd2f3'),
]);

export const PIRC = plan('PIRC', 'b', [
    step('d2d4 g8f6', 'f6e4'),
    step('g7g6 f8g7', 'g7d4'),
    step('e8g8 e7e5', 'e5d4 g7e5'),
]);

export const QUEENS_GAMBIT = plan('QUEENS_GAMBIT', 'w', [
    step('', 'c4d5'),
    step('b1c3', 'c3d5 c4d5'),
    step('g8f6 c1g5', 'g5f6 f6d5'),
    step('e7e6 c4d5 e6d5 a1c1', 'c1c7'),
    step('c7c6 b2b4 b4b5', 'b5c6'),
]);

export const RUY_LOPEZ = plan('RUY_LOPEZ', 'w', [
    step('', 'b5c6 f3e5'),
    step('e1g1 f1e1', 'e1e4'),
    step('b5a4 a4b3 c2c3 b3c2', 'c2e4'),
    step('d2d4', 'd4e5'),
    step('b1d2 d2f1 f1g3 g3f5', 'f5g7'),
]);

export const SCANDINAVIAN = plan('SCANDINAVIAN', 'b', [
    step('e4d5 d8d5', 'd5d2'),
    step('b1c3 d5a5', 'a5c3'),
    step('c7c6 c8f5', 'f5c2'),
]);

export const SCOTCH = plan('SCOTCH', 'w', [
    step('e5d4 f3d4', 'd4c6'),
    step('b1c3 c1e3', 'c3e4 e3d4'),
    step('d1d2 e1c1', 'd2d4'),
]);

export const SICILIAN = plan('SICILIAN', 'b', [
    step('', 'c5d4'),
    step('d2d4 c5d4 d7d6 c8d7 b8c6 a8c8', 'c8c2'),
    step('c6e5 e5c4', 'c4b2 c8c4'),
    step('b1c3 a7a6 b7b5 b5b4', 'b4c3'),
    step('g8f6', 'f6e4', true),
]);

export const VIENNA = plan('VIENNA', 'w', [
    step('', 'c3e4'),
    step('f2f4', 'f4e5'),
    step('f1c4 g1f3', 'c4f7 f3e5'),
]);
