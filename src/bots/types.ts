/* Como descrever um bot. Cada bot tem uma pasta aqui: <id>/<id>.ts exporta um BotDef como default,
   e as falas ficam em <id>/lines.pt.ts e <id>/lines.en.ts. Para criar um, veja _model.ts. */
import type { Lang } from '../i18n';

export type Category = 'beginner' | 'intermediate' | 'advanced' | 'master' | 'grandmaster' | 'personality' | 'special';
export type Mood = 'neutral' | 'happy' | 'sad' | 'surprised' | 'thinking' | 'smug' | 'angry';

/* Momentos em que um bot pode falar. Momento sem falas = o bot fica quieto. */
export type Event =
    | 'start' // começo da partida
    | 'thinking' // enquanto calcula
    | 'moved' // logo depois de jogar (nem sempre)
    | 'take'
    | 'takeQueen' // capturou uma peça / a sua dama
    | 'lost'
    | 'lostQueen' // perdeu uma peça / a própria dama
    | 'check'
    | 'checked' // deu / levou xeque
    | 'castle' // alguém rocou
    | 'opening' // reconheceu a abertura
    | 'userBlunder'
    | 'userGreat' // seu lance foi muito ruim / muito bom (com a análise ligada)
    | 'winning'
    | 'losing' // muito à frente / atrás em material
    | 'idle' // conversa fiada
    | 'waiting' // você está demorando
    | 'promote'
    | 'userPromote' // promoveu a dama
    | 'promoteOther'
    | 'userPromoteOther' // promoveu a torre, bispo ou cavalo ({a} = a peça escolhida)
    | 'trade'
    | 'queenTrade' // uma troca acabou de se completar
    | 'fork'
    | 'userFork' // garfo
    | 'pin'
    | 'userPin' // cravada
    | 'discovered'
    | 'userDiscovered' // xeque descoberto ou duplo
    | 'sacrifice'
    | 'userSacrifice'
    | 'enPassant'
    | 'userBrilliant' // lance brilhante (com a análise ligada)
    | 'stalemate' // afogamento
    | 'userResign'
    | 'win'
    | 'lose'
    | 'draw';

/* Nas falas: {a} = "o cavalo" / "a torre", {de} = "do cavalo" / "da torre", {por} = "pelo cavalo" / "pela torre"
   (em inglês: "the knight", "of the knight", "for the knight"). Com inicial maiúscula: {A}. {opening} = nome da abertura. */
export type Lines = Partial<Record<Event, string[]>>;

/* o que um comportamento especial pode saber sobre a partida */
export interface Ctx {
    plies: number; // meios-lances jogados
    material: number; // material do bot menos o seu, em centipeões
    pieces: number; // peças (sem peões e reis) no tabuleiro
    checksGiven: number; // xeques que o bot já deu
    opening: string | null;
    inCheck: boolean;
    clock: number; // ms no relógio do bot (0 = sem relógio)
}

export interface Hooks {
    /* muda o jeito de jogar conforme a situação (o perfil recebido é uma cópia) */
    profile?(profile: ChessNS.BotProfile, ctx: Ctx): ChessNS.BotProfile;
    /* muda quanto o bot demora, em ms */
    pace?(ms: number, ctx: Ctx): number;
    /* fala própria: devolva o texto, null para ficar quieto, ou undefined para usar as falas normais */
    say?(event: Event, ctx: Ctx): Record<Lang, string> | null | undefined;
}

export interface Look {
    bg: string;
    skin: string;
    hair: string;
    style: 'short' | 'long' | 'curly' | 'bald' | 'bun' | 'cap' | 'cat';
    glasses?: boolean;
    beard?: boolean;
    robot?: boolean;
}

export interface BotDef {
    id: string;
    name: string;
    rating: number | string;
    category: Category;
    look: Look;
    bio: Record<Lang, string>;
    pace: number; // segundos que costuma pensar num lance
    profile: ChessNS.BotProfile;
    lines: Record<Lang, Lines>;
    hooks?: Hooks;
}
