import type { ChapterDef } from '../types';
import { narr, say, N, S, npc } from '../chapters/common';

// Prólogo · O mundo destruído — o abrigo da família, 12 anos depois.
const ch: ChapterDef = {
  n: 102,
  story: {
    world: 'real',
    label: 'Prólogo · O abrigo',
    end: { kind: 'next', to: 103 },
    rain: false,
    props: [
      { at: [14, 3], label: 'Examinar a prateleira', lines: [narr('Latas sem rótulo, um rádio sem pilhas, remédios vencidos há anos. Tudo contado, tudo dividido.')] },
      { at: [20, 3], label: 'Ouvir o rádio', lines: [
        { who: 'eden', text: '…cidadão, a ordem é segurança. Denuncie reuniões não autorizadas. A fé é um risco à harmonia coletiva. ÉDEN vê. ÉDEN protege…' },
        say('samuel', 'Desliga isso, {filho|filha}. Já basta a chuva.'),
      ] },
      { at: [25, 9], label: 'Mover o armário', lines: [
        narr('Atrás do armário, alguém riscou na parede uma pequena cruz e uma frase: "A luz resplandece nas trevas."'),
        say('marcos', 'A letra da mamãe. Ela ainda tem coragem de escrever isso.'),
      ] },
    ],
  },
  title: '12 anos depois',
  ref: 'Setor Refúgio · Grande Tribulação',
  setting: 'Abrigo da família',
  intro: 'O mundo como conhecemos acabou. Cidades caíram, a fé foi proibida e um Sistema governa pela vigilância. A família de {nome} sobrevive num abrigo improvisado no Distrito Externo.',
  map: {
    // bunker em cômodos (oficina neon, estufa, refeitório, gerador), visto em 3D
    kind: 'proc', w: 40, h: 28, base: 'cwall', ambience: 'shelter', seed: 102,
    features: [
      // cômodos
      { f: 'rect', tile: 'plank', x: 2, y: 3, w: 9, h: 8 },
      { f: 'rect', tile: 'concrete', x: 11, y: 6, w: 1, h: 2 },
      { f: 'rect', tile: 'concrete', x: 12, y: 3, w: 14, h: 9 },
      { f: 'rect', tile: 'concrete', x: 26, y: 6, w: 1, h: 2 },
      { f: 'rect', tile: 'concrete', x: 27, y: 3, w: 11, h: 9 },
      { f: 'rect', tile: 'concrete', x: 18, y: 12, w: 2, h: 2 },
      { f: 'rect', tile: 'concrete', x: 12, y: 14, w: 14, h: 11 },
      { f: 'rect', tile: 'grate', x: 11, y: 19, w: 1, h: 2 },
      { f: 'rect', tile: 'grate', x: 2, y: 14, w: 9, h: 11 },
      { f: 'rect', tile: 'metal', x: 26, y: 17, w: 1, h: 2 },
      { f: 'rect', tile: 'metal', x: 27, y: 15, w: 11, h: 6 },
      // quarto
      { f: 'obj', o: 'bed', x: 3, y: 6 },
      { f: 'obj', o: 'photo', x: 5, y: 3 },
      { f: 'obj', o: 'lamp', x: 8, y: 3 },
      { f: 'obj', o: 'locker', x: 10, y: 4 },
      { f: 'obj', o: 'backpack', x: 6, y: 9 },
      { f: 'obj', o: 'crate', x: 2, y: 10 },
      // oficina (sala comum)
      { f: 'obj', o: 'neonorb', x: 12, y: 4 },
      { f: 'obj', o: 'shelf', x: 14, y: 3 },
      { f: 'obj', o: 'workbench', x: 17, y: 3 },
      { f: 'obj', o: 'console', x: 20, y: 3 },
      { f: 'obj', o: 'workbench', x: 23, y: 3 },
      { f: 'obj', o: 'machine', x: 25, y: 5 },
      { f: 'obj', o: 'cabinet', x: 12, y: 8 },
      { f: 'obj', o: 'chair', x: 15, y: 8 },
      { f: 'obj', o: 'chair', x: 17, y: 9 },
      { f: 'obj', o: 'table', x: 19, y: 8 },
      { f: 'obj', o: 'cabinet', x: 25, y: 9 },
      { f: 'obj', o: 'crate', x: 22, y: 11 },
      // estufa
      { f: 'obj', o: 'planter', x: 29, y: 5 },
      { f: 'obj', o: 'planter', x: 33, y: 5 },
      { f: 'obj', o: 'planter', x: 29, y: 9 },
      { f: 'obj', o: 'planter', x: 33, y: 9 },
      { f: 'obj', o: 'tank', x: 37, y: 4 },
      { f: 'obj', o: 'tank', x: 37, y: 7 },
      // refeitório e dormitório
      { f: 'obj', o: 'counter', x: 14, y: 14 },
      { f: 'obj', o: 'locker', x: 21, y: 14 },
      { f: 'obj', o: 'locker', x: 22, y: 14 },
      { f: 'obj', o: 'locker', x: 23, y: 14 },
      { f: 'obj', o: 'shelf', x: 25, y: 14 },
      { f: 'obj', o: 'dtable', x: 15, y: 18 },
      { f: 'obj', o: 'dtable', x: 15, y: 22 },
      { f: 'obj', o: 'dtable', x: 20, y: 20 },
      { f: 'obj', o: 'bunk', x: 23, y: 23 },
      { f: 'obj', o: 'bunk', x: 25, y: 23 },
      { f: 'obj', o: 'jar', x: 12, y: 24 },
      // sala do gerador
      { f: 'obj', o: 'generator', x: 5, y: 16 },
      { f: 'obj', o: 'fan', x: 9, y: 14 },
      { f: 'obj', o: 'tank', x: 3, y: 20 },
      { f: 'obj', o: 'tank', x: 3, y: 23 },
      { f: 'obj', o: 'tank', x: 5, y: 23 },
      { f: 'obj', o: 'crate', x: 9, y: 23 },
      { f: 'obj', o: 'cables', x: 7, y: 20, solid: false },
      // saída
      { f: 'obj', o: 'crate', x: 28, y: 15 },
      { f: 'obj', o: 'crate', x: 29, y: 15 },
      { f: 'obj', o: 'shelf', x: 32, y: 15 },
      { f: 'obj', o: 'stairsup', x: 36, y: 15 },
    ],
  },
  cell: 16,
  spawn: [6, 7],
  music: 'dystopia',
  zones: [
    { id: 'quarto', name: 'Quarto de {nome}', at: [6, 7], r: 3 },
    { id: 'estufa', name: 'Estufa', at: [32, 7], r: 3 },
    { id: 'gerador', name: 'Sala do gerador', at: [6, 19], r: 3 },
    { id: 'sala', name: 'Oficina', at: [18, 7], r: 4 },
    { id: 'deposito', name: 'Refeitório', at: [18, 19], r: 4 },
  ],
  npcs: [
    npc('sara', 'Sara', 'sara', [21, 9], {
      face: 'down', role: 'Mãe de {nome}. Ainda ora pela filha.', gives: 'racao',
      lines: [say('sara', 'Leve esta ração, {filho|filha}. Se encontrar alguém com mais fome do que você… você sabe o que fazer.')],
    }),
    npc('samuel', 'Samuel', 'samuel', [6, 19], {
      face: 'up', role: 'Pai de {nome}. Protetor, marcado pela perda.',
      lines: [say('samuel', 'Fique longe dos postos de controle. Os drones não piscam, {nome}.')],
    }),
  ],
  steps: [
    {
      id: 'levantar', title: 'Levantar-se', hint: 'Acorde.', kind: 'scene',
      scene: [
        N('Chuva ácida batendo no teto de metal. O mesmo barulho de todas as noites.'),
        S('marcos', 'Sonhei com ela de novo… com a colina, com a árvore.'),
        S('marcos', 'Doze anos. Doze anos sem uma notícia.'),
      ],
    },
    {
      id: 'quarto', title: 'Examinar o quarto', hint: 'Veja o armário ao lado da cama.', kind: 'use', at: [10, 4], label: 'Examinar o armário',
      lines: [
        narr('No armário, roupas gastas e uma caixa de lata. Dentro dela, desenhos infantis: duas crianças embaixo de uma árvore. Um deles diz, com letra torta: "Abi e Eli para sempre".'),
      ],
    },
    {
      id: 'foto', title: 'Interagir com a fotografia da irmã', hint: 'O porta-retrato na mesinha.', kind: 'use', at: [5, 3], label: 'Olhar a fotografia', gives: 'foto_abigail',
      lines: [
        narr('Abigail aos dezessete anos, sorrindo no quintal da antiga casa. A moldura está gasta de tanto ser segurada.'),
        say('marcos', 'Todo mundo diz que você morreu. O pai nem fala mais o seu nome.'),
        say('marcos', 'Mas por que eu ainda sinto que você está em algum lugar?'),
      ],
    },
    {
      id: 'mae', title: 'Conversar com a mãe', hint: 'Sara está na oficina.', kind: 'talk', npc: 'sara',
      lines: [
        say('sara', 'Bom dia, {meu filho|minha filha}. Dormiu alguma coisa?'),
        say('marcos', 'Sonhei com a Abigail.'),
        say('sara', 'Eu também sonho. Todas as noites eu entrego sua irmã nas mãos de Deus… e todas as manhãs eu a entrego de novo.'),
        say('marcos', 'Mãe… e se ela não voltar?'),
        say('sara', 'Então eu continuo orando. Esperança não é certeza do que vai acontecer, {nome}. É certeza de Quem segura o que vai acontecer.'),
      ],
    },
    {
      id: 'pai', title: 'Conversar com o pai', hint: 'Samuel está consertando o gerador, na sala vermelha (pelo refeitório).', kind: 'talk', npc: 'samuel',
      lines: [
        say('samuel', 'Esse gerador não dura mais uma semana. Como tudo aqui.'),
        say('marcos', 'Pai, o senhor acha que a Abigail…'),
        say('samuel', 'Não. Não começa. Sua irmã foi embora atrás de uma missão e o Sistema engole gente assim. Ela morreu, {filho|filha}. Aceitar isso é o que nos mantém vivos.'),
        say('samuel', 'Eu já perdi uma filha. Não vou perder você para os mesmos fantasmas.'),
        narr('Samuel volta ao gerador. As mãos dele tremem.'),
      ],
    },
    {
      id: 'mochila', title: 'Pegar a mochila', hint: 'A mochila está no chão do seu quarto.', kind: 'use', at: [6, 9], label: 'Pegar a mochila', gives: 'mochila', take: true,
      lines: [narr('{nome} coloca a mochila nas costas: lanterna, faca enferrujada, um cantil e o mapa do distrito riscado a lápis.')],
    },
    {
      id: 'pingente', title: 'Examinar o pingente', hint: 'O pingente de Abigail.', kind: 'scene',
      scene: [
        N('O pingente de metal, com a pomba gravada, ainda está no pescoço de {nome}. Doze anos e {ele|ela} nunca o tirou.'),
        S('marcos', '"Se algum dia você não conseguir mais me encontrar, nunca deixe de procurar a verdade."'),
        S('marcos', 'E se existir mesmo alguma coisa além desta realidade, Abi? Eu queria acreditar como você.'),
      ],
    },
    {
      id: 'sair', title: 'Buscar suprimentos na comunidade', hint: 'Atravesse o refeitório até a escada da saída, a leste.', kind: 'reach', at: [35, 17], r: 1.8,
      lines: [
        say('sara', '{nome}! Volte antes do toque de recolher. E… fique com Deus.'),
        narr('{nome} sobe a escada de metal. Lá fora, o Setor Refúgio espera, encharcado de chuva e neon.'),
      ],
    },
  ],
  side: [],
  scrolls: [],
  message: { title: '', summary: '', verses: [], reflection: '' },
  quiz: [],
};

export default ch;
