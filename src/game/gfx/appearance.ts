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
import { HAIR_TPL, BEARD_TPL, GLASSES_TPL, type View, type Tpl } from './headTemplates';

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
  { id: 'fade', label: 'Degradê lateral' },
  { id: 'side', label: 'Divisão lateral' },
  { id: 'wavy', label: 'Ondulado' },
  { id: 'curly', label: 'Cacheado' },
  { id: 'fringe', label: 'Médio com franja' },
  { id: 'long', label: 'Longo solto' },
  { id: 'ponytail', label: 'Rabo de cavalo' },
  { id: 'bun', label: 'Coque' },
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
  { id: 'thin', label: 'Armação fina' },
  { id: 'dark', label: 'Óculos escuros' },
];
export type BeardId = 'none' | 'stubble' | 'short' | 'goatee' | 'full' | 'long';
export const BEARDS: Opt<BeardId>[] = [
  { id: 'none', label: 'Sem barba' },
  { id: 'stubble', label: 'Por fazer' },
  { id: 'short', label: 'Curta' },
  { id: 'goatee', label: 'Cavanhaque' },
  { id: 'full', label: 'Completa' },
  { id: 'long', label: 'Longa' },
];
export const SHOES: Opt<NonNullable<Look['shoes']>>[] = [
  { id: 'boots', label: 'Botas originais' },
  { id: 'travel', label: 'Botas de viajante' },
  { id: 'shoes', label: 'Sapatos simples' },
];

/** barba (compatível com saves antigos: true = completa) */
export function beardStyle(look: Look): BeardId {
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

// ---------------- camadas da cabeça (modelos desenhados à mão) ----------------

/** vista de cada linha da folha: 0 frente · 1 esquerda · 2 direita (espelho) · 3 costas */
const VIEW_OF: View[] = ['front', 'side', 'side', 'back'];
/** espelho da vista lateral (a direita é o espelho da esquerda) */
const mx = (row: number, x: number) => (row === 2 ? 31 - x : x);

interface Ctx { hair: RGB; skin: RGB; style: string }

/** cor da pele com sombreamento (k = fator de luminância) */
const skinShade = (s: RGB, k: number): RGB => shade(s, k);

/** pele careca (cabeça raspada) gerada por elipse, para "careca" e base de outros usos */
function baldTpl(view: View, tufts: boolean): Tpl {
  const rows: string[] = [];
  const y0 = 7;
  for (let y = y0; y <= 26; y++) {
    let r = '';
    for (let x = 0; x < 32; x++) {
      let ch = '.';
      if (view === 'front') {
        const v = ((x - 15.5) / 9.6) ** 2 + ((y - 16.5) / 8.8) ** 2;
        if (y <= 18 && v <= 1) ch = 'Z';
        if (y >= 18) ch = x >= 8 && x <= 23 ? '-' : '.';
        if (y >= 18 && y <= 21 && (x === 7 || x === 24)) ch = 'Z';
        if (tufts && y >= 14 && y <= 20 && (x === 5 || x === 6 || x === 25 || x === 26) && v <= 1.25) ch = 'H';
        if (tufts && y >= 16 && y <= 21 && (x === 6 || x === 25)) ch = 'H';
      } else if (view === 'side') {
        const v = ((x - 16) / 10) ** 2 + ((y - 16) / 7.6) ** 2;
        if (y <= 19 && v <= 1) ch = 'Z';
        if (y >= 17 && x >= 6 && x <= 13) ch = '-';
        if (y >= 20 && y <= 22 && x >= 14 && x <= 21 && v <= 1.15) ch = 'Z';
        if (y >= 23 && x >= 6 && x <= 17) ch = '-';
        if (x >= 15 && x <= 17 && y >= 19 && y <= 21) ch = y === 21 ? 'k' : 's'; // orelha
        if (tufts && y >= 15 && y <= 21 && x >= 18 && x <= 25 && v <= 1.2 && v >= 0.55) ch = 'H';
      } else {
        const v = ((x - 15.5) / 10.5) ** 2 + ((y - 15.5) / 7.8) ** 2;
        if (y <= 22 && v <= 1) ch = 'Z';
        if (y >= 22 && y <= 24 && x >= 11 && x <= 20) ch = 's';
        if (tufts && y >= 14 && y <= 21 && v <= 1 && v >= 0.5 && y >= 15) ch = 'H';
      }
      r += ch;
    }
    rows.push(r);
  }
  return { y0, rows };
}

/** grade do que o modelo pintou (para sombrear depois) */
type Grid = Map<number, string>;
const key = (x: number, y: number) => y * 64 + x;

/** aplica as letras "estruturais" de um modelo e devolve as de cabelo/barba para sombrear */
function stamp(c: Cell, tpl: Tpl, ctx: Ctx, mode: 'hair' | 'beard' | 'glasses'): Grid {
  const g: Grid = new Map();
  tpl.rows.forEach((line, i) => {
    const y = tpl.y0 + i;
    for (let tx = 0; tx < line.length; tx++) {
      const ch = line[tx];
      const x = mx(c.row, tx);
      const L = c.L(x, y);
      switch (ch) {
        case '.':
          if (mode === 'hair' && L === 1) c.clear(x, y);
          break;
        case '-':
          if (mode === 'hair' && L === 1) c.put(x, y, skinShade(ctx.skin, 1.02), 2);
          break;
        case 's': c.put(x, y, skinShade(ctx.skin, 1.02), 2); break;
        case 'k': c.put(x, y, skinShade(ctx.skin, 0.8), 2); break;
        case 'K': c.put(x, y, skinShade(ctx.skin, 0.42), 2); break;
        case 'f': { // raspado: pele + sombra do cabelo, mais escuro em cima (degradê)
          const s = ctx.skin, h = shade(ctx.hair, 0.8);
          const t = i / Math.max(1, tpl.rows.length - 1);
          const m = Math.max(0.38, 0.82 - t * 0.55) + ((x * 7 + y * 3) % 5 === 0 ? 0.08 : 0);
          c.put(x, y, [s[0] * (1 - m) + h[0] * m, s[1] * (1 - m) + h[1] * m, s[2] * (1 - m) + h[2] * m], 1);
          break;
        }
        case 't': c.put(x, y, [62, 40, 28], 1); g.set(key(x, y), 't'); break;
        default: g.set(key(x, y), ch);
      }
    }
  });
  return g;
}

/** sombreamento de pixel art: contorno, sombra embaixo/direita, faixa de luz em cima/esquerda e brilhos */
function shadeHair(c: Cell, g: Grid, ctx: Ctx, view: View, label: number, beard = false) {
  const has = (x: number, y: number) => { const v = g.get(key(x, y)); return v !== undefined && v !== 't' && v !== 'g'; };
  const run = (x: number, y: number, dx: number, dy: number) => { let n = 0; while (n < 8 && has(x + dx * (n + 1), y + dy * (n + 1))) n++; return n; };
  // centro do cabelo (para a luz vir de cima/esquerda)
  let sx = 0, n = 0;
  g.forEach((_, k) => { sx += k % 64; n++; });
  const cx = n ? sx / n : 16;
  const out: [number, number, RGB][] = [];
  g.forEach((ch, k) => {
    if (ch === 't') return;
    const x = k % 64, y = Math.floor(k / 64);
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const outside = nb.some(([dx, dy]) => !has(x + dx, y + dy) && c.a(x + dx, y + dy) < 128);
    const touchSkin = nb.some(([dx, dy]) => !has(x + dx, y + dy) && c.L(x + dx, y + dy) === 2);
    const up = run(x, y, 0, -1), dn = run(x, y, 0, 1), lf = run(x, y, -1, 0), rt = run(x, y, 1, 0);
    let k2 = 1.0;
    if (beard) {
      // barba: borda suave junto à pele (não é máscara), fios verticais, ponta mais escura
      if (outside) k2 = 0.5;
      else if (touchSkin) k2 = 0.82;
      else if (dn === 0) k2 = 0.62;
      else if (up <= 1 && lf >= 1) k2 = 1.12;
      if (ch === 'x' || (!outside && x % 3 === 1 && y % 2 === 0 && dn > 0)) k2 *= 0.8;
      if (ch === 'm') k2 = outside ? 0.55 : 0.9;
      if (ch === 'b') {
        if ((x + y) % 2) return; // por fazer: só metade dos pontos, misturados à pele
        const s = c.get(x, y), h = shade(ctx.hair, 0.7);
        out.push([x, y, [s[0] * 0.55 + h[0] * 0.45, s[1] * 0.55 + h[1] * 0.45, s[2] * 0.55 + h[2] * 0.45]]);
        return;
      }
    } else if (outside) k2 = 0.42;
    else if (touchSkin) k2 = 0.6; // linha de implantação
    else if (ch === 'x') k2 = 0.66;
    else {
      if (dn <= 1 || rt === 0) k2 = 0.74;
      else if (dn === 2 || rt === 1) k2 = 0.88;
      if (view !== 'back' && up >= 1 && up <= 2 && x <= cx + 3 && lf >= 1) k2 = 1.3;
      if (view === 'back' && up >= 1 && up <= 2 && Math.abs(x - cx) < 6) k2 = 1.28;
      if (up === 3 && x <= cx && lf >= 2 && x % 3 === 0) k2 = 1.18; // mechas de luz
      if (up === 2 && x <= cx + 1 && (x + y) % 3 === 0) k2 = 1.6; // brilho
      if (ctx.style === 'curly') {
        // cachos: anéis claros com sombra logo abaixo
        const u = (x + (Math.floor(y / 2) % 2) * 2) % 4;
        if (u === 0 && y % 2 === 0) k2 = Math.max(k2, 1.22);
        else if (u === 0 && y % 2 === 1) k2 = Math.min(k2, 0.72);
      }
      if (ctx.style === 'wavy' && (y + Math.floor(x / 2)) % 5 === 0 && up >= 1) k2 = Math.max(k2, 1.16);
    }
    out.push([x, y, shade(ctx.hair, k2)]);
  });
  for (const [x, y, col] of out) c.put(x, y, col, label);
  // elástico/laço com contorno
  g.forEach((ch, k) => { if (ch === 't') { const x = k % 64, y = Math.floor(k / 64); c.put(x, y, (x + y) % 2 ? [74, 50, 34] : [52, 34, 24], 1); } });
}

/** sombreamento da careca (pele com luz no topo) */
function shadeScalp(c: Cell, g: Grid, ctx: Ctx) {
  const has = (x: number, y: number) => g.get(key(x, y)) === 'Z';
  const out: [number, number, RGB][] = [];
  g.forEach((ch, k) => {
    if (ch !== 'Z') return;
    const x = k % 64, y = Math.floor(k / 64);
    const outside = [[1, 0], [-1, 0], [0, -1]].some(([dx, dy]) => !has(x + dx, y + dy) && c.a(x + dx, y + dy) < 128);
    let up = 0; while (up < 6 && has(x, y - up - 1)) up++;
    let rt = 0; while (rt < 6 && has(x + rt + 1, y)) rt++;
    let kk = 1.0;
    if (outside) kk = 0.42;
    else if (up >= 1 && up <= 2 && x < 16) kk = 1.14;
    else if (rt <= 1) kk = 0.82;
    if (!outside && up === 2 && x >= 11 && x <= 13) kk = 1.28; // brilho da careca
    out.push([x, y, shade(ctx.skin, kk)]);
  });
  for (const [x, y, col] of out) c.put(x, y, col, 2);
}

function applyHeadHair(c: Cell, ctx: Ctx, tufts = false) {
  const style = ctx.style;
  if (style === 'messy') return;
  const view = VIEW_OF[c.row];
  const tpl = style === 'bald' ? baldTpl(view, tufts) : HAIR_TPL[style]?.[view];
  if (!tpl) return;
  // cabelo original fora do modelo (acima/abaixo) some
  for (let y = 0; y <= 27; y++) {
    if (y >= tpl.y0 && y < tpl.y0 + tpl.rows.length) continue;
    for (let x = 0; x < FW; x++) if (c.L(x, y) === 1) c.clear(x, y);
  }
  const g = stamp(c, tpl, ctx, 'hair');
  const scalp: Grid = new Map();
  const hair: Grid = new Map();
  g.forEach((v, k) => (v === 'Z' ? scalp : hair).set(k, v));
  shadeScalp(c, scalp, ctx);
  shadeHair(c, hair, ctx, view, 1);
}

function applyBeard(c: Cell, ctx: Ctx, style: string) {
  if (style === 'none' || c.row === 3) return;
  const tpl = BEARD_TPL[style]?.[VIEW_OF[c.row]];
  if (!tpl) return;
  const g = stamp(c, tpl, ctx, 'beard');
  shadeHair(c, g, { ...ctx, style: 'beard' }, VIEW_OF[c.row], 1, true);
}

function applyGlasses(c: Cell, style: string) {
  if (style === 'none' || c.row === 3) return; // de costas a armação não aparece
  const tpl = GLASSES_TPL[style]?.[VIEW_OF[c.row]];
  if (!tpl) return;
  const frame: RGB = style === 'thin' ? [150, 116, 58] : style === 'round' ? [84, 58, 36] : [40, 32, 36];
  tpl.rows.forEach((line, i) => {
    const y = tpl.y0 + i;
    for (let tx = 0; tx < line.length; tx++) {
      const ch = line[tx];
      const x = mx(c.row, tx);
      if (c.a(x, y) < 128) continue; // nunca desenha fora do personagem
      const s = c.get(x, y);
      if (ch === 'g') c.put(x, y, frame, 7);
      else if (ch === 'L' && lumOf(...s) > 70) c.put(x, y, [s[0] * 0.7 + 225 * 0.3, s[1] * 0.7 + 238 * 0.3, s[2] * 0.7 + 248 * 0.3], 7);
      else if (ch === 'D') c.put(x, y, (x + y) % 3 ? [34, 38, 52] : [52, 60, 80], 7);
      else if (ch === 'w') c.put(x, y, [214, 226, 240], 7);
    }
  });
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

/**
 * Idoso corcunda (NPCs como o Guga): a CABEÇA desce e vai para a frente
 * (o corpo não é achatado), corcova nas costas, sobrancelhas brancas e bengala.
 */
function applyElder(c: Cell, ctx: Ctx) {
  const view = VIEW_OF[c.row];
  const face = c.row === 1 ? -1 : c.row === 2 ? 1 : 0; // para onde olha
  const dy = 2, dx = face;
  // 1) desloca a cabeça (linhas 0–25)
  const px: [number, number, RGB, number][] = [];
  for (let y = 0; y <= 25; y++) for (let x = 0; x < FW; x++) if (c.a(x, y) >= 128) px.push([x, y, c.get(x, y), c.L(x, y)]);
  for (const [x, y] of px) c.clear(x, y);
  for (const [x, y, col, L] of px) c.put(x + dx, y + dy, col, L);
  // 2) sobrancelhas grossas e brancas (vistas de frente e de lado)
  const brow = shade(ctx.hair, 1.0), browD = shade(ctx.hair, 0.7);
  if (view === 'front') {
    for (const x of [9, 10, 11, 12, 13, 18, 19, 20, 21, 22]) { c.put(x, 19, brow, 1); }
    for (const x of [8, 9, 22, 23]) c.put(x, 20, browD, 1);
  } else if (view === 'side') {
    for (const x of [6, 7, 8, 9, 10, 11]) c.put(mx(c.row, x), 19, brow, 1);
    c.put(mx(c.row, 5), 20, browD, 1);
  }
  // 3) corcova: costas arredondadas acima dos ombros
  const cloth = c.palette(3)?.[1] ?? ([110, 84, 56] as RGB);
  const clothD = shade(cloth, 0.62);
  if (view === 'back') {
    for (let y = 24; y <= 29; y++) for (let x = 9; x <= 22; x++) {
      const v = ((x - 15.5) / 7) ** 2 + ((y - 28) / 4) ** 2;
      if (v <= 1 && c.L(x, y) !== 1) c.put(x, y, v > 0.75 ? clothD : shade(cloth, y < 26 ? 1.1 : 1), 3);
    }
  } else if (view === 'side') {
    for (let y = 24; y <= 32; y++) for (let k = 0; k <= 2; k++) {
      const x = mx(c.row, 21 + k);
      const v = ((y - 28) / 4.5) ** 2 + (k / 2.6) ** 2;
      if (v <= 1 && c.a(x, y) < 128) c.put(x, y, k === 2 || v > 0.7 ? clothD : cloth, 3);
    }
  }
  // 4) bengala de madeira (do lado da mão da frente)
  const wood: RGB = [110, 74, 40], woodD: RGB = [64, 42, 24];
  if (view !== 'back') {
    const x = view === 'front' ? 24 : mx(c.row, 5);
    for (let y = 30; y <= 46; y++) { c.put(x, y, woodD, 5); if (y > 30) c.put(x + (view === 'front' || c.row === 2 ? -1 : 1), y, wood, 5); }
    c.put(x, 29, wood, 5); c.put(x + (view === 'front' || c.row === 2 ? -1 : 1), 29, wood, 5);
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
  const isCustom = look.body || look.hairStyle || look.outfit || look.cloak || look.glasses || look.shoes || typeof look.beard === 'string' || look.elder;
  if (!isCustom) return; // NPCs e saves antigos: aparência original intacta
  const tunic = hex(look.tunic);
  const ctx: Ctx = { hair: hex(look.hair), skin: hex(look.skin), style: o.hairStyle };
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    const c = new Cell(data, lab, W, col * FW, row * FH, row);
    applyOutfit(c, o.outfit, tunic);
    if (o.cloak === 'long') applyLongCloak(c, hex(look.mantle));
    applyHeadHair(c, ctx, !!look.elder);
    if (o.body === 'f') applyFemale(c);
    if (typeof look.beard === 'string') applyBeard(c, { ...ctx, hair: hex(look.beardColor ?? look.hair) }, o.beard);
    if (look.elder) applyElder(c, ctx);
    applyGlasses(c, o.glasses);
  }
}
