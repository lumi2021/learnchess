import type { BotDescriptor } from '../layers/types.ts';
import amara from './amara/bot.ts';
import angler from './angler/bot.ts';
import arjun from './arjun/bot.ts';
import bruno from './bruno/bot.ts';
import cida from './cida/bot.ts';
import coach from './coach/bot.ts';
import diego from './diego/bot.ts';
import giulia from './giulia/bot.ts';
import helena from './helena/bot.ts';
import ingrid from './ingrid/bot.ts';
import kenji from './kenji/bot.ts';
import lia from './lia/bot.ts';
import marina from './marina/bot.ts';
import mei from './mei/bot.ts';
import otavio from './otavio/bot.ts';
import pandora from './pandora/bot.ts';
import pipoca from './pipoca/bot.ts';
import samuel from './samuel/bot.ts';
import shogun from './shogun/bot.ts';
import stormester from './stormester/bot.ts';
import turbina from './turbina/bot.ts';

/* rating em texto ("???") fica no fim */
const order = (b: BotDescriptor) => (typeof b.rating === 'number' ? b.rating : Infinity);
export const ALL_BOTS: BotDescriptor[] = [amara, angler, arjun, bruno, cida, coach, diego, giulia, helena, ingrid, kenji, lia, marina, mei, otavio, pandora, pipoca, samuel, shogun, stormester, turbina].sort((a, b) => order(a) - order(b) || 0);

/* Só os bots desta lista existem para o jogo: a engine não carrega nada dos outros.
   Para liberar um depois de nivelar, ponha o id dele aqui. Ex.: ['pipoca'] */
export const ENABLED: string[] = [];
export const BOTS = ALL_BOTS.filter((b) => ENABLED.includes(b.id));
