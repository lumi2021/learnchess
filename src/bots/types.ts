/* Como descrever um bot. Cada bot tem uma pasta aqui: <id>/<id>.ts exporta um BotDef como default,
   e as falas ficam em <id>/lines.pt.ts e <id>/lines.en.ts. Para criar um, veja _model.ts. */
import type { Lang } from "../i18n";
import type { Line } from "./cues";
import type { Match } from "./match";

export type Category =
    "special" | "beginner" | "intermediate" | "advanced" | "master" | "grandmaster";
export type Mood = "neutral" | "happy" | "sad" | "surprised" | "thinking" | "smug" | "angry";

/* ---------- falas: uma árvore ----------
   Cada ramo é uma lista simples OU um "switch": casos + "default". Qualquer lista pode virar um switch.
   O bot usa o primeiro caso que bater; sem nenhum, o "default"; sem "default", fica quieto.
   Para testar várias condições juntas, qualquer lista pode virar um match(when(...), ...) (ver match.ts).
   Ex.: fork: { royal: [...], '3+': [...], default: [...] }

   Dentro de uma lista também cabem inOrder(...) e inARow(...) (ver cues.ts).

   Nas falas: {move} = o lance que o bot acabou de fazer; {a} = "o cavalo" / "a torre", {de} = "do cavalo", {por} = "pelo cavalo" (em inglês "the knight",
   "of the knight", "for the knight"); {A} com maiúscula; {n} = peças atacadas no garfo; {opening} = nome da abertura. */
export type Say<Case extends string = never> = Line[] | Match | { [K in Case | "default"]?: Say<Case> };

export type Piece = "pawn" | "knight" | "bishop" | "rook" | "queen";
/* garfo: royal = rei e dama; 3+ e 2 = quantas peças; king e queen = uma delas está entre as atacadas */
export type ForkCase = "royal" | "3+" | "2" | "king" | "queen";

/* o que se comenta sobre um lance (do bot em "me", seu em "you") */
export interface MoveLines {
    capture?: Say<Piece>; // peça capturada (só cavalo para cima)
    check?: Say<"discovered">;
    promotion?: Say<Piece>; // peça escolhida
    fork?: Say<ForkCase>;
    pin?: Say;
    sacrifice?: Say;
    trap?: Say; // me: armou uma armadilha; you: caiu numa
}

export interface Lines {
    start?: Say;
    enter?: Say; // acabou de trocar para esta persona (ver BotDef.personas)
    /* casos, do mais específico ao mais geral: a sequência de lances ('e4 c5', vale a mais longa que bater),
       o tipo (gambit, defense, attack, system, trap, variation) e quem concluiu (me = o bot, you = você) */
    opening?: Say<string>;
    /* desperate: muito atrás; endgame: poucas peças; deep: posição cheia de capturas */
    thinking?: Say<"desperate" | "losing" | "winning" | "endgame" | "deep">;
    idle?: Say<"waiting">;
    /* brilliant: sacrifício confirmado ou armadilha que deu certo; mistake: viu que perdeu algo;
       default: lance sem nada de especial */
    me?: MoveLines & { brilliant?: Say; mistake?: Say; default?: Line[] };
    /* unexpected: seu lance piorou a conta do bot; os três seguintes pedem a análise ligada */
    you?: MoveLines & {
        unexpected?: Say;
        brilliant?: Say;
        great?: Say;
        blunder?: Say;
        mistake?: Say; // erro menos grave (ou chance perdida)
    };
    both?: {
        castle?: Say<"long" | "short">;
        trade?: Say<Piece>; // troca completada
        enPassant?: Say;
    };
    advice?: { warn?: Say; explain?: Say; plan?: Say; counter?: Say };
    end?: {
        win?: Say<"resign">; // o bot venceu
        lose?: Say;
        draw?: Say<"stalemate">;
    };
}

/* ---------- formato por fases ----------
   fase -> evento -> lista ou match(). "any" soma com a fase atual; os resultados ficam na raiz. Ver coach/evil.pt.ts */
export type Event =
    "start" | "enter" | "opening" | "thinking" | "idle" | "waiting" | "move" | "capture" | "check" | "fork" | "pin" |
    "sacrifice" | "badFork" | "badCheck" | "trap" | "promotion" | "castle" | "trade" | "enPassant" | "warn" | "explain" | "plan" | "counter";
export type Phase = "opening" | "middlegame" | "endgame" | "mating" | "any";
export type Phased = { phased: true } & { [P in Phase]?: { [E in Event]?: Say } } & { [R in "win" | "lose" | "resign" | "draw"]?: Say };

/* o que um comportamento especial pode saber sobre a partida */
export interface Ctx {
    plies: number; // meios-lances jogados
    material: number; // material do bot menos o seu, em centipeões
    pieces: number; // peças (sem peões e reis) no tabuleiro
    checksGiven: number; // xeques que o bot já deu
    opening: string | null;
    openingKind: ChessNS.OpeningKind | null;
    openingBy: "me" | "you" | null; // quem concluiu a abertura
    inCheck: boolean;
    clock: number; // ms no relógio do bot (0 = sem relógio)
    winChance: number | null; // sua chance de vitória, de 0 a 100, segundo o motor (null = ainda sem conta)
}

export interface Hooks {
    /* muda o jeito de jogar conforme a situação (o perfil recebido é uma cópia) */
    profile?(profile: ChessNS.BotProfile, ctx: Ctx): ChessNS.BotProfile;
    /* muda quanto o bot demora, em ms */
    pace?(ms: number, ctx: Ctx): number;
    /* fala própria para um momento ("me.check", "you.fork"...): devolva o texto, null para ficar quieto,
       ou undefined para usar a árvore de falas */
    say?(moment: string, ctx: Ctx): Record<Lang, string> | null | undefined;
}

export type Extra =
    | 'freckles'
    | 'blush'
    | 'earrings'
    | 'mustache'
    | 'headset'
    | 'headband'
    | 'bucketHat'
    | 'scarf'
    | 'bowtie'
    | 'muttonchops'
    | 'sunglasses';

export type FaceShape = 'oval' | 'round' | 'long' | 'square' | 'heart' | 'wide' | 'diamond';

export interface Look {
    bg: string;
    skin: string;
    hair: string;
    style: "short" | "long" | "curly" | "bald" | "bun" | "cap" | "cat" | "afro" | "spiky" | "quiff" | "curlytop";
    glasses?: boolean;
    errorGlow?: boolean; // os olhos acendem quando você erra (imprecisões não contam)
    stare?: boolean; // cara parada e sombria: o retrato deixa de mudar com o humor
    face?: FaceShape; // formato do rosto
    beard?: boolean | 'short' | 'goatee' | 'stubble'; // true: barba cheia
    beardColor?: string; // se diferente do cabelo
    robot?: boolean;
    eyes?: string; // cor da íris
    outfit?: 'tee' | 'hoodie' | 'suit' | 'sweater' | 'turtleneck' | 'jacket' | 'kimono';
    shirt?: string; // cor da roupa
    accent?: string; // cor do detalhe (gravata, cachecol, boné, coleira)
    extras?: Extra[];
}

/* chance de avisar cada perigo e de explicar o próprio plano (o texto fica em Lines.advice) */
export interface Coaching {
    warn?: { attacked?: number; loose?: number; coming?: number };
    strategy?: number;
    marks?: boolean; // false = não acende no tabuleiro as casas citadas
}

/* outro "lado" do bot: muda a cara e/ou as falas. O que não for informado continua o do bot */
export interface Persona {
    look?: Partial<Look>;
    lines?: Record<Lang, Lines | Phased>; // substitui a árvore inteira
    coaching?: Coaching | null; // null = este lado não avisa nada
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
    lines: Record<Lang, Lines | Phased>;
    hooks?: Hooks;
    coaching?: Coaching; // sem isto, o bot não avisa nem explica o plano
    personas?: Record<string, Persona>;
    /* qual persona vale agora (null = o bot normal). Chamada a cada nova conta do motor */
    persona?(ctx: Ctx, current: string | null): string | null;
}
