/* Textos das aberturas em português, cada abertura com o que é dela: why (por que ela funciona como resposta),
   moves [porquê, como combater] dos lances que a formam ou continuam, e plan (passos [título, texto]). */
import type { Texts } from './lessons.ts';

const TEXTS: Texts = {
  openings: {
    'kings-pawn-opening': {
      moves: {
        'e4': [
          'Ocupa o centro, controla d5 e f5 e abre dama e bispo de uma vez.',
          'Dispute d4 e d5: ...e5, ...c5, ...e6 ou ...c6.'],
      },
      plan: [
        ['Linhas abertas', 'e4 solta a dama e o bispo de f1 num lance só. Bc4 e a dama já miram o lado do rei.'],
        ['O ideal: dois peões no centro', 'Se as pretas deixarem, d4 ao lado de e4 tira casas das peças delas.'],
      ],
    },
    'open-game': {
      moves: {
        'e4 e5': [
          'Disputa o centro de igual para igual e abre dama e bispo.',
          'Nf3 ataca e5 desenvolvendo.'],
      },
      plan: [
        ['Centro dividido', 'e5 impede d4 de graça e abre a dama e o bispo de f8.'],
        ['Vigiar d4 e mirar f2', 'O cavalo defende e5 e vigia d4; o bispo olha f2, o ponto fraco branco.'],
      ],
    },
    'kings-knight-opening': {
      moves: {
        'e4 e5 Nf3': [
          'Ataca e5, desenvolve e aproxima o roque.',
          '...Nc6 defende desenvolvendo; ...Nf6 contra-ataca e4.'],
      },
      plan: [
        ['Atacar desenvolvendo', 'Nf3 ataca e5 e obriga as pretas a responder antes de fazerem o que queriam.'],
        ['Somar o cavalo da dama', 'Nc3 protege e4 e disputa d5.'],
      ],
    },
    'kings-knight-normal-variation': {
      moves: {
        'e4 e5 Nf3 Nc6': [
          'Defende e5 com desenvolvimento e olha para d4.',
          'Bb5 ataca o defensor; d4 abre; Bc4 mira f7.'],
      },
      plan: [
        ['Contra-atacar e4', 'Com e5 defendido, ...Nf6 devolve a pressão no centro branco.'],
        ['Bispo ativo e rei seguro', '...Bc5 mira f2 e o roque sai rápido.'],
      ],
    },
    'italian-game': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4': [
          'Italiana: o bispo mira f7 e controla d5.',
          '...Bc5 espelha; ...Nf6 ataca e4.'],
      },
      plan: [
        ['O alvo: f7', 'O tema é o bispo em c4 pressionando f7, o peão que só o rei defende. Um atacante sozinho não ganha nada: é preciso trazer o segundo.'],
        ['Segundo atacante: o cavalo', 'Cf3–g5 faz dois atacarem f7. Funciona melhor após ...Cf6, que fecha a visão da dama preta para g5; as pretas então precisam bloquear o bispo com ...d5.'],
        ['Alternativa: a dama em b3', 'c3 abre o caminho e Db3 forma uma bateria atrás do bispo. c3 também prepara d4.'],
        ['Se f7 estiver bem defendido', 'Depois do roque preto a torre ajuda em f7. Leve o cavalo da dama por d2–f1–g3 até f5, de onde mira g7 perto do rei.'],
        ['Romper no centro', 'Com c3 e d4 você ataca e5 e abre linhas para o bispo. Faça isso com o rei já seguro.'],
      ],
    },
    'giuoco-piano': {
      why: 'Coloca o bispo na mesma diagonal agressiva, mirando f2, e cobre d4.',
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5': [
          'O bispo mira f2 e controla d4.',
          'c3 prepara d4 ganhando tempo no bispo.'],
      },
      plan: [
        ['Pressionar e4', 'Com o bispo em c5 mirando f2, ...Nf6 ataca o outro peão branco.'],
        ['Sustentar e5', '...d6 firma o peão, abre o bispo de c8 e o roque completa o desenvolvimento.'],
      ],
    },
    'evans-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4': [
          'Gambito Evans: dá um peão para ganhar tempo para c3 e d4.',
          '...Bb6 recusa sem riscos.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4': [
          'Aceita o gambito.',
          'c3 ganha um tempo atacando o bispo.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3': [
          'Ataca o bispo e prepara d4.',
          '...Ba5 crava c3; ...Be7 é o mais sólido.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5': [
          'O bispo mantém a cravada no peão c3.',
          'd4 abre o centro com tudo.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4': [
          'O centro que o gambito comprou.',
          '...d6 devolve a iniciativa e segura e5.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4': 'Aceita o peão. É bom se depois você devolver o tempo com cuidado, recuando o bispo.',
      },
      plan: [
        ['Desviar o bispo', 'O peão b é uma isca: aceitando, o bispo sai da diagonal de f2 e você ganha tempo.'],
        ['Centro com tempo', 'c3 ataca o bispo e prepara d4.'],
        ['Bateria em f7', 'Db3 atrás do bispo coloca dois atacantes em f7.'],
        ['Impedir o roque', 'Ba3 controla f8: enquanto a diagonal estiver aberta, o rei fica no centro.'],
      ],
    },
    'evans-gambit-bb6': {
      why: 'Recusa o gambito: o bispo segue mirando f2 e as brancas não ganham tempo.',
    },
    'jerome-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7': [
          'Gambito Jerome: sacrifício especulativo que não se sustenta.',
          'Capture e, depois de Nxe5+ Nxe5, mantenha o rei protegido.'],
      },
    },
    'giuoco-piano-m-ller-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': [
          'Prepara d4 para formar o centro.',
          '...Nf6 ataca e4 antes de d4.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': [
          'Ataca e4.',
          'd4 é agressivo; d3 é o caminho calmo.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4': [
          'Rompe o centro de uma vez.',
          '...exd4 evita ceder o centro.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4': [
          'Troca para não ficar sob pressão.',
          'cxd4 forma o par central.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4': [
          'Dois peões centrais lado a lado.',
          '...Bb4+ antes que o bispo fique sem casa; depois ...d5.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4': [
          'Xeque que salva o bispo e ganha tempo.',
          'Nc3 é o Møller, sacrificando e4; Bd2 é seguro.'],
      },
    },
    'giuoco-pianissimo': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': [
          'Pianissimo: defende e4 e manobra devagar.',
          '...d6 e ...a6 copiam o plano e preservam o bispo.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6': [
          'Sustenta e5 e abre o bispo de c8.',
          'As brancas preparam Nbd2-f1-g3.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O': [
          'Rei seguro antes da manobra.',
          '...h6 impede Bg5.'],
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O': [
          'Simetria completa; a luta será pela ruptura d4 ou ...d5.',
          'A ruptura ...d5 preparada resolve o jogo preto.'],
      },
    },
    'two-knights-defense': {
      why: 'Ataca e4, que está sem defesa: as brancas precisam gastar um lance ou entrar em linhas agudas com Cg5.',
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6': [
          'Dois Cavalos: contra-ataca e4.',
          'Ng5 ataca f7; d3 joga calmo.'],
      },
      plan: [
        ['A resposta a Ng5', 'Se o cavalo atacar f7, ...d5 bloqueia o bispo de c4 e abre jogo.'],
        ['Alternativa calma', '...Be7 controla g5 e prepara o roque, sem linhas afiadas.'],
      ],
    },
    'italian-giuoco-pianissimo': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3': [
          'Defende e4 e evita complicações.',
          '...Bc5 ou ...Be7 completam o desenvolvimento.'],
      },
      plan: [
        ['Preparar d4 sem pressa', 'd3 já segura e4; c3 tira d4 das peças pretas e abre caminho para o bispo recuar.'],
        ['A manobra do cavalo', 'Roque, torre em e1 e o cavalo da dama viaja até g3, mirando f5 ao lado do rei.'],
      ],
    },
    'two-knights-traxler-counterattack': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5': [
          'Ataca f7 com cavalo e bispo.',
          '...d5 bloqueia o bispo, e depois ...Na5 o troca.'],
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5': [
          'Traxler: ignora f7 e contra-ataca f2.',
          'Bxf7+ é mais seguro que Nxf7.'],
      },
      plan: [
        ['Ignorar a ameaça', 'Se Cxf7, vem ...Bxf2+ tirando o rei branco do abrigo.'],
        ['Os cavalos entram', '...Nxe4+ continua o ataque. É afiado: com precisão, as brancas ficam bem.'],
      ],
    },
    'two-knights-knight-attack-ng5': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': [
          'Fecha a diagonal do bispo para f7.',
          'exd5 é a única que mantém a ideia.'],
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': [
          'Ganha um peão e ataca o cavalo de c6.',
          '...Na5 é o correto; ...Nxd5 permite o Fígado Frito.'],
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5': [
          'Recupera o peão, mas libera o sacrifício em f7.',
          'd4 é forte; Nxf7 é o Fegatello.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': 'Fecha a diagonal do bispo até f7 com um peão e abre o bispo de c8.',
      },
      plan: [
        ['O garfo em f7', 'O cavalo em g5 e o bispo em c4 olham para f7 e d5. Cxf7 ameaçaria dama e torre ao mesmo tempo.'],
        ['Sacrificar para puxar o rei', 'Cxf7 obriga o rei a capturar e sair da proteção.'],
        ['Df3+: ataque duplo', 'A dama dá xeque em f7 e soma um atacante no cavalo d5.'],
        ['Terceiro atacante', 'O rei precisa ir a e6 para defender d5. Cc3 ataca a peça cravada de novo.'],
      ],
    },
    'two-knights-fried-liver-attack': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7': [
          'Fegatello: sacrifica para puxar o rei ao centro.',
          'Após Qf3+, defenda d5 com ...Ke6 e ...Ncb4.'],
      },
      plan: [
        ['Dama em f3 com xeque', 'Depois de ...Kxf7, Qf3+ obriga o rei a ir para e6 para salvar o cavalo de d5.'],
        ['Empilhar em d5', 'Nc3 ataca a peça cravada. O rei preto no centro é a compensação pela peça dada.'],
      ],
    },
    'two-knights-defense-na5': {
      why: 'Ataca o bispo, o principal atacante de f7, e evita o sacrifício que vem após ...Cxd5. Custa um peão, mas ganha tempo.',
    },
    'blackburne-shilling-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Nd4': [
          'Blackburne Shilling: isca para Nxe5.',
          'Não capture e5: jogue Nxd4 ou O-O e fique melhor.'],
      },
      plan: [
        ['A isca', 'Se Nxe5??, ...Qg5 ataca o cavalo e g2 ao mesmo tempo.'],
        ['Colher a torre', 'A dama entra em g2 e a torre não escapa. Se as brancas só capturarem em d4, a armadilha não existe.'],
      ],
    },
    'italian-rousseau-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 f5': [
          'Rousseau: ataca e4 cedo, deixando o rei fraco.',
          'd4 abre o centro contra o rei.'],
      },
    },
    'hungarian-defense': {
      moves: {
        'e4 e5 Nf3 Nc6 Bc4 Be7': [
          'Húngara: defesa discreta que evita Ng5 e táticas.',
          'd4 aproveita a passividade para ganhar espaço.'],
      },
      plan: [
        ['Desenvolver sem riscos', 'Com o bispo em e7, Ng5 não existe e ...Nf6 ataca e4 com calma.'],
        ['Posição sólida', 'Roque e ...d6: apertado, porém sem fraquezas.'],
      ],
    },
    'ruy-lopez-spanish-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5': [
          'Espanhola: pressiona o cavalo que segura e5.',
          '...a6 pergunta ao bispo; ...Nf6 contra-ataca e4.'],
      },
      plan: [
        ['Pressionar o defensor', 'O bispo ataca o cavalo c6, que defende e5. A ameaça é indireta: tirar o defensor para depois ganhar o peão.'],
        ['Rei seguro e e4 guardado', 'Roque e Te1 defendem e4 e liberam f1 para a manobra do cavalo.'],
        ['Preservar o bispo', 'Chutado por ...a6 e ...b5, o bispo recua por a4 e b3. Depois de c3, ele pode ir a c2 apoiar e4.'],
        ['Tomar o centro', 'Com c3 já jogado, d4 ataca e5 com um peão pronto para recapturar.'],
        ['Cavalo até f5', 'O cavalo da dama faz d2–f1–g3–f5 e passa a atacar o roque.'],
      ],
    },
    'ruy-lopez-morphy-defense': {
      why: 'Pergunta ao bispo o que ele quer: trocar perde a pressão, recuar permite ganhar espaço com ...b5.',
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6': [
          'Morphy: pergunta ao bispo se vai trocar ou recuar.',
          'Ba4 mantém a pressão; Bxc6 troca.'],
      },
      plan: [
        ['Expulsar o bispo', '...a6 faz a pergunta; ...b5 ganha espaço quando convier.'],
        ['Desenvolver e rocar', '...Nf6 ataca e4, ...Be7 tapa a coluna e o rei sai do centro.'],
      ],
    },
    'ruy-lopez-exchange-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6': [
          'Troca: dobra os peões para ter um final favorável.',
          '...dxc6 ativa as peças.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6': [
          'Recaptura abrindo dama e bispo, mantendo o par de bispos.',
          'O-O e d4: trocar damas favorece as brancas.'],
      },
      plan: [
        ['Usar o par de bispos', 'Os peões dobrados custam caro no final, mas os dois bispos compensam no meio-jogo.'],
        ['Reforçar e5', '...f6 sustenta o peão e deixa o cavalo ir por e7.'],
      ],
    },
    'ruy-lopez-marshall-attack': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4': [
          'Recua sem soltar o cavalo.',
          '...b5 na hora certa solta a cravada.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6': [
          'Desenvolve atacando e4.',
          'O-O deixa e4 ser capturado, com compensação.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O': [
          'Rei seguro; Re1 virá defender e4.',
          '...Be7 fecha a coluna do rei; ...Nxe4 é a Aberta.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7': [
          'Desenvolve, protege o rei contra a coluna e e prepara o roque.',
          'Re1 defende e4 e reativa a ameaça a e5.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1': [
          'Defende e4, tornando Bxc6 uma ameaça real contra e5.',
          '...b5 afasta o bispo antes que e5 caia.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5': [
          'Chuta o bispo e salva e5.',
          'Bb3 passa a mirar f7.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3': [
          'O bispo vai à diagonal de f7.',
          '...Na5 troca o bispo espanhol.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O': [
          'Roca antes de decidir entre ...d6 e ...d5.',
          'c3 prepara d4; h3 ou a4 evitam o Marshall.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3': [
          'Prepara d4 e dá c2 ao bispo.',
          '...d5 é o Marshall.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5': [
          'Marshall: entrega um peão por um ataque forte ao rei.',
          'Aceite com exd5 e defenda com d4, ou fuja com d4 antes.'],
      },
      plan: [
        ['Aceitar dar o peão', 'Após exd5 Nxd5 as pretas entregam um peão por linhas e iniciativa.'],
        ['Todas as peças no rei', '...c6, ...Bd6 e ...Qh4 montam o ataque contra h2.'],
      ],
    },
    'ruy-lopez-closed-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6': [
          'Fechada: sustenta e5 solidamente.',
          'c3 e d4 constroem o centro.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3': [
          'Prepara d4.',
          '...Na5 e ...c5 contra-atacam na ala da dama.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O': [
          'Completa o desenvolvimento.',
          'h3 impede a cravada ...Bg4 antes de d4.'],
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3': [
          'Evita ...Bg4 para jogar d4 em paz.',
          '...Na5 ou ...Nb8-d7 reagrupam para ...c5.'],
      },
      plan: [
        ['Guardar o bispo', 'h3 já impediu ...Bg4; o bispo em c2 protege e4 e volta a mirar o rei.'],
        ['Centro e cavalo para g3', 'd4 toma o centro e o cavalo vai por d2–f1–g3 rumo a f5.'],
      ],
    },
    'ruy-lopez-schliemann-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 f5': [
          'Schliemann: ataca e4 já, num jogo muito afiado.',
          'Nc3 ou d3 mantêm a vantagem sem correr riscos.'],
      },
    },
    'ruy-lopez-birds-defense': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 Nd4': [
          'Bird: troca o cavalo atacado e desafia o bispo.',
          'Nxd4 exd4 e roque deixa o peão d4 como alvo.'],
      },
    },
    'ruy-lopez-berlin-defense': {
      moves: {
        'e4 e5 Nf3 Nc6 Bb5 Nf6': [
          'Berlim: contra-ataca e4 em vez de defender e5.',
          'O-O oferece e4; d3 evita o final da Berlim.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O': [
          'Põe o rei a salvo e prepara Re1, deixando e4 como isca.',
          '...Nxe4 aceita; ...Bc5 desenvolve ativo.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4': [
          'Captura o peão, pretendendo devolvê-lo por uma posição sólida.',
          'd4 abre o centro antes do roque preto.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4': [
          'Ataca e5 e abre linhas contra o rei no centro.',
          '...Nd6 ataca o bispo.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6': [
          'O cavalo recua atacando o bispo de b5.',
          'Bxc6 dxc6 dxe5 leva ao final da Berlim.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6': [
          'Troca para danificar os peões pretos.',
          '...dxc6 abre o bispo de c8.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6': [
          'Recaptura abrindo linhas para bispo e dama.',
          'dxe5 ataca o cavalo.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5': [
          'Ganha espaço e ataca o cavalo.',
          '...Nf5 é a casa; depois de Qxd8+ o rei preto se centraliza.'],
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5': [
          'O cavalo vai à boa casa; as pretas confiam no par de bispos.',
          'Qxd8+ tira o roque; use a maioria de peões na ala do rei.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Bb5 Nf6': 'Em vez de defender e5, ataca e4 e devolve o problema às brancas.',
      },
    },
    'scotch-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 d4': [
          'Escocesa: abre o centro imediatamente.',
          '...exd4 é quase obrigatório.'],
      },
      plan: [
        ['Abrir o centro já', 'd4 força a troca em vez de preparar devagar. As brancas ficam com mais espaço e peças livres.'],
        ['Apoiar o centro', 'Cc3 guarda e4 e Be3 reforça o cavalo de d4.'],
        ['Roque grande', 'Dd2 e O-O-O colocam a torre na coluna d e liberam os peões do rei para avançar.'],
      ],
    },
    'scotch-game': {
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4': [
          'Elimina o peão d para não perder e5.',
          'Nxd4 recupera; Bc4 ou c3 são gambitos.'],
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4': [
          'Recupera o peão com o cavalo no centro.',
          '...Nf6 ou ...Bc5 atacam logo o centro.'],
      },
      plan: [
        ['Desenvolver no centro aberto', 'O cavalo em d4 é forte; Nc3 protege e4 e olha d5.'],
        ['Roque grande', 'Be3, Qd2 e roque longo colocam a torre direto na coluna d.'],
      ],
    },
    'scotch-game-schmidt-variation': {
      why: 'Desenvolve atacando e4, então as brancas precisam responder.',
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6': [
          'Schmidt: ataca e4.',
          'Nxc6 bxc6 e5 ganha espaço.'],
      },
    },
    'scotch-game-classical-variation': {
      why: 'Ataca o cavalo centralizado em d4 e obriga as brancas a defendê-lo.',
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5': [
          'Clássica: ataca o cavalo de d4.',
          'Be3 defende, ou Nxc6 troca.'],
      },
    },
    'scotch-game-steinitz-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4': [
          'Steinitz: a dama ataca e4 cedo, ganhando um peão com risco.',
          'Nc3 e Nb5 usam a dama como alvo.'],
      },
    },
    'scotch-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 d4 exd4 Bc4': [
          'Gambito Escocês: desenvolve em vez de recapturar, mirando f7.',
          '...Nf6 ataca e4 e devolve o peão em paz.'],
      },
      plan: [
        ['c3 abre o centro', 'Oferece o peão para abrir linhas; o bispo de c4 já mira f7.'],
        ['Expulsar o cavalo', 'e5 avança com ataque ao cavalo de f6.'],
        ['Bb5 em vez de recuar', '...d5 ataca o bispo, que sai cravando o cavalo de c6.'],
        ['Recuperar o peão', 'cxd4 retoma o peão e ataca o bispo: centro forte e desenvolvimento igualado.'],
      ],
    },
    'three-knights-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3': [
          'Três Cavalos: defende e4 sem definir o bispo.',
          '...Nf6 forma os Quatro Cavalos; ...Bb4 pressiona.'],
      },
      plan: [
        ['Pressionar o defensor', 'Bb5 ataca quem defende e5, como na Ruy Lopez.'],
        ['Abrir o centro', 'd4 transforma em uma Escocesa com cavalos já desenvolvidos.'],
      ],
    },
    'four-knights-game': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6': [
          'Quatro Cavalos: desenvolve e ataca e4.',
          'Bb5 espanhola ou d4 escocesa.'],
      },
      plan: [
        ['Pressionar o defensor', 'Bb5 ataca o cavalo que guarda e5.'],
        ['Preparar', 'Rei seguro e e4 sustentado.'],
        ['Cravar o outro cavalo', 'Bg5 prende o cavalo f6 à dama.'],
        ['Somar no cravado', 'Cd5 é o segundo atacante de f6 e pode estragar os peões do rei.'],
      ],
    },
    'four-knights-game-halloween-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5': [
          'Gambito Halloween: entrega um cavalo por um centro de peões.',
          'Aceite, recue os cavalos e devolva material se preciso.'],
      },
    },
    'halloween-gambit': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5': [
          'Fica com a peça.',
          'd4 chuta o cavalo.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4': [
          'Ganha centro com tempo.',
          '...Ng6 ou ...Nc6 e depois ...d5 seguram o ataque.'],
      },
      plan: [
        ['Perseguir os cavalos', 'Os peões d e e avançam com tempo nos cavalos pretos.'],
        ['Rolo central', 'f4 forma três peões. É uma peça a menos: se as pretas devolverem no momento certo, ficam melhor.'],
      ],
    },
    'four-knights-spanish-variation': {
      moves: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5': [
          'Pressiona o defensor de e5.',
          '...Nd4 (Rubinstein) desafia o bispo.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4': [
          'Espelha a pressão sobre c3, defensor de e4.',
          'O-O e d3 mantêm tudo defendido.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O': [
          'Rei seguro.',
          'Enquanto houver simetria, quem fizer a ruptura primeiro manda.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O': [
          'Completa a simetria.',
          'd3 e Bg5 quebram o espelho com uma cravada.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3': [
          'Defende e4 e abre o bispo de c1.',
          '...Bxc3 dobra os peões antes de Bg5.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6': [
          'Sustenta e5 e abre o bispo.',
          'Bg5 crava o cavalo e ameaça Nd5.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5': [
          'Crava o cavalo e prepara Nd5.',
          '...Bxc3 elimina o cavalo antes que chegue a d5.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3': [
          'Elimina o cavalo que iria a d5.',
          'bxc3 reforça d4.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3': [
          'Peões dobrados, mas com controle de d4.',
          '...Qe7 e ...Nd8-e6 (Metger) desfazem a cravada.'],
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7': [
          'Libera d8 para o cavalo ir a e6 e expulsar o bispo.',
          'Re1 e d4 aproveitam o centro mais forte.'],
      },
      replies: {
        'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5': 'Pressiona o cavalo que defende e5, sem abrir linhas para as pretas.',
      },
    },
    'four-knights-game-d4': {
      why: 'Rompe já no centro, antes que as pretas copiem o desenvolvimento.',
    },
    'ponziani-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 c3': [
          'Ponziani: prepara d4, mas tira c3 do cavalo.',
          '...d5 ou ...Nf6 atacam e4 na hora.'],
      },
      plan: [
        ['c3 prepara d4', 'A ideia é formar dois peões centrais. Em troca, o cavalo da dama perde a casa c3.'],
        ['Cravar o defensor', 'Qa4 crava o cavalo de c6 se o peão d sair.'],
      ],
    },
    'konstantinopolsky-opening': {
      moves: {
        'e4 e5 Nf3 Nc6 g3': [
          'Fianqueto calmo para o bispo ir a g2.',
          '...d5 abre o centro antes de Bg2.'],
      },
    },
    'petrovs-russian-defense': {
      moves: {
        'e4 e5 Nf3 Nf6': [
          'Petrov: responde atacando e4 em vez de defender e5.',
          'Nxe5 é a principal; depois do recuo, centralize.'],
      },
      plan: [
        ['Contra-atacar', 'Em vez de defender e5, as pretas atacam e4.'],
        ['Primeiro expulsar, depois capturar', 'Jogue ...d6 antes de ...Cxe4. Capturar direto permite De2, que crava na coluna e.'],
        ['Apoiar o cavalo e mirar h2', '...d5 firma o cavalo e o bispo aponta para o roque.'],
        ['Torre na coluna aberta', 'A torre apoia o cavalo e pressiona a coluna e.'],
      ],
    },
    'stafford-gambit': {
      moves: {
        'e4 e5 Nf3 Nf6 Nxe5': [
          'Captura o peão.',
          '...d6 primeiro; ...Nxe4 na hora cai em Qe2.'],
        'e4 e5 Nf3 Nf6 Nxe5 Nc6': [
          'Stafford: entrega um peão por linhas abertas e armadilhas.',
          'Depois de Nxc6 dxc6, jogue d3 e Be2 com calma.'],
      },
      replies: {
        'e4 e5 Nf3 Nf6 Nxe5': 'Ganha o peão por um momento; as pretas precisam expulsar o cavalo antes de recuperar.',
      },
      plan: [
        ['Recapturar abrindo linhas', '...dxc6 deixa a dama e o bispo de c8 livres por um peão.'],
        ['Bispo em c5', 'Mira f2, o ponto fraco antes do roque.'],
        ['A isca', 'Se Bg5??, ...Nxe4! deixa a dama de graça.'],
        ['Xeque em f2', 'Depois de Bxd8?? vem Bxf2+ e o rei é obrigado a ir para e2.'],
        ['Mate', '...Bg4 é mate. Com Be2 no lugar de Bg5 a armadilha não existe e as pretas têm um peão a menos.'],
      ],
    },
    'cochrane-gambit': {
      moves: {
        'e4 e5 Nf3 Nf6 Nxe5 d6': [
          'Expulsa o cavalo antes de recuperar o peão.',
          'Nf3 é o sólido; o sacrifício Nxf7 (Cochrane) é uma aposta.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7': [
          'Cochrane: troca um cavalo por dois peões e o rei exposto.',
          'Capture e desenvolva rápido com ...Be7 e ...Re8.'],
      },
      plan: [
        ['Peça por dois peões e o rei', 'Depois de ...Kxf7, d4 toma o centro com o rei preto sem roque.'],
        ['Atacar o rei', 'Nc3 e Bc4+ mantêm a pressão. Com defesa precisa, a peça vale mais.'],
      ],
    },
    'petrovs-defense-main-line': {
      moves: {
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3': [
          'O cavalo volta à sua boa casa.',
          '...Nxe4 recupera o peão com igualdade.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4': [
          'Recupera o peão com um cavalo central.',
          'd4 e Bd3 atacam o cavalo avançado.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4': [
          'Toma o centro e controla e5.',
          '...d5 apoia o cavalo.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5': [
          'Dá apoio ao cavalo de e4.',
          'Bd3 e c4 atacam os dois apoios.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3': [
          'Questiona o cavalo central.',
          '...Nc6 mantém o cavalo ativo.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7': [
          'Prepara o roque.',
          'O-O e c4 atacam d5.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O': [
          'Rei seguro antes de romper com c4.',
          '...Nc6 pressiona d4.'],
        'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6': [
          'Desenvolve e pressiona d4.',
          'c4 e Re1 minam o cavalo de e4.'],
      },
    },
    'petrovs-russian-defense-d4': {
      why: 'Abre o centro enquanto o rei preto ainda não rocou.',
    },
    'philidor-defense': {
      moves: {
        'e4 e5 Nf3 d6': [
          'Philidor: defende e5 com peão, sólido e passivo.',
          'd4 ganha espaço imediatamente.'],
      },
      plan: [
        ['Segurar e5 com peão', 'As pretas defendem e5 sem expor peças.'],
        ['Manter o centro', 'Cbd7 dá um segundo defensor a e5 e Cf6 ataca e4.'],
        ['Roque antes de tudo', 'f7 é o ponto fraco; tire o rei do centro cedo.'],
        ['Tirar casas das brancas', 'c6 nega d5 e b5 às peças brancas.'],
      ],
    },
    'philidor-hanham-variation': {
      moves: {
        'e4 e5 Nf3 d6 d4': [
          'Ataca e5 aproveitando a passividade.',
          '...Nf6 contra-ataca e4.'],
        'e4 e5 Nf3 d6 d4 Nf6': [
          'Ataca e4 sem ceder o centro.',
          'Nc3 defende e mantém a tensão.'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3': [
          'Defende e4.',
          '...Nbd7 sustenta e5 (Hanham).'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7': [
          'Hanham: reforça e5 para não precisar trocar.',
          'Bc4 mira f7 e explora o espaço apertado.'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4': [
          'O bispo mira f7, o ponto que só o rei defende.',
          '...Be7 obrigatório: ...h6 ou ...c6 cedo deixam táticas em f7.'],
        'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7': [
          'Protege o rei e prepara o roque.',
          'O-O, a4 e Qe2 mantêm a pressão e o espaço.'],
      },
      replies: {
        'e4 e5 Nf3 d6 d4': 'Ataca e5 duas vezes e força as pretas a trocar ou se apertar.',
      },
    },
    'elephant-gambit': {
      moves: {
        'e4 e5 Nf3 d5': [
          'Gambito do Elefante: contra-ataca e4 ignorando e5.',
          'exd5 deixa as pretas sem compensação clara.'],
      },
      plan: [
        ['Bispo apoiando o centro', 'Se exd5, ...e4 ou ...Bd6 seguem com iniciativa em vez de recapturar.'],
        ['Recuperar com calma', '...Nf6 olha d5. Objetivamente as brancas ficam melhor.'],
      ],
    },
    'latvian-gambit': {
      moves: {
        'e4 e5 Nf3 f5': [
          'Gambito Letão: um contra-ataque arriscado que enfraquece o rei.',
          'Nxe5 ou Bc4 punem a diagonal aberta.'],
      },
      plan: [
        ['Contra-atacar já', '...f5 ataca e4; as peças saem apoiando essa pressão.'],
        ['Recuperar com a dama', 'Após Nxe5, ...Qf6 é a casa da dama. O gambito é arriscado: o rei fica aberto.'],
      ],
    },
    'kings-gambit': {
      moves: {
        'e4 e5 f4': [
          'Gambito do Rei: dá o peão f para desviar e5 e abrir a coluna.',
          'Aceite, recuse com ...Bc5 ou contra-ataque com ...d5.'],
      },
      plan: [
        ['Oferecer o peão f', 'A ideia é desviar o peão e5 do centro para jogar d4, e abrir a coluna f contra f7.'],
        ['Impedir o xeque e tomar o centro', 'Cf3 impede ...Dh4+ e d4 ocupa o centro.'],
        ['Recuperar e atacar f7', 'Bxf4 recupera o peão; Bc4, roque e a torre em f1 miram f7.'],
      ],
    },
    'kings-gambit-classical-defense': {
      moves: {
        'e4 e5 f4 Bc5': [
          'Recusa o gambito e usa a diagonal que impede o roque.',
          'Nf3 e c3 com d4 expulsam o bispo. Não capture e5 por causa de ...Qh4+.'],
      },
    },
    'kings-gambit-accepted': {
      moves: {
        'e4 e5 f4 exf4': [
          'Aceita o peão.',
          'Nf3 impede ...Qh4+.'],
        'e4 e5 f4 exf4 Nf3': [
          'Impede ...Qh4+ e desenvolve.',
          '...g5 defende o peão f4.'],
      },
      replies: {
        'e4 e5 f4 exf4': 'Aceita o peão e abre a diagonal para ...Dh4, explorando o rei sem o peão f.',
      },
      plan: [
        ['Centro e recuperar f4', 'd4 toma o centro e o bispo captura o peão de f4.'],
      ],
    },
    'kings-gambit-kieseritzky-gambit': {
      moves: {
        'e4 e5 f4 exf4 Nf3 g5': [
          'Segura o peão do gambito e ameaça ...g4.',
          'h4 mina a cadeia imediatamente.'],
        'e4 e5 f4 exf4 Nf3 g5 h4': [
          'Kieseritzky: ataca a base dos peões antes que avancem.',
          '...g4 e depois Ne5 centralizado.'],
      },
      plan: [
        ['Cavalo para e5', 'h4 quebra a cadeia; se ...g4, o cavalo salta para e5 olhando g4 e f7.'],
        ['Atrás do peão f4', 'd4 e Bxf4 recuperam material com centro e desenvolvimento.'],
      ],
    },
    'kings-gambit-muzio-gambit': {
      moves: {
        'e4 e5 f4 exf4 Nf3 g5 Bc4': [
          'Desenvolve mirando f7.',
          '...Bg7 sólido; ...g4 aceita complicações.'],
        'e4 e5 f4 exf4 Nf3 g5 Bc4 g4': [
          'Chuta o cavalo.',
          'O-O (Muzio) sacrifica o cavalo pelo ataque na coluna f.'],
        'e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O': [
          'Muzio: entrega a peça e joga tudo contra f7.',
          'Capture e traga a dama a f6 para defender.'],
      },
    },
    'kings-gambit-bishops-gambit': {
      moves: {
        'e4 e5 f4 exf4 Bc4': [
          'Gambito do Bispo: mira f7 e permite o xeque.',
          '...Nf6 ou ...d5 golpeiam o centro.'],
      },
    },
    'kings-gambit-d5': {
      why: 'Contragambito: ataca e4 e abre linhas enquanto o rei branco está mais exposto.',
    },
    'vienna-game': {
      moves: {
        'e4 e5 Nc3': [
          'Viena: defende e4 e guarda a opção de f4.',
          '...Nf6 pressiona e4 e prepara ...d5.'],
      },
      plan: [
        ['Guardar e4 primeiro', 'Cc3 protege e4 e deixa o peão f livre para avançar, o que Cf3 impediria.'],
        ['Atacar e5 pelo flanco', 'f4 desafia e5 e, se for trocado, abre a coluna f.'],
        ['Mirar f7', 'Bc4 e Cf3 desenvolvem apontando para o lado do rei.'],
      ],
    },
    'vienna-classical-variation': {
      moves: {
        'e4 e5 Nc3 Nc6': [
          'Desenvolve e controla d4.',
          'Bc4 mira f7; f4 ataca e5.'],
        'e4 e5 Nc3 Nc6 Bc4': [
          'Mira f7 e controla d5.',
          '...Na5 troca o bispo mais tarde.'],
      },
      replies: {
        'e4 e5 Nc3 Nc6': 'Reforça e5 antes de f4 e controla d4.',
      },
    },
    'vienna-mieses-variation': {
      moves: {
        'e4 e5 Nc3 Nf6': [
          'Ataca e4 e prepara ...d5.',
          'f4 é o Gambito Viena.'],
        'e4 e5 Nc3 Nf6 Bc4': [
          'Mira f7 e d5.',
          '...Nxe4 é um truque: depois de Nxe4, ...d5 recupera a peça.'],
      },
      replies: {
        'e4 e5 Nc3 Nf6': 'Ataca e4 e prepara ...d5, a melhor resposta se vier f4.',
      },
    },
    'vienna-frankenstein-dracula-variation': {
      moves: {
        'e4 e5 Nc3 Nf6 Bc4 Nxe4': [
          'Entrega o cavalo para recuperar com o garfo ...d5.',
          'Qh5 ameaça mate antes de recuperar; Nxe4 permite ...d5.'],
      },
    },
    'vienna-vienna-gambit': {
      moves: {
        'e4 e5 Nc3 Nf6 f4': [
          'Gambito Viena: ataca e5 para abrir a coluna f.',
          'Responda no centro com ...d5, não capture em f4.'],
      },
    },
    'bishops-opening': {
      moves: {
        'e4 e5 Bc4': [
          'O bispo mira f7, o ponto mais fraco das pretas.',
          '...Nf6 ataca e4 e bloqueia a ida da dama a h5.'],
      },
      plan: [
        ['Sem comprometer o cavalo', 'Bc4 mira f7; d3 segura e4 e deixa o peão f livre.'],
        ['Bateria contra f7', 'Dama e bispo miram f7. É fácil de parar com ...Nf6.'],
      ],
    },
    'scholars-mate': {
      moves: {
        'e4 e5 Bc4 Nc6': [
          'Desenvolve e defende e5.',
          'Qh5 ameaça mate, mas sai cedo demais.'],
        'e4 e5 Bc4 Nc6 Qh5': [
          'Ameaça Qxf7 mate (Mate do Pastor).',
          '...g6 expulsa a dama; depois ...Nf6 ganha tempo.'],
        'e4 e5 Bc4 Nc6 Qh5 Nf6': [
          'Ataca a dama mas não defende f7: erro fatal.',
          'Qxf7 é mate; o certo era ...g6 ou ...Qe7.'],
        'e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7': [
          'Mate: a dama apoiada pelo bispo de c4.',
          'A defesa vinha um lance antes: ...g6.'],
      },
    },
    'leonardis-opening': {
      moves: {
        'e4 e5 d3': [
          'Lance tranquilo que sustenta e4.',
          '...d5 ou ...Nf6 tomam a iniciativa.'],
      },
    },
    'bongcloud': {
      moves: {
        'e4 e5 Ke2': [
          'Bongcloud: brincadeira que perde o roque e tranca o bispo.',
          'Abra o centro: o rei branco está no caminho.'],
      },
    },
    'double-bongcloud': {
      moves: {
        'e4 e5 Ke2 Ke7': [
          'Bongcloud duplo: repete o mesmo problema.',
          'd4 abre linhas contra o rei preto primeiro.'],
      },
    },
    'wayward-queen-attack': {
      moves: {
        'e4 e5 Qh5': [
          'A dama sai cedo atacando e5 (Wayward Queen).',
          '...Nc6 defende; depois ...g6 ganha tempo.'],
      },
      plan: [
        ['Duas ameaças', 'A dama ataca e5 e olha f7. ...Nc6 defende e5.'],
        ['Ameaçar mate', 'Bc4 ameaça Qxf7#. Com ...g6 as pretas expulsam a dama e ganham tempo.'],
      ],
    },
    'portuguese-opening': {
      moves: {
        'e4 e5 Bb5': [
          'Lance de Leonardis: o bispo sai, mas ainda não há o que cravar.',
          '...c6 chuta o bispo com tempo.'],
      },
    },
    'center-game': {
      moves: {
        'e4 e5 d4': [
          'Jogo do Centro: abre linhas já no segundo lance.',
          'Capture e ganhe tempo na dama com ...Nc6.'],
        'e4 e5 d4 exd4': [
          'Elimina o peão central.',
          'Qxd4 expõe a dama; c3 é o Gambito Dinamarquês.'],
      },
      plan: [
        ['Ganhar tempo na dama', 'Se Qxd4, ...Nc6 ataca a dama e desenvolve de graça.'],
        ['Desenvolvimento rápido', '...Nf6, ...Be7 e roque; depois ...d5 ou ...Re8 contra e4.'],
      ],
    },
    'danish-gambit': {
      moves: {
        'e4 e5 d4 exd4 c3': [
          'Gambito Dinamarquês: sacrifica peões por bispos abertos.',
          '...d5 devolve e neutraliza os bispos.'],
      },
      plan: [
        ['Oferecer peões', 'O objetivo é abrir diagonais, não ganhar material.'],
        ['Primeiro bispo', 'Bc4 mira f7.'],
        ['Os dois bispos', 'O bispo em b2 varre até g7, ao lado do rei.'],
        ['Bateria', 'Db3 soma o segundo atacante em f7.'],
      ],
    },
    'danish-gambit-d5': {
      why: 'Devolve o peão para abrir suas próprias peças e tirar a força do ataque.',
    },
    'scotch-gambit-napoleon-variation': {
      moves: {
        'e4 e5 d4 exd4 Nf3': [
          'Recupera o peão desenvolvendo, sem usar a dama.',
          '...Nc6 ou ...Bb4+ transpõem em posições boas.'],
      },
    },
    'sicilian-defense': {
      moves: {
        'e4 c5': [
          'Siciliana: controla d4 com um peão de ala, criando um jogo desequilibrado.',
          'Nf3 e d4 abrem o jogo com desenvolvimento a mais; c3 prepara d4 sem ceder o peão central.'],
      },
      plan: [
        ['Disputar d4 pela ala', 'O peão c controla d4. Se for trocado por um peão central, as pretas ficam com um centro a mais e a coluna c.'],
        ['Abrir a coluna c', 'Após d4 cxd4, o cavalo e o desenvolvimento podem pressionar pela coluna semiaberta.'],
        ['Cavalo até c4', 'De c6 o cavalo salta por e5 até c4, apoiado pela torre.'],
        ['Avançar a ala da dama', '...a6, ...b5 e ...b4 expulsam o cavalo de c3, que defende e4.'],
        ['Bater em e4', 'Cf6 ataca e4 e obriga as brancas a defender antes de atacar.'],
      ],
    },
    'sicilian-2-nf3': {
      why: 'Prepara d4 e desenvolve sem se comprometer.',
      moves: {
        'e4 c5 Nf3': [
          'Desenvolve e prepara d4.',
          'Cada resposta disputa d4 de um jeito: ...d6, ...Nc6 ou ...e6.'],
      },
      plan: [
        ['Preparar d4', 'Nf3 desenvolve e apoia d4, o lance que abre a posição a favor do desenvolvimento branco.'],
        ['Desenvolver antes de decidir', 'Nc3 protege e4 e mantém a escolha de como jogar no centro.'],
      ],
    },
    'sicilian-hyperaccelerated-dragon': {
      moves: {
        'e4 c5 Nf3 g6': [
          'Dragão Hiperacelerado: fianqueto antes de tudo.',
          'd4 e, após a troca, c4 ou Nc3 com centro forte.'],
      },
    },
    'sicilian-okelly-defense': {
      moves: {
        'e4 c5 Nf3 a6': [
          'O\'Kelly: tira b5 das peças brancas antes de tudo.',
          'c3 ou c4 aproveitam que ...a6 não desenvolve.'],
      },
    },
    'sicilian-rossolimo-attack': {
      moves: {
        'e4 c5 Nf3 Nc6': [
          'Controla d4 e e5 desenvolvendo.',
          'd4 abre o jogo; Bb5 (Rossolimo) ataca o defensor de d4.'],
        'e4 c5 Nf3 Nc6 Bb5': [
          'Rossolimo: ameaça trocar em c6 e dobrar os peões, sem abrir o centro.',
          '...g6 ou ...e6 com ...Nge7 recapturam sem dobrar peões.'],
      },
      plan: [
        ['Rocar rápido', 'Sem abrir o centro: roque e torre em e1 apoiam e4.'],
        ['Preparar d4 depois', 'c3 permite d4 com recaptura de peão; Bxc6 pode dobrar os peões antes.'],
      ],
    },
    'sicilian-accelerated-dragon': {
      moves: {
        'e4 c5 Nf3 Nc6 d4': [
          'Abre o centro aproveitando o desenvolvimento.',
          '...cxd4 troca um peão de ala por um central.'],
        'e4 c5 Nf3 Nc6 d4 cxd4': [
          'Ganha a maioria de peões no centro e a coluna c.',
          'Nxd4 recaptura e domina o centro.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4': [
          'O cavalo centralizado dá espaço às brancas.',
          '...Nf6 ataca e4 e obriga Nc3, impedindo c4.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6': [
          'Dragão Acelerado: fianqueto imediato para jogar ...d5 num só lance.',
          'c4 (Maroczy) trava ...d5 para sempre.'],
      },
      plan: [
        ['Bispo na diagonal', 'Bg7 pressiona d4 antes de jogar ...d6.'],
        ['...d5 num lance só', 'Por não ter jogado ...d6, as pretas podem romper com ...d5 sem perder tempo.'],
      ],
    },
    'sicilian-kalashnikov-variation': {
      moves: {
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5': [
          'Kalashnikov: expulsa o cavalo cedo e toma espaço, deixando d5 fraco.',
          'Nb5 mira d6, e c4 fixa o controle de d5.'],
      },
    },
    'sicilian-sveshnikov': {
      moves: {
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6': [
          'Ataca e4 para que as brancas desenvolvam em c3 em vez de jogar c4.',
          'Nc3 defende e4 e desenvolve.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3': [
          'Defende e4 e controla d5.',
          '...e5 expulsa o cavalo, mas cede d5.'],
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5': [
          'Sveshnikov: chuta o cavalo e ganha tempo, aceitando o buraco em d5.',
          'Ndb5 mira d6; depois instale um cavalo em d5.'],
      },
      plan: [
        ['Apoiar e5', 'O cavalo vai a b5 e ...d6 segura o peão. A casa d5 fica fraca, mas as pretas ganham atividade.'],
        ['Expulsar o cavalo', '...a6 manda o cavalo para a3 e ...b5 toma espaço.'],
      ],
    },
    'sicilian-four-knights': {
      moves: {
        'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e6': [
          'Quatro Cavalos: segura d5 e libera o bispo de f8.',
          'Ndb5 explora d6.'],
      },
    },
    'sicilian-moscow-variation': {
      moves: {
        'e4 c5 Nf3 d6': [
          'Controla e5 e prepara ...Nf6.',
          'd4 é o principal; Bb5+ (Moscou) joga simples.'],
        'e4 c5 Nf3 d6 Bb5': [
          'Xeque de desenvolvimento que troca peças e evita teoria.',
          '...Bd7 troca os bispos sem concessões.'],
      },
    },
    'sicilian-najdorf': {
      moves: {
        'e4 c5 Nf3 d6 d4': [
          'Abre o centro e libera dama e bispo.',
          'Troque em d4 para ficar com dois peões centrais contra um.'],
        'e4 c5 Nf3 d6 d4 cxd4': [
          'Troca o peão de ala pelo central.',
          'Nxd4 mantém o espaço.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4': [
          'Cavalo forte no centro.',
          '...Nf6 ataca e4 antes que venha c4.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6': [
          'Ataca e4 e força Nc3.',
          'Nc3 é a defesa natural.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3': [
          'Defende e4 e controla d5.',
          'Cada sexto lance preto define a variante: ...a6, ...g6, ...e6 ou ...Nc6.'],
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6': [
          'Najdorf: impede Nb5 e prepara ...e5 e ...b5.',
          'Be3 com f3 e roque grande ataca primeiro; vigie d5.'],
      },
      plan: [
        ['Controlar b5', 'a6 impede peças brancas em b5.'],
        ['Ganhar espaço', '...e5 chuta o cavalo.'],
        ['Expulsar o defensor de e4', '...b4 ataca c3.'],
        ['Torre contra c3', 'A torre na coluna c ameaça Txc3, sacrifício que arruína a ala da dama.'],
      ],
    },
    'sicilian-najdorf-bg5': {
      why: 'Crava o cavalo f6, que defende d5 e pressiona e4.',
    },
    'sicilian-najdorf-be3': {
      why: 'Apoia d4 e prepara Dd2 e roque grande.',
    },
    'sicilian-dragon': {
      moves: {
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6': [
          'Dragão: o bispo em g7 vai dominar a grande diagonal até b2.',
          'Be3, Qd2, roque grande e h4-h5; troque o bispo de g7 com Bh6.'],
      },
      plan: [
        ['O bispo do dragão', 'Bg7 domina a diagonal longa.'],
        ['Segundo atacante em d4', 'Cc6 soma pressão.'],
        ['Coluna c', 'A torre mira c3.'],
        ['Cavalo em c4', 'Por e5 até c4, apoiado pela torre.'],
      ],
    },
    'sicilian-dragon-be3': {
      why: 'Reforça d4, o alvo do bispo de g7, e prepara o ataque com roque grande.',
    },
    'sicilian-dragon-be2': {
      why: 'Caminho calmo: roque curto e d4 bem defendido.',
    },
    'sicilian-scheveningen': {
      moves: {
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6': [
          'Scheveningen: muralha em d6 e e6 que controla d5 e f5.',
          'g4 (Ataque Keres) ganha espaço antes do roque preto.'],
      },
      plan: [
        ['Muro pequeno', 'Peões em d6 e e6 controlam d5 e e5; rei vai para g8.'],
        ['Jogo na ala da dama', '...a6, ...Qc7 e ...b5 contra-atacam na coluna c.'],
      ],
    },
    'sicilian-classical-defense': {
      moves: {
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6': [
          'Clássica: desenvolve naturalmente pressionando d4.',
          'Bg5 e Qd2 com roque grande atacam d6.'],
      },
    },
    'sicilian-taimanov': {
      moves: {
        'e4 c5 Nf3 e6': [
          'Abre o bispo de f8 e mantém flexibilidade antes de ...Nc6 ou ...a6.',
          'd4 ganha espaço; contra c3 as pretas respondem ...d5.'],
        'e4 c5 Nf3 e6 d4': [
          'Abre o centro.',
          'Capture para não ficar apertado.'],
        'e4 c5 Nf3 e6 d4 cxd4': [
          'Troca o peão de ala.',
          'Nxd4 mantém a iniciativa.'],
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4': [
          'O cavalo domina o centro.',
          '...Nc6 (Taimanov) ou ...a6 (Kan) pressionam sem criar fraquezas.'],
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6': [
          'Taimanov: pressiona d4 e guarda as casas pretas.',
          'Nb5 mira d6, a fraqueza da linha.'],
      },
      plan: [
        ['Bispo contra e4', '...a6, ...b5 e ...Bb7 atacam e4 pela diagonal.'],
      ],
    },
    'sicilian-taimanov-main-line': {
      moves: {
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3': [
          'Desenvolve e defende e4.',
          '...Qc7 controla e5 e a coluna c.'],
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7': [
          'A dama controla e5 e prepara ...a6 e ...Nf6.',
          'Be3, Qd2 e roque grande atacam antes que ...b4 chegue.'],
      },
    },
    'sicilian-kan': {
      moves: {
        'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6': [
          'Kan: tira b5 do cavalo e do bispo e mantém tudo em aberto.',
          'c4 trava ...d5 e ganha espaço; Bd3 mira o roque.'],
      },
      plan: [
        ['Flexibilidade', '...a6 tira b5 das peças brancas; ...Qc7 ocupa a coluna c.'],
        ['Expandir', '...b5 e ...Bb7 pressionam e4 sem definir os cavalos.'],
      ],
    },
    'sicilian-alapin': {
      why: 'Prepara d4 para recapturar com peão, mantendo dois peões centrais.',
      moves: {
        'e4 c5 c3': [
          'Alapin: prepara d4 para recapturar com peão.',
          '...d5 ou ...Nf6 atacam e4 enquanto c3 ocupa a casa do cavalo.'],
      },
      plan: [
        ['Centro com apoio', 'c3 prepara d4 para recapturar com peão.'],
        ['Dois peões centrais', 'd4 e e4 lado a lado.'],
        ['Desenvolver para o ataque', 'Bd3 mira o roque.'],
      ],
    },
    'sicilian-alapin-d5': {
      why: 'Ataca e4 já: como c3 ocupa a casa do cavalo, a dama recaptura sem ser chutada.',
    },
    'sicilian-alapin-nf6': {
      why: 'Ataca e4 e força e5, que vira um alvo.',
    },
    'closed-sicilian': {
      moves: {
        'e4 c5 Nc3': [
          'Siciliana Fechada: apoia e4 e evita abrir o centro.',
          '...g6 e ...Bg7 miram d4; depois ...b5 avança na ala da dama.'],
      },
      plan: [
        ['Ataque no rei', 'd3 segura o centro e f4 ganha espaço para atacar.'],
      ],
    },
    'closed-sicilian-classical-variation': {
      moves: {
        'e4 c5 Nc3 Nc6': [
          'Controla d4 e e5.',
          'f4 prepara ataque no rei; g3 joga posicional.'],
        'e4 c5 Nc3 Nc6 g3': [
          'Fianqueto para apoiar e4 e pressionar d5.',
          '...g6, ...Bg7 e ...Rb8 com ...b5 atacam a ala da dama.'],
      },
    },
    'closed-sicilian-grand-prix-attack': {
      moves: {
        'e4 c5 Nc3 d6': [
          'Controla e5 e abre o bispo de c8.',
          'f4 é o Grand Prix, com ataque direto ao rei.'],
        'e4 c5 Nc3 d6 f4': [
          'Toma espaço na ala do rei e prepara f5.',
          '...g6 e ...e6 impedem f5 de funcionar; ...d5 contra-ataca.'],
      },
    },
    'sicilian-grand-prix-attack': {
      moves: {
        'e4 c5 f4': [
          'Grand Prix direto: espaço na ala do rei.',
          '...d5 aproveita que o cavalo ainda não está em c3.'],
      },
      plan: [
        ['Peças para o ataque', 'f4 já está; Nf3 e Bc4 miram f7.'],
        ['Romper com f5', 'f5 abre a coluna f. Cuidado com ...d5, que contra-ataca no centro.'],
      ],
    },
    'sicilian-bowdler-attack': {
      moves: {
        'e4 c5 Bc4': [
          'O bispo mira f7, mas pode ser chutado por ...e6 (Bowdler).',
          '...e6 e ...d5 ganham tempo no bispo.'],
      },
    },
    'smith-morra-gambit': {
      moves: {
        'e4 c5 d4': [
          'Gambito Smith-Morra: oferece um peão por desenvolvimento rápido.',
          'Capture; as pretas ficam bem se desenvolverem com cuidado.'],
        'e4 c5 d4 cxd4': [
          'Aceita o peão.',
          'c3 abre as colunas c e d para as torres.'],
        'e4 c5 d4 cxd4 c3': [
          'Abre linhas em troca do peão.',
          'Aceite com ...dxc3 e ...e6, ou devolva com ...d3 para tirar a iniciativa.'],
      },
      plan: [
        ['Peão por tempo', 'As brancas dão um peão e abrem as colunas c e d.'],
        ['Peças ativas', 'Bc4 mira f7.'],
        ['Torre contra a dama', 'A torre em d1 pressiona a coluna onde está a dama preta.'],
        ['Romper', 'e5 abre linhas no momento certo.'],
      ],
    },
    'smith-morra-gambit-dxc3': {
      why: 'Aceita o peão; exige cuidado com f7 e a coluna d.',
    },
    'smith-morra-gambit-nf6': {
      why: 'Recusa e ataca e4, transpondo para posições mais calmas.',
    },
    'french-defense': {
      moves: {
        'e4 e6': [
          'Francesa: prepara ...d5 com apoio firme, fechando o bispo de c8.',
          'd4 toma o centro inteiro.'],
      },
      plan: [
        ['Preparar ...d5', '...e6 apoia ...d5: as pretas vão bater em e4 no lance seguinte, em troca de fechar o bispo de c8.'],
      ],
    },
    'french-defense-main-line': {
      moves: {
        'e4 e6 d4': [
          'Monta o centro.',
          '...d5 ataca e4.'],
        'e4 e6 d4 d5': [
          'Desafia e4.',
          'Nc3, Nd2, e5 ou exd5: cada um muda a estrutura.'],
      },
      plan: [
        ['Bater em e4', '...d5 desafia e4 com o apoio de e6. As brancas precisam trocar, defender ou avançar.'],
        ['Atacar a base: d4', 'Se e4–e5, a cadeia branca se apoia em d4. É lá que se bate, com ...c5.'],
        ['Somar atacantes em d4', 'Cc6 e Db6 aumentam a pressão; a dama ainda olha b2.'],
        ['O cavalo do rei vai a f5', 'Por e7 até f5, é mais um atacante de d4.'],
        ['O bispo ruim', 'O bispo c8 fica preso atrás de e6. Com ...b6 e ...Ba6 você o troca pelo bom bispo branco.'],
      ],
    },
    'french-defense-advance-variation': {
      why: 'Ganha espaço e prende o bispo de c8 atrás de e6.',
      moves: {
        'e4 e6 d4 d5 e5': [
          'Avanço: fixa a cadeia d4-e5 e ganha espaço.',
          '...c5, ...Nc6 e ...Qb6 sufocam d4, a base.'],
      },
      plan: [
        ['Segurar a base', 'As pretas atacam d4 com ...c5; c3 sustenta a cadeia de peões.'],
        ['Mais um defensor', 'Nf3 protege d4 e e5, os dois peões que apertam as pretas.'],
        ['Bispo para o ataque', 'Em d3 o bispo aponta para h7, onde o rei preto costuma rocar.'],
      ],
    },
    'french-defense-tarrasch': {
      why: 'Defende e4 sem permitir a cravada com ...Bb4, porque c3 fica livre.',
      moves: {
        'e4 e6 d4 d5 Nd2': [
          'Tarrasch: defende e4 sem permitir a cravada.',
          '...c5 aproveita que d2 não pressiona d5.'],
      },
      plan: [
        ['Peças sem cravada', 'Nd2 evita ...Bb4 e deixa c3 livre para apoiar d4.'],
        ['Segurar d4', 'c3 recaptura em d4 se as pretas jogarem ...c5.'],
      ],
    },
    'french-defense-tarrasch-advance-variation': {
      moves: {
        'e4 e6 d4 d5 Nd2 Nf6': [
          'Ataca e4.',
          'e5 empurra o cavalo para d7.'],
        'e4 e6 d4 d5 Nd2 Nf6 e5': [
          'Ganha espaço.',
          '...Nfd7, ...c5 e ...f6 desmontam a cadeia.'],
      },
    },
    'french-defense-winawer': {
      moves: {
        'e4 e6 d4 d5 Nc3': [
          'Defende e4 com desenvolvimento ativo.',
          '...Bb4 crava; ...Nf6 pressiona.'],
        'e4 e6 d4 d5 Nc3 Bb4': [
          'Winawer: crava o defensor de e4.',
          'e5 fecha, e depois a3 força a troca em c3.'],
      },
      replies: {
        'e4 e6 d4 d5 Nc3': 'Defende e4 desenvolvendo e mantém a tensão.',
      },
      plan: [
        ['Cravada e ...c5', 'O bispo crava c3, tirando o defensor de e4, e ...c5 ataca d4.'],
        ['Somar em c3', '...Ne7 e ...Qa5 aumentam a pressão sobre o cavalo cravado.'],
      ],
    },
    'french-defense-winawer-advance-variation': {
      moves: {
        'e4 e6 d4 d5 Nc3 Bb4 e5': [
          'Ganha espaço e abre o ataque na ala do rei.',
          '...c5 ataca a base da cadeia.'],
      },
    },
    'french-defense-classical': {
      moves: {
        'e4 e6 d4 d5 Nc3 Nf6': [
          'Clássica: ataca e4 com o cavalo.',
          'Bg5 crava; e5 chuta.'],
      },
      plan: [
        ['Depois de e5, atacar', 'Se as brancas avançarem, o cavalo recua e ...c5 golpeia d4.'],
        ['Mais pressão', '...Nc6 ataca d4 e o bispo em e7 desfaz a cravada.'],
      ],
    },
    'french-defense-exchange-variation': {
      moves: {
        'e4 e6 d4 d5 exd5': [
          'Troca: posição simétrica e aberta.',
          '...exd5 finalmente solta o bispo.'],
        'e4 e6 d4 d5 exd5 exd5': [
          'Recaptura liberando o bispo de c8.',
          'c4 desequilibra pressionando d5.'],
      },
      plan: [
        ['Desenvolver simétrico', 'Sem a cadeia, o bispo de c8 fica livre; ...Bd6 mira h2.'],
        ['Peças ativas', '...Bf5 e ...Nc6 disputam e4 e d4.'],
      ],
    },
    'french-defense-exchange-variation-with-c4': {
      moves: {
        'e4 e6 d4 d5 exd5 exd5 c4': [
          'Ataca d5 para fugir da simetria.',
          '...Bb4+ e ...Nf6 desenvolvem com tempo.'],
      },
    },
    'caro-kann-defense': {
      moves: {
        'e4 c6': [
          'Caro-Kann: prepara ...d5 sem fechar o bispo de c8.',
          'd4 toma o centro inteiro antes de ...d5.'],
      },
      plan: [
        ['Preparar ...d5', 'c6 permite recapturar em d5 com peão, e o bispo de c8 continua livre.'],
      ],
    },
    'caro-kann-defense-hillbilly-attack': {
      moves: {
        'e4 c6 Bc4': [
          'O bispo mira f7, mas ...d5 ganha tempo (Hillbilly).',
          '...d5 bloqueia a diagonal com tempo.'],
      },
    },
    'caro-kann-defense-main-line': {
      moves: {
        'e4 c6 d4': [
          'Ocupa o centro com dois peões.',
          '...d5 é o sentido de ...c6: atacar e4.'],
        'e4 c6 d4 d5': [
          'Ataca e4 com apoio do peão c.',
          'e5 ganha espaço; exd5 simplifica; Nc3 mantém a tensão.'],
      },
      plan: [
        ['d5 com apoio de c6', 'Como na Francesa, ataca e4, mas sem prender o bispo de c8.'],
        ['Bispo sai antes', 'Com o centro fechado por e5, leve o bispo a f5 antes de jogar ...e6.'],
        ['Firmar e romper', '...e6 sustenta a estrutura e ...c5 ataca d4, a base de e5.'],
        ['Segundo atacante em d4', 'A casa c6 ficou livre para o cavalo.'],
      ],
    },
    'caro-kann-advance-variation': {
      moves: {
        'e4 c6 d4 d5 e5': [
          'Avanço: ganha espaço e prende o cavalo de g8 em sua casa natural.',
          '...Bf5 solta o bispo, depois ...e6 e ...c5 atacam a base.'],
        'e4 c6 d4 d5 e5 Bf5': [
          'O bispo sai antes de ...e6: a grande vantagem sobre a Francesa.',
          'h4 ou Nc3 com g4 perseguem o bispo.'],
      },
      replies: {
        'e4 c6 d4 d5 e5': 'Ganha espaço antes que as pretas aliviem a posição.',
      },
      plan: [
        ['...e6 depois do bispo', 'Com o bispo já fora, ...e6 fecha a cadeia sem prender peça nenhuma.'],
        ['Atacar a base', '...c5 golpeia d4, o peão que sustenta e5.'],
        ['Somar pressão', 'O cavalo em c6 também ataca d4; as brancas precisam manter defensores ali.'],
      ],
    },
    'caro-kann-exchange-variation': {
      moves: {
        'e4 c6 d4 d5 exd5': [
          'Troca para jogar uma posição aberta.',
          '...cxd5 mantém um peão central.'],
        'e4 c6 d4 d5 exd5 cxd5': [
          'Recaptura abrindo a coluna c.',
          'c4 (Panov) pressiona d5; Bd3 joga calmo.'],
      },
      plan: [
        ['Desenvolver', 'Estrutura simétrica: ...Nc6 olha d4.'],
        ['Cravar e só depois e6', '...Bg4 sai antes de ...e6, mantendo o bispo ativo.'],
      ],
    },
    'caro-kann-panov-botvinnik-attack': {
      moves: {
        'e4 c6 d4 d5 exd5 cxd5 c4': [
          'Ataque Panov: desafia d5 aceitando um peão d isolado com peças ativas.',
          '...Nf6 e ...e6; depois bloqueie d5 e ataque o isolado.'],
      },
      plan: [
        ['Pressionar d5', 'Nc3 soma ao peão c4 contra d5.'],
        ['Jogar com o isolado', 'Se sobrar um peão d isolado, as peças ganham casas: bispo para h7 e roque.'],
      ],
    },
    'caro-kann-classical': {
      moves: {
        'e4 c6 d4 d5 Nc3': [
          'Defende e4 desenvolvendo.',
          '...dxe4 cede o centro para soltar o bispo.'],
        'e4 c6 d4 d5 Nc3 dxe4': [
          'Troca no centro antes de desenvolver o bispo.',
          'Nxe4 centraliza o cavalo.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4': [
          'Cavalo ativo no centro.',
          '...Bf5 ataca o cavalo desenvolvendo.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5': [
          'Clássica: o bispo sai antes de ...e6 e ataca o cavalo.',
          'Ng3 devolve o ataque ao bispo.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3': [
          'Recua atacando o bispo.',
          '...Bg6 mantém o bispo ativo.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6': [
          'O bispo fica na diagonal, controlando e4.',
          'h4 ameaça h5 e prender o bispo.'],
      },
      replies: {
        'e4 c6 d4 d5 Nc3': 'Defende e4 com desenvolvimento e aceita a troca em boas condições.',
      },
      plan: [
        ['Preparar ...Ngf6', '...Nd7 permite recapturar em f6 sem dobrar peões.'],
        ['Fechar a estrutura', 'Com o bispo já fora, ...e6 é seguro.'],
      ],
    },
    'caro-kann-classical-attack': {
      moves: {
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4': [
          'Avança para ganhar espaço e forçar ...h6.',
          '...h6 abre h7 para o bispo fugir.'],
      },
    },
    'caro-kann-alien-gambit': {
      moves: {
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6': [
          'Desafia o cavalo já no centro, aceitando peões dobrados se trocar.',
          'Nxf6+ danifica a estrutura; Ng5 é a aposta agressiva.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5': [
          'Cavalo Alien: provoca ...h6 para sacrificar em f7.',
          'Não jogue ...h6: responda ...e6 ou ...Bg4 e chute depois.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6': [
          'Chuta o cavalo cedo demais, permitindo o sacrifício.',
          'Nxf7 tira o rei do abrigo; um lance antes, ...e6 evitava.'],
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': [
          'Sacrifica o cavalo para expor o rei preto.',
          'Aceite e devolva material com calma: ...Kxf7, ...e6 e desenvolvimento.'],
      },
      plan: [
        ['Bc4+: o rei não descansa', 'As pretas aceitam com ...Kxf7, que é o certo. Bc4+ dá xeque pela diagonal e obriga a decidir como cobrir f7.'],
        ['Desenvolver com tempo', '...e6 tapa a diagonal. Nf3 entra no jogo e já olha para e5, de onde o cavalo volta a incomodar o rei.'],
        ['Pressão em e6', 'Roque e Qe2: a dama mira e6, o peão que segura o bispo de c4. A compensação é o rei preto sem roque.'],
        ['Honestamente: é um blefe', 'Ne5 mantém o ataque, mas são uma peça por um peão. Se as pretas se defendem com calma, ficam melhor; o gambito vive de erros.'],
      ],
    },
    'caro-kann-alien-gambit-nd2-variation': {
      moves: {
        'e4 c6 d4 d5 Nd2': [
          'Defende e4 sem bloquear o peão c.',
          '...dxe4 volta à linha principal; ...g6 ataca d4 pela diagonal.'],
        'e4 c6 d4 d5 Nd2 dxe4': [
          'Troca para soltar o bispo.',
          'Nxe4 centraliza.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4': [
          'Cavalo no centro.',
          '...Nd7 prepara ...Ngf6 sem peões dobrados.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6': [
          'Questiona o cavalo central.',
          'Nxf6+ é o simples.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5': [
          'A armadilha Alien: espera ...h6.',
          '...e6 desenvolve e segura f7.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5 h6': [
          'O lance que o gambito queria: deixa f7 para o sacrifício.',
          'Nxf7 explora; a cura é ...e6 no lance anterior.'],
        'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7': [
          'Arranca o rei preto para o centro por uma peça.',
          'Capture, jogue ...e6 e cubra g6; a peça a mais vale.'],
      },
    },
    'scandinavian-defense': {
      moves: {
        'e4 d5': [
          'Escandinava: ataca e4 no primeiro lance.',
          'exd5 é o teste; a dama preta vai perder tempo.'],
      },
      plan: [
        ['Trocar e4 no lance 1', '...d5 elimina o peão central; a dama recaptura.'],
        ['Tirar a dama do ataque', 'Quando Cc3 atacar, ...Da5 mantém a dama ativa, olhando para c3.'],
        ['Estrutura sólida', '...c6 dá um refúgio à dama e ...Bf5 desenvolve antes de ...e6.'],
      ],
    },
    'tennison-gambit': {
      moves: {
        'e4 d5 Nf3': [
          'Gambito Tennison: ignora o peão para atacar f7 com Ng5.',
          'Aceite e jogue com atenção em f7; ...e6 é o lance seguro depois.'],
      },
      plan: [
        ['Ng5 atrás do peão', 'O cavalo ataca e4 e já olha para f7, a casa que só o rei defende.'],
        ['Abrir o bispo', 'd3 oferece um segundo peão para o bispo de f1 sair com tempo.'],
        ['A rampa do míssil', 'O bispo mira h7 e o cavalo mira f7. Se vier ...h6??, Nxf7! Kxf7 Bg6+ ganha a dama.'],
      ],
    },
    'intercontinental-ballistic-missile-opening': {
      moves: {
        'e4 d5 Nf3 dxe4': [
          'Aceita o peão.',
          'Ng5 recupera o peão mirando f7.'],
        'e4 d5 Nf3 dxe4 Ng5': [
          'Ataca e4 e olha para f7.',
          '...Nf6 ou ...Bf5 defendem sem criar fraquezas.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6': [
          'Defende e4 desenvolvendo.',
          'd3 oferece outro peão pela armadilha.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3': [
          'Convida ...exd3 para o bispo sair apontando para h7.',
          '...Bg4 ou ...e5 devolvem o peão sem riscos.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3': [
          'Captura o segundo peão.',
          'Bxd3 desenvolve com as duas ameaças armadas.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3': [
          'O bispo mira g6 e h7; a armadilha está montada.',
          '...Nc6 ou ...e6 seguram; ...h6 e ...g6 perdem para o sacrifício em f7.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6': [
          'O erro: chuta o cavalo e abre g6.',
          'Nxf7 inicia a combinação (o "míssil").'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7': [
          'Sacrifício para atrair o rei a f7.',
          'A captura parece obrigatória e é aí que vem Bg6+.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7': [
          'O rei captura e abandona a defesa da dama no lance seguinte.',
          'Bg6+ desvia o rei.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6': [
          'Desvio: obriga o rei a sair da proteção da dama.',
          'Recusar também é ruim; o problema foi ...h6.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6 Kxg6': [
          'O rei pega o bispo e solta a dama.',
          'Qxd8 colhe a dama.'],
        'e4 d5 Nf3 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6 Kxg6 Qxd8': [
          'Colhe a dama: o objetivo de toda a sequência.',
          'Não há conserto; a lição é não jogar ...h6.'],
      },
      plan: [
        ['O saldo do míssil', 'Dama por cavalo, bispo e um peão. A dama já ataca c7 e c8 antes de as pretas se organizarem.'],
        ['Não deixe a dama presa', 'Recue para d3: a dama escapa do território inimigo e volta a mirar o rei em g6.'],
        ['Terminar o desenvolvimento', 'Nc3 e Bf4 entram em jogo. Três peças menores não coordenadas perdem para dama ativa.'],
        ['Roque grande', 'O rei vai para o lado seguro e a torre entra na coluna d. A armadilha só funciona contra ...h6; contra ...Nc6 ou ...e6 as brancas ficam piores.'],
      ],
    },
    'modern-scandinavian-defense': {
      moves: {
        'e4 d5 exd5': [
          'Ganha o peão e obriga as pretas a perder um tempo recuperando.',
          '...Qxd5 recupera já; ...Nf6 recupera depois com o cavalo.'],
        'e4 d5 exd5 Nf6': [
          'Recupera o peão com o cavalo, sem expor a dama.',
          'd4 e Nf3 devolvem o peão por centro; c4 tenta segurá-lo.'],
      },
      replies: {
        'e4 d5 exd5': 'Ganha tempo depois: a dama preta que recapturar será atacada por Cc3.',
      },
      plan: [
        ['Recuperar com o cavalo', '...Nxd5 recupera o peão sem expor a dama.'],
        ['Desenvolver o bispo', '...Bg4 sai cedo e atrapalha o desenvolvimento branco.'],
      ],
    },
    'scandinavian-icelandic-gambit': {
      moves: {
        'e4 d5 exd5 Nf6 c4': [
          'Tenta segurar d5.',
          '...c6 ou ...e6 oferecem o peão por desenvolvimento (Islandês).'],
      },
    },
    'scandinavian-defense-main-line': {
      moves: {
        'e4 d5 exd5 Qxd5': [
          'Recupera o peão, mas a dama sai cedo.',
          'Nc3 ataca a dama e ganha um tempo.'],
        'e4 d5 exd5 Qxd5 Nc3': [
          'Desenvolve atacando a dama.',
          'A dama precisa escolher: ...Qa5 ou ...Qd6 ficam ativas.'],
        'e4 d5 exd5 Qxd5 Nc3 Qa5': [
          'A dama crava de longe o cavalo quando d4 sair e fica segura.',
          'd4 e Bd2 descobrem um ataque contra a dama.'],
      },
      plan: [
        ['Casa para a dama', '...c6 abre o recuo para a dama; ...Bf5 ativa o bispo.'],
        ['Cravar c3', 'A dama em a5 e ...Bb4 atacam o cavalo.'],
      ],
    },
    'scandinavian-modern-variation': {
      moves: {
        'e4 d5 exd5 Qxd5 Nc3 Qa5 d4': [
          'Toma o centro e abre o bispo de c1.',
          '...c6 dá retirada à dama; ...Nf6 desenvolve.'],
      },
    },
    'alekhines-defense': {
      moves: {
        'e4 Nf6': [
          'Alekhine: provoca e5 para atacar o centro depois.',
          'e5 aceita o convite; Nc3 é o caminho calmo.'],
      },
      plan: [
        ['Provocar', 'O cavalo ataca e4 e convida o peão a avançar.'],
        ['Deixar avançar', 'Cada avanço cria um alvo.'],
        ['Atacar a ponta', '...d6 desafia e5.'],
        ['Tirar o defensor', 'Bg4 crava o cavalo que apoia e5 e Cc6 aumenta a pressão.'],
      ],
    },
    'alekhines-defense-main-line': {
      moves: {
        'e4 Nf6 e5': [
          'Ganha espaço e chuta o cavalo.',
          '...Nd5 e depois ...d6 minam o peão avançado.'],
        'e4 Nf6 e5 Nd5': [
          'O cavalo se centraliza e espera os peões virarem alvo.',
          'd4 apoia e5 sem exagerar.'],
        'e4 Nf6 e5 Nd5 d4': [
          'Apoia e5 e abre o bispo de c1.',
          '...d6 ataca logo a ponta do centro.'],
        'e4 Nf6 e5 Nd5 d4 d6': [
          'Desafia e5 para trocar o peão que aperta.',
          'Nf3 mantém e5 com calma; não troque sem motivo.'],
      },
      replies: {
        'e4 Nf6 e5': 'Expulsa o cavalo e ganha espaço.',
      },
    },
    'alekhines-defense-four-pawns-attack': {
      moves: {
        'e4 Nf6 e5 Nd5 c4': [
          'Ganha mais espaço chutando o cavalo (Quatro Peões).',
          'Recue e ataque a base com ...d6.'],
        'e4 Nf6 e5 Nd5 c4 Nb6': [
          'O cavalo recua atacando c4.',
          'd4 sustenta o centro e c4.'],
        'e4 Nf6 e5 Nd5 c4 Nb6 d4': [
          'Monta o centro grande; falta desenvolver as peças.',
          '...d6, ...dxe5 e ...Nc6 cercam d4.'],
      },
    },
    'alekhines-defense-nc3': {
      why: 'Defende e4 com calma e evita entregar alvos.',
    },
    'pirc-defense': {
      moves: {
        'e4 d6': [
          'Pirc: deixa as brancas ocuparem o centro para atacá-lo depois.',
          'd4 aceita o espaço oferecido.'],
      },
      plan: [
        ['Provocar o centro', 'As pretas deixam as brancas avançar e atacam depois. Cf6 começa batendo em e4.'],
        ['Bispo na diagonal longa', '...g6 e ...Bg7 pressionam d4.'],
        ['Roque e ruptura', 'Com o rei seguro, ...e5 (ou ...c5) ataca d4.'],
      ],
    },
    'pirc-defense-main-line': {
      moves: {
        'e4 d6 d4': [
          'Monta o centro completo.',
          '...Nf6 e ...g6 começam a pressionar.'],
        'e4 d6 d4 Nf6': [
          'Ataca e4 e força Nc3.',
          'Nc3 defende e4 naturalmente.'],
        'e4 d6 d4 Nf6 Nc3': [
          'Defende e4.',
          '...g6 e ...Bg7 miram d4.'],
        'e4 d6 d4 Nf6 Nc3 g6': [
          'Prepara o bispo em g7.',
          'Be3 com Qd2 e Bh6 troca o bispo; f4 ataca.'],
      },
      replies: {
        'e4 d6 d4': 'Ocupa o centro inteiro enquanto as pretas jogam devagar.',
      },
    },
    'pirc-defense-austrian-attack': {
      moves: {
        'e4 d6 d4 Nf6 Nc3 g6 f4': [
          'Ataque Austríaco: três peões no centro.',
          '...Bg7 e depois ...c5 quebram d4.'],
      },
    },
    'pirc-defense-150-attack': {
      moves: {
        'e4 d6 d4 Nf6 Nc3 g6 Be3': [
          'Ataque 150: prepara Qd2, Bh6 e roque grande.',
          '...c6 e ...b5 correm na ala da dama antes do ataque.'],
      },
    },
    'modern-defense': {
      moves: {
        'e4 g6': [
          'Moderna: fianqueto para atacar o centro de longe.',
          'd4 e Nc3 tomam todo o centro.'],
      },
      plan: [
        ['Bispo contra o centro', 'O bispo em g7 pressiona d4 de longe.'],
        ['Segundo atacante', 'Cc6 soma pressão em d4.'],
        ['Terceiro golpe', '...e5 força o centro a decidir.'],
      ],
    },
    'modern-defense-classical-variation': {
      moves: {
        'e4 g6 d4': [
          'Completa o centro.',
          '...Bg7 mira d4.'],
        'e4 g6 d4 Bg7': [
          'O bispo pressiona d4.',
          'Apoie d4 com Nc3 e Be3.'],
        'e4 g6 d4 Bg7 Nc3': [
          'Defende e4 e controla d5.',
          '...d6 e ...c6 preparam ...b5 ou ...e5.'],
        'e4 g6 d4 Bg7 Nc3 d6': [
          'Impede e5 e prepara a ruptura.',
          'Be3 e Qd2 preparam Bh6, trocando o bispo principal.'],
      },
      replies: {
        'e4 g6 d4': 'Toma o centro: o fianqueto demora a pressioná-lo.',
      },
    },
    'owens-defense': {
      moves: {
        'e4 b6': [
          'Owen: fianqueto para pressionar e4 pela diagonal.',
          'd4 e Bd3 defendem e4 e dominam o centro.'],
      },
    },
    'barnes-defense': {
      moves: {
        'e4 f6': [
          'Barnes: tira a melhor casa do cavalo e enfraquece o rei.',
          'd4 e Bd3 miram a diagonal fraca.'],
      },
    },
    'nimzowitsch-defense': {
      moves: {
        'e4 Nc6': [
          'Nimzowitsch: desenvolve e pressiona d4 antes de mover peões.',
          'd4 toma o centro e o cavalo tem de se explicar.'],
      },
    },
    'queens-pawn-opening': {
      moves: {
        'd4': [
          'Ocupa o centro, controla e5 e c5 e abre o bispo de c1. O peão já nasce defendido pela dama.',
          '...d5 ou ...Nf6 impedem e4 e disputam o centro.'],
      },
      plan: [
        ['Centro protegido', 'd4 controla e5 e c5 e já nasce defendido pela dama.'],
        ['Desenvolver o bispo', 'O bispo de c1 sai antes de e3.'],
      ],
    },
    'queens-pawn-game': {
      moves: {
        'd4 d5': [
          'Impede e4 e ocupa o centro de forma simétrica.',
          'c4 ataca d5 para ganhar o centro.'],
      },
      plan: [
        ['Controlar e4', '...d5 e ...Nf6 impedem e4.'],
        ['Responder no centro', '...c5 é a forma das pretas desafiarem d4.'],
      ],
    },
    'queens-gambit': {
      moves: {
        'd4 d5 c4': [
          'Gambito da Dama: oferece o peão de ala para desviar o peão d5 do centro.',
          'Sustente d5 com ...e6 ou ...c6, ou capture e use o tempo para jogar ...c5.'],
      },
      plan: [
        ['Desviar o peão d5', 'c4 ataca d5. Se as pretas capturam, cedem o centro.'],
        ['Segundo atacante', 'Cc3 soma pressão em d5.'],
        ['Cravar o defensor', 'O cavalo f6 defende d5. Bg5 o prende à dama.'],
        ['Torre na coluna c', 'Depois de cxd5 exd5, a torre pressiona c7.'],
        ['Ataque da minoria', 'b4–b5 ataca c6 e deixa um peão fraco nas pretas.'],
      ],
    },
    'queens-gambit-declined': {
      why: 'Sustenta d5 com peão: se houver troca, outro peão recaptura.',
      moves: {
        'd4 d5 c4 e6': [
          'Gambito da Dama Recusado: segura d5 com um peão e abre o bispo de f8.',
          'cxd5 exd5 define a estrutura e permite o ataque de minoria com b4-b5.'],
      },
      plan: [
        ['Desenvolver e rocar', '...e6 mantém d5; o preço é o bispo de c8 fechado.'],
        ['Libertar com ...c5', 'Quando prontas, ...c5 desafia d4 e abre a posição.'],
      ],
    },
    'queens-gambit-declined-orthodox': {
      moves: {
        'd4 d5 c4 e6 Nc3': [
          'Aumenta a pressão sobre d5.',
          '...Nf6 defende d5 e mantém a posição firme.'],
        'd4 d5 c4 e6 Nc3 Nf6': [
          'Segunda defesa de d5 e controle de e4.',
          'Bg5 crava o defensor.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5': [
          'Crava o cavalo que sustenta d5 e prepara e3.',
          '...Be7 desfaz a cravada; ...h6 pergunta ao bispo.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7': [
          'Desfaz a cravada e prepara o roque.',
          'e3 e Rc1 preparam pressão na coluna c.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3': [
          'Apoia c4 e d4 e abre o bispo de f1.',
          '...h6 com ...b6 ou ...Ne4 aliviam o aperto.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O': [
          'Rei seguro antes de romper com ...c5.',
          'Rc1 antecipa a abertura da coluna c.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3': [
          'Desenvolve e controla e5.',
          '...Ne4 força trocas e reduz a falta de espaço.'],
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7': [
          'Apoia ...c5 sem bloquear o peão c.',
          'Rc1 faz ...c5 ter um preço na coluna aberta.'],
      },
    },
    'queens-gambit-accepted': {
      moves: {
        'd4 d5 c4 dxc4': [
          'Aceita o gambito para desenvolver e golpear com ...c5, não para ficar com o peão.',
          'e3 ou e4 recuperam o peão e deixam as brancas com o centro.'],
      },
      plan: [
        ['Recuperar o peão', 'e3 abre o bispo, que recupera em c4 mirando f7.'],
        ['Desenvolver', 'Rei seguro antes de avançar.'],
        ['Centro grande', 'e4 toma espaço.'],
        ['Armadilha se segurarem o peão', 'Com ...b5 e ...c6, troque em b5: Df3 ataca a torre em a8 pela diagonal.'],
      ],
    },
    'queens-gambit-accepted-nf3': {
      why: 'Desenvolve e impede ...e5 antes de recuperar o peão.',
    },
    'queens-gambit-accepted-e3': {
      why: 'Abre o bispo para recapturar em c4 imediatamente.',
    },
    'slav-defense': {
      why: 'Sustenta d5 sem prender o bispo de c8.',
      moves: {
        'd4 d5 c4 c6': [
          'Eslava: apoia d5 sem prender o bispo de c8.',
          'Nc3 e e3 ou Qb3 pressionam enquanto o bispo pensa onde ir.'],
      },
      plan: [
        ['Apoiar sem fechar', 'c6 defende d5 e deixa o bispo c8 livre.'],
        ['Bispo para fora', 'Desenvolva o bispo antes de ...e6.'],
        ['Capturar e segurar', 'Com c6 no lugar, ...b5 pode defender o peão c4.'],
        ['Cravar c3', 'Bb4 prende o cavalo que quer jogar e4.'],
      ],
    },
    'semi-slav-defense': {
      moves: {
        'd4 d5 c4 c6 Nf3': [
          'Desenvolve e apoia e5, sem pressa de definir o centro.',
          '...Nf6 e, se possível, ...dxc4 com ...Bf5.'],
        'd4 d5 c4 c6 Nf3 Nf6': [
          'Reforça d5 e desenvolve.',
          'Nc3 aumenta a pressão sobre d5.'],
        'd4 d5 c4 c6 Nf3 Nf6 Nc3': [
          'Ataca d5 pela segunda vez e prepara e4.',
          '...e6 (Semi-Eslava) segura tudo; ...dxc4 ganha tempo antes de e4.'],
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6': [
          'Semi-Eslava: triângulo sólido, preparando ...dxc4 com ...b5.',
          'Bg5 crava; e3 segura c4 antes que ...b5 valha a pena.'],
      },
      replies: {
        'd4 d5 c4 c6 Nf3': 'Desenvolve e protege d4 antes de decidir o centro.',
      },
      plan: [
        ['Pegar e segurar', 'A ameaça é capturar em c4 e guardar o peão com ...b5.'],
        ['Soltar o bispo', '...Bb7 e ...c5 ativam tudo de uma vez.'],
      ],
    },
    'albin-countergambit': {
      why: 'Albin: contra-ataca d4 e cria um peão avançado que incomoda.',
      moves: {
        'd4 d5 c4 e5': [
          'Contragambito Albin: cede o peão para cravar um peão em d4.',
          'Capture com dxe5, mas evite e3 cedo demais.'],
      },
      plan: [
        ['Peão cravado no campo branco', '...d4 tira casas das brancas em troca do peão.'],
        ['Recuperar o peão', '...Nc6 ataca e5 e o bispo apoia o ataque.'],
      ],
    },
    'albin-countergambit-lasker-trap': {
      moves: {
        'd4 d5 c4 e5 dxe5': [
          'Ganha o peão oferecido.',
          '...d4 é o sentido do gambito: um espinho no campo branco.'],
        'd4 d5 c4 e5 dxe5 d4': [
          'O peão avançado tira c3 e e3 das peças brancas.',
          'Nf3 e g3 desenvolvem e cercam d4; e3 imediato cai numa armadilha.'],
        'd4 d5 c4 e5 dxe5 d4 e3': [
          'O erro conhecido: parece eliminar d4, mas enfraquece a diagonal do rei.',
          '...Bb4+ ganha tempo com xeque e inicia a Armadilha Lasker.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4': [
          'Xeque que obriga a bloquear antes que d4 seja capturado.',
          'Bd2 é o bloqueio natural; depois de ...dxe3 use fxe3, nunca Bxb4.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2': [
          'Bloqueia o xeque e oferece a troca de bispos.',
          '...dxe3 ignora o ataque ao bispo, porque a ameaça em f2 é maior.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3': [
          'O peão avança sobre f2 deixando o bispo pendurado de propósito.',
          'fxe3 é o certo: Bxb4 perde para ...exf2+.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4': [
          'Pega o bispo e cai na armadilha: falta defender f2.',
          '...exf2+ arrasta o rei para e2 e prepara a subpromoção.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2': [
          'Xeque: o rei não pode capturar sem perder a dama para o desvio.',
          'Só resta Ke2; a lição é não ter capturado em b4.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2 Ke2': [
          'O rei foge sem abandonar a dama.',
          '...fxg1=C+ é o golpe: promover a cavalo dá xeque.'],
        'd4 d5 c4 e5 dxe5 d4 e3 Bb4 Bd2 dxe3 Bxb4 exf2 Ke2 fxg1=N': [
          'Promove a cavalo para dar xeque; com uma dama não haveria xeque e o ataque pararia.',
          'A menos ruim é Ke1; a defesa de verdade era ter jogado fxe3 antes.'],
      },
    },
    'queens-pawn-game-2-nf3': {
      moves: {
        'd4 d5 Nf3': [
          'Desenvolve e controla e5, mantendo a opção de c4.',
          '...c5 é a ruptura natural contra d4.'],
      },
    },
    'london-system': {
      moves: {
        'd4 d5 Bf4': [
          'Londres: o bispo controla e5 antes de e3.',
          '...c5 e ...Qb6 atacam d4 e b2.'],
      },
      plan: [
        ['Bispo fora da cadeia', 'O bispo sai antes de e3 e mira c7.'],
        ['Pirâmide', 'e3 e c3 seguram d4; o esquema serve contra quase tudo.'],
        ['Cavalo em e5', 'Apoiado por d4 e pelo bispo, o cavalo se instala em e5 e olha f7.'],
        ['Apontar para h7', 'Bd3 mira o roque preto.'],
        ['Reforços', 'Cd2 e Df3 trazem mais peças para o ataque.'],
      ],
    },
    'london-system-c5': {
      why: 'Ataca d4, a base do esquema Londres, antes que fique confortável.',
    },
    'london-system-nf6': {
      why: 'Desenvolve e controla e4, mantendo as opções.',
    },
    'blackmar-diemer-gambit': {
      moves: {
        'd4 d5 e4': [
          'Gambito Blackmar-Diemer: entrega um peão por linhas abertas e desenvolvimento.',
          'Aceitar é bom: devolva material se preciso e desenvolva. ...c6 transpõe à Caro-Kann.'],
      },
      plan: [
        ['Oferecer o peão e', 'Cc3 pressiona e4.'],
        ['Abrir a coluna f', 'f3 desafia o peão.'],
        ['Desenvolvimento por um peão', 'Peças saem rápido e miram f7.'],
        ['Segundo atacante em f7', 'O cavalo vai de f3 a e5.'],
      ],
    },
    'blackmar-diemer-gambit-main-line': {
      moves: {
        'd4 d5 e4 dxe4': [
          'Aceita o peão.',
          'Nc3 ataca e4 e prepara f3.'],
        'd4 d5 e4 dxe4 Nc3': [
          'Ataca o peão e4 desenvolvendo.',
          '...Nf6 defende o peão e desenvolve.'],
        'd4 d5 e4 dxe4 Nc3 Nf6': [
          'Defende e4 e controla d5.',
          'f3 abre a coluna f para o ataque.'],
        'd4 d5 e4 dxe4 Nc3 Nf6 f3': [
          'Desafia e4 para abrir a coluna f e ganhar tempo de desenvolvimento.',
          '...exf3 aceita e depois ...g6 ou ...e6 fecham as linhas; ...e3 devolve e fecha o jogo.'],
      },
      replies: {
        'd4 d5 e4 dxe4': 'Aceita o peão: com cuidado, o material extra conta no final.',
      },
    },
    'indian-defense': {
      moves: {
        'd4 Nf6': [
          'Impede e4 e deixa em aberto qual defesa índia jogar.',
          'c4 toma espaço e prepara Nc3 com e4.'],
      },
      plan: [
        ['Controlar e4 com peças', '...Nf6 já impede e4; as pretas escolhem o sistema depois.'],
      ],
    },
    'london-system-2': {
      moves: {
        'd4 Nf6 Bf4': [
          'O bispo sai antes de e3 fechá-lo e controla e5 (Londres).',
          '...c5 e ...Qb6 atacam b2, que o bispo deixou para trás.'],
      },
    },
    'london-system-2-c5': {
      why: 'Ataca d4 cedo; a dama pode depois mirar b2, que o bispo deixou.',
    },
    'trompowsky-attack': {
      moves: {
        'd4 Nf6 Bg5': [
          'Ameaça trocar em f6 e estragar os peões pretos (Trompowsky).',
          '...Ne4 foge da troca e chuta o bispo, ganhando tempo.'],
      },
      plan: [
        ['Ameaçar dobrar', 'Bxf6 estragaria a estrutura preta.'],
        ['Aproveitar a cravada', 'Com f6 preso à dama, e4 entra.'],
        ['Roque grande', 'Torre na coluna d e peões do rei livres.'],
      ],
    },
    'trompowsky-attack-ne4': {
      why: 'Foge da troca em f6 e ataca o bispo, ganhando tempo.',
    },
    'trompowsky-attack-e6': {
      why: 'A dama passa a proteger f6, então não há peões dobrados.',
    },
    'kings-indian-defense': {
      moves: {
        'd4 Nf6 c4': [
          'Ganha espaço, controla d5 e prepara Nc3 com e4.',
          'Contra-ataque o centro: ...c5, ...e5 ou ...d5.'],
        'd4 Nf6 c4 g6': [
          'Deixa as brancas montarem o centro para atacá-lo depois com o bispo em g7.',
          'Ocupe o centro, mas mantenha d4 defendido.'],
      },
      plan: [
        ['Deixar o centro para depois', 'O rei sai do centro antes de atacar os peões brancos.'],
        ['O golpe ...e5', '...d6 e ...e5 desafiam d4, com o bispo atrás.'],
      ],
    },
    'grunfeld-defense': {
      moves: {
        'd4 Nf6 c4 g6 Nc3': [
          'Prepara e4.',
          '...d5 (Grünfeld) ataca o centro na hora.'],
        'd4 Nf6 c4 g6 Nc3 d5': [
          'Grünfeld: desafia o centro imediatamente, aceitando que as brancas o ampliem.',
          'cxd5 e e4 montam o centro; mantenha d4 sólido contra ...c5.'],
      },
      plan: [
        ['Atacar o centro já', '...d5 desafia c4.'],
        ['Deixar o centro crescer', 'As brancas ganham um centro grande, que vira alvo.'],
        ['Dois atacantes em d4', 'Bg7 e c5 miram a mesma casa.'],
        ['Terceiro atacante e cravada', 'Cc6 ataca d4 e Bg4 crava o defensor.'],
      ],
    },
    'grunfeld-defense-cxd5': {
      why: 'Troca o peão c por um central e permite montar d4 e e4.',
    },
    'kings-indian-classical-variation': {
      moves: {
        'd4 Nf6 c4 g6 Nc3 Bg7': [
          'O bispo mira d4 e c3 e libera o roque.',
          'e4 ganha espaço máximo antes das rupturas pretas.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4': [
          'Centro com três peões: espaço enorme, mas cada um precisa de apoio.',
          '...d6 e depois ...e5 ou ...c5 golpeiam d4.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6': [
          'Impede e5 e prepara a ruptura ...e5 (Índia do Rei).',
          'Apoie o centro com Nf3 e Be2 antes de avançar.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3': [
          'Desenvolve e defende d4 e e5 contra a ruptura.',
          '...Bg4 crava o defensor de d4.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O': [
          'Põe o rei a salvo antes de abrir o centro.',
          'Be2 e O-O completam o desenvolvimento; h3 impede ...Bg4.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2': [
          'Desenvolve discretamente e prepara o roque, sem obstruir o centro.',
          '...e5 é a ruptura principal; depois ...Nc6 e ...f5.'],
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5': [
          'A ruptura: ataca d4 e abre caminho para ...f5 na ala do rei.',
          'd5 fecha o centro e passa a luta para a ala da dama com c5.'],
      },
      plan: [
        ['Desafiar d4', '...e5, com o bispo de g7 atrás, força as brancas a decidir o centro.'],
        ['Centro fechou: preparar ...f5', 'Após d5, tire o cavalo de f6 e avance o peão f contra e4.'],
        ['Avalanche no rei', '...f4 e ...g5 ganham espaço onde está o rei branco.'],
        ['Abrir o roque', 'O cavalo volta a f6 e ...g4 abre linhas.'],
      ],
    },
    'kings-indian-classical-variation-castle': {
      why: 'Guarda o rei e mantém a tensão, sem liberar o bispo de g7.',
    },
    'kings-indian-classical-variation-d5': {
      why: 'Fecha o centro, cala o bispo de g7 e dá espaço na ala da dama.',
    },
    'budapest-gambit': {
      moves: {
        'd4 Nf6 c4 e5': [
          'Gambito Budapeste: ataca d4 já e busca jogo de peças rápido.',
          'Aceite com dxe5 e, em vez de segurar o peão a todo custo, desenvolva.'],
      },
      plan: [
        ['Recuperar o peão', 'O cavalo vai a g4 atacar e5.'],
        ['Somar atacantes', 'Cc6 ataca e5 outra vez e Bc5 mira f2.'],
        ['Armadilha do mate sufocado', 'Se as brancas capturam o bispo com axb4, ...Cd3 é mate: o peão e2 está cravado pela dama.'],
      ],
    },
    'budapest-gambit-dxe5': {
      why: 'Aceita o peão; devolvê-lo na hora certa dá jogo melhor.',
    },
    'catalan-opening': {
      moves: {
        'd4 Nf6 c4 e6': [
          'Prepara ...Bb4 ou ...b6 e mantém ...d5 à mão.',
          'Nc3 permite ...Bb4; Nf3 ou g3 o evitam.'],
        'd4 Nf6 c4 e6 g3': [
          'Catalã: o bispo em g2 vai pressionar d5 e a ala da dama.',
          '...d5 e, na hora certa, ...dxc4 fazem o peão custar tempo às brancas.'],
      },
      plan: [
        ['Bispo na diagonal longa', 'Bg2 pressiona o centro e a ala da dama.'],
        ['Rei seguro', 'Termine o desenvolvimento.'],
        ['Recuperar o peão', 'Se ...dxc4, Da4 vai buscá-lo.'],
        ['Ataque descoberto', 'Tirar o cavalo de f3 abre o bispo até b7.'],
      ],
    },
    'catalan-opening-d5': {
      why: 'Ocupa o centro antes que o bispo de g2 o domine.',
    },
    'catalan-opening-c5': {
      why: 'Ataca d4 e tira apoio da estrutura branca.',
    },
    'nimzo-indian-defense': {
      moves: {
        'd4 Nf6 c4 e6 Nc3': [
          'Apoia e4, o grande objetivo das brancas.',
          '...Bb4 crava o cavalo e impede e4.'],
        'd4 Nf6 c4 e6 Nc3 Bb4': [
          'Nimzo-Índia: crava o cavalo para segurar e4 e, se trocar, dobrar os peões c.',
          'Qc2 recaptura de dama sem dobrar peões; a3 pergunta ao bispo.'],
      },
      plan: [
        ['A cravada', 'O bispo crava c3 e impede e4.'],
        ['Dobrar os peões', 'Trocando em c3, as brancas ficam com peões dobrados.'],
        ['Atacar o peão fraco', 'O bispo em a6 mira c4, que não pode ser defendido por peão.'],
        ['Segundo atacante em c4', 'O cavalo vai por c6 até a5.'],
      ],
    },
    'nimzo-indian-defense-qc2': {
      why: 'Defende c3 com a dama: se houver troca, os peões não dobram.',
    },
    'nimzo-indian-defense-e3': {
      why: 'Termina o desenvolvimento e apoia d4, aceitando peões dobrados.',
    },
    'queens-indian-defense': {
      moves: {
        'd4 Nf6 c4 e6 Nf3': [
          'Desenvolve sem permitir a cravada da Nimzo.',
          '...b6 e ...Bb7 passam a disputar e4 de longe.'],
        'd4 Nf6 c4 e6 Nf3 b6': [
          'Índia da Dama: o bispo vai a b7 ou a6 para controlar e4.',
          'g3 e Bg2 opõem um bispo na mesma diagonal.'],
      },
      plan: [
        ['Bispo domina e4', 'O bispo em b7 controla a casa que as brancas querem.'],
        ['Ocupar e4', 'Depois do roque, o cavalo salta para e4.'],
      ],
    },
    'benoni-defense': {
      moves: {
        'd4 Nf6 c4 c5': [
          'Ataca d4 de lado para as brancas avançarem e deixarem casas fracas (Benoni).',
          'd5 ganha espaço e evita a troca.'],
        'd4 Nf6 c4 c5 d5': [
          'Avança em vez de trocar, apertando as pretas na ala do rei e no centro.',
          '...e6 ou ...b5 minam a base e a ponta do peão d5.'],
      },
      plan: [
        ['Desequilibrar', 'A troca dá às pretas maioria de peões na ala da dama.'],
        ['Bispo ativo', 'Bg7 pressiona c3, defensor de e4.'],
        ['Pressionar e4', 'A torre é o segundo atacante de e4.'],
        ['Avançar a maioria', '...b5 ganha espaço.'],
      ],
    },
    'benko-gambit': {
      why: 'Benko: oferece um peão para abrir as colunas a e b.',
      moves: {
        'd4 Nf6 c4 c5 d5 b5': [
          'Gambito Benko: entrega um peão para abrir as colunas a e b para as torres.',
          'Aceite com cxb5 e devolva material quando a pressão apertar, ou recuse com Nf3.'],
      },
      plan: [
        ['Peão por colunas abertas', 'As pretas trocam um peão por pressão duradoura.'],
        ['Diagonal contra b2', 'Bg7 mira b2.'],
        ['Segundo atacante em b2', 'A dama entra pela coluna b.'],
        ['Torres em a e b', 'As duas torres pressionam a2 e b2.'],
      ],
    },
    'benko-gambit-cxb5': {
      why: 'Aceita o peão e obriga as pretas a provarem a compensação.',
    },
    'benko-gambit-nf3': {
      why: 'Recusa a abertura das colunas e desenvolve.',
    },
    'benoni-defense-e6': {
      why: 'Ataca a ponta d5 imediatamente.',
    },
    'kings-indian-2-nf3': {
      moves: {
        'd4 Nf6 Nf3': [
          'Desenvolve, controla e5 e adia a escolha da formação.',
          '...c5 ou ...d5 disputam d4 antes que as brancas se arrumem.'],
        'd4 Nf6 Nf3 g6': [
          'Prepara Bg7 para pressionar d4 pela grande diagonal.',
          'Um centro com c4 e e4 limita o bispo; na Londres, c3 o embota.'],
      },
    },
    'london-system-3': {
      moves: {
        'd4 Nf6 Nf3 e6': [
          'Abre o bispo de f8 e prepara ...d5 ou ...c5.',
          'c4 entra na Índia da Dama; Bg5 crava o cavalo.'],
        'd4 Nf6 Nf3 e6 Bf4': [
          'Londres: o bispo controla e5 fora da cadeia de peões.',
          '...c5 com ...Qb6 pressiona b2 e d4; ...Bd6 troca o bom bispo.'],
      },
    },
    'jobava-london-system': {
      moves: {
        'd4 Nf6 Nc3': [
          'Prepara e4 ou um sistema com Bf4 (Jobava), aceitando bloquear o peão c.',
          '...d5 segura e4; depois ...c5 ataca d4, que c3 não poderá apoiar.'],
        'd4 Nf6 Nc3 d5': [
          'Impede e4 e finca um peão no centro.',
          'Bf4 e Nb5 miram c7, a casa fraca.'],
        'd4 Nf6 Nc3 d5 Bf4': [
          'Londres Jobava: o bispo e o cavalo (via b5) miram c7.',
          '...a6 tira b5 do cavalo, e ...c5 golpeia d4.'],
      },
    },
    'dutch-defense': {
      moves: {
        'd4 f5': [
          'Holandesa: controla e4 e busca ataque no rei.',
          'g3 e Bg2 disputam e4; o rei preto fica mais exposto.'],
      },
      plan: [
        ['Controlar e4', 'f5 impede o avanço branco no centro.'],
        ['Desenvolver e rocar', 'A torre já fica na coluna f.'],
        ['Cavalo em e4', 'Apoiado por d5 e f5, o cavalo domina o centro.'],
        ['Dama para o ataque', 'De8–h5 aponta para h2.'],
      ],
    },
    'dutch-defense-g3': {
      why: 'O bispo em g2 disputa e4, a casa que a Holandesa quer.',
    },
    'french-defense-queens-pawn': {
      moves: {
        'd4 e6': [
          'Prepara ...d5 ou ...c5; aceita entrar numa Francesa.',
          'e4 transpõe para a Francesa.'],
      },
    },
    'anti-indian-defense': {
      moves: {
        'd4 d6': [
          'Controla e5 e c5 e adia a definição, podendo virar Índia do Rei ou Pirc.',
          'e4 toma o centro completo.'],
      },
    },
    'englund-gambit': {
      moves: {
        'd4 e5': [
          'Gambito Englund: ataca d4 já no primeiro lance, apostando em armadilhas.',
          'Capture e depois devolva o peão em vez de se agarrar a ele.'],
      },
      plan: [
        ['Atacar e5', '...Nc6 e ...Qe7 recuperam o peão.'],
      ],
    },
    'englund-gambit-trap': {
      moves: {
        'd4 e5 dxe5': [
          'Ganha um peão central.',
          '...Nc6 e ...Qe7 tentam recuperar o peão.'],
        'd4 e5 dxe5 Nc6': [
          'Ataca e5 e desenvolve.',
          'Nf3 defende o peão desenvolvendo.'],
        'd4 e5 dxe5 Nc6 Nf3': [
          'Defende e5.',
          '...Qe7 é o segundo ataque em e5 e arma o truque em b4.'],
        'd4 e5 dxe5 Nc6 Nf3 Qe7': [
          'Pressiona e5 e prepara ...Qb4+.',
          'Qd5 ou Nc3 evitam o garfo; Bf4 permite o xeque duplo ataque.'],
        'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4': [
          'Defende e5, mas abandona b2 e permite o xeque em b4.',
          '...Qb4+ ataca rei e b2; responda Bd2 e depois Nc3.'],
        'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4': [
          'Xeque que também ataca b2 e o bispo de f4.',
          'Bd2, e contra ...Qxb2 jogue Nc3, nunca Bc3.'],
      },
    },
    'english-opening': {
      moves: {
        'c4': [
          'Controla d5 pelo flanco e deixa d4 e a formação para depois (Inglesa).',
          '...e5 toma d4; ...e6 com ...d5 disputa a casa que c4 quer.'],
      },
      plan: [
        ['Controlar d5 de lado', 'c4 disputa d5 sem ocupar o centro.'],
        ['Somar em d5', 'Cc3, g3 e Bg2 põem três peças olhando para a mesma casa.'],
        ['Avançar a ala da dama', 'Tb1 e b4–b5 ganham espaço com o bispo varrendo a diagonal.'],
      ],
    },
    'english-reversed-sicilian': {
      why: 'Toma o centro que as brancas deixaram livre.',
      moves: {
        'c4 e5': [
          'Siciliana invertida: ocupa o centro e tira d4 das brancas.',
          'As brancas jogam com um tempo a mais: g3 e Bg2 miram d5.'],
      },
      plan: [
        ['Siciliana invertida', 'As pretas têm a Siciliana com cores trocadas, um tempo atrás.'],
        ['Romper já', '...d5 ocupa o centro.'],
      ],
    },
    'english-four-knights': {
      moves: {
        'c4 e5 Nc3': [
          'Desenvolve controlando d5, a casa-chave da posição.',
          '...Bb4 troca o cavalo que vigia d5.'],
        'c4 e5 Nc3 Nf6': [
          'Desenvolve, apoia ...d5 e pressiona e4.',
          'Nf3 ataca e5 e obriga ...Nc6 antes de qualquer plano.'],
        'c4 e5 Nc3 Nf6 Nf3': [
          'Ataca e5 e prepara o roque.',
          '...e4 chuta o cavalo, mas o peão pode virar alvo.'],
        'c4 e5 Nc3 Nf6 Nf3 Nc6': [
          'Defende e5 e completa os Quatro Cavalos da Inglesa.',
          'd4 troca no centro; g3 prefere pressão de longe em d5.'],
        'c4 e5 Nc3 Nf6 Nf3 Nc6 g3': [
          'O bispo vai a g2 para cobrir d5 sem prender o peão d.',
          '...d5 abre o centro antes que Bg2 se instale.'],
      },
    },
    'english-reversed-dragon': {
      moves: {
        'c4 e5 Nc3 Nf6 g3': [
          'Prepara Bg2 antes de desenvolver o cavalo do rei.',
          '...d5 imediato libera as peças pretas.'],
        'c4 e5 Nc3 Nf6 g3 d5': [
          'Ruptura central: ataca c4 e abre o bispo de c8 enquanto Bg2 ainda não está lá.',
          'cxd5 troca um peão de ala por um central e dá às brancas a coluna c.'],
        'c4 e5 Nc3 Nf6 g3 d5 cxd5': [
          'Elimina o peão central das pretas e prepara pressão com Bg2.',
          'Recapturar com o cavalo mantém as peças ativas.'],
        'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5': [
          'O cavalo recupera o peão e fica centralizado.',
          'Bg2 ataca o cavalo pela diagonal e força uma decisão: recuar ou trocar.'],
        'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2': [
          'O bispo pressiona d5 e b7, ganhando tempo sobre o cavalo.',
          '...Nb6 sai do ataque e olha para c4, a futura casa forte das pretas.'],
      },
    },
    'symmetrical-english': {
      why: 'Copia o controle de d4 e impede um avanço fácil.',
      moves: {
        'c4 c5': [
          'Copia a ideia: controla d4 para as brancas não dominarem o centro.',
          'd4 na hora certa rompe a simetria com um tempo a mais.'],
      },
      plan: [
        ['Vigiar d4', 'As pretas copiam e controlam d4.'],
      ],
    },
    'symmetrical-english-double-fianchetto-variation': {
      moves: {
        'c4 c5 Nc3': [
          'Reforça d5 e prepara a formação com g3 e Bg2.',
          '...Nc6 e ...g6 disputam d4, o ponto que Nc3 não controla.'],
        'c4 c5 Nc3 Nc6': [
          'Controla d4 e e5, igualando a disputa pelas casas centrais.',
          'e3 e d4 abrem o centro enquanto as pretas ainda se desenvolvem.'],
        'c4 c5 Nc3 Nc6 g3': [
          'Prepara Bg2, que vai pressionar d5 e c6 pela grande diagonal.',
          'O próprio fianqueto preto neutraliza o bispo de g2.'],
        'c4 c5 Nc3 Nc6 g3 g6': [
          'Prepara Bg7 para mirar d4 e c3, espelhando o plano.',
          'e3 e Nge2 preparam d4, rompendo a simetria primeiro.'],
        'c4 c5 Nc3 Nc6 g3 g6 Bg2': [
          'O bispo ocupa a diagonal longa e apoia o controle de d5.',
          'Basta a resposta em espelho: a tensão em d4 decide quem toma a iniciativa.'],
        'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7': [
          'O bispo pressiona c3 e d4 e libera o roque.',
          'a3 com b4 ou e3 com d4 são as rupturas brancas.'],
      },
    },
    'english-anglo-indian-defense': {
      moves: {
        'c4 Nf6': [
          'Desenvolve e impede e4 imediato, mantendo várias defesas possíveis.',
          'Nc3 e e4 montam um centro largo se as pretas demorarem.'],
      },
    },
    'english-dutch-defense': {
      moves: {
        'c4 f5': [
          'Controla e4 e prepara um ataque na ala do rei (Holandesa).',
          'g3 e Bg2 disputam e4; um e4 bem preparado abre o rei preto.'],
      },
    },
    'english-modern-defense': {
      moves: {
        'c4 g6': [
          'Prepara Bg7 para atacar o centro de longe (formação Moderna).',
          'Ocupe o centro com e4 e d4 e apoie bem d4.'],
      },
    },
    'english-neo-catalan': {
      moves: {
        'c4 e6': [
          'Prepara ...d5 com apoio, ao estilo do Gambito da Dama.',
          'd4 transpõe para aberturas de peão dama.'],
        'c4 e6 Nf3': [
          'Desenvolve e controla d4 e e5, sem revelar o centro.',
          '...d5 ocupa o centro imediatamente.'],
        'c4 e6 Nf3 d5': [
          'Ocupa o centro com o peão apoiado por e6.',
          'g3 e Bg2 pressionam d5 (Catalã).'],
        'c4 e6 Nf3 d5 g3': [
          'Prepara Bg2 contra o peão d5.',
          '...dxc4 captura enquanto o bispo de f1 já saiu da diagonal de c4.'],
        'c4 e6 Nf3 d5 g3 Nf6': [
          'Desenvolve, reforça d5 e prepara o roque.',
          'Bg2 e roque mantêm a pressão sem pressa.'],
        'c4 e6 Nf3 d5 g3 Nf6 Bg2': [
          'Mira d5 e b7; é a formação Neo-Catalã.',
          '...dxc4 ou ...c5 questionam o centro antes de d4.'],
      },
    },
    'reti-opening': {
      moves: {
        'Nf3': [
          'Desenvolve, impede ...e5 e prepara o roque mantendo toda a flexibilidade nos peões.',
          'Ocupe o centro com ...d5 e ...c5 antes que as brancas escolham a formação.'],
      },
      plan: [
        ['Atacar de lado', 'c4 desafia d5 sem ocupar o centro.'],
      ],
    },
    'reti-main-line': {
      moves: {
        'Nf3 d5': [
          'Toma o centro e controla e4 enquanto as brancas ainda não têm peão lá.',
          'c4 ataca de cara o peão d5 e força as pretas a decidir: apoiar, trocar ou avançar.'],
      },
    },
    'reti-reversed-queens-gambit': {
      moves: {
        'Nf3 d5 c4': [
          'Ataca d5 pelo lado, querendo trocá-lo ou provocar o avanço (Réti).',
          '...d4 ganha espaço e tira c3 do cavalo; ...c6 ou ...e6 mantêm o centro.'],
      },
      plan: [
        ['Atacar de lado', 'c4 desafia d5 sem ocupar o centro.'],
        ['Segundo atacante', 'Bg2 olha para d5 através de f3.'],
        ['Fianqueto duplo', 'Os dois bispos cruzam o centro.'],
      ],
    },
    'reti-d4-advance': {
      why: 'Ganha espaço e tira casas do cavalo da dama.',
      moves: {
        'Nf3 d5 c4 d4': [
          'As pretas passam o peão adiante para ganhar espaço e atrapalhar o cavalo de b1.',
          'e3 ou b4 atacam a ponta da cadeia antes que ...c5 a consolide.'],
      },
    },
    'reti-reversed-queens-gambit-e6': {
      why: 'Sustenta d5 com peão e desenvolve com segurança.',
    },
    'reti-kings-indian-attack-g3': {
      moves: {
        'Nf3 d5 g3': [
          'Começa o Ataque Índio do Rei: Bg2, roque e depois e4.',
          'Com ...c5 e ...Nc6 as pretas tomam a ala da dama antes do e4.'],
      },
    },
    'reti-sicilian-variation': {
      moves: {
        'Nf3 c5': [
          'Disputa d4 pelo flanco, como na Siciliana.',
          'e4 transforma em Siciliana; c4 trava numa Inglesa simétrica.'],
      },
    },
    'reti-kings-indian-attack': {
      moves: {
        'Nf3 Nf6': [
          'Copia o desenvolvimento e vigia e4 e d5, esperando as brancas se definirem.',
          'c4 e d4 tomam espaço que as pretas ainda não disputam com peões.'],
        'Nf3 Nf6 g3': [
          'Prepara Bg2: o bispo mira d5 e a grande diagonal de longe.',
          '...d5 apoiado em ...c6 cria um muro que embota o bispo de g2.'],
      },
    },
    'larsens-opening': {
      moves: {
        'b3': [
          'Prepara Bb2 para pressionar e5 e a grande diagonal (Larsen).',
          'Um peão em e5 bem defendido fecha a diagonal.'],
      },
      plan: [
        ['Bispo contra e5', 'O bispo em b2 ataca e5 desde o começo.'],
        ['Atacar o defensor', 'Bb5 pressiona o cavalo que guarda e5.'],
        ['Segundo atacante', 'Cf3 soma em e5.'],
      ],
    },
    'larsens-opening-main-line': {
      moves: {
        'b3 e5': [
          'Ocupa o centro e coloca o peão exatamente na diagonal do futuro Bb2.',
          'Bb2 ataca e5 e obriga as pretas a gastar lances defendendo.'],
        'b3 e5 Bb2': [
          'O bispo mira e5 de longe e apoia um futuro c4 ou f4.',
          'Defenda e5 com peça e mantenha a diagonal fechada.'],
        'b3 e5 Bb2 Nc6': [
          'Defende e5 desenvolvendo, sem fechar o bispo de f8.',
          'e3 e Bb5 atacam justamente o defensor de e5.'],
        'b3 e5 Bb2 Nc6 e3': [
          'Abre o bispo de f1 para ir a b5 e cravar o cavalo que segura e5.',
          '...d5 reforça o centro, e ...Bd6 dá a e5 um segundo apoio.'],
      },
      replies: {
        'b3 e5': 'Toma o centro e limita o bispo que vai a b2.',
      },
    },
    'birds-opening': {
      moves: {
        'f4': [
          'Bird: controla e5 pelo flanco e prepara ataque no rei.',
          '...d5 é o sólido; ...e5 é o gambito From.'],
      },
      plan: [
        ['Dominar e5', 'f4 e Cf3 controlam e5.'],
        ['Reforçar pela diagonal', 'Bb2 apoia e5 e mira g7.'],
        ['Cavalo na casa forte', 'Instale o cavalo em e5.'],
        ['Dois atacantes em h7', 'Dama e bispo miram h7.'],
      ],
    },
    'froms-gambit': {
      why: 'Gambito From: abre a diagonal da dama contra o rei enfraquecido por f4.',
      moves: {
        'f4 e5': [
          'From: entrega um peão para atacar o rei pela diagonal aberta por f4.',
          'fxe5 e, após ...d6, Nf3 para impedir ...Qh4+; e4 entra no Gambito do Rei.'],
      },
    },
    'birds-opening-main-line': {
      moves: {
        'f4 d5': [
          'Toma o centro e vigia e4.',
          'b3 com Bb2 aumenta o controle de e5.'],
        'f4 d5 Nf3': [
          'Desenvolve e controla e5.',
          '...g6 e ...Bg7 enfrentam o plano em e5.'],
        'f4 d5 Nf3 Nf6': [
          'Desenvolve e controla e4.',
          'e3 e Be2 formam uma Holandesa invertida.'],
        'f4 d5 Nf3 Nf6 e3': [
          'Apoia f4 e abre o bispo de f1.',
          '...c5 e ...Nc6 disputam d4 e e5.'],
      },
      replies: {
        'f4 d5': 'Controla e4, a casa que as brancas querem depois de e5.',
      },
    },
    'benkos-opening': {
      moves: {
        'g3': [
          'Prepara Bg2 e um jogo flexível pela grande diagonal.',
          'Ocupe o centro e apoie-o com ...c6.'],
      },
      plan: [
        ['Fianqueto primeiro', 'O bispo mira d5 e b7; os peões centrais vêm depois.'],
        ['Rei seguro cedo', 'Nf3 e roque: flexível contra qualquer formação.'],
      ],
    },
    'polish-opening': {
      moves: {
        'b4': [
          'Ganha espaço na ala e prepara Bb2; o peão é oferecido ao bispo de f8 (Polonesa).',
          '...e5 ataca b4 e abre linha: depois de Bb2 as pretas podem jogar ...Bxb4.'],
      },
      plan: [
        ['Bispo em b2', 'b4 ganha espaço e abre a grande diagonal.'],
        ['Avançar o peão', 'b5 tira a casa c6 do cavalo preto.'],
      ],
    },
    'vant-kruijs-opening': {
      moves: {
        'e3': [
          'Lance modesto que abre dama e bispo e espera a resposta.',
          'As pretas podem tomar o centro inteiro.'],
      },
    },
    'cow-opening': {
      moves: {
        'e3 e5': [
          'Ocupa o centro que as brancas cederam.',
          'c4 ou d4 atacam o centro preto como numa abertura invertida.'],
        'e3 e5 d3': [
          'Formação tipo vaca: peões baixos e cavalos manobrando por trás.',
          'Tome espaço com ...d5 e desenvolva ativo.'],
        'e3 e5 d3 d5': [
          'Completa o centro largo.',
          'd4 ou c4 precisam vir cedo, senão falta espaço.'],
        'e3 e5 d3 d5 Ne2': [
          'O cavalo vai por e2 para chegar a g3.',
          'Desenvolva rápido: as brancas estão lentas.'],
        'e3 e5 d3 d5 Ne2 Nc6': [
          'Desenvolve e apoia o centro.',
          'As brancas procuram romper com c4.'],
        'e3 e5 d3 d5 Ne2 Nc6 Nd2': [
          'O segundo cavalo fica atrás, pronto para b3.',
          'Ganhe espaço na ala do rei antes do reagrupamento.'],
        'e3 e5 d3 d5 Ne2 Nc6 Nd2 Nf6': [
          'Desenvolve e prepara o roque.',
          'O centro preto é sólido; só c4 ou f4 o abalam.'],
        'e3 e5 d3 d5 Ne2 Nc6 Nd2 Nf6 Ng3': [
          'Completa a manobra, controlando f5 e e4.',
          '...h5-h4 expulsa o cavalo de g3.'],
      },
    },
    'dunst-opening': {
      moves: {
        'Nc3': [
          'O cavalo controla d5 e e4 e apoia um futuro e4, sem definir os peões.',
          '...d5 tira e4 do cavalo; como ele bloqueia o peão c, as brancas ficam sem c4.'],
      },
    },
    'grobs-attack': {
      moves: {
        'g4': [
          'Grob: ganha espaço na ala, mas cria buracos em volta do rei.',
          '...d5 ataca g4 com o bispo; depois ...c6 e ...e5.'],
      },
    },
    'anderssens-opening': {
      moves: {
        'a3': [
          'Tira b4 das peças pretas e espera para ver o centro adversário.',
          'Aproveite o tempo de graça: ocupe o centro com dois peões.'],
      },
    },
    'clemenz-opening': {
      moves: {
        'h3': [
          'Lance de espera que controla g4 sem lutar pelo centro.',
          'Tome o centro com os dois peões.'],
      },
    },
    'amar-opening': {
      moves: {
        'Nh3': [
          'O cavalo mira f4 ou g5 sem obstruir o peão f.',
          'Tome o centro; o bispo de c8 pode até trocar em h3 e estragar os peões.'],
      },
    },
    'durkin-opening': {
      moves: {
        'Na3': [
          'O cavalo vai para a borda pensando em seguir para c4 ou c2, sem mostrar ainda o plano.',
          'Ocupe o centro: na borda o cavalo não disputa d4 nem e4.'],
      },
    },
    'barnes-opening': {
      moves: {
        'f3': [
          'Lance fraco: tira f3 do cavalo e abre a diagonal do próprio rei.',
          'Tome o centro e mire a diagonal h4-e1.'],
      },
    },
    'hammerschlag-opening': {
      moves: {
        'f3 e5': [
          'Ocupa o centro e abre a dama para a diagonal fraca.',
          'Não jogue g4: e4 ou Nc3 seguram o estrago.'],
        'f3 e5 Kf2': [
          'O rei cobre a diagonal andando para o centro, perdendo o roque.',
          '...Bc5+ e ...d5 abrem linhas contra o rei.'],
      },
    },
    'fools-mate': {
      moves: {
        'f3 e5 g4': [
          'O pior lance: abre por completo a diagonal do rei.',
          '...Qh4 é mate imediato.'],
        'f3 e5 g4 Qh4': [
          'Mate do Louco: nada cobre a diagonal.',
          'Não há defesa; o erro foi f3 seguido de g4.'],
      },
    },
    'desprez-opening': {
      moves: {
        'h4': [
          'Avança na ala antes de desenvolver, enfraquecendo o futuro roque.',
          'Jogue no centro: o ataque de ala não tem peças atrás.'],
      },
    },
    'crab-opening': {
      moves: {
        'a4': [
          'Ganha espaço na ala da dama, mas não ajuda o centro nem desenvolve.',
          'Centro e desenvolvimento rápido: o lance de ala não gera ameaça.'],
        'a4 e5': [
          'Ocupa o centro e abre dama e bispo enquanto as brancas brincam na ala.',
          'As brancas precisam reagir no centro, com e4, c4 ou d3.'],
        'a4 e5 h4': [
          'A ideia é levar torres por a3 e h3 (abertura Crab), um plano lento e frágil.',
          'Desenvolva e abra o centro; o rei branco fica sem abrigo.'],
      },
    },
  },
};

export default TEXTS;
