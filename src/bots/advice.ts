/* O que cada bot conta ao jogador: avisos sobre peças em perigo e dicas sobre o próprio plano.
   Quem decide o QUE é a engine (engine/advice.js); aqui fica quem fala, quanto e com que jeito.
   Cada bot liga isto pelo campo "coaching" (ver types.ts). */
import type { Lang } from '../i18n';
import type { Coaching, Tone } from './types';

type Two = Record<Lang, string[]>;
type Warning = ChessNS.Warning['kind'];

/* {y} = "seu cavalo" / "sua torre"; {Y} com maiúscula; {s} = casa; {y2} {s2} = segunda peça do garfo; {m} = "meu cavalo" */
const WARN: Record<Tone, Record<Warning, Two>> = {
  teacher: {
    attacked: { pt: ['Atenção: {y} em {s} está na mira. Defenda, saia ou ache algo maior.', 'Antes do seu plano, olhe {s}: tem ataque em {y}.'], en: ['Careful: {y} on {s} is under attack. Defend it, move it, or find something bigger.', 'Before your own plan, look at {s}: {y} is attacked.'] },
    loose: { pt: ['{Y} em {s} não tem nenhum defensor. Peça solta é alvo de tática.', 'Repare: ninguém protege {y} em {s}.'], en: ['{Y} on {s} has no defender. Loose pieces invite tactics.', 'Notice: nothing protects {y} on {s}.'] },
    coming: { pt: ['Se você não fizer nada, {m} consegue atacar {y} em {s} e {y2} em {s2} de uma vez. Ache a casa antes de mim.'], en: ['If you do nothing, {m} can hit {y} on {s} and {y2} on {s2} at once. Find that square before I do.'] },
  },
  kind: {
    attacked: { pt: ['Cuidado: {y} em {s} está em perigo!', 'Ei, olha {s}. Não quero levar {y} assim.'], en: ['Careful: {y} on {s} is in danger!', 'Hey, look at {s}. I don’t want to take {y} like that.'] },
    loose: { pt: ['{Y} em {s} está sem companhia. Ninguém defende.', 'Eu daria uma olhadinha em {s}: {y} está sem proteção.'], en: ['{Y} on {s} is all alone. Nothing defends it.', 'I’d take a peek at {s}: {y} has no protection.'] },
    coming: { pt: ['Olha o garfo! {M} está querendo pegar {y} em {s} e {y2} em {s2} juntos.'], en: ['Watch the fork! {M} wants {y} on {s} and {y2} on {s2} together.'] },
  },
  cocky: {
    attacked: { pt: ['Vai deixar {y} em {s} aí? Por mim tudo bem.', '{Y} em {s}. Só avisando que eu vi.'], en: ['Leaving {y} on {s} there? Fine by me.', '{Y} on {s}. Just saying I saw it.'] },
    loose: { pt: ['{Y} em {s} está sem guarda. Que coragem.'], en: ['{Y} on {s} has no guard. Brave.'] },
    coming: { pt: ['{M} tem um encontro duplo marcado com {y} em {s} e {y2} em {s2}. Tente desmarcar.'], en: ['{M} has a double date with {y} on {s} and {y2} on {s2}. Try to cancel it.'] },
  },
  calm: {
    attacked: { pt: ['Há um ataque contra {y} em {s}.'], en: ['There is an attack on {y} on {s}.'] },
    loose: { pt: ['{Y} em {s} está sem defesa.'], en: ['{Y} on {s} is undefended.'] },
    coming: { pt: ['Existe um garfo possível em {y} ({s}) e {y2} ({s2}).'], en: ['A fork on {y} ({s}) and {y2} ({s2}) is available.'] },
  },
  riddle: {
    attacked: { pt: ['Miau. Alguém está olhando fixo para {s}…'], en: ['Meow. Someone is staring at {s}…'] },
    loose: { pt: ['Coisas soltas na beirada da mesa caem. {s}, por exemplo.'], en: ['Loose things on the edge of the table fall. {s}, for instance.'] },
    coming: { pt: ['Duas presas, um pulo: {s} e {s2}. Ronron.'], en: ['Two toys, one pounce: {s} and {s2}. Purr.'] },
  },
};

/* a ideia do bot, em primeira pessoa. {s} = casa, {f} = coluna */
const PLAN: Record<string, Record<Lang, string>> = {
  kingAttack: { pt: 'estou juntando peças contra o seu rei', en: 'I’m gathering pieces against your king' },
  storm: { pt: 'meus peões vão marchar contra o seu rei', en: 'my pawns are going to march at your king' },
  passer: { pt: 'minha aposta é um peão passado passando por {s}', en: 'I’m betting on a passed pawn coming through {s}' },
  outpost: { pt: 'quero meu cavalo plantado em {s}', en: 'I want my knight planted on {s}' },
  file: { pt: 'quero mandar na coluna {f}', en: 'I want to own the {f}-file' },
  fianchetto: { pt: 'meu bispo em {s} é quem segura tudo pela diagonal grande', en: 'my bishop on {s} holds everything together on the long diagonal' },
  break: { pt: 'estou preparando uma ruptura de peões para abrir o jogo', en: 'I’m preparing a pawn break to open things up' },
  weakPawn: { pt: 'estou mirando o seu peão de {s}', en: 'I’m aiming at your pawn on {s}' },
  develop: { pt: 'quero terminar de desenvolver antes de você', en: 'I want to finish developing before you do' },
};
/* o método que atrapalha, sem dizer o lance */
const COUNTER: Record<string, Record<Lang, string>> = {
  tradeAttacker: { pt: 'troque uma das peças que rondam o seu rei: sem atacantes não há ataque', en: 'trade off one of the pieces near your king: no attackers, no attack' },
  addDefender: { pt: 'traga mais um defensor para perto do seu rei', en: 'bring one more defender next to your king' },
  centre: { pt: 'abra o jogo no centro: ataque na ala se responde no meio', en: 'open the centre: a wing attack is answered in the middle' },
  blockade: { pt: 'pare uma peça bem na frente desse peão: bloqueado, ele não anda', en: 'park a piece right in front of that pawn: blocked, it goes nowhere' },
  attackPasser: { pt: 'comece a atacar esse peão antes que ele ande, e eu vou ter que gastar peças nele', en: 'start attacking that pawn before it runs, so I have to spend pieces on it' },
  evict: { pt: 'um peão seu consegue tirar essa casa de mim. Procure qual', en: 'one of your pawns can take that square away from me. Find which' },
  tradeIt: { pt: 'dispute a casa com uma peça e me obrigue a trocar o cavalo', en: 'fight for the square with a piece and force me to trade the knight' },
  contest: { pt: 'dispute a coluna com uma peça pesada sua', en: 'contest the file with one of your heavy pieces' },
  tradeGuard: { pt: 'procure trocar esse bispo: sem ele, as casas em volta ficam fracas', en: 'try to trade that bishop: without it the squares around it get weak' },
  pryShield: { pt: 'avance o peão da ponta para arrombar o abrigo dele', en: 'push your rook pawn to pry open its shelter' },
  holdCentre: { pt: 'reforce o centro com mais um peão antes que eu rompa', en: 'back up your centre with another pawn before I break it' },
  defendPawn: { pt: 'arrume um defensor para ele agora, antes que eu aumente a pressão', en: 'give it a defender now, before I add pressure' },
  strikeCentre: { pt: 'não me deixe ficar com o centro de graça: avance um peão central', en: 'don’t give me the centre for free: push a central pawn' },
  develop: { pt: 'tire suas peças da primeira fileira antes de procurar aventuras', en: 'get your pieces off the back rank before going on adventures' },
};
/* {p} = plano, {c} = como atrapalhar ({P} {C} com maiúscula) */
const FRAME: Record<Tone, Two> = {
  teacher: { pt: ['Aula rápida: {p}. Para me quebrar, {c}.', 'Vou abrir o jogo: {p}. O remédio: {c}.'], en: ['Quick lesson: {p}. To break it, {c}.', 'I’ll be open with you: {p}. The remedy: {c}.'] },
  kind: { pt: ['Posso te contar? {P}. Para me atrapalhar, {c}.'], en: ['Can I tell you? {P}. To get in my way, {c}.'] },
  cocky: { pt: ['Meu plano: {p}. Quer me parar? {C}. Boa sorte.', 'Nem vou esconder: {p}. Só se você for capaz: {c}.'], en: ['My plan: {p}. Want to stop me? {C}. Good luck.', 'I won’t even hide it: {p}. If you’re up to it: {c}.'] },
  calm: { pt: ['{P}. A resposta: {c}.'], en: ['{P}. The reply: {c}.'] },
  riddle: { pt: ['Miau… {p}. Um gato esperto diria: {c}.'], en: ['Meow… {p}. A clever cat would say: {c}.'] },
};

const NAME: Record<Lang, string[]> = { pt: ['', 'peão', 'cavalo', 'bispo', 'torre', 'dama', 'rei'], en: ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'] };
const own = (lang: Lang, piece: number, mine: boolean) =>
  (lang === 'en' ? (mine ? 'my ' : 'your ') : piece === 4 || piece === 5 ? (mine ? 'minha ' : 'sua ') : mine ? 'meu ' : 'seu ') + NAME[lang][piece];
const up = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (all, k: string) => values[k] ?? (values[k.toLowerCase()] === undefined ? all : up(values[k.toLowerCase()])));
const choose = (list: string[], n: number) => list[n % list.length];

export function warningText(tone: Tone, w: ChessNS.Warning, n: number): Record<Lang, string> {
  const one = (lang: Lang) => up(fill(choose(WARN[tone][w.kind][lang], n), {
    y: own(lang, w.piece, false), s: Chess.sqName(w.sq), m: own(lang, w.by ?? 2, true),
    y2: own(lang, w.piece2 ?? 1, false), s2: Chess.sqName(w.sq2 ?? 0),
  }));
  return { pt: one('pt'), en: one('en') };
}

export function counterText(tone: Tone, c: ChessNS.Counter, n: number): Record<Lang, string> {
  const where = { s: c.idea.sq === undefined ? '' : Chess.sqName(c.idea.sq), f: c.idea.file === undefined ? '' : 'abcdefgh'[c.idea.file] };
  const one = (lang: Lang) => up(fill(choose(FRAME[tone][lang], n), { p: fill(PLAN[c.idea.kind][lang], where), c: COUNTER[c.method][lang] }));
  return { pt: one('pt'), en: one('en') };
}

/* quanto cada bot conta. Números = chance de falar quando há o que falar */
export const COACHING: Record<string, Coaching> = {
  mentor: { tone: 'teacher', warn: { attacked: .9, loose: .5, coming: .9 }, strategy: .8 },
  strict: { tone: 'teacher', warn: { loose: .25, coming: .35 }, strategy: .6 },
  friend: { tone: 'kind', warn: { attacked: .8, loose: .4, coming: .5 }, strategy: .4 },
  protective: { tone: 'kind', warn: { attacked: .9, loose: .7, coming: .7 } },
  showoff: { tone: 'cocky', strategy: .6 },
  teaser: { tone: 'cocky', warn: { attacked: .2, coming: .4 }, strategy: .35 },
  quiet: { tone: 'calm', warn: { loose: .2 }, strategy: .3 },
  cat: { tone: 'riddle', warn: { attacked: .35, loose: .35, coming: .4 }, strategy: .35 },
};
