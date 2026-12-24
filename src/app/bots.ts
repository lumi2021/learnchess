/* Os adversários: perfil de jogo (ver engine/bot.js), aparência, ritmo e falas.
   Todos são personagens inventados. Os ratings são uma referência relativa entre eles, não um Elo medido. */
import type { Lang } from '../i18n';
import { storage } from './config';

export type Mood = 'neutral' | 'happy' | 'sad' | 'surprised' | 'thinking' | 'smug' | 'angry';
export type Event = 'start' | 'take' | 'lost' | 'check' | 'checked' | 'userBlunder' | 'userGreat' | 'idle' | 'win' | 'lose' | 'draw';
export interface Look { bg: string; skin: string; hair: string; style: 'short' | 'long' | 'curly' | 'bald' | 'bun' | 'cap'; glasses?: boolean; beard?: boolean; robot?: boolean }
export interface Bot {
  id: string; name: string; rating: number; look: Look;
  bio: Record<Lang, string>;
  pace: number;                        // segundos que costuma pensar num lance
  profile: ChessNS.BotProfile;
  lines: Record<Event, Record<Lang, string>[]>;
}

const say = (...pairs: [string, string][]) => pairs.map(([pt, en]) => ({ pt, en }));
const op = (...list: [string, number][]) => list.map(([moves, weight]) => ({ moves, weight }));
const base: ChessNS.BotProfile = {
  depth: 3, discipline: .5, precision: .5, tunnel: .3, longSight: .6, aggression: 0, greed: .2, trades: 0, checks: .2,
  tilt: .3, composure: .5, endgame: .5, openings: [], bookDepth: 4,
};

export const BOTS: Bot[] = [
  {
    id: 'pipoca', name: 'Pipoca', rating: 250, pace: 2.5,
    look: { bg: '#e8a13a', skin: '#f1c7a0', hair: '#8a4b23', style: 'curly' },
    bio: { pt: 'Aprendeu a jogar semana passada. Adora dar xeque e quase nunca olha o tabuleiro inteiro.', en: 'Learned to play last week. Loves giving check and rarely looks at the whole board.' },
    profile: { ...base, depth: 1, discipline: .1, precision: .25, tunnel: .9, longSight: .15, aggression: .3, greed: .8, checks: 1, tilt: .5, composure: .2, endgame: .1, openings: op(['e4', 3], ['h4', 1], ['a4', 1], ['e4 e5 Qh5', 3]), bookDepth: 0 },
    lines: {
      start: say(['Oi! O cavalo anda em L, né?', 'Hi! The knight moves in an L, right?'], ['Vamos! Eu treinei ontem.', 'Let’s go! I practised yesterday.']),
      take: say(['Peguei uma! Posso guardar?', 'Got one! Can I keep it?'], ['Nham!', 'Yum!']),
      lost: say(['Ué, de onde veio isso?', 'Wait, where did that come from?'], ['Eu nem tinha visto essa peça!', 'I hadn’t even seen that piece!']),
      check: say(['XEQUE! Adoro falar isso.', 'CHECK! I love saying that.']),
      checked: say(['Ai, meu rei!', 'Oh no, my king!']),
      userBlunder: say(['Essa eu acho que foi boa pra mim?', 'I think that one was good for me?']),
      userGreat: say(['Uau. Me ensina?', 'Wow. Teach me?']),
      idle: say(['Qual era a torre mesmo?', 'Which one is the rook again?'], ['Tô pensando muito forte.', 'I’m thinking really hard.']),
      win: say(['Eu ganhei?! EU GANHEI!', 'I won?! I WON!']),
      lose: say(['Foi por pouco… acho.', 'That was close… I think.']),
      draw: say(['Empate é meio ganhar, né?', 'A draw is half a win, right?']),
    },
  },
  {
    id: 'dona-cida', name: 'Dona Cida', rating: 750, pace: 4,
    look: { bg: '#b86b8f', skin: '#e5b08a', hair: '#cfcfcf', style: 'bun', glasses: true },
    bio: { pt: 'Joga para proteger a família inteira de peças. Não gosta de trocar e raramente ataca.', en: 'Plays to keep her whole family of pieces safe. Dislikes trading and seldom attacks.' },
    profile: { ...base, depth: 2, discipline: .35, precision: .4, tunnel: .55, longSight: .35, aggression: -.9, greed: .1, trades: -.8, checks: 0, tilt: .2, composure: .4, endgame: .4, openings: op(['e4 e6', 3], ['d4 Nf6 c4 e6', 1], ['d3', 2], ['e3', 2], ['Nf3', 1]), bookDepth: 4 },
    lines: {
      start: say(['Senta, meu bem. Sem pressa.', 'Sit down, dear. No rush.'], ['Vamos jogar direitinho, sem correria.', 'Let’s play nicely, no rushing.']),
      take: say(['Desculpa, querido. Essa estava solta.', 'Sorry, dear. That one was loose.']),
      lost: say(['Ah, não… eu gostava tanto dessa.', 'Oh no… I was so fond of that one.'], ['Tadinha.', 'Poor thing.']),
      check: say(['Com licença: xeque.', 'Excuse me: check.']),
      checked: say(['Deixa o meu rei quieto.', 'Leave my king alone.']),
      userBlunder: say(['Tem certeza, meu bem? Tarde demais.', 'Are you sure, dear? Too late.']),
      userGreat: say(['Olha que lance bonito!', 'What a lovely move!']),
      idle: say(['Aceita um café?', 'Would you like some coffee?'], ['Primeiro a segurança, depois o resto.', 'Safety first, everything else later.']),
      win: say(['Foi devagarinho, mas foi.', 'Slowly, but we got there.']),
      lose: say(['Parabéns! Volte para a revanche.', 'Well done! Come back for a rematch.']),
      draw: say(['Ninguém se machucou. Ótimo.', 'Nobody got hurt. Lovely.']),
    },
  },
  {
    id: 'bruno', name: 'Bruno Ataque', rating: 550, pace: 2,
    look: { bg: '#c2463b', skin: '#c98d65', hair: '#1f1a17', style: 'cap' },
    bio: { pt: 'Só conhece uma direção: para a frente. Sacrifica primeiro e pensa depois.', en: 'Knows only one direction: forward. Sacrifices first, thinks later.' },
    profile: { ...base, depth: 2, discipline: .3, precision: .55, tunnel: .5, longSight: .5, aggression: 1, greed: .2, trades: -.3, checks: .9, tilt: .9, composure: .4, endgame: .2, openings: op(['e4 e5 f4', 4], ['e4 e5 Nf3 Nc6 Bc4 Bc5 b4', 2], ['e4 e5 Nc3', 1], ['e4 c5 d4', 2], ['e4 d5', 2], ['d4 e5', 1]), bookDepth: 6 },
    lines: {
      start: say(['Segura que lá vem!', 'Brace yourself!'], ['Vai ser rápido.', 'This will be quick.']),
      take: say(['BOOM!', 'BOOM!'], ['Sai da frente.', 'Out of my way.']),
      lost: say(['Faz parte do plano.', 'All part of the plan.'], ['Sacrifício! Foi de propósito. Quase.', 'A sacrifice! On purpose. Mostly.']),
      check: say(['Xeque! Corre!', 'Check! Run!']),
      checked: say(['Ei, quem ataca aqui sou eu!', 'Hey, I do the attacking here!']),
      userBlunder: say(['Abriu a porta, eu entro.', 'You opened the door, I’m walking in.']),
      userGreat: say(['Tá bom… essa doeu.', 'Okay… that one hurt.']),
      idle: say(['Defender é perder tempo.', 'Defending is a waste of time.'], ['Seu rei parece nervoso.', 'Your king looks nervous.']),
      win: say(['Ataque é a melhor defesa!', 'Attack is the best defence!']),
      lose: say(['Se eu tivesse mais uma peça…', 'If I had just one more piece…']),
      draw: say(['Empate? Que tédio.', 'A draw? How boring.']),
    },
  },
  {
    id: 'lia', name: 'Lia', rating: 950, pace: 5,
    look: { bg: '#3c8f8a', skin: '#f3d1b0', hair: '#c0582b', style: 'long', glasses: true },
    bio: { pt: 'Estudou aberturas em vídeo e joga o começo direitinho. Depois do repertório, se perde um pouco.', en: 'Studied openings on video and starts well. Gets a bit lost once theory ends.' },
    profile: { ...base, depth: 3, discipline: .65, precision: .5, tunnel: .35, longSight: .6, aggression: .1, greed: .3, trades: .1, checks: .2, tilt: .6, composure: .3, endgame: .25, openings: op(['e4 e5 Nf3 Nc6 Bc4', 4], ['e4 e5 Nf3 Nc6 d4', 1], ['e4 c5', 3], ['d4 d5 c4', 2], ['d4 d5 c4 c6', 2], ['e4 e5 Nf3 Nc6 Bb5 a6', 1]), bookDepth: 12 },
    lines: {
      start: say(['Já vi um vídeo sobre essa posição inicial.', 'I watched a video about this starting position.'], ['Boa partida!', 'Good game!']),
      take: say(['Isso estava no vídeo!', 'That was in the video!']),
      lost: say(['Hm. Isso não estava no vídeo.', 'Hm. That wasn’t in the video.']),
      check: say(['Xeque, com todo o respeito.', 'Check, with all due respect.']),
      checked: say(['Ok, calma, calma.', 'Okay, stay calm.']),
      userBlunder: say(['Acho que achei uma coisa…', 'I think I found something…']),
      userGreat: say(['Vou anotar esse.', 'I’m writing that one down.']),
      idle: say(['Em teoria, estou bem.', 'In theory, I’m fine.'], ['Onde a teoria acabou mesmo?', 'Where did the theory end again?']),
      win: say(['O estudo compensou!', 'Studying paid off!']),
      lose: say(['Preciso ver o vídeo parte 2.', 'I need to watch part 2.']),
      draw: say(['Resultado justo.', 'A fair result.']),
    },
  },
  {
    id: 'otavio', name: 'Professor Otávio', rating: 1200, pace: 6,
    look: { bg: '#5b6e3a', skin: '#8d5a3b', hair: '#e8e4dc', style: 'bald', beard: true },
    bio: { pt: 'Joga o final como ninguém da praça. Troca tudo que puder para chegar lá.', en: 'The best endgame player in the park. Trades everything to get there.' },
    profile: { ...base, depth: 3, discipline: .75, precision: .65, tunnel: .25, longSight: .65, aggression: -.3, greed: .3, trades: 1, checks: .1, tilt: .1, composure: .7, endgame: 1, openings: op(['d4 d5 Nf3 Nf6 Bf4', 3], ['e4 c6', 3], ['d4 d5', 3], ['e4 e6', 1], ['c4', 1]), bookDepth: 8 },
    lines: {
      start: say(['Paciência é a primeira peça.', 'Patience is the first piece.']),
      take: say(['Menos peças, menos confusão.', 'Fewer pieces, less confusion.']),
      lost: say(['Toda troca ensina algo.', 'Every exchange teaches something.']),
      check: say(['Xeque.', 'Check.']),
      checked: say(['O rei também precisa caminhar.', 'A king needs his walks too.']),
      userBlunder: say(['Respire antes de mover. Eu respirei.', 'Breathe before you move. I did.']),
      userGreat: say(['Excelente. Quem lhe ensinou?', 'Excellent. Who taught you?']),
      idle: say(['No final a gente conversa.', 'We’ll talk in the endgame.'], ['Peão passado é promessa de dama.', 'A passed pawn is a queen in the making.']),
      win: say(['O final decide, como sempre.', 'The endgame decides, as always.']),
      lose: say(['Bem jogado. Aprendi uma hoje.', 'Well played. I learned something today.']),
      draw: say(['Um empate honesto.', 'An honest draw.']),
    },
  },
  {
    id: 'marina', name: 'Marina Tática', rating: 1500, pace: 5,
    look: { bg: '#5a53a6', skin: '#d9a47c', hair: '#2b1d3a', style: 'short' },
    bio: { pt: 'Caça garfos e cravadas. Calcula bem, mas confia demais no próprio ataque.', en: 'Hunts forks and pins. Calculates well but trusts her attack too much.' },
    profile: { ...base, depth: 4, discipline: .75, precision: .75, tunnel: .15, longSight: .8, aggression: .6, greed: .4, trades: 0, checks: .4, tilt: .5, composure: .6, endgame: .5, openings: op(['e4 c5', 5], ['e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', 4], ['d4 Nf6 c4 g6', 3], ['e4 e5 Nf3 Nc6 d4', 1]), bookDepth: 10 },
    lines: {
      start: say(['Cuidado onde deixa suas peças.', 'Careful where you leave your pieces.']),
      take: say(['Calculado.', 'Calculated.'], ['Obrigada.', 'Thank you.']),
      lost: say(['Espera o que vem depois.', 'Wait for what comes next.']),
      check: say(['Xeque. E tem mais.', 'Check. And there’s more.']),
      checked: say(['Bom xeque. Não basta.', 'Nice check. Not enough.']),
      userBlunder: say(['Ah, isso tem um garfo…', 'Oh, there’s a fork in that…']),
      userGreat: say(['Não vi essa. Sério.', 'I didn’t see that. Seriously.']),
      idle: say(['Suas peças estão desprotegidas ou é impressão?', 'Are your pieces undefended, or is it just me?']),
      win: say(['Tática resolve.', 'Tactics settle it.']),
      lose: say(['Fui com sede demais. Revanche?', 'I got too eager. Rematch?']),
      draw: say(['Faltou um lance.', 'One move short.']),
    },
  },
  {
    id: 'kenji', name: 'Kenji', rating: 1800, pace: 7,
    look: { bg: '#33597f', skin: '#eec39a', hair: '#15151a', style: 'short', glasses: true },
    bio: { pt: 'Sólido e posicional. Erra pouco, não se abala e espera você errar.', en: 'Solid and positional. Rarely errs, never rattles, and waits for your mistake.' },
    profile: { ...base, depth: 5, discipline: .95, precision: .9, tunnel: .05, longSight: .95, aggression: -.2, greed: .1, trades: .2, checks: 0, tilt: .05, composure: .9, endgame: .8, openings: op(['d4 d5 c4', 4], ['Nf3', 2], ['c4', 2], ['e4 e5 Nf3 Nc6 Bb5', 2], ['d4 Nf6 c4 e6', 3], ['e4 c6', 2]), bookDepth: 14 },
    lines: {
      start: say(['Uma boa partida para nós.', 'Let’s have a good game.']),
      take: say(['Pequenas vantagens somam.', 'Small edges add up.']),
      lost: say(['Entendo.', 'I see.']),
      check: say(['Xeque.', 'Check.']),
      checked: say(['Previsto.', 'Expected.']),
      userBlunder: say(['Isso deve custar caro.', 'That should prove costly.']),
      userGreat: say(['Muito preciso. Respeito.', 'Very precise. Respect.']),
      idle: say(['Sem pressa. A posição fala.', 'No hurry. The position speaks.']),
      win: say(['Obrigado pela partida.', 'Thank you for the game.']),
      lose: say(['Jogou melhor que eu hoje.', 'You outplayed me today.']),
      draw: say(['Equilíbrio do início ao fim.', 'Balanced from start to finish.']),
    },
  },
  {
    id: 'maquina', name: 'Turbina', rating: 2100, pace: 3,
    look: { bg: '#4b5563', skin: '#aeb8c4', hair: '#6b7280', style: 'bald', robot: true },
    bio: { pt: 'O motor do jogo sem nenhuma limitação. O mais forte daqui.', en: 'The game engine with no handicaps. The strongest one here.' },
    profile: { ...base, depth: 8, discipline: 1, precision: 1, tunnel: 0, longSight: 1, greed: 0, checks: 0, tilt: 0, composure: 1, endgame: 1, openings: op(['e4', 3], ['d4', 3], ['e4 c5', 3], ['e4 e5', 2], ['d4 Nf6', 3], ['d4 d5', 2], ['c4', 1], ['Nf3', 1]), bookDepth: 16 },
    lines: {
      start: say(['Sistemas prontos.', 'Systems ready.']),
      take: say(['Material adquirido.', 'Material acquired.']),
      lost: say(['Recalculando.', 'Recalculating.']),
      check: say(['Xeque.', 'Check.']),
      checked: say(['Ameaça registrada.', 'Threat logged.']),
      userBlunder: say(['Imprecisão detectada.', 'Inaccuracy detected.']),
      userGreat: say(['Lance de alta qualidade.', 'High quality move.']),
      idle: say(['Processando.', 'Processing.']),
      win: say(['Fim de execução: vitória.', 'Run complete: victory.']),
      lose: say(['Resultado inesperado. Parabéns.', 'Unexpected result. Congratulations.']),
      draw: say(['Resultado: ½–½.', 'Result: ½–½.']),
    },
  },
];
/* ---------- bot personalizado ---------- */
export const TRAITS = ['depth', 'discipline', 'precision', 'tunnel', 'longSight', 'aggression', 'greed', 'trades', 'checks', 'tilt', 'composure', 'endgame'] as const;
export type Trait = (typeof TRAITS)[number];
export const RANGE: Record<Trait, [number, number, number]> = {
  depth: [1, 8, 1], discipline: [0, 1, .05], precision: [0, 1, .05], tunnel: [0, 1, .05], longSight: [0, 1, .05], aggression: [-1, 1, .1],
  greed: [0, 1, .05], trades: [-1, 1, .1], checks: [0, 1, .05], tilt: [0, 1, .05], composure: [0, 1, .05], endgame: [0, 1, .05],
};
/* aberturas que podem receber peso no bot personalizado (o nome vem do livro) */
export const REPERTOIRE = [
  'e4 e5 Nf3 Nc6 Bc4', 'e4 e5 Nf3 Nc6 Bb5', 'e4 e5 Nf3 Nc6 d4', 'e4 e5 f4', 'e4 c5', 'e4 e6', 'e4 c6', 'e4 d5', 'd4 d5 c4', 'd4 d5 Nf3 Nf6 Bf4', 'd4 Nf6 c4 g6', 'c4', 'Nf3',
];

export interface Custom { profile: ChessNS.BotProfile; weights: Record<string, number> }
export const custom: Custom = storage.get<Custom>('customBot', { profile: { ...base }, weights: {} });
const customBot: Bot = {
  id: 'custom', name: 'Meu bot', rating: 0, pace: 4,
  look: { bg: '#769656', skin: '#aeb8c4', hair: '#6b7280', style: 'bald', robot: true },
  bio: { pt: 'Do seu jeito: ajuste cada característica.', en: 'Your way: tune every trait.' },
  profile: custom.profile,
  lines: BOTS[7].lines,
};
export function saveCustom() {
  customBot.profile = {
    ...custom.profile, bookDepth: 8,
    openings: Object.entries(custom.weights).filter(([, w]) => w > 0).map(([moves, weight]) => ({ moves, weight })),
  };
  storage.set('customBot', custom);
}
saveCustom();

export const findBot = (id: string) => (id === 'custom' ? customBot : BOTS.find((b) => b.id === id));
export const getBot = (id: string) => findBot(id) ?? BOTS[3];
