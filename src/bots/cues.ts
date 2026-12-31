/* Falas com comportamento próprio. Podem entrar em qualquer lista, no meio das falas comuns;
   quando o sorteio cai nelas, fazem o que dizem abaixo. */

/* uma linha por vez, na ordem: cada sorteio mostra a próxima (o bot lembra onde parou) */
export interface InOrder {
    kind: "inOrder";
    lines: string[];
}
/* todas as linhas em sequência. Cada uma fica na tela por (tamanho × msPerChar) antes da próxima.
   lastOnMove: a última só sai quando o bot joga; as outras saem enquanto ele pensa,
   e ele espera terminar antes de mover. */
export interface InARow {
    kind: "inARow";
    lines: string[];
    msPerChar: number;
    lastOnMove: boolean;
}
export type Cue = InOrder | InARow;
export type Line = string | Cue;

export const inOrder = (lines: string[]): InOrder => ({ kind: "inOrder", lines });
export const inARow = (
    lines: string[],
    { msPerChar = 80, lastOnMove = false }: { msPerChar?: number; lastOnMove?: boolean } = {},
): InARow => ({ kind: "inARow", lines, msPerChar, lastOnMove });

/* quanto uma linha de inARow fica na tela */
export const holdTime = (text: string, msPerChar: number) => Math.max(700, text.length * msPerChar);
