/* Rosto usado em cada momento quando o bot não define o seu. A chave é o caminho da fala. */
export const FACES: Record<string, string> = {
  start: 'happy', opening: 'happy', thinking: 'thinking', 'thinking.winning': 'happy', 'thinking.losing': 'sad', 'thinking.desperate': 'sad',
  idle: 'neutral', 'me.default': 'neutral', 'me.capture': 'smug', 'me.check': 'smug', 'me.promotion': 'happy', 'me.fork': 'smug', 'me.pin': 'smug',
  'me.sacrifice': 'smug', 'me.badFork': 'sad', 'me.badCheck': 'sad', 'you.badFork': 'smug', 'you.badCheck': 'smug', 'me.trap': 'smug', 'me.brilliant': 'happy', 'me.mistake': 'sad', 'you.capture': 'sad', 'you.check': 'surprised',
  'you.promotion': 'surprised', 'you.fork': 'surprised', 'you.pin': 'sad', 'you.sacrifice': 'surprised', 'you.trap': 'happy',
  'you.unexpected': 'surprised', 'you.brilliant': 'surprised', 'you.great': 'surprised', 'you.blunder': 'smug', 'both.castle': 'neutral',
  'both.trade': 'neutral', 'both.enPassant': 'happy', 'end.win': 'happy', 'end.lose': 'sad', 'end.draw': 'neutral',
};
