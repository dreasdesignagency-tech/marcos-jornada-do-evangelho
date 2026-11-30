// Personalização MODULAR do protagonista.
//
// Em vez de uma folha de sprites por combinação, cada opção é uma CAMADA aplicada
// sobre os 16 quadros base da skin (4 direções × 4 quadros), já recoloridos e com
// as regiões da máscara (1 cabelo, 2 pele, 3 roupa, 4 manto, 5 couro, 6 pergaminho).
// O gerador de poses (charFrames: diagonais, agachar, inspirar, piscar) roda DEPOIS,
// então toda personalização acompanha automaticamente todas as direções e animações,
// com a mesma âncora (pés) e o mesmo índice de quadro.
//
// As cores são trocadas por paleta (luminância preservada): sombras, contornos e
// brilhos da pixel art continuam lá.
//
// LIMITAÇÃO: as formas novas (cabelos, óculos, manto longo, cinto…) são desenhadas
// por código, pixel a pixel, a partir da geometria de cada quadro. Funcionam e
// acompanham as poses, mas não substituem camadas desenhadas por artista. Quando
// existirem, basta trocar a função da camada pelo carregamento da folha da camada
// (mesmo layout 4×4 de 32×48, mesma âncora).
import type { Look } from '../../data/types';

export const FW = 32;
export const FH = 48;

// ---------------- catálogo ----------------

export type Opt<T extends string> = { id: T; label: string };

export const BODY_TYPES: Opt<NonNullable<Look['body']>>[] = [
  { id: 'm', label: 'Masculino' },
  { id: 'f', label: 'Feminino' },
];

export const HAIR_STYLES: Opt<NonNullable<Look['hairStyle']>>[] = [
  { id: 'messy', label: 'Bagunçado (original)' },
  { id: 'classic', label: 'Curto clássico' },
  { id: 'side', label: 'Curto com divisão lateral' },
  { id: 'wavy', label: 'Ondulado volumoso' },
  { id: 'curly', label: 'Cacheado' },
  { id: 'fringe', label: 'Médio com franja' },
  { id: 'long', label: 'Longo solto' },
  { id: 'ponytail', label: 'Rabo de cavalo' },
];

export interface OutfitDef {
  id: NonNullable<Look['outfit']>;
  label: string;
  tunic: string; // cor principal padrão
  leather?: string; // cor dos detalhes (cinto, alças)
  pants?: string; // calça (linhas das pernas)
  shoes?: NonNullable<Look['shoes']>;
}
export const OUTFITS: OutfitDef[] = [
  { id: 'survivor', label: 'Sobrevivente', tunic: '#5a4a36' },
  { id: 'traveler', label: 'Viajante', tunic: '#cdb48a', leather: '#5a3a22', pants: '#3a3230' },
  { id: 'explorer', label: 'Explorador', tunic: '#5f6a3a', leather: '#4a3424', pants: '#4a3e2a', shoes: 'travel' },
  { id: 'adventurer', label: 'Aventureiro', tunic: '#2a3a5a', leather: '#3a2a1e', pants: '#3a3a44' },
  { id: 'pilgrim', label: 'Peregrino', tunic: '#e2d6bc', leather: '#8a5a3a' },
  { id: 'urban', label: 'Urbano', tunic: '#2e2e34', leather: '#2a2420', pants: '#4a4a52', shoes: 'shoes' },
];

export const CLOAKS: Opt<NonNullable<Look['cloak']>>[] = [
  { id: 'none', label: 'Sem manto' },
  { id: 'scarf', label: 'Cachecol original' },
  { id: 'short', label: 'Manto curto' },
  { id: 'long', label: 'Manto longo de viajante' },
];
/** vermelho original + bege, branco envelhecido, azul, verde, marrom, cinza e preto */
export const CLOAK_COLORS = ['#a8262a', '#c9b48a', '#e4dcc8', '#3a5a8a', '#4f6b3a', '#6a4426', '#6a6a70', '#26242a'];

export const GLASSES: Opt<NonNullable<Look['glasses']>>[] = [
  { id: 'none', label: 'Sem óculos' },
  { id: 'round', label: 'Redondos' },
  { id: 'rect', label: 'Retangulares' },
];
export const BEARDS: Opt<'none' | 'short' | 'full'>[] = [
  { id: 'none', label: 'Sem barba' },
  { id: 'short', label: 'Barba curta' },
  { id: 'full', label: 'Barba completa' },
];
export const SHOES: Opt<NonNullable<Look['shoes']>>[] = [
  { id: 'boots', label: 'Botas originais' },
  { id: 'travel', label: 'Botas de viajante' },
  { id: 'shoes', label: 'Sapatos simples' },
];

/** barba (compatível com saves antigos: true = completa) */
export function beardStyle(look: Look): 'none' | 'short' | 'full' {
  if (look.beard === true) return 'full';
  if (!look.beard) return 'none';
  return look.beard;
}

/** Aparência completa com padrões (saves antigos e NPCs continuam iguais). */
export function withDefaults(look: Look) {
  const outfit = OUTFITS.find((o) => o.id === (look.outfit ?? 'survivor')) ?? OUTFITS[0];
  return {
    body: look.body ?? 'm',
    hairStyle: look.hairStyle ?? 'messy',
    outfit,
    cloak: look.cloak ?? 'scarf',
    glasses: look.glasses ?? 'none',
    beard: beardStyle(look),
    shoes: look.shoes ?? outfit.shoes ?? 'boots',
  };
}

// ---------------- utilidades de pixel ----------------

type RGB = [number, number, number];
export const hex = (c: string): RGB => { const n = parseInt(c.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const lumOf = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;

/** Acesso a um quadro (célula) da folha 128×192. */
class Cell {
  constructor(public d: Uint8ClampedArray, public lab: Uint8Array, public W: number, public ox: number, public oy: number, public row: number) {}
  i(x: number, y: number) { return ((this.oy + y) * this.W + this.ox + x); }
  in(x: number, y: number) { return x >= 0 && y >= 0 && x < FW && y < FH; }
  a(x: number, y: number) { return this.in(x, y) ? this.d[this.i(x, y) * 4 + 3] : 0; }
  L(x: number, y: number) { return this.in(x, y) && this.a(x, y) > 128 ? this.lab[this.i(x, y)] : -1; }
  get(x: number, y: number): RGB { const k = this.i(x, y) * 4; return [this.d[k], this.d[k + 1], this.d[k + 2]]; }
  put(x: number, y: number, c: RGB, label: number) {
    if (!this.in(x, y)) return;
    const p = this.i(x, y), k = p * 4;
    this.d[k] = c[0]; this.d[k + 1] = c[1]; this.d[k + 2] = c[2]; this.d[k + 3] = 255;
    this.lab[p] = label;
  }
  clear(x: number, y: number) { if (!this.in(x, y)) return; const p = this.i(x, y); this.d[p * 4 + 3] = 0; this.lab[p] = 0; }
  bbox(label: number, y0 = 0, y1 = FH - 1) {
    let x0 = FW, x1 = -1, t = FH, b = -1;
    for (let y = y0; y <= y1; y++) for (let x = 0; x < FW; x++) if (this.L(x, y) === label) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); t = Math.min(t, y); b = Math.max(b, y); }
    return x1 < 0 ? null : { x0, x1, t, b, w: x1 - x0 + 1, h: b - t + 1, cx: (x0 + x1) / 2 };
  }
  /** paleta de uma região: [escuro, médio, claro] */
  palette(label: number): [RGB, RGB, RGB] | null {
    const cs: RGB[] = [];
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) if (this.L(x, y) === label) cs.push(this.get(x, y));
    if (!cs.length) return null;
    cs.sort((p, q) => lumOf(...p) - lumOf(...q));
    return [cs[Math.floor(cs.length * 0.08)], cs[Math.floor(cs.length * 0.5)], cs[Math.floor(cs.length * 0.88)]];
  }
}

const hash = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) >>> 0;
/** escala uma cor pela luminância relativa (troca de paleta preservando sombra/brilho) */
export function shade(target: RGB, k: number): RGB { return [Math.min(255, target[0] * k), Math.min(255, target[1] * k), Math.min(255, target[2] * k)]; }

// ---------------- camadas ----------------

/** contorno escuro do cabelo onde ele encosta no vazio */
function outlineHair(c: Cell, pal: [RGB, RGB, RGB], yMax: number) {
  const marks: [number, number][] = [];
  for (let y = 0; y <= yMax; y++) for (let x = 0; x < FW; x++) {
    if (c.L(x, y) !== 1) continue;
    if (c.a(x - 1, y) < 128 || c.a(x + 1, y) < 128 || c.a(x, y - 1) < 128) marks.push([x, y]);
  }
  for (const [x, y] of marks) c.put(x, y, pal[0], 1);
}

/** pinta cabelo num pixel (só no vazio ou sobre roupa/manto, nunca sobre o rosto) */
function hairAt(c: Cell, x: number, y: number, pal: [RGB, RGB, RGB], overBody = false) {
  const L = c.L(x, y);
  if (L === -1 || (overBody && (L === 0 || L === 3 || L === 4 || L === 5))) {
    c.put(x, y, hash(x, y) % 5 === 0 ? pal[2] : hash(x + 3, y) % 4 === 0 ? pal[0] : pal[1], 1);
  }
}

function applyHair(c: Cell, style: string) {
  if (style === 'messy') return;
  const pal = c.palette(1);
  const hb = c.bbox(1, 0, 30);
  if (!pal || !hb) return;
  const face = c.bbox(2, 0, 25);
  const front = c.row === 0, back = c.row === 3, side = c.row === 1 || c.row === 2;
  // lado da nuca na vista lateral: linha 1 olha para a esquerda → nuca à direita
  const nape = c.row === 1 ? 1 : -1;
  const headBottom = face ? face.b : hb.b;

  if (style === 'classic' || style === 'side') {
    // corta as pontas: só fica o cabelo dentro de uma elipse justa da cabeça
    const cx = hb.cx, cy = hb.t + hb.h * 0.55, rx = hb.w / 2 - 1.2, ry = hb.h / 2 + 0.2;
    for (let y = hb.t; y < hb.t + hb.h * 0.62; y++) for (let x = hb.x0; x <= hb.x1; x++) {
      if (c.L(x, y) !== 1) continue;
      const v = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (v > 1) c.clear(x, y);
    }
    if (style === 'side' && !back) {
      // risca lateral: linha clara inclinada no topo
      const sx = front ? Math.round(hb.x0 + hb.w * 0.35) : Math.round(hb.cx - nape * 2);
      for (let k = 0; k < 4; k++) { const x = sx + (front ? k : -nape * k), y = hb.t + 2 + Math.floor(k / 2); if (c.L(x, y) === 1) c.put(x, y, pal[2], 1); }
    }
    outlineHair(c, pal, hb.b);
    return;
  }

  if (style === 'wavy' || style === 'curly') {
    // volume: cresce para fora (1 ou 2 camadas), com ondas/cachos
    const layers = style === 'curly' ? 2 : 1;
    const yLim = Math.min(headBottom + (style === 'curly' ? 1 : 0), hb.t + hb.h + 1);
    for (let it = 0; it < layers; it++) {
      const add: [number, number][] = [];
      for (let y = Math.max(0, hb.t - 2); y <= yLim; y++) for (let x = 0; x < FW; x++) {
        if (c.L(x, y) !== -1) continue;
        const n = [c.L(x - 1, y), c.L(x + 1, y), c.L(x, y + 1), c.L(x, y - 1)];
        if (!n.includes(1)) continue;
        if (style === 'wavy' && it === 0 && (x + y) % 3 === 0 && y < hb.t + 2) continue; // ondas no contorno
        if (style === 'curly' && it === 1 && hash(x, y) % 2 === 0) continue; // cachos irregulares
        add.push([x, y]);
      }
      for (const [x, y] of add) hairAt(c, x, y, pal);
    }
    if (style === 'curly') {
      for (let y = hb.t; y <= hb.b; y++) for (let x = hb.x0 - 2; x <= hb.x1 + 2; x++) if (c.L(x, y) === 1 && hash(x, y) % 6 === 0) c.put(x, y, pal[0], 1);
    }
    outlineHair(c, pal, yLim);
    return;
  }

  if (style === 'fringe' || style === 'long') {
    const end = style === 'long' ? 34 : 25;
    if (front && face) {
      // mechas dos dois lados do rosto, caindo sobre os ombros
      // as mechas descem pelas bordas da cabeça (por cima do corpo, nunca sobre o rosto)
      const w = style === 'long' ? 3 : 2;
      const paint = (x: number, y: number) => {
        const L = c.L(x, y);
        if (L === 1) return;
        if (L === 2 && y <= face.b) return; // rosto
        c.put(x, y, hash(x, y) % 5 === 0 ? pal[2] : hash(x + 3, y) % 4 === 0 ? pal[0] : pal[1], 1);
      };
      for (let y = face.t + 1; y <= end; y++) {
        const taper = y > end - 3 ? 1 : 0;
        for (let k = 0; k < w - taper; k++) { paint(hb.x0 + k, y); paint(hb.x1 - k, y); }
      }
      // franja: uma linha de cabelo sobre a testa
      for (let x = face.x0 + 1; x < face.x1; x++) if (c.L(x, face.t) === 2 && hash(x, 7) % 3 !== 0) c.put(x, face.t, pal[1], 1);
    } else if (side) {
      // atrás da cabeça, caindo pelas costas
      const bx = nape > 0 ? hb.x1 : hb.x0;
      for (let y = hb.t + hb.h - 4; y <= end; y++) {
        const w = style === 'long' ? (y > end - 3 ? 2 : 3) : 2;
        for (let k = 0; k < w; k++) hairAt(c, bx - nape * k, y, pal, true);
      }
    } else if (back) {
      // de costas o cabelo cobre a nuca e desce pelas costas (por cima do manto)
      for (let y = hb.b; y <= end; y++) {
        const inset = Math.max(0, Math.floor((y - hb.b) / 4));
        for (let x = hb.x0 + 1 + inset; x <= hb.x1 - 1 - inset; x++) hairAt(c, x, y, pal, true);
      }
    }
    outlineHair(c, pal, end);
    return;
  }

  if (style === 'ponytail') {
    // aperta um pouco as pontas e prende atrás
    const tie: RGB = [40, 28, 20];
    if (back) {
      const x0 = Math.round(hb.cx) - 1;
      c.put(x0, hb.b - 1, tie, 1); c.put(x0 + 1, hb.b - 1, tie, 1);
      for (let y = hb.b; y <= hb.b + 9; y++) { const w = y > hb.b + 6 ? 1 : 2; for (let k = 0; k < w; k++) hairAt(c, x0 + k, y, pal, true); }
    } else if (side) {
      // preso na nuca: sai 1–2 px para trás e cai até a altura dos ombros
      const bx = nape > 0 ? hb.x1 : hb.x0;
      const ty = Math.round(hb.t + hb.h * 0.5);
      for (let y = ty - 1; y <= ty + 11; y++) {
        const out = y < ty + 6 ? 3 : y < ty + 9 ? 2 : 1; // volume perto do laço, afina na ponta
        for (let k = 0; k < out; k++) hairAt(c, bx + nape * (1 + k - (y > ty + 2 ? 1 : 0)), y, pal, true);
      }
      c.put(bx, ty, tie, 1);
      c.put(bx + nape, ty, tie, 1);
    } else if (front) {
      // de frente só aparece a pontinha do rabo atrás do pescoço
      const x = Math.round(hb.cx) + 4;
      for (let y = hb.b - 2; y <= hb.b + 3; y++) if (c.L(x, y) === -1) hairAt(c, x, y, pal);
    }
    outlineHair(c, pal, hb.b + 10);
  }
}

/** olhos do quadro: grupos de pixels escuros cercados de pele (mesma regra da piscada) */
function findEyes(c: Cell): { x0: number; x1: number; t: number; b: number }[] {
  if (c.row === 3) return [];
  const pts: [number, number][] = [];
  for (let y = 15; y <= 22; y++) {
    let a = -1, b = -1;
    for (let x = 0; x < FW; x++) if (c.L(x, y) === 2) { if (a < 0) a = x; b = x; }
    if (a < 0 || b - a < 4) continue;
    for (let x = a + 1; x < b; x++) {
      if (c.a(x, y) < 128 || c.L(x, y) === 1 || lumOf(...c.get(x, y)) > 70) continue;
      // olho = escuro com pele dos dois lados (até 2 px) e pele logo abaixo (até 2 px);
      // contornos do cabelo/rosto não têm pele abaixo e dos dois lados ao mesmo tempo
      let l = false, r = false, d = false;
      for (let k = 1; k <= 2; k++) { if (c.L(x - k, y) === 2 && lumOf(...c.get(x - k, y)) > 90) l = true; if (c.L(x + k, y) === 2 && lumOf(...c.get(x + k, y)) > 90) r = true; if (c.L(x, y + k) === 2 && lumOf(...c.get(x, y + k)) > 90) d = true; }
      if (l && r && d) pts.push([x, y]);
    }
  }
  const groups: { x0: number; x1: number; t: number; b: number }[] = [];
  for (const [x, y] of pts) {
    const g = groups.find((q) => x >= q.x0 - 1 && x <= q.x1 + 1 && y >= q.t - 1 && y <= q.b + 1);
    if (g) { g.x0 = Math.min(g.x0, x); g.x1 = Math.max(g.x1, x); g.t = Math.min(g.t, y); g.b = Math.max(g.b, y); }
    else groups.push({ x0: x, x1: x, t: y, b: y });
  }
  // olhos são pequenos (≤ 3 px) e ficam na mesma altura
  const ok = groups.filter((g) => g.x1 - g.x0 <= 2 && g.b - g.t <= 2).sort((p, q) => q.b - p.b);
  if (!ok.length) return [];
  const yRef = ok[0].b;
  return ok.filter((g) => Math.abs(g.b - yRef) <= 1).sort((p, q) => p.x0 - q.x0).slice(0, 2);
}

function applyGlasses(c: Cell, style: string) {
  if (style === 'none' || c.row === 3) return; // de costas a armação não aparece
  const eyes = findEyes(c);
  if (!eyes.length) return;
  // olhos têm 1–2 px: armação fina e lente clara (vidro) ao redor do olho, para não virar uma faixa escura
  const frame: RGB = style === 'round' ? [70, 52, 36] : [38, 30, 34];
  const glass = (x: number, y: number) => {
    if (c.L(x, y) !== 2) return;
    const s = c.get(x, y);
    if (lumOf(...s) < 70) return; // o próprio olho continua visível
    c.put(x, y, [s[0] * 0.55 + 215 * 0.45, s[1] * 0.55 + 235 * 0.45, s[2] * 0.55 + 245 * 0.45], 7);
  };
  const rim = (x: number, y: number) => { const L = c.L(x, y); if (L === 2 || L === 1 || L === 0) c.put(x, y, frame, 7); };
  const lens = (e: { x0: number; x1: number; t: number; b: number }) => {
    const x0 = e.x0 - 1, x1 = e.x1 + 1, y0 = e.t - 1, y1 = e.b;
    for (let x = x0; x <= x1; x++) {
      if (style === 'rect' || (x !== x0 && x !== x1)) rim(x, y0); // aro de cima (redondo: sem cantos)
      for (let y = y0 + 1; y <= y1; y++) glass(x, y);
    }
    if (style === 'rect') for (let x = x0; x <= x1; x++) rim(x, y1 + 1); // aro de baixo
    return { x0, x1, y0 };
  };
  const ls = eyes.map(lens);
  if (ls.length === 2) {
    for (let x = ls[0].x1 + 1; x < ls[1].x0; x++) rim(x, ls[0].y0 + (style === 'round' ? 1 : 0)); // ponte
  } else if (c.row !== 0) {
    // de lado: haste até a orelha (direção da nuca)
    const nape = c.row === 1 ? 1 : -1;
    const l = ls[0];
    let x = nape > 0 ? l.x1 + 1 : l.x0 - 1;
    for (let k = 0; k < 6 && c.L(x, l.y0) === 2; k++, x += nape) c.put(x, l.y0, frame, 7);
  }
}

function applyFemale(c: Cell) {
  if (c.row === 3) return;
  const eyes = findEyes(c);
  const lash: RGB = [30, 20, 16];
  for (const e of eyes) {
    // cílios: um pixel no canto externo de cima
    const outer = c.row === 0 ? (e.x0 < FW / 2 ? e.x0 - 1 : e.x1 + 1) : (c.row === 1 ? e.x0 - 1 : e.x1 + 1);
    if (c.L(outer, e.t) === 2) c.put(outer, e.t, lash, 2);
  }
  if (eyes.length) {
    // lábios levemente rosados (1–2 pixels), sem mudar o formato do rosto
    const cx = c.row === 0 && eyes.length === 2 ? Math.round((eyes[0].x1 + eyes[1].x0) / 2) : Math.round(eyes[0].x0 + (c.row === 1 ? -1 : 1));
    const y = Math.max(...eyes.map((e) => e.b)) + 3;
    for (const x of c.row === 0 ? [cx - 1, cx] : [cx]) if (c.L(x, y) === 2) { const s = c.get(x, y); c.put(x, y, [Math.min(255, s[0] * 0.95 + 12), s[1] * 0.72, s[2] * 0.75], 2); }
  }
}

function applyOutfit(c: Cell, outfit: OutfitDef, tunic: RGB) {
  const meanT = lumOf(...tunic) || 1;
  const recol = (x: number, y: number, col: RGB) => {
    const s = c.get(x, y); const k = Math.pow(lumOf(...s) / meanT, 1.05);
    c.put(x, y, shade(col, Math.min(1.6, Math.max(0.35, k))), c.L(x, y));
  };
  if (outfit.id === 'traveler' && c.row !== 3) {
    // cinto de couro na cintura + fivela
    const y = 34;
    const belt = hex(outfit.leather ?? '#5a3a22');
    for (let x = 0; x < FW; x++) if (c.L(x, y) === 3 || c.L(x, y) === 5) c.put(x, y, x % 7 === 0 ? shade(belt, 0.7) : belt, 5);
    if (c.row === 0) { const bx = 16; if (c.L(bx, y) !== -1) c.put(bx, y, [200, 168, 80], 5); }
  }
  if (outfit.id === 'adventurer' && c.row === 0) {
    // camisa clara aparecendo pela jaqueta aberta
    const shirt = hex('#e6dfcc');
    for (let y = 27; y <= 36; y++) for (let x = 14; x <= 17; x++) if (c.L(x, y) === 3) recol(x, y, shirt);
  }
  if (outfit.id === 'pilgrim') {
    // túnica comprida: cobre o alto das pernas, com barra em tom de terra
    const trim = hex(outfit.leather ?? '#8a5a3a');
    for (let y = 40; y <= 42; y++) for (let x = 0; x < FW; x++) {
      if (c.L(x, y) === 3 || c.L(x, y) === 5) c.put(x, y, y === 42 ? trim : shade(tunic, 0.92), 3);
    }
  }
  if (outfit.id === 'urban' && c.row === 0) {
    // gola escura
    for (let x = 10; x <= 21; x++) if (c.L(x, 27) === 3) c.put(x, 27, shade(tunic, 0.6), 3);
  }
}

function applyLongCloak(c: Cell, cloak: RGB) {
  // manto de viajante: desce até a altura dos tornozelos pelas costas, sem cobrir os pés
  const cb = c.bbox(4, 26, FH - 1);
  if (!cb) return;
  const col = (x: number, y: number) => shade(cloak, hash(x, y) % 4 === 0 ? 0.75 : 0.92);
  if (c.row === 3) {
    for (let y = cb.b + 1; y <= Math.min(44, cb.b + 3); y++) for (let x = cb.x0; x <= cb.x1; x++) {
      if (x >= 11 && x <= 20 && y >= 43) continue; // pés visíveis
      if (c.L(x, y) === -1 || c.L(x, y) === 3) c.put(x, y, y === Math.min(44, cb.b + 3) ? shade(cloak, 0.55) : col(x, y), 4);
    }
  } else if (c.row !== 0) {
    const nape = c.row === 1 ? 1 : -1;
    const bx = nape > 0 ? cb.x1 : cb.x0;
    for (let y = cb.b - 4; y <= 43; y++) for (let k = 0; k < 2; k++) {
      const x = bx + nape * k;
      if (c.L(x, y) === -1) c.put(x, y, k === 1 || y === 43 ? shade(cloak, 0.55) : col(x, y), 4);
    }
  }
}

/**
 * Aplica as camadas de personalização nos 16 quadros (in-place).
 * `data`: RGBA 128×192 já recolorido · `lab`: região de cada pixel.
 */
export function applyAppearance(data: Uint8ClampedArray, lab: Uint8Array, W: number, look: Look) {
  const o = withDefaults(look);
  const isCustom = look.body || look.hairStyle || look.outfit || look.cloak || look.glasses || look.shoes;
  if (!isCustom) return; // NPCs e saves antigos: aparência original intacta
  const tunic = hex(look.tunic);
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    const c = new Cell(data, lab, W, col * FW, row * FH, row);
    applyOutfit(c, o.outfit, tunic);
    if (o.cloak === 'long') applyLongCloak(c, hex(look.mantle));
    applyHair(c, o.hairStyle);
    if (o.body === 'f') applyFemale(c);
    applyGlasses(c, o.glasses);
  }
}
