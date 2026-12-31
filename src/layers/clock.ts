/* Relógio: controle de tempo, desconto de cada lance e o aperto que o bot sente. */
export interface TimeControl { base: number; inc: number }    // ms
export const CONTROLS_OF_TIME = ['off', '1+0', '3+2', '5+0', '10+0', '15+10'] as const;

export function parseControl(text: string): TimeControl | null {
  const m = text.match(/^(\d+)\+(\d+)$/);
  return m && +m[1] > 0 ? { base: +m[1] * 60_000, inc: +m[2] * 1000 } : null;
}
/* 0 tranquilo, 1 no estouro: começa a apertar nos últimos 30 s (ou 30% do tempo, se a partida for curta) */
export const pressureOf = (left: number, control: TimeControl) => Math.max(0, Math.min(1, 1 - left / Math.min(30_000, control.base * 0.3)));

export function clockText(ms: number) {
  const t = Math.max(0, ms);
  if (t < 10_000) return (Math.floor(t / 100) / 10).toFixed(1);
  const s = Math.ceil(t / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
