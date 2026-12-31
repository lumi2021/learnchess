/* Escolhe a lista de falas certa dentro da árvore de um bot (ver o formato em types.ts).
   Funciona como um switch: em cada ramo vale o primeiro caso de "cases" que existir, senão o "default". */
import type { Line } from './cues.ts';
import { choose, isMatch, type Facts, type Match } from './match.ts';
import type { Event, Phase, Say } from './types.ts';

export type Node = Line[] | Match | { [key: string]: Node | undefined };
type Branch = { [key: string]: Node | undefined };

/* moment: caminho fixo, que precisa existir ("me.fork", "thinking.winning").
   cases: o que é verdade agora, do mais específico para o mais geral ("royal", "3+", "queen"...).
   Devolve a lista e o caminho usado, ou null (o bot não tem o que dizer). */
export function pick(
    tree: object,
    moment: string,
    cases: string[] = [],
    facts: Partial<Facts> = {},
): { path: string; list: Line[] } | null {
    if ((tree as { phased?: boolean }).phased) return pickPhased(tree as Branch, moment, cases, facts);
    let node = tree as unknown as Node | undefined;
    const extra: Line[] = [];
    const path: string[] = [];
    for (const key of moment.split(".")) {
        /* "me: [...]" (lista simples) vale só como o "default" de me */
        if (Array.isArray(node))
            return key === "default" && node.length ? { path: path.join("."), list: node } : null;
        node = (node as Branch | undefined)?.[key];
        path.push(key);
    }
    const left = [...cases];
    while (node && !Array.isArray(node)) {
        if (isMatch(node)) {   // ver match.ts
            const found = choose(node, facts);
            extra.push(...found.extra);
            node = found.say as Node | undefined;
            path.push("#" + found.index);
            continue;
        }
        const branch: Branch = node;
        const i = left.findIndex((c) => branch[c]);
        const key = i < 0 ? "default" : left.splice(i, 1)[0];
        node = branch[key];
        path.push(key);
    }
    const list = [...((node as Line[] | undefined) ?? []), ...extra];
    return list.length ? { path: path.join("."), list } : null;
}

/* ---------- formato por fases ---------- */
/* todas as falas que um ramo oferece para estes fatos */
function resolve(node: Say<string> | undefined, facts: Partial<Facts>): Line[] {
    if (!node) return [];
    if (Array.isArray(node)) return node;
    if (isMatch(node)) {
        const found = choose(node, facts);
        return [...resolve(found.say, facts), ...found.extra];
    }
    return resolve(node.default, facts);
}

export function phaseOf(event: string, facts: Partial<Facts>): Phase {
    if (event === "start" || event === "opening") return "opening";
    if (facts.mating) return "mating";
    if (facts.pieces !== undefined && facts.pieces <= 4) return "endgame";
    return (facts.plies ?? 0) < 20 ? "opening" : "middlegame";
}

const QUALITY = ["brilliant", "great", "blunder", "mistake", "unexpected"] as const;
/* os momentos do chat ("me.fork", "you.blunder") viram evento + fatos */
function pickPhased(tree: Branch, moment: string, cases: string[], facts: Partial<Facts>) {
    const [head, tail] = moment.split(".");
    const known: Partial<Facts> = { ...facts };
    let event = head as Event, result = "";
    if (head === "me" || head === "you") {
        known.who = head === "me" ? "bot" : "player";
        const quality = QUALITY.find((q) => q === tail);
        if (quality) known.quality = quality;
        event = quality || tail === "default" ? "move" : (tail as Event);
        if (cases.includes("discovered")) known.discovered = true;
    } else if (head === "both" || head === "advice") event = tail as Event;
    else if (head === "idle") event = tail === "waiting" ? "waiting" : "idle";
    else if (head === "thinking") {
        known.standing = (["desperate", "winning", "losing"] as const).find((c) => cases.includes(c));
        known.deep = cases.includes("deep");
    } else if (head === "end") {
        result = tail === "win" && cases.includes("resign") ? "resign" : tail;
        known.stalemate = cases.includes("stalemate");
    }
    if (cases.includes("long") || cases.includes("short")) known.side = cases.includes("long") ? "long" : "short";
    const phase = phaseOf(event, known);
    const list = result
        ? resolve(tree[result] as Say<string> | undefined, known)
        : [phase, "any"].flatMap((p) => resolve((tree[p] as Branch | undefined)?.[event] as Say<string> | undefined, known));
    /* o sorteio sem repetir é por conjunto de opções; o começo do caminho decide a cara do bot */
    return list.length ? { path: `${moment}.${result || phase}${list.length}`, list } : null;
}
