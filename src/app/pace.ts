/* Quanto o bot "demora" para responder. O tempo conta no relógio dele como o de qualquer jogador. */
export interface Situation {
  pace: number;          // segundos típicos do bot
  legal: number;         // lances possíveis
  recapture: boolean;    // acabou de ser capturado numa casa que dá para retomar
  inCheck: boolean;
  book: boolean;
  plies: number;
  clock: number;         // ms restantes (0 = sem relógio)
  inc: number;           // s
}
export function thinkTime(s: Situation, rand: () => number = Math.random) {
  if (s.legal === 1) return 500 + rand() * 400;
  let sec = s.pace * (0.45 + rand() * 0.9);
  if (s.book || s.plies < 4) sec *= 0.3;                 // abertura: de cabeça
  else if (s.recapture) sec *= 0.35;
  else if (s.inCheck) sec *= 0.7;
  else sec *= 0.6 + Math.min(40, s.legal) / 50;          // mais opções, mais tempo
  if (!s.book && s.plies > 10 && rand() < 0.08) sec *= 2.5;   // de vez em quando para para pensar
  if (!s.clock) return Math.min(9000, Math.max(450, sec * 700));
  /* com relógio: nunca mais que uma fatia do que resta */
  const cap = s.clock / 30 + s.inc * 700;
  return Math.max(Math.min(350, s.clock / 10), Math.min(sec * 1000, cap));
}
