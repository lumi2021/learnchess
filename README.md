# learnchess (v2)

Reescrita do zero. A versão publicada continua na branch `ai/main`.

## Camadas

Cada uma só usa as de baixo. Os contratos estão em `src/layers/types.ts`.

```
App / Interface
Comportamento (+ Bots, só dados)   Análise   Puzzles   Treino
Conhecimento (temas táticos, planos, explicações: devolve dados, não frases)
Regras e busca + NNUE (Rust, em WASM, num Web Worker)
```

## O que já existe

| Parte | Onde |
|---|---|
| Regras em bitboards, FEN, SAN, estado do jogo | `engine/src/position.rs`, `bitboard.rs` |
| Alpha-beta, transposition table, várias linhas | `engine/src/search.rs`, `tt.rs` |
| NNUE incremental, camada de saída por bot | `engine/src/nnue.rs` |
| Worker, cache de pesos, análise salva | `src/engine/` |
| Conhecimento: temas táticos, planos, peças soltas | `engine/src/knowledge.rs`, `src/layers/knowledge.ts` |
| Comportamento: escolha de lance pelos traços, avisos ao jogador | `src/layers/behaviour.ts`, `play.ts` |
| Bots: descritor, falas, livro | `src/bots/` (um por pasta) |
| Retratos (spritesheet por bot, provisórios) | `public/portraits/` |
| Interface: jogar contra os bots (`#/` e `#/play/<bot>`) | `src/app/` |
| Treino da rede e das camadas | `engine/src/bin/` |
| Bancada para testar a engine | `bench.html`, `src/bench.ts` |

Faltam: análise, puzzles, treino, o bot personalizado, relógio e os temas desvio, sobrecarga e lance
intermediário.

## Bots desativados

Nenhum bot é carregado até o id dele entrar em `ENABLED`, em `src/bots/index.ts`. Os retratos são um
placeholder (`public/portraits/placeholder.png`, 4 colunas × 3 linhas de 200px).

## Publicando

Push na `ai/v2` só compila e testa. O GitHub Pages só recebe tags de versão:
`git tag v2.0.0 && git push origin v2.0.0`.

## Rodando

```sh
rustup target add wasm32-unknown-unknown
npm install
npm run wasm          # compila a engine
npm run dev
npm run test:engine   # testes em Rust
npm test              # testes do WASM
```

## Treinando a rede

Precisa do Stockfish para rotular as posições.

```sh
cd engine
cargo run --release --bin datagen -- posicoes.txt 30 4          # arquivo, minutos, threads
cargo run --release --bin train -- base ../public/weights/base.nnue posicoes.txt
cd .. && node scripts/manifest.mjs                              # nomes com hash e manifesto
node scripts/match.mjs public/weights/base-*.nnue 40 150 2000   # mede a força
node scripts/bots-arena.mjs 10                                  # bots de exemplo entre si
```

### Medindo a análise

Compara a revisão de partida da nossa engine com a do Stockfish (`scripts/analise-ref.json` tem a
referência: 12 partidas, profundidade 16). Leva uns 12 minutos na profundidade 10.

```sh
npm run wasm
node scripts/analise-bench.mjs                              # rede e engine atuais
node scripts/analise-bench.mjs outra.nnue 12 outra.wasm     # outra rede, profundidade e engine
SF=12 node scripts/analise-bench.mjs                        # o próprio Stockfish: o teto das métricas
node scripts/analise-ref.mjs                                # refaz a referência
```

### Camada de estilo de um bot

```sh
node scripts/baixar-partidas.mjs GothamChess                    # no seu computador
node scripts/pgn-lances.mjs GothamChess.pgn GothamChess > lances.txt
cd engine && cargo run --release --bin style -- ../public/weights/base-*.nnue ../public/weights/bots/coach.bot ../lances.txt
cd .. && node scripts/manifest.mjs
```

Os pesos têm o hash do conteúdo no nome: o navegador só baixa o que mudou.
