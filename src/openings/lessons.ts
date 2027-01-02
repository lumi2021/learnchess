/* O que o treino explica: os textos ficam em texts.*.ts, dentro da abertura dona deles. Aqui: cada posição do livro (NOTES), o plano de cada abertura (PLANS, por id)
   e por que cada resposta documentada funciona (REPLY_WHY, por id). */
import type { Text } from '../layers/types.ts';
import EN from './texts.en.ts';
import PT from './texts.pt.ts';

export interface OpeningTexts {
  why?: string;                                        // por que ela funciona como resposta
  moves?: Record<string, [why: string, counter: string]>;  // por posição (lances em SAN)
  replies?: Record<string, string>;                    // respostas sem id próprio, por posição
  plan?: [title: string, text: string][];
}
export interface Texts { openings: Record<string, OpeningTexts> }
export interface Note { why: Text; replies: string[]; counter: Text }
export interface Step {
  title: Text; text: Text;
  path: string[];       // lances na ordem, "f3g5"
  aim: string[];        // "c4f7": a peça em c4 mira f7
  reset: boolean;       // é uma alternativa: volta à posição da abertura
}
export interface Plan { side: 'w' | 'b'; steps: Step[] }

const words = (s: string) => (s ? s.split(' ') : []);
const both = (pt: string, en: string): Text => ({ pt, en });

/* posição (lances em SAN sem + e #) → respostas que combatem a ideia do último lance */
const REPLIES: Record<string, string> = {
  'Na3': 'e5 d5',
  'Nc3': 'd5 c5',
  'Nf3': 'd5 Nf6 c5',
  'Nf3 Nf6': 'c4 d4 g3',
  'Nf3 Nf6 g3': 'd5 b6',
  'Nf3 c5': 'e4 c4 g3',
  'Nf3 d5': 'c4 g3 d4',
  'Nf3 d5 c4': 'd4 e6 c6',
  'Nf3 d5 c4 d4': 'b4 e3 g3',
  'Nf3 d5 g3': 'c5 Nf6 Nc6',
  'Nh3': 'd5 e5',
  'a3': 'e5 d5',
  'a4': 'e5 d5',
  'a4 e5': 'h4 e4 c4',
  'a4 e5 h4': 'd5 Nf6 Bc5',
  'b3': 'e5 d5',
  'b3 e5': 'Bb2',
  'b3 e5 Bb2': 'Nc6 d6',
  'b3 e5 Bb2 Nc6': 'e3 g3',
  'b3 e5 Bb2 Nc6 e3': 'd5 Nf6',
  'b4': 'e5 d5',
  'c4': 'e5 Nf6 c5',
  'c4 Nf6': 'Nc3 d4 Nf3',
  'c4 c5': 'Nc3 Nf3 g3',
  'c4 c5 Nc3': 'Nc6 Nf6 g6',
  'c4 c5 Nc3 Nc6': 'g3 Nf3 e3',
  'c4 c5 Nc3 Nc6 g3': 'g6 e5',
  'c4 c5 Nc3 Nc6 g3 g6': 'Bg2 e3',
  'c4 c5 Nc3 Nc6 g3 g6 Bg2': 'Bg7',
  'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7': 'e3 Nf3 a3',
  'c4 e5': 'Nc3 g3',
  'c4 e5 Nc3': 'Nf6 Nc6 Bb4',
  'c4 e5 Nc3 Nf6': 'Nf3 g3',
  'c4 e5 Nc3 Nf6 Nf3': 'Nc6 e4',
  'c4 e5 Nc3 Nf6 Nf3 Nc6': 'g3 e3 d4',
  'c4 e5 Nc3 Nf6 Nf3 Nc6 g3': 'd5 Bb4',
  'c4 e5 Nc3 Nf6 g3': 'd5 Bb4',
  'c4 e5 Nc3 Nf6 g3 d5': 'cxd5',
  'c4 e5 Nc3 Nf6 g3 d5 cxd5': 'Nxd5',
  'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5': 'Bg2',
  'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2': 'Nb6',
  'c4 e6': 'Nf3 Nc3 d4',
  'c4 e6 Nf3': 'd5 Nf6',
  'c4 e6 Nf3 d5': 'g3 d4',
  'c4 e6 Nf3 d5 g3': 'Nf6 dxc4',
  'c4 e6 Nf3 d5 g3 Nf6': 'Bg2',
  'c4 e6 Nf3 d5 g3 Nf6 Bg2': 'Be7 dxc4 c6',
  'c4 f5': 'Nc3 g3 d4',
  'c4 g6': 'd4 e4',
  'd4': 'd5 Nf6',
  'd4 Nf6': 'c4 Nf3 Bg5',
  'd4 Nf6 Bf4': 'c5 g6 d5',
  'd4 Nf6 Bg5': 'Ne4 e6 d5',
  'd4 Nf6 Nc3': 'd5 g6',
  'd4 Nf6 Nc3 d5': 'Bf4 Bg5',
  'd4 Nf6 Nc3 d5 Bf4': 'c5 a6 e6',
  'd4 Nf6 Nf3': 'd5 e6 g6',
  'd4 Nf6 Nf3 e6': 'c4 Bg5 Bf4',
  'd4 Nf6 Nf3 e6 Bf4': 'c5 b6 d5',
  'd4 Nf6 Nf3 g6': 'c4 Bf4 Nc3',
  'd4 Nf6 c4': 'e6 g6 c5',
  'd4 Nf6 c4 c5': 'd5',
  'd4 Nf6 c4 c5 d5': 'e6 b5 g6',
  'd4 Nf6 c4 c5 d5 b5': 'cxb5 Nf3',
  'd4 Nf6 c4 e5': 'dxe5',
  'd4 Nf6 c4 e6': 'Nc3 Nf3 g3',
  'd4 Nf6 c4 e6 Nc3': 'Bb4 d5',
  'd4 Nf6 c4 e6 Nc3 Bb4': 'Qc2 e3 Nf3',
  'd4 Nf6 c4 e6 Nf3': 'b6 d5 Bb4',
  'd4 Nf6 c4 e6 Nf3 b6': 'g3 a3 Nc3',
  'd4 Nf6 c4 e6 g3': 'd5 Bb4',
  'd4 Nf6 c4 g6': 'Nc3 Nf3 g3',
  'd4 Nf6 c4 g6 Nc3': 'Bg7 d5',
  'd4 Nf6 c4 g6 Nc3 Bg7': 'e4 Nf3',
  'd4 Nf6 c4 g6 Nc3 Bg7 e4': 'd6 O-O',
  'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6': 'Nf3 f3 f4',
  'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3': 'O-O Bg4',
  'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O': 'Be2 h3',
  'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2': 'e5 c5 Na6',
  'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5': 'O-O d5',
  'd4 Nf6 c4 g6 Nc3 d5': 'cxd5 Nf3 Bf4',
  'd4 d5': 'c4 Nf3 Bf4',
  'd4 d5 Bf4': 'c5 Nf6',
  'd4 d5 Nf3': 'Nf6 c5',
  'd4 d5 c4': 'e6 c6 dxc4',
  'd4 d5 c4 c6': 'Nf3 Nc3',
  'd4 d5 c4 c6 Nf3': 'Nf6 e6',
  'd4 d5 c4 c6 Nf3 Nf6': 'Nc3 e3',
  'd4 d5 c4 c6 Nf3 Nf6 Nc3': 'dxc4 e6 a6',
  'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6': 'e3 Bg5',
  'd4 d5 c4 dxc4': 'Nf3 e3 e4',
  'd4 d5 c4 e5': 'dxe5',
  'd4 d5 c4 e5 dxe5': 'd4',
  'd4 d5 c4 e5 dxe5 d4': 'Nf3 g3 a3',
  'd4 d5 c4 e5 dxe5 d4 e3': 'Bb4',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4': 'Bd2',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2': 'dxe3',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3': 'fxe3 Qa4',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4': 'exf2',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2': 'Ke2',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2 Ke2': 'fxg1=N',
  'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2 Ke2 fxg1=N': 'Ke1',
  'd4 d5 c4 e6': 'Nc3 Nf3 cxd5',
  'd4 d5 c4 e6 Nc3': 'Nf6 Be7 c6',
  'd4 d5 c4 e6 Nc3 Nf6': 'Bg5 Nf3 cxd5',
  'd4 d5 c4 e6 Nc3 Nf6 Bg5': 'Be7 Nbd7 h6',
  'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7': 'e3 Nf3',
  'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3': 'O-O h6',
  'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O': 'Nf3 Rc1',
  'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3': 'Nbd7 h6 Ne4',
  'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7': 'Rc1 Qc2',
  'd4 d5 e4': 'dxe4 c6 e6',
  'd4 d5 e4 dxe4': 'Nc3',
  'd4 d5 e4 dxe4 Nc3': 'Nf6 e5',
  'd4 d5 e4 dxe4 Nc3 Nf6': 'f3 Bg5',
  'd4 d5 e4 dxe4 Nc3 Nf6 f3': 'exf3 e3 Bf5',
  'd4 d6': 'c4 e4 Nf3',
  'd4 e5': 'dxe5',
  'd4 e5 dxe5': 'Nc6 d6',
  'd4 e5 dxe5 Nc6': 'Nf3',
  'd4 e5 dxe5 Nc6 Nf3': 'Qe7',
  'd4 e5 dxe5 Nc6 Nf3 Qe7': 'Nc3 Qd5 Bg5',
  'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4': 'Qb4',
  'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4': 'Bd2 Nc3',
  'd4 e6': 'e4 c4 Nf3',
  'd4 f5': 'g3 c4 Bg5',
  'e3': 'e5 d5',
  'e3 e5': 'd3 c4 d4',
  'e3 e5 d3': 'd5 Nc6',
  'e3 e5 d3 d5': 'Ne2 d4',
  'e3 e5 d3 d5 Ne2': 'Nc6 Nf6',
  'e3 e5 d3 d5 Ne2 Nc6': 'Nd2 g3',
  'e3 e5 d3 d5 Ne2 Nc6 Nd2': 'Nf6 Bc5',
  'e3 e5 d3 d5 Ne2 Nc6 Nd2 Nf6': 'Ng3 c3',
  'e3 e5 d3 d5 Ne2 Nc6 Nd2 Nf6 Ng3': 'Bc5 Be7 h5',
  'e4': 'e5 c5 e6',
  'e4 Nc6': 'd4 Nf3',
  'e4 Nf6': 'e5 Nc3',
  'e4 Nf6 e5': 'Nd5',
  'e4 Nf6 e5 Nd5': 'd4 c4 Nc3',
  'e4 Nf6 e5 Nd5 c4': 'Nb6',
  'e4 Nf6 e5 Nd5 c4 Nb6': 'd4 c5',
  'e4 Nf6 e5 Nd5 c4 Nb6 d4': 'd6',
  'e4 Nf6 e5 Nd5 d4': 'd6',
  'e4 Nf6 e5 Nd5 d4 d6': 'Nf3 c4 exd6',
  'e4 b6': 'd4 Nc3',
  'e4 c5': 'Nf3 Nc3 c3',
  'e4 c5 Bc4': 'e6 Nc6',
  'e4 c5 Nc3': 'Nc6 d6 e6',
  'e4 c5 Nc3 Nc6': 'g3 f4 Nf3',
  'e4 c5 Nc3 Nc6 g3': 'g6 e6',
  'e4 c5 Nc3 d6': 'f4 g3 Nf3',
  'e4 c5 Nc3 d6 f4': 'g6 e6',
  'e4 c5 Nf3': 'd6 Nc6 e6',
  'e4 c5 Nf3 Nc6': 'd4 Bb5',
  'e4 c5 Nf3 Nc6 Bb5': 'g6 e6 d6',
  'e4 c5 Nf3 Nc6 d4': 'cxd4',
  'e4 c5 Nf3 Nc6 d4 cxd4': 'Nxd4',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4': 'Nf6 g6 e5',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6': 'Nc3',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3': 'e5 e6 d6',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5': 'Ndb5',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e6': 'Ndb5 Nxc6',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5': 'Nb5 Nf3',
  'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6': 'c4 Nc3',
  'e4 c5 Nf3 a6': 'c3 c4 Nc3',
  'e4 c5 Nf3 d6': 'd4 Bb5',
  'e4 c5 Nf3 d6 Bb5': 'Bd7 Nd7',
  'e4 c5 Nf3 d6 d4': 'cxd4 Nf6',
  'e4 c5 Nf3 d6 d4 cxd4': 'Nxd4',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4': 'Nf6',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6': 'Nc3',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3': 'a6 g6 Nc6',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6': 'Bg5 Bc4 Be2',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6': 'Be3 Bg5 Be2',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6': 'g4 Be2 f4',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6': 'Be3 f3',
  'e4 c5 Nf3 e6': 'd4 c3 d3',
  'e4 c5 Nf3 e6 d4': 'cxd4',
  'e4 c5 Nf3 e6 d4 cxd4': 'Nxd4',
  'e4 c5 Nf3 e6 d4 cxd4 Nxd4': 'Nc6 a6 Nf6',
  'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6': 'Nc3 Nb5',
  'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3': 'Qc7 a6',
  'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7': 'Be3 Be2 Ndb5',
  'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6': 'Bd3 Nc3 c4',
  'e4 c5 Nf3 g6': 'd4 c3',
  'e4 c5 c3': 'd5 Nf6',
  'e4 c5 d4': 'cxd4',
  'e4 c5 d4 cxd4': 'c3 Qxd4',
  'e4 c5 d4 cxd4 c3': 'dxc3 Nf6 d3',
  'e4 c5 f4': 'd5 Nc6 g6',
  'e4 c6': 'd4 Nc3 Nf3',
  'e4 c6 Bc4': 'd5',
  'e4 c6 d4': 'd5',
  'e4 c6 d4 d5': 'Nc3 e5 exd5',
  'e4 c6 d4 d5 Nc3': 'dxe4',
  'e4 c6 d4 d5 Nc3 dxe4': 'Nxe4',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4': 'Bf5 Nf6 Nd7',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5': 'Ng3 Nc5',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3': 'Bg6',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6': 'h4 Nf3',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4': 'h6 h5',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6': 'Nxf6 Ng3 Ng5',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5': 'e6 Bg4 Bf5',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6': 'Nxf7',
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': 'Kxf7',
  'e4 c6 d4 d5 Nd2': 'dxe4 g6',
  'e4 c6 d4 d5 Nd2 dxe4': 'Nxe4',
  'e4 c6 d4 d5 Nd2 dxe4 Nxe4': 'Bf5 Nf6 Nd7',
  'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6': 'Nxf6 Ng5',
  'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5': 'e6 Bg4',
  'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5 h6': 'Nxf7',
  'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': 'Kxf7',
  'e4 c6 d4 d5 e5': 'Bf5 c5',
  'e4 c6 d4 d5 e5 Bf5': 'Nf3 Nc3 h4',
  'e4 c6 d4 d5 exd5': 'cxd5',
  'e4 c6 d4 d5 exd5 cxd5': 'c4 Bd3',
  'e4 c6 d4 d5 exd5 cxd5 c4': 'Nf6 Nc6',
  'e4 d5': 'exd5',
  'e4 d5 Nf3': 'dxe4',
  'e4 d5 Nf3 dxe4': 'Ng5',
  'e4 d5 Nf3 dxe4 Ng5': 'Nf6 Bf5 e5',
  'e4 d5 Nf3 dxe4 Ng5 Nf6': 'd3 Nc3 Bc4',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3': 'Bg4 e5 e3',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3': 'Bxd3',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3': 'Nc6 e6',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6': 'Nxf7',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7': 'Kxf7',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7': 'Bg6',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6': 'Kxg6',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6 Kxg6': 'Qxd8',
  'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6 Kxg6 Qxd8': '',
  'e4 d5 exd5': 'Qxd5 Nf6',
  'e4 d5 exd5 Nf6': 'd4 c4 Bb5',
  'e4 d5 exd5 Nf6 c4': 'c6 e6',
  'e4 d5 exd5 Qxd5': 'Nc3',
  'e4 d5 exd5 Qxd5 Nc3': 'Qa5 Qd6 Qd8',
  'e4 d5 exd5 Qxd5 Nc3 Qa5': 'd4 Nf3',
  'e4 d5 exd5 Qxd5 Nc3 Qa5 d4': 'Nf6 c6',
  'e4 d6': 'd4',
  'e4 d6 d4': 'Nf6 g6',
  'e4 d6 d4 Nf6': 'Nc3 Bd3',
  'e4 d6 d4 Nf6 Nc3': 'g6 e5',
  'e4 d6 d4 Nf6 Nc3 g6': 'Be3 f4 Nf3',
  'e4 d6 d4 Nf6 Nc3 g6 Be3': 'c6 Bg7 a6',
  'e4 d6 d4 Nf6 Nc3 g6 f4': 'Bg7',
  'e4 e5': 'Nf3 Nc3 Bc4',
  'e4 e5 Bb5': 'c6 Nf6',
  'e4 e5 Bc4': 'Nf6 Nc6',
  'e4 e5 Bc4 Nc6': 'Qh5 Nf3 d3',
  'e4 e5 Bc4 Nc6 Qh5': 'g6 Qe7',
  'e4 e5 Bc4 Nc6 Qh5 Nf6': 'Qxf7',
  'e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7': '',
  'e4 e5 Ke2': 'Nf6 d5',
  'e4 e5 Ke2 Ke7': 'Nf3 d4',
  'e4 e5 Nc3': 'Nf6 Nc6',
  'e4 e5 Nc3 Nc6': 'Bc4 f4 g3',
  'e4 e5 Nc3 Nc6 Bc4': 'Nf6 Bc5',
  'e4 e5 Nc3 Nf6': 'Bc4 f4 g3',
  'e4 e5 Nc3 Nf6 Bc4': 'Nxe4 Nc6',
  'e4 e5 Nc3 Nf6 Bc4 Nxe4': 'Qh5 Nxe4',
  'e4 e5 Nc3 Nf6 f4': 'd5',
  'e4 e5 Nf3': 'Nc6 Nf6 d6',
  'e4 e5 Nf3 Nc6': 'Bb5 Bc4 d4',
  'e4 e5 Nf3 Nc6 Bb5': 'a6 Nf6',
  'e4 e5 Nf3 Nc6 Bb5 Nd4': 'Nxd4',
  'e4 e5 Nf3 Nc6 Bb5 Nf6': 'O-O d3',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O': 'Nxe4 Be7 Bc5',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4': 'd4 Re1',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4': 'Nd6 Be7',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6': 'Bxc6',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6': 'dxc6',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6': 'dxe5',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5': 'Nf5',
  'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5': 'Qxd8',
  'e4 e5 Nf3 Nc6 Bb5 a6': 'Ba4 Bxc6',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4': 'Nf6 d6 b5',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6': 'O-O d3',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O': 'Be7 Nxe4 b5',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7': 'Re1',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1': 'b5 d6',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5': 'Bb3',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3': 'd6 O-O Na5',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O': 'c3 h3 a4',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3': 'd5 d6',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5': 'exd5 d4',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6': 'c3 h3',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3': 'O-O Na5',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O': 'h3 d4',
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3': 'Na5 Nb8 Bb7',
  'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6': 'dxc6',
  'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6': 'O-O Nc3',
  'e4 e5 Nf3 Nc6 Bb5 f5': 'Nc3 d3',
  'e4 e5 Nf3 Nc6 Bc4': 'Bc5 Nf6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5': 'c3 b4 d3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7': 'Kxf7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4': 'Bxb4 Bb6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4': 'c3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3': 'Ba5 Be7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5': 'd4',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4': 'exd4 d6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': 'Nf6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': 'd4 d3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': 'd6 a6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6': 'O-O Bb3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O': 'O-O a6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O': 'Re1 h3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4': 'exd4',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4': 'cxd4 e5',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4': 'Bb4',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4': 'Nc3 Bd2',
  'e4 e5 Nf3 Nc6 Bc4 Be7': 'd4 O-O',
  'e4 e5 Nf3 Nc6 Bc4 Nd4': 'Nxd4 c3 O-O',
  'e4 e5 Nf3 Nc6 Bc4 Nf6': 'Ng5 d3 d4',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5': 'd5',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5': 'Bxf7 Nxf7',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': 'exd5',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': 'Na5 Nxd5',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5': 'd4 Nxf7',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7': 'Kxf7',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 d3': 'Bc5 Be7 h6',
  'e4 e5 Nf3 Nc6 Bc4 f5': 'd4 d3',
  'e4 e5 Nf3 Nc6 Nc3': 'Nf6 Bc5 g6',
  'e4 e5 Nf3 Nc6 Nc3 Nf6': 'Bb5 d4 Bc4',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5': 'Bb4 Nd4',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4': 'O-O Nd5',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O': 'O-O Bxc3',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O': 'd3',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3': 'd6 Bxc3',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6': 'Bg5 Ne2',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5': 'Bxc3 Ne7',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3': 'bxc3',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3': 'Qe7',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7': 'Re1 d4',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5': 'Nxe5',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5': 'd4',
  'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4': 'Ng6 Nc6',
  'e4 e5 Nf3 Nc6 c3': 'd5 Nf6',
  'e4 e5 Nf3 Nc6 d4': 'exd4',
  'e4 e5 Nf3 Nc6 d4 exd4': 'Nxd4 Bc4 c3',
  'e4 e5 Nf3 Nc6 d4 exd4 Bc4': 'Nf6 Bc5',
  'e4 e5 Nf3 Nc6 d4 exd4 Nxd4': 'Nf6 Bc5 Qh4',
  'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5': 'Be3 Nxc6 Nb3',
  'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6': 'Nxc6 Nc3',
  'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4': 'Nc3 Nb5',
  'e4 e5 Nf3 Nc6 g3': 'Bc5 Nf6 d5',
  'e4 e5 Nf3 Nf6': 'Nxe5 d4',
  'e4 e5 Nf3 Nf6 Nxe5': 'd6 Nc6',
  'e4 e5 Nf3 Nf6 Nxe5 Nc6': 'Nxc6 Nf3',
  'e4 e5 Nf3 Nf6 Nxe5 d6': 'Nf3',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3': 'Nxe4',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4': 'd4 Qe2 Nc3',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4': 'd5',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5': 'Bd3',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3': 'Be7 Nc6 Bd6',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7': 'O-O',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O': 'Nc6 O-O',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6': 'c4 Re1',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7': 'Kxf7',
  'e4 e5 Nf3 d5': 'exd5 Nxe5',
  'e4 e5 Nf3 d6': 'd4 Bc4',
  'e4 e5 Nf3 d6 d4': 'Nf6 exd4 Nd7',
  'e4 e5 Nf3 d6 d4 Nf6': 'Nc3 dxe5',
  'e4 e5 Nf3 d6 d4 Nf6 Nc3': 'Nbd7 exd4',
  'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7': 'Bc4 g3',
  'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4': 'Be7',
  'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7': 'O-O a4',
  'e4 e5 Nf3 f5': 'Nxe5 Bc4',
  'e4 e5 Qh5': 'Nc6',
  'e4 e5 d3': 'Nf6 Nc6 d5',
  'e4 e5 d4': 'exd4',
  'e4 e5 d4 exd4': 'Qxd4 c3 Nf3',
  'e4 e5 d4 exd4 Nf3': 'Nc6 Nf6',
  'e4 e5 d4 exd4 c3': 'd5 dxc3',
  'e4 e5 f4': 'exf4 Bc5 d5',
  'e4 e5 f4 Bc5': 'Nf3',
  'e4 e5 f4 exf4': 'Nf3 Bc4',
  'e4 e5 f4 exf4 Bc4': 'Nf6 d5 Qh4',
  'e4 e5 f4 exf4 Nf3': 'g5 d5 d6',
  'e4 e5 f4 exf4 Nf3 g5': 'h4 Bc4',
  'e4 e5 f4 exf4 Nf3 g5 Bc4': 'g4 Bg7',
  'e4 e5 f4 exf4 Nf3 g5 Bc4 g4': 'O-O',
  'e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O': 'gxf3 d5',
  'e4 e5 f4 exf4 Nf3 g5 h4': 'g4',
  'e4 e6': 'd4',
  'e4 e6 d4': 'd5',
  'e4 e6 d4 d5': 'Nc3 Nd2 e5',
  'e4 e6 d4 d5 Nc3': 'Bb4 Nf6 dxe4',
  'e4 e6 d4 d5 Nc3 Bb4': 'e5 exd5',
  'e4 e6 d4 d5 Nc3 Bb4 e5': 'c5',
  'e4 e6 d4 d5 Nc3 Nf6': 'Bg5 e5',
  'e4 e6 d4 d5 Nd2': 'c5 Nf6',
  'e4 e6 d4 d5 Nd2 Nf6': 'e5',
  'e4 e6 d4 d5 Nd2 Nf6 e5': 'Nfd7',
  'e4 e6 d4 d5 e5': 'c5',
  'e4 e6 d4 d5 exd5': 'exd5',
  'e4 e6 d4 d5 exd5 exd5': 'c4 Bd3 Nf3',
  'e4 e6 d4 d5 exd5 exd5 c4': 'Nf6 Bb4',
  'e4 f6': 'd4',
  'e4 g6': 'd4',
  'e4 g6 d4': 'Bg7 d6',
  'e4 g6 d4 Bg7': 'Nc3 c4 Nf3',
  'e4 g6 d4 Bg7 Nc3': 'd6 c6',
  'e4 g6 d4 Bg7 Nc3 d6': 'Be3 Nf3 f4',
  'f3': 'e5 d5',
  'f3 e5': 'Nc3 e4',
  'f3 e5 Kf2': 'd5 Bc5',
  'f3 e5 g4': 'Qh4',
  'f3 e5 g4 Qh4': '',
  'f4': 'd5 e5',
  'f4 d5': 'Nf3 e3 b3',
  'f4 d5 Nf3': 'Nf6 g6 c5',
  'f4 d5 Nf3 Nf6': 'e3 g3',
  'f4 d5 Nf3 Nf6 e3': 'g6 c5 e6',
  'f4 e5': 'fxe5 e4',
  'g3': 'd5 e5',
  'g4': 'd5 e5',
  'h3': 'e5 d5',
  'h4': 'd5 e5',
};

/* os textos de todas as aberturas, juntos para procurar por posição ou por id */
const gather = <T>(texts: Texts, pick: (t: OpeningTexts) => Record<string, T> | undefined): Record<string, T> =>
  Object.assign({}, ...Object.values(texts.openings).map(pick));
const moveTexts = { pt: gather(PT, (t) => t.moves), en: gather(EN, (t) => t.moves) };
const whys = (texts: Texts): Record<string, string> => ({
  ...gather(texts, (t) => t.replies),
  ...Object.fromEntries(Object.entries(texts.openings).flatMap(([id, t]) => (t.why ? [[id, t.why]] : []))),
});
const replyTexts = { pt: whys(PT), en: whys(EN) };

export const NOTES: ReadonlyMap<string, Note> = new Map(Object.entries(REPLIES).map(([key, replies]) =>
  [key, { why: both(moveTexts.pt[key][0], moveTexts.en[key][0]), replies: words(replies), counter: both(moveTexts.pt[key][1], moveTexts.en[key][1]) }]));

export const REPLY_WHY: ReadonlyMap<string, Text> = new Map(Object.keys(replyTexts.pt).map((id) => [id, both(replyTexts.pt[id], replyTexts.en[id])]));

type Moves = Pick<Step, 'path' | 'aim' | 'reset'>;
const step = (path = '', aim = '', reset = false): Moves => ({ path: words(path), aim: words(aim), reset });
const plan = (id: string, side: Plan['side'], steps: Moves[]): Plan => ({
  side,
  steps: steps.map((s, i) => ({ ...s, title: both(PT.openings[id].plan![i][0], EN.openings[id].plan![i][0]), text: both(PT.openings[id].plan![i][1], EN.openings[id].plan![i][1]) })),
});

const ALIEN = plan('caro-kann-alien-gambit', 'w', [
  step('e8f7 f1c4', 'c4f7'),
  step('e7e6 g1f3', 'f3e5'),
  step('e1g1 d1e2', 'e2e6'),
  step('f3e5', 'e5g6'),
]);

const ICBM = plan('intercontinental-ballistic-missile-opening', 'w', [
  step('', 'd8c7 d8c8'),
  step('d8d3', 'd3g6'),
  step('b1c3 c1f4', 'f4c7'),
  step('e1c1', ''),
]);

const TENNISON = plan('tennison-gambit', 'w', [
  step('d5e4 f3g5', 'g5e4 g5f7'),
  step('g8f6 d2d3', 'd3e4'),
  step('e4d3 f1d3', 'd3h7 g5f7'),
]);

const FRENCH_ADVANCE = plan('french-defense-advance-variation', 'w', [
  step('c7c5 c2c3', 'c3d4'),
  step('b8c6 g1f3', 'f3d4 f3e5'),
  step('f1d3', 'd3h7'),
]);

const CARO_ADVANCE = plan('caro-kann-advance-variation', 'b', [
  step('g1f3 e7e6', 'f5c2'),
  step('f1e2 c6c5', 'c5d4'),
  step('e1g1 b8c6', 'c6d4'),
]);

const SCOTCH_GAMBIT = plan('scotch-gambit', 'w', [
  step('f8c5 c2c3', 'c3d4 c4f7'),
  step('g8f6 e4e5', 'e5f6'),
  step('d7d5 c4b5', 'b5c6'),
  step('f6e4 c3d4', 'd4c5'),
]);

const STAFFORD = plan('stafford-gambit', 'b', [
  step('e5c6 d7c6', ''),
  step('d2d3 f8c5', 'c5f2'),
  step('c1g5 f6e4', 'c5f2'),
  step('g5d8 c5f2', 'f2e1'),
  step('e1e2 c8g4', 'g4e2'),
]);

const ITALIAN = plan('italian-game', 'w', [
  step('', 'c4f7'),
  step('f3g5', 'g5f7 c4f7'),
  step('c2c3 d1b3', 'b3f7 c4f7', true),
  step('d2d3 b1d2 d2f1 f1g3 g3f5', 'f5g7', true),
  step('e1g1 c2c3 d2d4', 'd4e5', true),
]);

const EVANS = plan('evans-gambit', 'w', [
  step('c5b4', ''),
  step('c2c3 b4a5 d2d4', 'd4e5 c4f7'),
  step('d1b3', 'b3f7 c4f7'),
  step('c1a3', 'a3f8'),
]);

const FRIED_LIVER = plan('two-knights-knight-attack-ng5', 'w', [
  step('', 'g5f7 c4d5'),
  step('g5f7', 'f7d8 f7h8'),
  step('e8f7 d1f3', 'f3f7 f3d5 c4d5'),
  step('f7e6 b1c3', 'c3d5 c4d5'),
]);

const RUY_LOPEZ = plan('ruy-lopez-spanish-opening', 'w', [
  step('', 'b5c6 f3e5'),
  step('e1g1 f1e1', 'e1e4'),
  step('b5a4 a4b3 c2c3 b3c2', 'c2e4'),
  step('d2d4', 'd4e5'),
  step('b1d2 d2f1 f1g3 g3f5', 'f5g7'),
]);

const SCOTCH = plan('scotch-opening', 'w', [
  step('e5d4 f3d4', 'd4c6'),
  step('b1c3 c1e3', 'c3e4 e3d4'),
  step('d1d2 e1c1', 'd2d4'),
]);

const FOUR_KNIGHTS = plan('four-knights-game', 'w', [
  step('f1b5', 'b5c6'),
  step('e1g1 d2d3', 'd3e4'),
  step('c1g5', 'g5f6'),
  step('c3d5', 'd5f6'),
]);

const PETROV = plan('petrovs-russian-defense', 'b', [
  step('', 'f6e4'),
  step('f3e5 d7d6 e5f3 f6e4', 'e4f2'),
  step('d6d5 f8d6', 'd6h2'),
  step('e8g8 f8e8', 'e8e1'),
]);

const PHILIDOR = plan('philidor-defense', 'b', [
  step('', 'd6e5'),
  step('d2d4 b8d7 g8f6', 'd7e5 f6e4'),
  step('f8e7 e8g8', ''),
  step('c7c6', 'c6d5 c6b5'),
]);

const KINGS_GAMBIT = plan('kings-gambit', 'w', [
  step('e5f4', 'f4g3'),
  step('g1f3 d2d4', 'f3h4'),
  step('c1f4 f1c4 e1g1', 'c4f7 f1f7'),
]);

const VIENNA = plan('vienna-game', 'w', [
  step('', 'c3e4'),
  step('f2f4', 'f4e5'),
  step('f1c4 g1f3', 'c4f7 f3e5'),
]);

const DANISH = plan('danish-gambit', 'w', [
  step('d4c3', ''),
  step('f1c4', 'c4f7'),
  step('c3b2 c1b2', 'b2g7'),
  step('g1f3 d1b3', 'b3f7 c4f7'),
]);

const SICILIAN = plan('sicilian-defense', 'b', [
  step('', 'c5d4'),
  step('d2d4 c5d4 d7d6 c8d7 b8c6 a8c8', 'c8c2'),
  step('c6e5 e5c4', 'c4b2 c8c4'),
  step('b1c3 a7a6 b7b5 b5b4', 'b4c3'),
  step('g8f6', 'f6e4', true),
]);

const NAJDORF = plan('sicilian-najdorf', 'b', [
  step('', 'a6b5'),
  step('e7e5', 'e5d4'),
  step('b7b5 b5b4', 'b4c3'),
  step('c8e6 b8d7 a8c8', 'c8c3'),
]);

const DRAGON = plan('sicilian-dragon', 'b', [
  step('f8g7', 'g7d4'),
  step('e8g8 b8c6', 'c6d4 g7d4'),
  step('c8d7 a8c8', 'c8c3'),
  step('c6e5 e5c4', 'c8c4'),
]);

const ALAPIN = plan('sicilian-alapin', 'w', [
  step('d2d4', 'd4c5'),
  step('c5d4 c3d4', ''),
  step('b1c3 g1f3 f1d3', 'd3h7'),
]);

const SMITH_MORRA = plan('smith-morra-gambit', 'w', [
  step('d4c3 b1c3', ''),
  step('g1f3 f1c4', 'c4f7'),
  step('e1g1 d1e2 f1d1', 'd1d7'),
  step('e4e5', 'e5d6'),
]);

const FRENCH = plan('french-defense-main-line', 'b', [
  step('', 'd5e4'),
  step('e4e5 c7c5', 'c5d4'),
  step('b8c6 d8b6', 'c6d4 b6d4 b6b2'),
  step('g8e7 e7f5', 'f5d4'),
  step('b7b6 c8a6', 'a6f1', true),
]);

const CARO_KANN = plan('caro-kann-defense-main-line', 'b', [
  step('', 'd5e4 c6d5'),
  step('e4e5 c8f5', 'f5c2'),
  step('e7e6 c6c5', 'c5d4'),
  step('b8c6', 'c6d4'),
]);

const SCANDINAVIAN = plan('scandinavian-defense', 'b', [
  step('e4d5 d8d5', 'd5d2'),
  step('b1c3 d5a5', 'a5c3'),
  step('c7c6 c8f5', 'f5c2'),
]);

const ALEKHINE = plan('alekhines-defense', 'b', [
  step('', 'f6e4'),
  step('e4e5 f6d5', ''),
  step('d2d4 d7d6', 'd6e5'),
  step('g1f3 c8g4 b8c6', 'g4f3 c6e5'),
]);

const PIRC = plan('pirc-defense', 'b', [
  step('d2d4 g8f6', 'f6e4'),
  step('g7g6 f8g7', 'g7d4'),
  step('e8g8 e7e5', 'e5d4 g7e5'),
]);

const MODERN = plan('modern-defense', 'b', [
  step('d2d4 f8g7', 'g7d4'),
  step('d7d6 b8c6', 'c6d4 g7d4'),
  step('e7e5', 'e5d4'),
]);

const QUEENS_GAMBIT = plan('queens-gambit', 'w', [
  step('', 'c4d5'),
  step('b1c3', 'c3d5 c4d5'),
  step('g8f6 c1g5', 'g5f6 f6d5'),
  step('e7e6 c4d5 e6d5 a1c1', 'c1c7'),
  step('c7c6 b2b4 b4b5', 'b5c6'),
]);

const QGA = plan('queens-gambit-accepted', 'w', [
  step('e2e3 f1c4', 'c4f7'),
  step('g1f3 e1g1', ''),
  step('e3e4', 'e4d5'),
  step('e2e3 b7b5 a2a4 c7c6 a4b5 c6b5 d1f3', 'f3a8', true),
]);

const SLAV = plan('slav-defense', 'b', [
  step('', 'c6d5'),
  step('g8f6 c8f5', 'f5b1'),
  step('d5c4 b7b5', 'b5c4 c6b5'),
  step('b1c3 e7e6 f8b4', 'b4c3'),
]);

const LONDON = plan('london-system', 'w', [
  step('', 'f4c7'),
  step('e2e3 c2c3', 'e3d4 c3d4'),
  step('g1f3 f3e5', 'e5f7 f4e5 d4e5'),
  step('f1d3', 'd3h7'),
  step('b1d2 d1f3', 'd2f3'),
]);

const BLACKMAR = plan('blackmar-diemer-gambit', 'w', [
  step('d5e4 b1c3', 'c3e4'),
  step('g8f6 f2f3', 'f3e4 c3e4'),
  step('e4f3 g1f3 f1c4', 'c4f7'),
  step('e1g1 f3e5', 'e5f7 c4f7'),
]);

const TROMPOWSKY = plan('trompowsky-attack', 'w', [
  step('', 'g5f6'),
  step('e7e6 e2e4', 'e4d5'),
  step('b1c3 d1d2 e1c1', ''),
]);

const GRUNFELD = plan('grunfeld-defense', 'b', [
  step('', 'd5c4'),
  step('c4d5 f6d5 e2e4 d5c3 b2c3', ''),
  step('f8g7 c7c5', 'g7d4 c5d4'),
  step('g1f3 b8c6 c8g4', 'c6d4 g4f3'),
]);

const KINGS_INDIAN = plan('kings-indian-classical-variation', 'b', [
  step('', 'e5d4 g7d4'),
  step('d4d5 f6d7 f7f5', 'f5e4'),
  step('f5f4 g6g5', 'g5h4'),
  step('d7f6 g5g4', 'g4f3 f6g4'),
]);

const BUDAPEST = plan('budapest-gambit', 'b', [
  step('d4e5 f6g4', 'g4e5'),
  step('g1f3 b8c6 f8c5', 'c6e5 g4e5 c5f2'),
  step('d4e5 f6g4 c1f4 b8c6 g1f3 f8b4 b1d2 d8e7 a2a3 g4e5 a3b4 e5d3', 'd3e1', true),
]);

const CATALAN = plan('catalan-opening', 'w', [
  step('f1g2', 'g2d5'),
  step('d7d5 g1f3 e1g1', ''),
  step('d5c4 d1a4', 'a4c4'),
  step('f3e5', 'g2b7'),
]);

const BENONI = plan('benoni-defense', 'b', [
  step('e7e6 b1c3 e6d5 c4d5', ''),
  step('d7d6 g7g6 f8g7', 'g7c3'),
  step('e8g8 f8e8', 'e8e4'),
  step('a7a6 b7b5', 'b5c4'),
]);

const BENKO = plan('benko-gambit', 'b', [
  step('c4b5 a7a6 b5a6 c8a6', ''),
  step('g7g6 f8g7', 'g7b2'),
  step('d7d6 b8d7 d8b6', 'b6b2'),
  step('e8g8 f8b8', 'b8b2 a8a2'),
]);

const NIMZO = plan('nimzo-indian-defense', 'b', [
  step('', 'b4c3'),
  step('b4c3 b2c3', ''),
  step('b7b6 c8a6', 'a6c4'),
  step('b8c6 c6a5', 'a5c4 a6c4'),
]);

const DUTCH = plan('dutch-defense', 'b', [
  step('', 'f5e4'),
  step('g8f6 e7e6 f8e7 e8g8', ''),
  step('d7d5 f6e4', 'e4c3'),
  step('d8e8 e8h5', 'h5h2'),
]);

const ENGLISH = plan('english-opening', 'w', [
  step('', 'c4d5'),
  step('b1c3 g2g3 f1g2', 'c3d5 g2d5 c4d5'),
  step('a1b1 b2b4 b4b5', 'g2b7'),
]);

const RETI = plan('reti-reversed-queens-gambit', 'w', [
  step('', 'c4d5'),
  step('g2g3 f1g2', 'g2d5'),
  step('e1g1 b2b3 c1b2', 'b2g7'),
]);

const LARSEN = plan('larsens-opening', 'w', [
  step('c1b2 e7e5 b8c6', 'b2e5'),
  step('e2e3 f1b5', 'b5c6'),
  step('g1f3', 'f3e5 b2e5'),
]);

const BIRD = plan('birds-opening', 'w', [
  step('g1f3 e2e3', 'f3e5'),
  step('b2b3 c1b2', 'b2g7'),
  step('f1d3 e1g1 f3e5', 'd3h7'),
  step('d1h5', 'h5h7 d3h7'),
]);

export const PLANS: Readonly<Record<string, Plan>> = {
  'caro-kann-alien-gambit': ALIEN,
  'intercontinental-ballistic-missile-opening': ICBM,
  'tennison-gambit': TENNISON,
  'french-defense-advance-variation': FRENCH_ADVANCE,
  'caro-kann-advance-variation': CARO_ADVANCE,
  'scotch-gambit': SCOTCH_GAMBIT,
  'stafford-gambit': STAFFORD,
  'caro-kann-alien-gambit-nd2-variation': ALIEN,
  'kings-pawn-opening': plan('kings-pawn-opening', 'w', [
    step('', 'd1h5 f1c4'),
    step('d2d4', 'd4e5 d4c5'),
  ]),
  'open-game': plan('open-game', 'b', [
    step('', 'd8h4 f8c5'),
    step('b8c6 f8c5', 'c6d4 c5f2'),
  ]),
  'kings-knight-opening': plan('kings-knight-opening', 'w', [
    step('', 'f3e5 f3d4'),
    step('b1c3', 'c3d5 c3e4'),
  ]),
  'kings-knight-normal-variation': plan('kings-knight-normal-variation', 'b', [
    step('g8f6', 'f6e4'),
    step('f8c5 e8g8', 'c5f2'),
  ]),
  'giuoco-piano': plan('giuoco-piano', 'b', [
    step('g8f6', 'f6e4'),
    step('d7d6 e8g8', 'd6e5'),
  ]),
  'two-knights-defense': plan('two-knights-defense', 'b', [
    step('d7d5', 'd5c4 d5e4'),
    step('f8e7 e8g8', 'e7g5'),
  ]),
  'italian-giuoco-pianissimo': plan('italian-giuoco-pianissimo', 'w', [
    step('c2c3', 'c3d4'),
    step('e1g1 f1e1 b1d2 d2f1 f1g3', 'g3f5'),
  ]),
  'two-knights-fried-liver-attack': plan('two-knights-fried-liver-attack', 'w', [
    step('d1f3', 'f3f7 f3d5'),
    step('b1c3', 'c3d5 c4d5'),
  ]),
  'two-knights-traxler-counterattack': plan('two-knights-traxler-counterattack', 'b', [
    step('c5f2', 'f2e1'),
    step('f6e4', 'e4g5 e4f2'),
  ]),
  'blackburne-shilling-gambit': plan('blackburne-shilling-gambit', 'b', [
    step('d8g5', 'g5g2 g5e5'),
    step('g5g2', 'g2h1'),
  ]),
  'hungarian-defense': plan('hungarian-defense', 'b', [
    step('g8f6', 'f6e4'),
    step('e8g8 d7d6', 'd6e5'),
  ]),
  'ruy-lopez-morphy-defense': plan('ruy-lopez-morphy-defense', 'b', [
    step('b5a4 b7b5', 'b5a4'),
    step('g8f6 f8e7 e8g8', 'f6e4'),
  ]),
  'ruy-lopez-exchange-variation': plan('ruy-lopez-exchange-variation', 'b', [
    step('f8d6', 'd6h2'),
    step('f7f6', 'f6e5'),
  ]),
  'ruy-lopez-marshall-attack': plan('ruy-lopez-marshall-attack', 'b', [
    step('e4d5 f6d5', 'd5c3'),
    step('f3e5 c6e5 e1e5 c7c6 e7d6 d8h4', 'h4h2'),
  ]),
  'ruy-lopez-closed-variation': plan('ruy-lopez-closed-variation', 'w', [
    step('b3c2', 'c2e4'),
    step('d2d4 b1d2 d2f1 f1g3', 'g3f5'),
  ]),
  'scotch-game': plan('scotch-game', 'w', [
    step('b1c3', 'c3d5'),
    step('c1e3 d1d2 e1c1', 'd2d6'),
  ]),
  'three-knights-opening': plan('three-knights-opening', 'w', [
    step('f1b5', 'b5c6'),
    step('d2d4', 'd4e5 d4c5'),
  ]),
  'ponziani-opening': plan('ponziani-opening', 'w', [
    step('d2d4', 'd4e5 d4c5'),
    step('d1a4', 'a4c6'),
  ]),
  'cochrane-gambit': plan('cochrane-gambit', 'w', [
    step('d2d4', 'd4e5 d4c5'),
    step('b1c3 f1c4', 'c4f7'),
  ]),
  'halloween-gambit': plan('halloween-gambit', 'w', [
    step('d4d5', 'd5c6 d5e6'),
    step('f2f4', 'f4e5'),
  ]),
  'latvian-gambit': plan('latvian-gambit', 'b', [
    step('b8c6 g8f6', 'f6e4'),
    step('f3e5 d8f6', 'f6e5', true),
  ]),
  'elephant-gambit': plan('elephant-gambit', 'b', [
    step('f8d6', 'd6e5'),
    step('g8f6', 'f6d5'),
  ]),
  'kings-gambit-accepted': plan('kings-gambit-accepted', 'w', [
    step('d2d4 c1f4', 'f4c7'),
  ]),
  'kings-gambit-kieseritzky-gambit': plan('kings-gambit-kieseritzky-gambit', 'w', [
    step('f3e5', 'e5f7 e5g4'),
    step('d2d4 c1f4', 'f4e5'),
  ]),
  'bishops-opening': plan('bishops-opening', 'w', [
    step('d2d3', 'd3e4'),
    step('d1f3', 'f3f7'),
  ]),
  'wayward-queen-attack': plan('wayward-queen-attack', 'w', [
    step('', 'h5e5 h5f7'),
    step('f1c4', 'c4f7 h5f7'),
  ]),
  'center-game': plan('center-game', 'b', [
    step('b8c6', 'c6d4'),
    step('g8f6 f8e7 e8g8', 'f6e4'),
  ]),
  'sicilian-2-nf3': plan('sicilian-2-nf3', 'w', [
    step('', 'f3d4'),
    step('b1c3', 'c3d5 c3e4'),
  ]),
  'sicilian-rossolimo-attack': plan('sicilian-rossolimo-attack', 'w', [
    step('e1g1 f1e1', 'e1e4'),
    step('c2c3', 'c3d4'),
  ]),
  'sicilian-accelerated-dragon': plan('sicilian-accelerated-dragon', 'b', [
    step('f8g7', 'g7d4'),
    step('g8f6 e8g8 d7d5', 'd5e4'),
  ]),
  'sicilian-sveshnikov': plan('sicilian-sveshnikov', 'b', [
    step('d7d6', 'd6e5'),
    step('a7a6 b7b5', 'b5c4'),
  ]),
  'sicilian-scheveningen': plan('sicilian-scheveningen', 'b', [
    step('f8e7 e8g8', 'e7g5'),
    step('a7a6 d8c7 b7b5', 'b5c4'),
  ]),
  'sicilian-taimanov': plan('sicilian-taimanov', 'b', [
    step('a7a6 b7b5 c8b7', 'b7e4'),
  ]),
  'sicilian-kan': plan('sicilian-kan', 'b', [
    step('d8c7', 'c7c3'),
    step('b7b5 c8b7', 'b7e4'),
  ]),
  'closed-sicilian': plan('closed-sicilian', 'w', [
    step('d2d3 f2f4', 'f4e5'),
  ]),
  'sicilian-grand-prix-attack': plan('sicilian-grand-prix-attack', 'w', [
    step('g1f3 f1c4', 'c4f7'),
    step('f4f5', 'f5e6'),
  ]),
  'french-defense': plan('french-defense', 'b', [
    step('', 'e6d5'),
  ]),
  'french-defense-tarrasch': plan('french-defense-tarrasch', 'w', [
    step('g1f3 f1d3', 'd3h7'),
    step('c2c3', 'c3d4'),
  ]),
  'french-defense-winawer': plan('french-defense-winawer', 'b', [
    step('c7c5', 'c5d4'),
    step('g8e7 d8a5', 'a5c3'),
  ]),
  'french-defense-classical': plan('french-defense-classical', 'b', [
    step('c7c5', 'c5d4'),
    step('b8c6 f8e7', 'c6d4'),
  ]),
  'french-defense-exchange-variation': plan('french-defense-exchange-variation', 'b', [
    step('f8d6 g8e7', 'd6h2'),
    step('c8f5 b8c6', 'c6d4'),
  ]),
  'caro-kann-defense': plan('caro-kann-defense', 'b', [
    step('', 'c6d5'),
  ]),
  'caro-kann-exchange-variation': plan('caro-kann-exchange-variation', 'b', [
    step('b8c6 g8f6', 'c6d4'),
    step('c8g4 e7e6', 'g4f3'),
  ]),
  'caro-kann-panov-botvinnik-attack': plan('caro-kann-panov-botvinnik-attack', 'w', [
    step('b1c3 g1f3', 'c3d5'),
    step('f1d3 e1g1', 'd3h7'),
  ]),
  'caro-kann-classical': plan('caro-kann-classical', 'b', [
    step('b8d7', 'd7f6 d7e5'),
    step('e7e6 g8f6', 'f6e4'),
  ]),
  'modern-scandinavian-defense': plan('modern-scandinavian-defense', 'b', [
    step('f6d5', 'd5c3'),
    step('c8g4', 'g4e2'),
  ]),
  'scandinavian-defense-main-line': plan('scandinavian-defense-main-line', 'b', [
    step('c7c6 g8f6 c8f5', 'f5c2'),
    step('e7e6 f8b4', 'b4c3'),
  ]),
  'queens-pawn-opening': plan('queens-pawn-opening', 'w', [
    step('', 'd4e5 d4c5'),
    step('c1f4', 'f4c7'),
  ]),
  'queens-pawn-game': plan('queens-pawn-game', 'b', [
    step('g8f6', 'f6e4'),
    step('c7c5', 'c5d4'),
  ]),
  'queens-gambit-declined': plan('queens-gambit-declined', 'b', [
    step('g8f6 f8e7 e8g8', 'f6e4'),
    step('c7c5', 'c5d4'),
  ]),
  'semi-slav-defense': plan('semi-slav-defense', 'b', [
    step('d5c4 b7b5', 'b5c4'),
    step('c8b7 c6c5', 'b7f3 c5d4'),
  ]),
  'albin-countergambit': plan('albin-countergambit', 'b', [
    step('d4e5 d5d4', 'd4c3 d4e3'),
    step('b8c6 c8f5', 'c6e5'),
  ]),
  'indian-defense': plan('indian-defense', 'b', [
    step('e7e6 f8b4', 'b4d2'),
  ]),
  'kings-indian-defense': plan('kings-indian-defense', 'b', [
    step('f8g7 e8g8', 'g7d4'),
    step('d7d6 e7e5', 'e5d4'),
  ]),
  'queens-indian-defense': plan('queens-indian-defense', 'b', [
    step('c8b7', 'b7e4'),
    step('f8e7 e8g8 f6e4', 'e4c3'),
  ]),
  'englund-gambit': plan('englund-gambit', 'b', [
    step('b8c6 d8e7', 'e7e5 c6e5'),
  ]),
  'symmetrical-english': plan('symmetrical-english', 'b', [
    step('b8c6', 'c6d4'),
  ]),
  'english-reversed-sicilian': plan('english-reversed-sicilian', 'b', [
    step('g8f6', 'f6d5 f6e4'),
    step('d7d5', 'd5c4'),
  ]),
  'reti-opening': plan('reti-opening', 'w', [
    step('c2c4', 'c4d5'),
  ]),
  'polish-opening': plan('polish-opening', 'w', [
    step('c1b2', 'b2e5'),
    step('b4b5', 'b5c6'),
  ]),
  'benkos-opening': plan('benkos-opening', 'w', [
    step('f1g2', 'g2d5'),
    step('g1f3 e1g1', 'f3e5'),
  ]),
  'italian-game': ITALIAN,
  'evans-gambit': EVANS,
  'two-knights-knight-attack-ng5': FRIED_LIVER,
  'ruy-lopez-spanish-opening': RUY_LOPEZ,
  'scotch-opening': SCOTCH,
  'four-knights-game': FOUR_KNIGHTS,
  'petrovs-russian-defense': PETROV,
  'philidor-defense': PHILIDOR,
  'kings-gambit': KINGS_GAMBIT,
  'vienna-game': VIENNA,
  'danish-gambit': DANISH,
  'sicilian-defense': SICILIAN,
  'sicilian-najdorf': NAJDORF,
  'sicilian-dragon': DRAGON,
  'sicilian-alapin': ALAPIN,
  'smith-morra-gambit': SMITH_MORRA,
  'french-defense-main-line': FRENCH,
  'caro-kann-defense-main-line': CARO_KANN,
  'scandinavian-defense': SCANDINAVIAN,
  'alekhines-defense': ALEKHINE,
  'pirc-defense': PIRC,
  'modern-defense': MODERN,
  'queens-gambit': QUEENS_GAMBIT,
  'queens-gambit-accepted': QGA,
  'slav-defense': SLAV,
  'london-system': LONDON,
  'blackmar-diemer-gambit': BLACKMAR,
  'london-system-2': LONDON,
  'trompowsky-attack': TROMPOWSKY,
  'grunfeld-defense': GRUNFELD,
  'kings-indian-classical-variation': KINGS_INDIAN,
  'budapest-gambit': BUDAPEST,
  'catalan-opening': CATALAN,
  'benoni-defense': BENONI,
  'benko-gambit': BENKO,
  'nimzo-indian-defense': NIMZO,
  'dutch-defense': DUTCH,
  'english-opening': ENGLISH,
  'reti-reversed-queens-gambit': RETI,
  'larsens-opening': LARSEN,
  'birds-opening': BIRD,
};
