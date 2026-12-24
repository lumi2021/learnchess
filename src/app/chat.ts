/* O que o bot diz e a cara que faz durante a partida. */
import { getBot, type Event, type Mood } from './bots';
import { S } from './state';
import { emit } from './store';
import type { MoveClass, Ply } from './types';

const MOOD: Record<Event, Mood> = {
  start: 'happy', take: 'smug', lost: 'sad', check: 'smug', checked: 'surprised', userBlunder: 'smug', userGreat: 'surprised',
  idle: 'neutral', win: 'happy', lose: 'sad', draw: 'neutral',
};
let quiet = 0, previous = '';

export function bubble(event: Event) {
  const list = getBot(S.botId).lines[event];
  const fresh = list.filter((l) => l.pt !== previous);
  const text = (fresh.length ? fresh : list)[Math.floor(Math.random() * (fresh.length || list.length))];
  previous = text.pt; quiet = 0;
  const mood: Mood = event === 'lost' && getBot(S.botId).profile.tilt > .6 ? 'angry' : MOOD[event];
  S.chat = { text, mood, n: S.plies.length };
  emit();
}

export const greet = () => { S.chat = null; previous = ''; if (S.mode === 'ai') bubble('start'); };

export function reactToMove(ply: Ply) {
  if (S.mode !== 'ai') return;
  const bot = ply.color !== S.human, big = Chess.VALUE[ply.cap & 7] >= 300;
  if (S.over) {
    const w = S.over.winner;
    bubble(w === -1 ? 'draw' : w === S.human ? 'lose' : 'win');
  } else if (ply.san.includes('+')) bubble(bot ? 'check' : 'checked');
  else if (big) bubble(bot ? 'take' : 'lost');
  else if (++quiet >= 9 && bot) bubble('idle');
  else if (quiet >= 3 && S.chat) { S.chat = { ...S.chat, mood: 'neutral' }; emit(); }   // a expressão volta ao normal
}
/* a análise (quando ligada) conta se o seu lance foi muito bom ou muito ruim */
export function reactToVerdict(n: number, cls: MoveClass) {
  if (S.mode !== 'ai' || S.over || n !== S.plies.length || S.chat?.n === n) return;
  if (cls.cls === 'blunder') bubble('userBlunder');
  else if (cls.cls === 'brilliant' || cls.cls === 'great') bubble('userGreat');
}
