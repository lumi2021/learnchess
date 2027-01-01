/* A proposta de cada abertura, em passos. Cada passo parte do tabuleiro deixado pelo anterior
   (ou, com reset, da posição da abertura) e mostra o caminho das peças e a casa que elas miram. */
import type { Text } from '../layers/types';

export interface Step {
  title: Text; text: Text;
  path: string[];       // lances na ordem, "f3g5"
  aim: string[];        // "c4f7": a peça em c4 mira f7
  reset?: boolean;      // é uma alternativa: volta à posição da abertura
}
export interface Plan { side: 'w' | 'b'; steps: Step[] }

const words = (s: string) => (s ? s.split(' ') : []);
const step = (pt: string, en: string, textPt: string, textEn: string, path = '', aim = '', reset = false): Step =>
  ({ title: { pt, en }, text: { pt: textPt, en: textEn }, path: words(path), aim: words(aim), reset });
const other = (pt: string, en: string, textPt: string, textEn: string, path = '', aim = '') => step(pt, en, textPt, textEn, path, aim, true);
const white = (...steps: Step[]): Plan => ({ side: 'w', steps });
const black = (...steps: Step[]): Plan => ({ side: 'b', steps });

export const ITALIAN = white(
  step('O alvo: f7', 'The target: f7', 'O tema é o bispo em c4 pressionando f7, o peão que só o rei defende. Um atacante sozinho não ganha nada: é preciso trazer o segundo.', 'The theme is the c4 bishop pressing f7, the pawn only the king defends. One attacker wins nothing: you need a second one.', '', 'c4f7'),
  step('Segundo atacante: o cavalo', 'Second attacker: the knight', 'Cf3–g5 faz dois atacarem f7. Funciona melhor após ...Cf6, que fecha a visão da dama preta para g5; as pretas então precisam bloquear o bispo com ...d5.', 'Nf3–g5 puts two attackers on f7. It works best after ...Nf6, which cuts the black queen off from g5; Black then has to block the bishop with ...d5.', 'f3g5', 'g5f7 c4f7'),
  other('Alternativa: a dama em b3', 'Alternative: queen to b3', 'c3 abre o caminho e Db3 forma uma bateria atrás do bispo. c3 também prepara d4.', 'c3 clears the way and Qb3 lines up behind the bishop. c3 also prepares d4.', 'c2c3 d1b3', 'b3f7 c4f7'),
  other('Se f7 estiver bem defendido', 'If f7 is well defended', 'Depois do roque preto a torre ajuda em f7. Leve o cavalo da dama por d2–f1–g3 até f5, de onde mira g7 perto do rei.', 'Once Black castles, the rook helps f7. Reroute the queen knight d2–f1–g3 to f5, where it eyes g7 next to the king.', 'd2d3 b1d2 d2f1 f1g3 g3f5', 'f5g7'),
  other('Romper no centro', 'Break in the centre', 'Com c3 e d4 você ataca e5 e abre linhas para o bispo. Faça isso com o rei já seguro.', 'With c3 and d4 you hit e5 and open lines for the bishop. Do it with your king already safe.', 'e1g1 c2c3 d2d4', 'd4e5'),
);

export const RUY_LOPEZ = white(
  step('Pressionar o defensor', 'Pressure the defender', 'O bispo ataca o cavalo c6, que defende e5. A ameaça é indireta: tirar o defensor para depois ganhar o peão.', 'The bishop attacks the c6 knight, which defends e5. The threat is indirect: remove the defender, then win the pawn.', '', 'b5c6 f3e5'),
  step('Rei seguro e e4 guardado', 'King safe, e4 covered', 'Roque e Te1 defendem e4 e liberam f1 para a manobra do cavalo.', 'Castling and Re1 defend e4 and free f1 for the knight manoeuvre.', 'e1g1 f1e1', 'e1e4'),
  step('Preservar o bispo', 'Keep the bishop', 'Chutado por ...a6 e ...b5, o bispo recua por a4 e b3. Depois de c3, ele pode ir a c2 apoiar e4.', 'Chased by ...a6 and ...b5, the bishop retreats via a4 and b3. After c3 it can go to c2 to back e4.', 'b5a4 a4b3 c2c3 b3c2', 'c2e4'),
  step('Tomar o centro', 'Take the centre', 'Com c3 já jogado, d4 ataca e5 com um peão pronto para recapturar.', 'With c3 in place, d4 hits e5 with a pawn ready to recapture.', 'd2d4', 'd4e5'),
  step('Cavalo até f5', 'Knight to f5', 'O cavalo da dama faz d2–f1–g3–f5 e passa a atacar o roque.', 'The queen knight goes d2–f1–g3–f5 and starts hitting the castled king.', 'b1d2 d2f1 f1g3 g3f5', 'f5g7'),
);

export const SCOTCH = white(
  step('Abrir o centro já', 'Open the centre now', 'd4 força a troca em vez de preparar devagar. As brancas ficam com mais espaço e peças livres.', 'd4 forces the exchange instead of preparing slowly. White gets space and free pieces.', 'e5d4 f3d4', 'd4c6'),
  step('Apoiar o centro', 'Support the centre', 'Cc3 guarda e4 e Be3 reforça o cavalo de d4.', 'Nc3 guards e4 and Be3 reinforces the d4 knight.', 'b1c3 c1e3', 'c3e4 e3d4'),
  step('Roque grande', 'Castle long', 'Dd2 e O-O-O colocam a torre na coluna d e liberam os peões do rei para avançar.', 'Qd2 and O-O-O put a rook on the d-file and free the kingside pawns to advance.', 'd1d2 e1c1', 'd2d4'),
);

export const VIENNA = white(
  step('Guardar e4 primeiro', 'Guard e4 first', 'Cc3 protege e4 e deixa o peão f livre para avançar, o que Cf3 impediria.', 'Nc3 protects e4 and leaves the f-pawn free to advance, which Nf3 would block.', '', 'c3e4'),
  step('Atacar e5 pelo flanco', 'Hit e5 from the side', 'f4 desafia e5 e, se for trocado, abre a coluna f.', 'f4 challenges e5 and, if traded, opens the f-file.', 'f2f4', 'f4e5'),
  step('Mirar f7', 'Aim at f7', 'Bc4 e Cf3 desenvolvem apontando para o lado do rei.', 'Bc4 and Nf3 develop while pointing at the kingside.', 'f1c4 g1f3', 'c4f7 f3e5'),
);

export const KINGS_GAMBIT = white(
  step('Oferecer o peão f', 'Offer the f-pawn', 'A ideia é desviar o peão e5 do centro para jogar d4, e abrir a coluna f contra f7.', 'The idea is to lure the e5 pawn out of the centre to play d4, and open the f-file against f7.', 'e5f4', 'f4g3'),
  step('Impedir o xeque e tomar o centro', 'Stop the check, take the centre', 'Cf3 impede ...Dh4+ e d4 ocupa o centro.', 'Nf3 stops ...Qh4+ and d4 occupies the centre.', 'g1f3 d2d4', 'f3h4'),
  step('Recuperar e atacar f7', 'Win it back, attack f7', 'Bxf4 recupera o peão; Bc4, roque e a torre em f1 miram f7.', 'Bxf4 regains the pawn; Bc4, castling and the f1 rook aim at f7.', 'c1f4 f1c4 e1g1', 'c4f7 f1f7'),
);

export const SICILIAN = black(
  step('Disputar d4 pela ala', 'Contest d4 from the flank', 'O peão c controla d4. Se for trocado por um peão central, as pretas ficam com um centro a mais e a coluna c.', 'The c-pawn controls d4. If traded for a central pawn, Black keeps an extra centre pawn and the c-file.', '', 'c5d4'),
  step('Abrir a coluna c', 'Open the c-file', 'Após d4 cxd4, o cavalo e o desenvolvimento podem pressionar pela coluna semiaberta.', 'After d4 cxd4, the pieces can press along the half-open file.', 'd2d4 c5d4 d7d6 c8d7 b8c6 a8c8', 'c8c2'),
  step('Cavalo até c4', 'Knight to c4', 'De c6 o cavalo salta por e5 até c4, apoiado pela torre.', 'From c6 the knight jumps via e5 to c4, backed by the rook.', 'c6e5 e5c4', 'c4b2 c8c4'),
  step('Avançar a ala da dama', 'Push the queenside', '...a6, ...b5 e ...b4 expulsam o cavalo de c3, que defende e4.', '...a6, ...b5 and ...b4 chase away the c3 knight that defends e4.', 'b1c3 a7a6 b7b5 b5b4', 'b4c3'),
  other('Bater em e4', 'Hit e4', 'Cf6 ataca e4 e obriga as brancas a defender antes de atacar.', 'Nf6 attacks e4 and makes White defend before attacking.', 'g8f6', 'f6e4'),
);

export const FRENCH = black(
  step('Bater em e4', 'Hit e4', '...d5 desafia e4 com o apoio de e6. As brancas precisam trocar, defender ou avançar.', '...d5 challenges e4 with e6 behind it. White must trade, defend or push.', '', 'd5e4'),
  step('Atacar a base: d4', 'Attack the base: d4', 'Se e4–e5, a cadeia branca se apoia em d4. É lá que se bate, com ...c5.', 'If e4–e5, the white chain rests on d4. Hit it there with ...c5.', 'e4e5 c7c5', 'c5d4'),
  step('Somar atacantes em d4', 'Pile up on d4', 'Cc6 e Db6 aumentam a pressão; a dama ainda olha b2.', 'Nc6 and Qb6 add pressure; the queen also eyes b2.', 'b8c6 d8b6', 'c6d4 b6d4 b6b2'),
  step('O cavalo do rei vai a f5', 'King knight to f5', 'Por e7 até f5, é mais um atacante de d4.', 'Via e7 to f5, one more attacker on d4.', 'g8e7 e7f5', 'f5d4'),
  other('O bispo ruim', 'The bad bishop', 'O bispo c8 fica preso atrás de e6. Com ...b6 e ...Ba6 você o troca pelo bom bispo branco.', 'The c8 bishop is stuck behind e6. With ...b6 and ...Ba6 you trade it for White\'s good bishop.', 'b7b6 c8a6', 'a6f1'),
);

export const CARO_KANN = black(
  step('d5 com apoio de c6', 'd5 backed by c6', 'Como na Francesa, ataca e4, mas sem prender o bispo de c8.', 'Like the French it hits e4, but without locking in the c8 bishop.', '', 'd5e4 c6d5'),
  step('Bispo sai antes', 'Bishop out first', 'Com o centro fechado por e5, leve o bispo a f5 antes de jogar ...e6.', 'Once e5 closes the centre, get the bishop to f5 before playing ...e6.', 'e4e5 c8f5', 'f5c2'),
  step('Firmar e romper', 'Consolidate, then break', '...e6 sustenta a estrutura e ...c5 ataca d4, a base de e5.', '...e6 holds the structure and ...c5 hits d4, the base of e5.', 'e7e6 c6c5', 'c5d4'),
  step('Segundo atacante em d4', 'Second attacker on d4', 'A casa c6 ficou livre para o cavalo.', 'The c6 square is now free for the knight.', 'b8c6', 'c6d4'),
);

export const SCANDINAVIAN = black(
  step('Trocar e4 no lance 1', 'Trade e4 at move 1', '...d5 elimina o peão central; a dama recaptura.', '...d5 removes the central pawn; the queen recaptures.', 'e4d5 d8d5', 'd5d2'),
  step('Tirar a dama do ataque', 'Step the queen aside', 'Quando Cc3 atacar, ...Da5 mantém a dama ativa, olhando para c3.', 'When Nc3 hits, ...Qa5 keeps the queen active, looking at c3.', 'b1c3 d5a5', 'a5c3'),
  step('Estrutura sólida', 'Solid setup', '...c6 dá um refúgio à dama e ...Bf5 desenvolve antes de ...e6.', '...c6 gives the queen a retreat and ...Bf5 develops before ...e6.', 'c7c6 c8f5', 'f5c2'),
);

export const PIRC = black(
  step('Provocar o centro', 'Invite the centre', 'As pretas deixam as brancas avançar e atacam depois. Cf6 começa batendo em e4.', 'Black lets White advance and strikes later. Nf6 starts by hitting e4.', 'd2d4 g8f6', 'f6e4'),
  step('Bispo na diagonal longa', 'Bishop on the long diagonal', '...g6 e ...Bg7 pressionam d4.', '...g6 and ...Bg7 press d4.', 'g7g6 f8g7', 'g7d4'),
  step('Roque e ruptura', 'Castle and break', 'Com o rei seguro, ...e5 (ou ...c5) ataca d4.', 'With the king safe, ...e5 (or ...c5) attacks d4.', 'e8g8 e7e5', 'e5d4 g7e5'),
);

export const QUEENS_GAMBIT = white(
  step('Desviar o peão d5', 'Deflect the d5 pawn', 'c4 ataca d5. Se as pretas capturam, cedem o centro.', 'c4 attacks d5. If Black takes, the centre is yours.', '', 'c4d5'),
  step('Segundo atacante', 'Second attacker', 'Cc3 soma pressão em d5.', 'Nc3 adds pressure on d5.', 'b1c3', 'c3d5 c4d5'),
  step('Cravar o defensor', 'Pin the defender', 'O cavalo f6 defende d5. Bg5 o prende à dama.', 'The f6 knight defends d5. Bg5 ties it to the queen.', 'g8f6 c1g5', 'g5f6 f6d5'),
  step('Torre na coluna c', 'Rook to the c-file', 'Depois de cxd5 exd5, a torre pressiona c7.', 'After cxd5 exd5, the rook presses c7.', 'e7e6 c4d5 e6d5 a1c1', 'c1c7'),
  step('Ataque da minoria', 'Minority attack', 'b4–b5 ataca c6 e deixa um peão fraco nas pretas.', 'b4–b5 attacks c6 and leaves Black a weak pawn.', 'c7c6 b2b4 b4b5', 'b5c6'),
);

export const LONDON = white(
  step('Bispo fora da cadeia', 'Bishop outside the chain', 'O bispo sai antes de e3 e mira c7.', 'The bishop comes out before e3 and eyes c7.', '', 'f4c7'),
  step('Pirâmide', 'Pyramid', 'e3 e c3 seguram d4; o esquema serve contra quase tudo.', 'e3 and c3 hold d4; the setup works against almost anything.', 'e2e3 c2c3', 'e3d4 c3d4'),
  step('Cavalo em e5', 'Knight to e5', 'Apoiado por d4 e pelo bispo, o cavalo se instala em e5 e olha f7.', 'Backed by d4 and the bishop, the knight settles on e5 and eyes f7.', 'g1f3 f3e5', 'e5f7 f4e5 d4e5'),
  step('Apontar para h7', 'Point at h7', 'Bd3 mira o roque preto.', 'Bd3 aims at the black castled king.', 'f1d3', 'd3h7'),
  step('Reforços', 'Reinforcements', 'Cd2 e Df3 trazem mais peças para o ataque.', 'Nd2 and Qf3 bring more pieces into the attack.', 'b1d2 d1f3', 'd2f3'),
);

export const KINGS_INDIAN = black(
  step('Desafiar d4', 'Challenge d4', '...e5, com o bispo de g7 atrás, força as brancas a decidir o centro.', '...e5, with the g7 bishop behind, forces White to commit in the centre.', '', 'e5d4 g7d4'),
  step('Centro fechou: preparar ...f5', 'Centre closed: prepare ...f5', 'Após d5, tire o cavalo de f6 e avance o peão f contra e4.', 'After d5, move the f6 knight and push the f-pawn at e4.', 'd4d5 f6d7 f7f5', 'f5e4'),
  step('Avalanche no rei', 'Kingside storm', '...f4 e ...g5 ganham espaço onde está o rei branco.', '...f4 and ...g5 gain space where the white king lives.', 'f5f4 g6g5', 'g5h4'),
  step('Abrir o roque', 'Crack the king open', 'O cavalo volta a f6 e ...g4 abre linhas.', 'The knight returns to f6 and ...g4 opens lines.', 'd7f6 g5g4', 'g4f3 f6g4'),
);

export const ENGLISH = white(
  step('Controlar d5 de lado', 'Control d5 from the side', 'c4 disputa d5 sem ocupar o centro.', 'c4 fights for d5 without occupying the centre.', '', 'c4d5'),
  step('Somar em d5', 'Add to d5', 'Cc3, g3 e Bg2 põem três peças olhando para a mesma casa.', 'Nc3, g3 and Bg2 put three units on the same square.', 'b1c3 g2g3 f1g2', 'c3d5 g2d5 c4d5'),
  step('Avançar a ala da dama', 'Push the queenside', 'Tb1 e b4–b5 ganham espaço com o bispo varrendo a diagonal.', 'Rb1 and b4–b5 gain space with the bishop raking the diagonal.', 'a1b1 b2b4 b4b5', 'g2b7'),
);
