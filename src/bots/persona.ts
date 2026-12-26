/* Personas: um bot pode ter outras caras e falas e trocar entre elas durante a partida.
   No BotDef, declare "personas" e a regra "persona"; as regras prontas ficam aqui. */
import type { BotDef, Ctx, Look, Lines } from "./types";
import type { Lang } from "../i18n";

/* troca conforme a sua chance de vitória. Abaixo de at-margin entra "below"; acima de at+margin, volta ao normal;
   no meio, fica como está (senão a cara piscaria a cada lance numa partida equilibrada) */
export const byWinChance =
    ({ below, at = 50, margin = 3 }: { below: string; at?: number; margin?: number }) =>
    ({ winChance }: Ctx, current: string | null): string | null => {
        if (winChance === null) return current;
        if (winChance < at - margin) return below;
        if (winChance > at + margin) return null;
        return current;
    };

export function dress(
    bot: Pick<BotDef, "look" | "lines" | "personas">,
    persona: string | null,
): { look: Look; lines: Record<Lang, Lines> } {
    const p = persona ? bot.personas?.[persona] : undefined;
    return { look: { ...bot.look, ...p?.look }, lines: p?.lines ?? bot.lines };
}
