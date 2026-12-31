import { BOTS } from '../bots';
import { buildCustom, sanitize, type CustomBot } from '../layers/custom';

export function loadCustom(): CustomBot {
  try { return sanitize(JSON.parse(localStorage.getItem('lc-custom') ?? 'null')); } catch { return sanitize(null); }
}
export function saveCustom(custom: CustomBot) {
  try { localStorage.setItem('lc-custom', JSON.stringify(custom)); } catch { /* sem armazenamento */ }
}
/* os personagens e o seu bot, montado com o que está salvo agora */
/* a camada de um bot desativado não é carregada: o seu bot volta para a rede neutra */
export const customBot = () => {
  const custom = loadCustom();
  return buildCustom(BOTS.some((b) => b.id === custom.net) ? custom : { ...custom, net: 'base' }, BOTS);
};
