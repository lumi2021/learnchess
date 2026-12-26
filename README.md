# learnchess

Xadrez para jogar e aprender: bots com personalidade, treinador, revisão, puzzles e treino de aberturas.
Interface em React + TypeScript; a engine é JavaScript (`src/engine/`).

## Como rodar
`npm install` e `npm run dev`. Para publicar: `npm run build` (gera `dist/`). Testes da engine: `npm test`.

Abrir o `index.html` direto do disco não funciona mais: use `npm run dev` ou `npm run preview`.

## Estrutura
```
index.html  package.json  tsconfig.json  vite.config.ts
src/
  main.tsx  App.tsx  chess.d.ts  load-engine.js
  app/         types store config state sound cls opening actions
               engine-client chat pace board-model game live coach coach-text review puzzle read train router  (.ts)
  components/  Board Players EvalBar Panel MovesPane CoachPane CoachCard
               ReviewPane NewGamePane OptionsPane PuzzlePane ReadPane OpeningPane BotsPane BotSpeech Avatar controls icons pieces  (.tsx)
  i18n/        index.ts  pt.ts  en.ts
  worker/      engine-worker.js  handler.js
  engine/      (os mesmos arquivos de antes)
  styles/      (os mesmos CSS de antes)
```

## Idiomas
Português e inglês, escolhidos em Opções (na primeira visita, segue o idioma do navegador).
- Os textos ficam em `src/i18n/pt.ts` (referência) e `src/i18n/en.ts`. Se faltar uma frase, `npm run typecheck` acusa.
- Na interface, use `t()`. Para textos guardados no estado (recados, resultado, momentos), use `loc(() => ...)` ao criar e `tr(...)` ao mostrar, para a troca de idioma valer na hora.
- A engine não tem texto de interface: erros de FEN/PGN são códigos, traduzidos por `errorText`.
- Nomes das aberturas: campos `name` (português) e `en` em `src/engine/book.json`.
- Novo idioma: crie o dicionário, registre em `src/i18n/index.ts` e acrescente o campo no `book.json` e em `book.js`.

## Treinador
O critério do que vale um aviso fica em `src/engine/coach.js` (limiares em `STYLES`).

## Motor de análise e Stockfish
A busca (`src/engine/search.js`) e a avaliação (`evaluate.js`) usadas nas dicas, na revisão e no bot Turbina foram medidas
contra o Stockfish 16 (os demais bots continuam com a avaliação simples, `evaluate-basic.js`, com que foram calibrados).

| Medida | antes | depois |
| --- | --- | --- |
| Mesmo lance que o Stockfish (1 s, 155 posições) | 55,5% | 61,3% (66,5% com 3,5 s) |
| Lance praticamente equivalente (perde < 2 pontos de chance de vitória) | 85,2% | 89,7% |
| Revisão: mesmo grupo (bom / imprecisão / erro), 741 lances | 83,7% | 86,2% |
| Revisão: erros que passaram despercebidos | 17 | 3 |
| Contra Stockfish limitado a 2400, 0,5 s/lance, 20 jogos | 6,5 pts | 18,5 pts |

Os pesos (`eval-weights.js`) são gerados a partir de posições avaliadas pelo Stockfish. Para repetir (com o Stockfish no
PATH ou em `STOCKFISH=/caminho`):

```
node scripts/stockfish/data.mjs 33 20          # posições avaliadas -> data-33.txt
node scripts/tune-eval.mjs data-33.txt         # reescreve src/engine/eval-weights.js
node scripts/stockfish/match.mjs ../../src sf:2400 0 1 10
```

## Bots
Cada adversário tem uma pasta em `src/bots/`: `<id>/<id>.ts` (perfil, aparência, ritmo, biografia, categoria) e as falas em
`lines.pt.ts` e `lines.en.ts`. Para **criar um bot**, siga `src/bots/_model.ts`; ele entra na aba Bots sozinho.
`hooks` permite comportamento próprio (`profile`, `pace` e `say`); os tipos estão em `src/bots/types.ts`.

**Falas.** São uma árvore: cada ramo é uma lista ou um "switch" com casos e `default`
(`fork: { royal: [...], '3+': [...], default: [...] }`). Dentro de qualquer lista cabem (`src/bots/cues.ts`):

- `inOrder(linhas)`: cada vez que é sorteado, diz a próxima linha, em ordem;
- `inARow(linhas, { msPerChar })`: diz todas em sequência; cada uma fica na tela por tamanho × `msPerChar`;
- `inARow(linhas, { lastOnMove: true })`: a última sai quando o bot joga, e ele espera as outras terminarem.
O perfil muda como o motor **enxerga** o jogo (`src/engine/bot.js`):

### Personas
Um bot pode ter outros "lados" (`personas`) com cara e falas próprias, escolhidos por uma regra (`persona`); ver
`src/bots/persona.ts`. O Goth.exe é simpático enquanto você vai bem e vira a versão corrompida quando sua chance de
vitória cai abaixo de 50% (com 3 pontos de folga, para não ficar alternando).

### Estilo (personalidades e Pandora)
Com `profile.style`, o motor joga com força total para achar o melhor lance e o estilo (`src/engine/style.js`) escolhe entre
os lances até `margin` centipeões piores. Para os bots inspirados em jogadores, repertório e pesos saem de partidas reais:

```sh
node scripts/style/openings.mjs partidas.pgn Sobrenome > src/bots/<id>/openings.ts
node scripts/style/fit.mjs partidas.pgn Sobrenome restriction,space,weakSquares
```

O `fit.mjs` também mede quantas vezes o lance do bot é o mesmo do jogador, em partidas que não entraram no ajuste.
Os PGNs não ficam no repositório.

| Característica | Efeito |
| --- | --- |
| Profundidade | meios-lances calculados (1 = não vê a resposta; 8 = motor completo) |
| Perfeição | gasta o orçamento de nós nos lances bons, ou se perde no primeiro ramo que chamou atenção |
| Precisão | ruído na nota de cada lance |
| Visão de túnel / de longe | esquece peças adversárias (principalmente distantes) e não calcula o que elas fazem |
| Ataque, gula, trocas, xeques | bônus de "gosto" sobre a nota do lance |
| Abala-se perdendo, sangue frio, final | mudam a precisão conforme a situação |
| Aberturas | repertório sorteado por média ponderada |

*Meu bot* permite ajustar tudo. Dicas, análise e treinador usam sempre o motor completo. Os ratings são relativos entre os
bots (conferidos com partidas entre vizinhos), não um Elo medido. O tempo de resposta (`src/app/pace.ts`) corre no relógio do bot.
O puzzle de leitura continua usando os níveis simples de `tasks.js`.

## Revisão
Fases em `src/engine/report.js`; precisão por fase e momentos em `src/app/report.ts`; gráficos em `src/components/ReviewCharts.tsx`.

## Puzzles
**Ler o tabuleiro** (`src/app/read.ts`): dois bots jogam (`BOT_LEVELS`), a partida para num lance aleatório e você marca
xeques, ameaças ativas e passivas, defesas, cravadas e peças sem defesa, dos dois lados. O gabarito e a pontuação
ficam em `src/engine/puzzle.js` (`reading`, `grade`, `score`).
- Ameaça ativa: captura que o lado da vez pode fazer agora ganhando material. Passiva: qualquer outra captura possível.
- Sem defesa: peça (fora o rei) que nenhuma peça da mesma cor pode recapturar.
- Pontos (0 a 1000): porcentagem de acerto (marcas erradas contam contra) vezes o fator de tempo, que só cai abaixo de 1
  depois de `20 s + 3 s por item` e não fica abaixo de 0,5.

**Encontrar o lance** (`src/app/puzzle.ts`): banco fixo em `src/app/puzzles.json`.
Para gerar mais: `node scripts/make-puzzles.mjs 10 7` (minutos e semente); aumente `GOAL` no script.

**Meus erros** (`src/app/mistake-list.ts`): erros, erros graves e chances perdidas contra o computador entram sozinhos;
em PGN e em dois jogadores, use *Salvar em Meus erros* na revisão. Vale qualquer lance que perca no máximo 5 pontos de
chance de vitória em relação ao melhor.

**Repetição espaçada** (`src/app/srs.ts`): erros, puzzles e linhas de abertura voltam depois de 1, 3, 7, 21 e 60 dias;
errar ou pedir dica faz voltar no dia seguinte. Tudo fica no `localStorage`, sem servidor.

## Treino de aberturas
Cada caminho completo do `book.json` é uma **linha**; treinar uma abertura inclui as linhas das variantes dela
(`src/app/train.ts`). *Aprender* mostra o lance com uma seta; em *Praticar*, terminar sem erro nem dica marca a
linha como dominada (guardado no navegador). Qualquer lance que leve a outra linha da mesma abertura é aceito.
Abertura nova no `book.json` aparece no treino sozinha.

## Endereços
| URL | Página |
| --- | --- |
| `/` | partida |
| `/bots` | adversários |
| `/puzzles`, `/puzzles/read`, `mate`, `capture`, `fork`, `brilliant` | puzzles |
| `/openings`, `/openings/sicilian-defense` | treino de aberturas (nome em inglês) |

Sem biblioteca de rotas: `src/app/router.ts`. `npm run dev` e `preview` já respondem `index.html` em qualquer endereço;
outros servidores estáticos precisam ser configurados para isso (fallback de SPA).

### GitHub Pages
1. Envie o projeto para o repositório, com o `package.json` na raiz, no branch `ai/main` (ou `main`).
2. Em *Settings → Pages → Build and deployment*, escolha **Source: GitHub Actions**.
3. Cada push roda `.github/workflows/deploy.yml`, que testa, compila com o caminho do repositório (`BASE_PATH`)
   e copia `index.html` para `404.html`.

O Pages não reescreve endereços: ao abrir ou recarregar `/puzzles/mate` ele entrega o `404.html`, que é o próprio app.
A página funciona, mas a resposta HTTP é 404 (buscadores e prévias de link podem ignorá-la).

## Como o estado funciona
O estado da partida (`app/state.ts`) é mutável, como a engine. Depois de alterar, chame `emit()`;
componentes que usam `useGame()` são redesenhados. O relógio tem um canal próprio (`clockStore`).
