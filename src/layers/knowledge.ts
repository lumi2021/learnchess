/* Camada de Conhecimento: lê os fatos que o módulo em Rust devolve e julga lances com eles.
   Não sabe de worker nem de tela: recebe uma função que pergunta os fatos de uma posição. */
import type { Analysis, Game } from '../engine/protocol';
import type { Color, Facts, Knowledge, Plan, PlanName, Theme, ThemeName } from './types';

export type AskFacts = (game: Game, pv: string[]) => Promise<string>;
type Shape = Omit<Theme, 'status'> & { kind: 'line' | 'shape' | 'threat' };

export function parseFacts(text: string) {
  const themes: Shape[] = [], plans: Plan[] = [];
  let hanging: string[] = [];
  const color = (c: string): Color => (c === 'w' ? 'white' : 'black');
  for (const row of text.split('\n')) {
    const w = row.split(' ');
    if (w[0] === 'theme') themes.push({ theme: w[1] as ThemeName, by: color(w[2]), kind: w[3] as Shape['kind'], squares: w[4].split(','), line: w[5].split(',') });
    else if (w[0] === 'plan') plans.push({ plan: w[1] as PlanName, by: color(w[2]), squares: w[3].split(','), line: w[4].split(',') });
    else if (w[0] === 'hanging') hanging = w[1].split(',');
  }
  return { themes, plans, hanging };
}

const theme = ({ kind, ...t }: Shape, status: Theme['status']): Theme => ({ ...t, status });
const best = (a: Analysis) => a.lines[0]?.pv ?? [];

export function createKnowledge(ask: AskFacts): Knowledge {
  const facts = async (game: Game, pv: string[]) => parseFacts(await ask(game, pv));
  return {
    async read(game, analysis): Promise<Facts> {
      const f = await facts(game, best(analysis));
      return {
        themes: f.themes.filter((t) => t.kind !== 'shape').map((t) => theme(t, t.kind === 'line' ? 'available' : 'threatened')),
        plans: f.plans,
        hanging: f.hanging,
      };
    },
    async judge(game, move, before, after): Promise<Theme[]> {
      const expected = best(before);
      const played = await facts(game, [move, ...best(after)]);
      const done = played.themes.filter((t) => t.kind === 'line');
      if (done.length) return done.map((t) => theme(t, 'done'));
      const out: Theme[] = [];
      /* desenhou o tema, mas a resposta o desmonta (e o motor preferia outro lance) */
      if (move !== expected[0]) {
        out.push(...played.themes.filter((t) => t.kind === 'shape').map((t) => theme(t, 'failed')));
        const there = await facts(game, expected);
        out.push(...there.themes.filter((t) => t.kind === 'line').map((t) => theme(t, 'missed')));
      }
      return out;
    },
  };
}
