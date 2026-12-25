/* Escolhe a lista de falas certa dentro da árvore de um bot (ver o formato em types.ts).
   Funciona como um switch: em cada ramo vale o primeiro caso de "cases" que existir, senão o "default". */
import type { Line } from "./cues";

export type Node = Line[] | { [key: string]: Node | undefined };

/* moment: caminho fixo, que precisa existir ("me.fork", "thinking.winning").
   cases: o que é verdade agora, do mais específico para o mais geral ("royal", "3+", "queen"...).
   Devolve a lista e o caminho usado, ou null (o bot não tem o que dizer). */
export function pick(
    tree: object,
    moment: string,
    cases: string[] = [],
): { path: string; list: Line[] } | null {
    let node = tree as unknown as Node | undefined;
    const path: string[] = [];
    for (const key of moment.split(".")) {
        /* "me: [...]" (lista simples) vale só como o "default" de me */
        if (Array.isArray(node))
            return key === "default" && node.length ? { path: path.join("."), list: node } : null;
        node = node?.[key];
        path.push(key);
    }
    const left = [...cases];
    while (node && !Array.isArray(node)) {
        const i = left.findIndex((c) => node && !Array.isArray(node) && node[c]);
        const key = i < 0 ? "default" : left.splice(i, 1)[0];
        node = node[key];
        path.push(key);
    }
    return node?.length ? { path: path.join("."), list: node } : null;
}
