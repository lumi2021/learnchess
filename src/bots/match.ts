/* Falas escolhidas por padrão, como o "switch" com pattern matching do C#: cada caso testa várias
   condições de uma vez e vale o PRIMEIRO que bater, de cima para baixo.

   match(
       when({ piece: 'queen', by: 'pawn' },              [...]),  // { Piece: Queen, By: Pawn }
       when({ piece: ['rook', 'queen'] },                [...]),  // Rook or Queen
       when({ piece: not('pawn'), material: over(300) }, [...]),  // not Pawn, > 300
       when({ when: (f) => f.plies < 20 },               [...]),  // guarda livre
       otherwise([...]),                                          // _
   )

   Um "match" pode ficar em qualquer lugar da árvore onde caberia uma lista, e o que ele devolve
   também pode ser uma lista, outro match ou um ramo com "default". Sem caso que bata, o bot fica quieto. */
import type { Ctx, Say } from './types';

export type PieceName = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king';

/* o que um caso pode testar: tudo de Ctx e mais o que se sabe sobre o lance comentado */
export interface Facts extends Ctx {
    piece?: PieceName;      // capturada (na promoção, a escolhida; na troca, a trocada)
    by?: PieceName;         // quem fez o lance
    check: boolean;         // o lance deu xeque
    targets: PieceName[];   // atacadas no garfo
}

type Matcher<T> = (value: T) => boolean;
/* um valor, uma lista ("um destes") ou um teste */
export type Test<T> = T | readonly T[] | Matcher<T>;
export type Pattern = {
    [K in keyof Facts]?: K extends 'targets' ? Matcher<PieceName[]> : Test<NonNullable<Facts[K]>>;
} & { when?: (facts: Facts) => boolean };

export interface Case { pattern: Pattern; say: Say<string> }
export interface Match { match: Case[] }

export const when = (pattern: Pattern, say: Say<string>): Case => ({ pattern, say });
export const otherwise = (say: Say<string>): Case => ({ pattern: {}, say });
export const match = (...cases: Case[]): Match => ({ match: cases });
export const isMatch = (node: unknown): node is Match => !!node && Array.isArray((node as Match).match);

export const over = (n: number) => (v: number) => v > n;
export const under = (n: number) => (v: number) => v < n;
export const between = (min: number, max: number) => (v: number) => v >= min && v <= max;
export const not = <T,>(...values: T[]) => (v: T) => !values.includes(v);
/* para listas (targets): tem todos estes */
export const has = (...values: PieceName[]) => (list: PieceName[]) => values.every((v) => list.includes(v));

export function matches(pattern: Pattern, facts: Partial<Facts>): boolean {
    return Object.entries(pattern).every(([key, test]) => {
        if (key === 'when') return (test as (f: Partial<Facts>) => boolean)(facts);
        const value = facts[key as keyof Facts];
        if (value === undefined || value === null) return false;   // o que não se sabe não bate
        if (typeof test === 'function') return (test as Matcher<unknown>)(value);
        return Array.isArray(test) ? test.includes(value) : test === value;
    });
}

/* casos que nunca serão escolhidos porque um anterior já cobre tudo o que eles aceitam
   (o que o compilador do C# acusaria). Só compara valores fixos: testes e guardas não dá para prever */
export function unreachable({ match: cases }: Match): number[] {
    const values = (test: unknown) => (typeof test === 'function' ? null : ([] as unknown[]).concat(test));
    const covers = (a: Pattern, b: Pattern) => Object.entries(a).every(([key, test]) => {
        const other = (b as Record<string, unknown>)[key];
        if (other === undefined) return false;
        if (test === other) return true;
        const wide = values(test), narrow = values(other);
        return !!wide && !!narrow && narrow.every((v) => wide.includes(v));
    });
    return cases.flatMap((c, i) => (cases.slice(0, i).some((before) => covers(before.pattern, c.pattern)) ? [i] : []));
}
