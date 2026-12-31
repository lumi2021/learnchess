import { BOTS } from '../bots';
import { buildCustom, sanitize, type CustomBot } from '../layers/custom';

export function loadCustom(): CustomBot {
  try { return sanitize(JSON.parse(localStorage.getItem('lc-custom') ?? 'null')); } catch { return sanitize(null); }
}
export function saveCustom(custom: CustomBot) {
  try { localStorage.setItem('lc-custom', JSON.stringify(custom)); } catch { /* sem armazenamento */ }
}
/* os personagens e o seu bot, montado com o que está salvo agora */
export const customBot = () => buildCustom(loadCustom(), BOTS);
