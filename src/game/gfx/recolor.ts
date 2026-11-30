// Recolorização da skin de João Marcos (pixel art 32x48, 4x4 quadros).
// A máscara separa as regiões: 1 cabelo, 2 pele, 3 túnica, 4 manto, 5 couro, 6 pergaminho.
import type { Look } from '../../data/types';
import { applyAppearance, withDefaults } from './appearance';

export const FW = 32;
export const FH = 48;

let base: ImageData | null = null;
let mask: ImageData | null = null;
/** região de cada pixel (máscara já corrigida) */
let labels: Uint8Array | null = null;
let meanLum: number[] = [];

/**
 * A máscara marca alguns pixels do queixo/boca como "túnica" (3) e as sombras
 * da mandíbula como "couro" (5). Aí, ao trocar a cor da jaqueta, o rosto mudava
 * junto (pixels escuros no rosto). Aqui esses pixels voltam a ser pele (2).
 */
function fixLabels(b: ImageData, m: ImageData): Uint8Array {
  const W = b.width, H = b.height;
  const lab = new Uint8Array(W * H);
  for (let p = 0; p < W * H; p++) lab[p] = Math.round(m.data[p * 4] / 40);
  const HEAD_FROM = 17, HEAD_TO = 25; // linhas do rosto (abaixo do cabelo, acima da gola)
  for (let row = 0; row < 3; row++) { // frente, esquerda, direita (de costas só aparece cabelo)
    for (let col = 0; col < W / FW; col++) {
      for (let fy = HEAD_FROM; fy <= HEAD_TO; fy++) {
        const y = row * FH + fy;
        // contorno do rosto nesta linha e na de cima: do primeiro ao último pixel de pele
        let minX = Infinity, maxX = -Infinity;
        for (const yy of [y - 1, y]) {
          for (let fx = 0; fx < FW; fx++) {
            if (lab[yy * W + col * FW + fx] === 2) { minX = Math.min(minX, fx); maxX = Math.max(maxX, fx); }
          }
        }
        for (let fx = 0; fx < FW; fx++) {
          const p = y * W + col * FW + fx;
          if (b.data[p * 4 + 3] < 128) continue;
          if (lab[p] === 3) lab[p] = 2; // túnica nunca fica no rosto
          else if (lab[p] === 5 && fx >= minX - 1 && fx <= maxX + 1) lab[p] = 2; // sombra do queixo
        }
      }
    }
  }
  return lab;
}
let loading: Promise<void> | null = null;

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

function toData(img: HTMLImageElement) {
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const g = c.getContext('2d')!;
  g.drawImage(img, 0, 0);
  return g.getImageData(0, 0, c.width, c.height);
}

const lum = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;

export function loadBase() {
  if (!loading) {
    loading = Promise.all([
      loadImg('assets/characters/marcos_base.png'),
      loadImg('assets/characters/marcos_mask.png'),
    ]).then(([b, m]) => {
      base = toData(b);
      mask = toData(m);
      labels = fixLabels(base, mask);
      const sum = new Array(7).fill(0);
      const cnt = new Array(7).fill(0);
      for (let i = 0; i < base.data.length; i += 4) {
        if (base.data[i + 3] < 128) continue;
        const L = labels[i / 4];
        sum[L] += lum(base.data[i], base.data[i + 1], base.data[i + 2]);
        cnt[L]++;
      }
      meanLum = sum.map((s, i) => (cnt[i] ? s / cnt[i] : 128));
    });
  }
  return loading;
}

function hex(c: string): [number, number, number] {
  const n = parseInt(c.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Gera um canvas 128x192 com a folha de sprites recolorida. */
export function recolor(look: Look): HTMLCanvasElement {
  if (!base || !mask) throw new Error('base não carregada');
  const c = document.createElement('canvas');
  c.width = base.width;
  c.height = base.height;
  const g = c.getContext('2d')!;
  const out = g.createImageData(base.width, base.height);
  const app = withDefaults(look);
  const leather = look.leather ?? (look.outfit ? app.outfit.leather : undefined);
  const targets: Record<number, [number, number, number] | null> = {
    1: hex(look.veil ?? look.hair),
    2: hex(look.skin),
    3: hex(look.tunic),
    4: hex(look.mantle),
    5: leather ? hex(leather) : null,
    6: null,
  };
  const hairT = hex(look.hair);
  const beard = app.beard;
  const legacyBeard = look.beard === true;
  const pants = look.outfit && app.outfit.id !== 'pilgrim' && app.outfit.pants ? hex(app.outfit.pants) : null;
  const boot = app.shoes === 'travel' ? hex('#4a2e1c') : app.shoes === 'shoes' ? hex('#2a2a2e') : null;
  const W = base.width;
  const lab = new Uint8Array(base.width * base.height); // regiões finais (camadas usam)
  for (let i = 0; i < base.data.length; i += 4) {
    const r = base.data[i], gg = base.data[i + 1], b = base.data[i + 2], a = base.data[i + 3];
    out.data[i + 3] = a < 128 ? 0 : 255;
    if (a < 128) continue;
    const p = i / 4;
    let L = labels ? labels[p] : Math.round(mask.data[i] / 40);
    const x = p % W, y = Math.floor(p / W);
    const fy = y % FH, row = Math.floor(y / FH);
    let t = targets[L];
    let refL = L; // região usada como referência de luminância
    // barba: pele na parte de baixo do rosto (vistas de frente e de lado)
    // (rosto: linhas 17–25, olhos ~20–21; pixels escuros = olhos/boca/contorno ficam intactos)
    // NPCs e saves antigos (beard: true) mantêm exatamente a barba antiga
    if (legacyBeard && L === 2 && row < 3 && fy >= 17 && fy <= 21) {
      const fx = x % FW;
      if (row === 0 || (row === 1 ? fx >= 9 : fx <= 22)) { t = hairT; L = 1; refL = 1; }
    } else if (!legacyBeard && beard !== 'none' && L === 2 && row < 3 && fy >= (beard === 'full' ? 22 : 24) && fy <= 26 && lum(r, gg, b) > 70) {
      const fx = x % FW;
      const sideOk = row === 0 || (row === 1 ? fx >= 9 : fx <= 22);
      // barba curta: só no queixo, salpicada (por fazer)
      if (sideOk && (beard === 'full' || (fx + fy) % 2 === 0)) {
        t = hairT;
        L = 1;
        refL = 2; // luminância relativa à pele (senão a barba fica clara/alaranjada)
      }
    }
    // manto: sem manto / manto curto → a parte some e vira roupa
    if (L === 4 && (app.cloak === 'none' || (app.cloak === 'short' && fy > 33))) { t = targets[3]; L = 3; refL = 4; }
    // calça do conjunto (linhas das pernas)
    if (pants && L === 3 && fy >= 41) t = pants;
    // calçados (pés e cano da bota)
    if (boot && fy >= 43 && (L === 5 || L === 2)) { t = boot; L = 5; refL = 5; }
    else if (boot && app.shoes === 'travel' && fy >= 41 && L === 3) { t = boot; L = 5; refL = 3; }
    lab[p] = L;
    if (!t) {
      out.data[i] = r; out.data[i + 1] = gg; out.data[i + 2] = b;
      continue;
    }
    let k = Math.pow(lum(r, gg, b) / (meanLum[refL] || 128), 1.05);
    if (L === 1 && refL === 2) k *= 0.85; // barba um pouco mais escura que o cabelo
    out.data[i] = Math.min(255, t[0] * k);
    out.data[i + 1] = Math.min(255, t[1] * k);
    out.data[i + 2] = Math.min(255, t[2] * k);
  }
  // camadas de personalização (cabelo, óculos, roupa, manto longo, traços femininos)
  applyAppearance(out.data, lab, W, look);
  g.putImageData(out, 0, 0);
  return c;
}

/** Retrato (rosto) para caixas de diálogo e HUD. */
export function portrait(look: Look, size = 96): string {
  const sheet = recolor(look);
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d')!;
  g.imageSmoothingEnabled = false;
  // rosto: quadro de frente, área superior
  g.drawImage(sheet, 4, 4, 24, 24, 0, 0, size, size);
  return c.toDataURL();
}

const portraitCache = new Map<string, string>();
export function portraitCached(key: string, look: Look, size = 96) {
  const k = key + size + JSON.stringify(look);
  if (!portraitCache.has(k)) portraitCache.set(k, portrait(look, size));
  return portraitCache.get(k)!;
}

export function isBaseLoaded() {
  return !!base;
}
