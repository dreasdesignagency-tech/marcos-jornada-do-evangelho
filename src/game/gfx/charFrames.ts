// Gera a folha completa do personagem a partir da skin 4 direções (32x48, 4x4).
//
// IMPORTANTE — nada aqui comprime, estica ou recorta o corpo: todas as variantes
// são POSES (partes do corpo deslocadas inteiras, pés sempre plantados).
//
// Variantes (blocos de 32 quadros = 8 direções × 4 colunas):
//   0 normal · 1 "passagem" (corpo 1px acima no meio da passada)
//   2–4 agachamento leve → completo (provisório, ver nota abaixo)
//   5 inspirar (tronco 1px acima, pés no chão) · 6 piscar (olhos fechados)
//
// NOTA: a skin original não tem quadros de agachar/correr/pular desenhados.
// O agachamento daqui é uma pose PROVISÓRIA montada por código (corpo abaixado,
// pés afastados e joelhos visíveis), sem deformar o personagem. Quando os quadros
// desenhados existirem, basta trocar `buildCharSheet` por um carregamento da folha
// nova com o mesmo layout (ver especificação no fim do arquivo).

export const FW = 32;
export const FH = 48;

/** linhas de cada direção na folha gerada */
export type Dir8 = 'down' | 'left' | 'right' | 'up' | 'downright' | 'downleft' | 'upright' | 'upleft';
export const ROW8: Record<Dir8, number> = {
  down: 0, left: 1, right: 2, up: 3, downright: 4, downleft: 5, upright: 6, upleft: 7,
};
export const DIRS8 = Object.keys(ROW8) as Dir8[];

export const V_NORMAL = 0;
export const V_LIFT = 1;
export const V_CROUCH = [2, 3, 4]; // leve → completo
export const V_INHALE = 5;
export const V_BLINK = 6;
export const VARIANTS = 7;
/** quanto o corpo desce em cada nível de agachamento (px da skin) */
const CROUCH_PX = [2, 3, 5];

export const frameIndex = (variant: number, dir: Dir8, col: number) => variant * 32 + ROW8[dir] * 4 + col;

// anatomia da skin (linhas dentro do quadro)
const HEAD_END = 26; // cabeça: até a linha 25
const LEG_START = 40; // pernas da vista lateral a partir daqui
const HEM = 41; // barra da roupa (última linha do tronco)
const FEET = 43; // pés/sandálias (sempre plantados)

type View = { kind: 'front' | 'back' | 'side'; sign: number };
const VIEW: Record<Dir8, View> = {
  down: { kind: 'front', sign: 0 }, up: { kind: 'back', sign: 0 },
  left: { kind: 'side', sign: -1 }, right: { kind: 'side', sign: 1 },
  downright: { kind: 'side', sign: 1 }, upright: { kind: 'side', sign: 1 },
  downleft: { kind: 'side', sign: -1 }, upleft: { kind: 'side', sign: -1 },
};

function blank() {
  const c = document.createElement('canvas');
  c.width = FW; c.height = FH;
  const g = c.getContext('2d')!;
  g.imageSmoothingEnabled = false;
  return { c, g };
}

function cell(src: HTMLCanvasElement, row: number, col: number) {
  const { c, g } = blank();
  g.drawImage(src, col * FW, row * FH, FW, FH, 0, 0, FW, FH);
  return c;
}

/** quadro diagonal: tronco de `body` (frente/costas) + pernas de `side` */
function diagonal(body: HTMLCanvasElement, side: HTMLCanvasElement, sign: number) {
  const { c, g } = blank();
  g.drawImage(side, 0, LEG_START, FW, FH - LEG_START, 0, LEG_START, FW, FH - LEG_START);
  g.drawImage(body, 0, HEAD_END, FW, LEG_START - HEAD_END, sign, HEAD_END, FW, LEG_START - HEAD_END);
  g.drawImage(body, 0, 0, FW, HEAD_END, sign * 2, 0, FW, HEAD_END);
  return c;
}

/** corpo inteiro 1px acima (meio da passada) */
function lifted(src: HTMLCanvasElement) {
  const { c, g } = blank();
  g.drawImage(src, 0, 1, FW, FH - 1, 0, 0, FW, FH - 1);
  return c;
}

/** inspirar: tronco e cabeça 1px acima, pés plantados (a perna ganha 1 linha, nada é comprimido) */
function inhale(src: HTMLCanvasElement) {
  const { c, g } = blank();
  g.drawImage(src, 0, FEET, FW, FH - FEET, 0, FEET, FW, FH - FEET); // pés no lugar
  g.drawImage(src, 0, FEET - 1, FW, 1, 0, FEET - 1, FW, 1); // perna (linha repetida)
  g.drawImage(src, 0, 0, FW, FEET, 0, -1, FW, FEET); // resto 1px acima (sem vão)
  return c;
}

const lum = (d: Uint8ClampedArray, i: number) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
const isSkin = (d: Uint8ClampedArray, i: number) =>
  d[i + 3] > 128 && d[i] > d[i + 1] && d[i + 1] >= d[i + 2] && lum(d, i) > 105 && d[i] - d[i + 2] > 25;

/** piscar: pixels escuros dos olhos (dentro do rosto) viram pele, com uma linha de pálpebra embaixo */
function blink(src: HTMLCanvasElement, view: View) {
  const { c, g } = blank();
  g.drawImage(src, 0, 0);
  if (view.kind === 'back') return c; // de costas os olhos não aparecem
  const img = g.getImageData(0, 0, FW, FH);
  const d = img.data;
  const eyes: [number, number][] = [];
  for (let y = 15; y <= 22; y++) {
    // contorno do rosto nesta linha: primeiro e último pixel de pele
    let a = -1, b = -1;
    for (let x = 0; x < FW; x++) if (isSkin(d, (y * FW + x) * 4)) { if (a < 0) a = x; b = x; }
    if (a < 0 || b - a < 4) continue;
    for (let x = a + 1; x < b; x++) {
      const i = (y * FW + x) * 4;
      if (d[i + 3] < 128 || lum(d, i) > 70) continue;
      // olho = pixel escuro com pele na mesma linha dos dois lados (até 3px)
      let l = false, r = false;
      for (let k = 1; k <= 3; k++) { if (x - k >= 0 && isSkin(d, (y * FW + x - k) * 4)) l = true; if (x + k < FW && isSkin(d, (y * FW + x + k) * 4)) r = true; }
      if (l && r) eyes.push([x, y]);
    }
  }
  if (!eyes.length) return c;
  // cor da pele (média) para cobrir o olho
  let sr = 0, sg = 0, sb = 0, n = 0;
  for (let y = 16; y <= 23; y++) for (let x = 0; x < FW; x++) { const i = (y * FW + x) * 4; if (isSkin(d, i)) { sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; n++; } }
  if (!n) return c;
  sr /= n; sg /= n; sb /= n;
  const lowest = new Map<number, number>();
  for (const [x, y] of eyes) lowest.set(x, Math.max(lowest.get(x) ?? -1, y));
  for (const [x, y] of eyes) {
    const i = (y * FW + x) * 4;
    const lid = lowest.get(x) === y;
    const k = lid ? 0.45 : 1; // pálpebra fechada: linha escura de pele
    d[i] = sr * k; d[i + 1] = sg * k; d[i + 2] = sb * k; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

/** cores de referência do próprio quadro (para desenhar joelhos sem inventar paleta) */
function sample(src: HTMLCanvasElement) {
  const d = src.getContext('2d')!.getImageData(0, 0, FW, FH).data;
  const at = (x: number, y: number) => { const i = (y * FW + x) * 4; return d[i + 3] > 128 ? `rgb(${d[i]},${d[i + 1]},${d[i + 2]})` : null; };
  // calça/perna: pixel mais claro logo acima dos pés, no centro
  let leg: string | null = null, best = -1;
  for (let x = 10; x < 22; x++) for (const y of [FEET - 1, FEET - 2]) {
    const i = (y * FW + x) * 4;
    if (d[i + 3] > 128 && lum(d, i) > best && lum(d, i) < 200) { best = lum(d, i); leg = at(x, y); }
  }
  return { leg: leg ?? 'rgb(70,60,80)', line: 'rgb(26,18,12)' };
}

/**
 * Agachado (provisório): o corpo desce INTEIRO `n` px (nada é comprimido), os pés
 * ficam plantados — afastados de frente, um passo à frente de lado — e os joelhos
 * aparecem na barra da roupa. As coxas ficam escondidas atrás do tronco, como numa
 * pose de agachamento vista de frente.
 */
function crouched(src: HTMLCanvasElement, n: number, level: number, view: View) {
  const { c, g } = blank();
  const col = sample(src);
  const spread = level; // 0,1,2: pés se afastam aos poucos
  // 1) tronco + cabeça abaixados n px (só até a barra da roupa; as pernas ficam atrás)
  g.drawImage(src, 0, 0, FW, HEM + 1, view.kind === 'side' ? -view.sign * Math.min(1, level) : 0, n, FW, HEM + 1);
  // 2) pés plantados, desenhados por cima da barra (estão à frente do corpo)
  const feetH = FH - FEET;
  if (view.kind === 'side') {
    g.drawImage(src, 0, FEET, FW, feetH, view.sign * (1 + level), FEET, FW, feetH);
  } else {
    g.drawImage(src, 0, FEET, FW / 2, feetH, -spread, FEET, FW / 2, feetH);
    g.drawImage(src, FW / 2, FEET, FW / 2, feetH, FW / 2 + spread, FEET, FW / 2, feetH);
  }
  // 3) joelhos (não aparecem de costas)
  const ky = Math.min(FEET - 2, HEM + n - 2);
  const knee = (x: number, y: number) => {
    g.fillStyle = col.line; g.fillRect(x - 1, y - 1, 5, 4);
    g.fillStyle = col.leg; g.fillRect(x, y, 3, 2);
  };
  if (view.kind === 'front' && level > 0) {
    knee(16 - 6 - spread, ky);
    knee(16 + 3 + spread, ky);
  } else if (view.kind === 'side' && level > 0) {
    const kx = 16 + view.sign * (5 + level) - 1;
    knee(kx, ky - 1);
    // canela: do joelho até o pé
    g.fillStyle = col.line; g.fillRect(kx + (view.sign > 0 ? 0 : 1), ky + 2, 3, FEET - ky - 1);
    g.fillStyle = col.leg; g.fillRect(kx + (view.sign > 0 ? 1 : 1), ky + 2, 1, FEET - ky - 2);
  }
  return c;
}

/** Monta a folha (128 x 48*8*VARIANTS) a partir da skin recolorida 4x4. */
export function buildCharSheet(sheet: HTMLCanvasElement): HTMLCanvasElement {
  const base: HTMLCanvasElement[] = []; // índice: row8*4 + col
  for (let r = 0; r < 4; r++) for (let col = 0; col < 4; col++) base[r * 4 + col] = cell(sheet, r, col);
  const diag: [Dir8, number, number, number][] = [
    ['downright', 0, 2, 1], ['downleft', 0, 1, -1], ['upright', 3, 2, 1], ['upleft', 3, 1, -1],
  ];
  for (const [d, bodyRow, sideRow, sign] of diag) {
    for (let col = 0; col < 4; col++) base[ROW8[d] * 4 + col] = diagonal(base[bodyRow * 4 + col], base[sideRow * 4 + col], sign);
  }
  const out = document.createElement('canvas');
  out.width = FW * 4;
  out.height = FH * 8 * VARIANTS;
  const g = out.getContext('2d')!;
  g.imageSmoothingEnabled = false;
  const put = (variant: number, i: number, c: HTMLCanvasElement) =>
    g.drawImage(c, (i % 4) * FW, variant * 8 * FH + Math.floor(i / 4) * FH);
  base.forEach((c, i) => {
    const view = VIEW[DIRS8[Math.floor(i / 4)]];
    put(V_NORMAL, i, c);
    put(V_LIFT, i, lifted(c));
    CROUCH_PX.forEach((n, k) => put(V_CROUCH[k], i, crouched(c, n, k, view)));
    put(V_INHALE, i, inhale(c));
    put(V_BLINK, i, blink(c, view));
  });
  return out;
}

/*
 * ESPECIFICAÇÃO DOS SPRITES QUE FALTAM (para substituir as poses provisórias)
 * Célula 32x48 (mesma escala do jogo), âncora no centro dos pés (x=16, y=47),
 * 4 direções (frente, costas, esquerda, direita), mesma paleta e regiões da máscara.
 * 1. crouch_enter  6 quadros · 14 fps · não repete · entra de IDLE/WALK, sai em CROUCH_IDLE
 * 2. crouch_idle   4 quadros ·  5 fps · repete (respiração agachado)
 * 3. crouch_walk   6 quadros ·  9 fps · repete (passos curtos, quadril baixo)
 * 4. run           8 quadros · 14 fps · repete (tronco inclinado, braços flexionados, suspensão)
 * 5. run_start/stop 3 quadros cada · 14 fps · não repetem
 * 6. jump          prepare 2 · ascend 3 · apex 1 · fall 3 · land 4 (15–20 fps)
 * 7. walk          8 quadros ·  10 fps (contato, carga, baixo, passagem × 2 pés)
 * 8. idle          4–6 quadros · 5 fps + blink 3 quadros · expressões (curioso, esforço)
 */
