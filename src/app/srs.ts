/* Repetição espaçada: cada item volta depois de 1, 3, 7, 21 e 60 dias enquanto você acerta.
   Errar (ou pedir dica) zera a sequência e o item volta no dia seguinte. */
export interface Review { step: number; due: number }   // step = acertos seguidos; due = quando volta (ms)

export const INTERVALS = [1, 3, 7, 21, 60];   // dias

/* meia-noite local, "days" dias depois: o que vence num dia fica disponível o dia inteiro */
function dayAfter(now: number, days: number) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

export const isDue = (r: Review | undefined, now = Date.now()) => !!r && r.due <= now;

export function passed(r: Review | undefined, now = Date.now()): Review {
  if (r && !isDue(r, now)) return r;   // treinar antes da hora não adianta a sequência
  const step = r?.step ?? 0;
  return { step: step + 1, due: dayAfter(now, INTERVALS[Math.min(step, INTERVALS.length - 1)]) };
}
export const failed = (now = Date.now()): Review => ({ step: 0, due: dayAfter(now, 1) });
