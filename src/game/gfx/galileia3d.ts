// Galileia em 3D: o mapa é montado com modelos 3D (Three.js) e uma câmera ortográfica a 45°.
// O chão, a água e os rochedos viram o fundo; cada casa, árvore, palmeira, barraca e barco vira
// um sprite próprio, ordenado pela profundidade. A colisão sai da silhueta real de cada modelo:
// onde o modelo aparece na tela, o jogador não passa (nada de andar sobre folhas ou telhados).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { BuiltMap } from '../maps/builder';
import { GAL_GROUND, GAL_ROCK } from '../maps/galileia3dData';
import { TREES, PALMS, BUSHES, FIRE } from './galileiaAnim';

// acesso mais fácil à cidade: abre corredores sem pedras nas entradas da praça (px do mapa)
const OPEN_PATHS: [number, number, number, number][] = [
  [380, 392, 720, 500], // entrada oeste (alto)
  [372, 560, 720, 700], // entrada oeste (baixo, pelo caminho de terra)
  [600, 300, 800, 420], // do deserto para a praça (noroeste)
  [960, 320, 1120, 420], // do deserto para a praça (norte)
];
for (let cy = 0; cy < GAL_ROCK.length; cy++) {
  let row = GAL_ROCK[cy];
  for (const [x0, y0, x1, y1] of OPEN_PATHS) {
    if (cy * 16 + 8 < y0 || cy * 16 + 8 > y1) continue;
    const a = Math.max(0, Math.floor(x0 / 16)), b = Math.min(row.length, Math.ceil(x1 / 16));
    row = row.slice(0, a) + '.'.repeat(Math.max(0, b - a)) + row.slice(b);
  }
  GAL_ROCK[cy] = row;
}

export const G3_W = 1536, G3_H = 1024; // tamanho do mapa em "pixels de tela" (mesmo do mapa antigo)
export const G3_RS = 1.5; // resolução da renderização por pixel do mapa
export const G3_CELL = 8; // grade de colisão (px do mapa)
const S = Math.SQRT2, K = Math.SQRT1_2;

export interface G3Sprite { canvas: HTMLCanvasElement; x: number; y: number; w: number; h: number; depth: number; kind: string; ref?: number }
export interface Galileia3D {
  bg: HTMLCanvasElement;
  sprites: G3Sprite[];
  blocked: Uint8Array; // 192 x 128 (células de 8 px)
  water: Uint8Array; // idem: 1 = água (para brilhos animados)
  cols: number; rows: number;
  fall: { x0: number; x1: number; y0: number; y1: number };
}

// ---------------- utilidades ----------------
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const rr = (a: number, b: number) => a + rnd() * (b - a);
const hash = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const sm = (t: number) => t * t * (3 - 2 * t);
function vnoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  const u = sm(xf), v = sm(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x: number, y: number) => vnoise(x, y) * 0.6 + vnoise(x * 2.1, y * 2.1) * 0.28 + vnoise(x * 4.3, y * 4.3) * 0.12;
const hex = (c: string) => new THREE.Color(c);
const P = (x: number, y: number, h = 0) => new THREE.Vector3(x, h, y * S); // ponto do chão (tela) em 3D

const mats = new Map<string, THREE.Material>();
function mat(color: string, opts: { side?: THREE.Side; vc?: boolean } = {}) {
  const k = color + (opts.side ?? '') + (opts.vc ? 'v' : '');
  let m = mats.get(k);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: opts.vc ? 0xffffff : hex(color), flatShading: true, side: opts.side ?? THREE.FrontSide, vertexColors: !!opts.vc });
    mats.set(k, m);
  }
  return m;
}
function mesh(g: THREE.BufferGeometry, color: string, opts: { side?: THREE.Side } = {}) {
  const m = new THREE.Mesh(g, mat(color, opts));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
/** Cores com variação por vértice (reboco, pedra, folhas) — dá textura sem imagem. */
function mottled(g: THREE.BufferGeometry, base: string, amt = 0.07, jitter = 0) {
  const geo = g.index ? g.toNonIndexed() : g;
  const pos = geo.getAttribute('position');
  const c = hex(base);
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i += 3) {
    const k = 1 + (rnd() - 0.5) * 2 * amt;
    for (let j = 0; j < 3; j++) {
      cols[(i + j) * 3] = c.r * k;
      cols[(i + j) * 3 + 1] = c.g * k;
      cols[(i + j) * 3 + 2] = c.b * k;
    }
  }
  if (jitter) {
    const seen = new Map<string, number[]>();
    for (let i = 0; i < pos.count; i++) {
      const key = `${pos.getX(i).toFixed(2)},${pos.getY(i).toFixed(2)},${pos.getZ(i).toFixed(2)}`;
      let d = seen.get(key);
      if (!d) seen.set(key, (d = [rr(-jitter, jitter), rr(-jitter, jitter), rr(-jitter, jitter)]));
      pos.setXYZ(i, pos.getX(i) + d[0], pos.getY(i) + d[1], pos.getZ(i) + d[2]);
    }
    geo.computeVertexNormals();
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const m = new THREE.Mesh(geo, mat('#fff', { vc: true }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d, Math.max(1, Math.round(w / 10)), Math.max(1, Math.round(h / 10)), Math.max(1, Math.round(d / 10)));
function at<T extends THREE.Object3D>(o: T, x: number, y: number, z: number) {
  o.position.set(x, y, z);
  return o;
}

// ---------------- modelos ----------------
type Obj = { g: THREE.Group; depth: number; kind: string; block: boolean; ref?: number };
const objs: Obj[] = [];
const decor = new THREE.Group(); // coisas baixas que ficam no fundo (píer, degraus, juncos)
let curRef: number | undefined; // índice do objeto do mapa procedural que está sendo modelado
function addObj(g: THREE.Group, depth: number, kind: string, block = true) {
  objs.push({ g, depth, kind, block, ref: curRef });
}

/** Árvore copada: copa em (cx, cy) na tela com raio r. */
function tree(cx: number, cy: number, r: number, pal?: string[]) {
  const g = new THREE.Group();
  const yb = cy + r * 0.95;
  const hc = (yb - cy) * S;
  const base = P(cx, yb);
  const trunk = mottled(new THREE.CylinderGeometry(r * 0.1, r * 0.16, hc, 7, 3), '#6b4a2e', 0.12, r * 0.02);
  g.add(at(trunk, base.x, hc / 2, base.z));
  for (let i = 0; i < 3; i++) {
    const br = mottled(new THREE.CylinderGeometry(r * 0.04, r * 0.07, r * 0.7, 5), '#5e4028', 0.1);
    const a = (i / 3) * Math.PI * 2 + rnd();
    br.rotation.set(Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8);
    g.add(at(br, base.x + Math.sin(a) * r * 0.2, hc * 0.75, base.z - Math.cos(a) * r * 0.2));
  }
  const greens = pal ?? ['#4c8a2c', '#5a9c33', '#68ad3b', '#3f7826', '#73b844'];
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd();
    const d = i === 0 ? 0 : r * rr(0.32, 0.5);
    const rad = r * (i === 0 ? 0.62 : rr(0.4, 0.52));
    const blob = mottled(new THREE.IcosahedronGeometry(rad, 1), greens[(i + Math.floor(rnd() * 5)) % greens.length], 0.1, rad * 0.12);
    g.add(at(blob, base.x + Math.cos(a) * d, hc + (i === 0 ? r * 0.12 : rr(-0.25, 0.3) * r), base.z + Math.sin(a) * d * 0.8));
  }
  // raízes
  for (let i = 0; i < 3; i++) {
    const a = rnd() * Math.PI * 2;
    const rt = mottled(new THREE.ConeGeometry(r * 0.06, r * 0.3, 4), '#5e4028', 0.1);
    rt.rotation.set(Math.cos(a) * 1.2, 0, Math.sin(a) * 1.2);
    g.add(at(rt, base.x + Math.sin(a) * r * 0.12, r * 0.04, base.z + Math.cos(a) * r * 0.12));
  }
  addObj(g, yb, 'tree');
}

/** Palmeira: copa em (cx, cy) com raio r; o tronco desce até o chão. */
function palm(cx: number, cy: number, r: number) {
  const g = new THREE.Group();
  const yb = cy + r * 2.25;
  const hc = (yb - cy) * S;
  const base = P(cx, yb);
  const lean = (rnd() - 0.5) * 0.5 * r;
  const segs = 9;
  let top = new THREE.Vector3(base.x, 0, base.z);
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs, t1 = (i + 1) / segs;
    const p0 = new THREE.Vector3(base.x + Math.sin(t0 * 1.6) * lean, t0 * hc, base.z);
    const p1 = new THREE.Vector3(base.x + Math.sin(t1 * 1.6) * lean, t1 * hc, base.z);
    const len = p0.distanceTo(p1);
    const seg = mesh(new THREE.CylinderGeometry(r * 0.075, r * 0.095, len * 1.05, 7), i % 2 ? '#8a6a40' : '#78592f');
    seg.position.copy(p0).lerp(p1, 0.5);
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
    g.add(seg);
    top = p1;
  }
  const fronds = 9;
  for (let i = 0; i < fronds; i++) {
    const a = (i / fronds) * Math.PI * 2 + rnd() * 0.4;
    g.add(frond(top, a, r * rr(1.0, 1.25), r * 0.24, i % 2 ? '#4f9a34' : '#3f8429'));
  }
  for (let i = 0; i < 3; i++) {
    const c = mesh(new THREE.IcosahedronGeometry(r * 0.08, 0), '#6a4a22');
    g.add(at(c, top.x + Math.cos(i * 2.1) * r * 0.1, top.y - r * 0.1, top.z + Math.sin(i * 2.1) * r * 0.1));
  }
  addObj(g, yb, 'palm');
}
function frond(o: THREE.Vector3, a: number, L: number, W: number, color: string) {
  const n = 7;
  const pts: number[] = [];
  const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
  const side = new THREE.Vector3(-dir.z, 0, dir.x);
  const ctr = (t: number) => o.clone().addScaledVector(dir, t * L).add(new THREE.Vector3(0, Math.sin(t * Math.PI * 0.7) * L * 0.22 - t * t * L * 0.55, 0));
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const c0 = ctr(t0), c1 = ctr(t1);
    const w0 = W * Math.sin(Math.PI * Math.min(1, t0 * 1.1 + 0.08)) * (i % 2 ? 0.75 : 1);
    const w1 = W * Math.sin(Math.PI * Math.min(1, t1 * 1.1 + 0.08)) * (i % 2 ? 1 : 0.75);
    const l0 = c0.clone().addScaledVector(side, w0), r0 = c0.clone().addScaledVector(side, -w0);
    const l1 = c1.clone().addScaledVector(side, w1), r1 = c1.clone().addScaledVector(side, -w1);
    // folha com nervura: duas metades levemente dobradas
    const m0 = c0.clone().add(new THREE.Vector3(0, W * 0.15, 0)), m1 = c1.clone().add(new THREE.Vector3(0, W * 0.15, 0));
    for (const [A, B, C] of [[l0, m0, l1], [m0, m1, l1], [m0, r0, r1], [m0, r1, m1]] as THREE.Vector3[][]) pts.push(A.x, A.y, A.z, B.x, B.y, B.z, C.x, C.y, C.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  geo.computeVertexNormals();
  return mesh(geo, color, { side: THREE.DoubleSide });
}

function bush(cx: number, cy: number, r: number, flowers = false) {
  const g = new THREE.Group();
  const yb = cy + r * 0.55;
  const hc = (yb - cy) * S;
  const base = P(cx, yb);
  for (let i = 0; i < 5; i++) {
    const a = rnd() * Math.PI * 2, d = i ? r * rr(0.25, 0.45) : 0;
    const rad = r * (i ? rr(0.38, 0.5) : 0.55);
    g.add(at(mottled(new THREE.IcosahedronGeometry(rad, 1), ['#4a8a2e', '#5a9a36', '#3e7a28'][i % 3], 0.12, rad * 0.15), base.x + Math.cos(a) * d, hc * 0.75 + rr(-0.1, 0.15) * r, base.z + Math.sin(a) * d * 0.7));
  }
  if (flowers)
    for (let i = 0; i < 8; i++) {
      const a = rnd() * Math.PI * 2;
      g.add(at(mesh(new THREE.IcosahedronGeometry(r * 0.08, 0), ['#f4f0e0', '#c879d8', '#f2c94c'][i % 3]), base.x + Math.cos(a) * r * 0.45, hc * 0.9 + rr(-0.2, 0.3) * r, base.z + Math.sin(a) * r * 0.4 + r * 0.2));
    }
  addObj(g, yb, 'bush');
}

const ADOBE = ['#d9bb8c', '#d3b383', '#dcc296', '#cfae7e'];
/** Casa de adobe: ocupa x0..x1 na tela, frente (chão) em yf, profundidade d e altura h em px de tela. */
function house(x0: number, x1: number, yf: number, d: number, h: number, o: { door?: number; win?: number[]; beams?: boolean; color?: string; group?: THREE.Group; noAdd?: boolean } = {}) {
  const g = o.group ?? new THREE.Group();
  const W = x1 - x0, D = d * S, H = h * S;
  const cx = (x0 + x1) / 2, cz = yf * S - D / 2;
  const col = o.color ?? ADOBE[Math.floor(rnd() * ADOBE.length)];
  g.add(at(mottled(box(W, H, D), col, 0.06), cx, H / 2, cz));
  // parapeito e telhado plano
  const t = 3;
  for (const [w, dd, x, z] of [[W, t, cx, cz - D / 2 + t / 2], [W, t, cx, cz + D / 2 - t / 2], [t, D, x0 + t / 2, cz], [t, D, x1 - t / 2, cz]])
    g.add(at(mottled(box(w, 5, dd), col, 0.05), x, H + 2.5, z));
  g.add(at(mottled(box(W - 2 * t, 1, D - 2 * t), '#e6cfa2', 0.05), cx, H + 0.5, cz));
  const zf = yf * S + 0.6;
  if (o.door !== undefined) {
    const dh = Math.min(H * 0.55, 34);
    g.add(at(mesh(new THREE.BoxGeometry(18, dh + 3, 1.5), '#8a6a44'), o.door, (dh + 3) / 2, zf));
    g.add(at(mesh(new THREE.BoxGeometry(14, dh, 1.6), '#5a3a22'), o.door, dh / 2, zf + 0.3));
    g.add(at(mesh(new THREE.BoxGeometry(24, 3, 8), '#bfa478'), o.door, 1.5, zf + 4));
  }
  for (const wx of o.win ?? []) {
    const wy = H * 0.68;
    g.add(at(mesh(new THREE.BoxGeometry(12, 13, 1.4), '#7a5a38'), wx, wy, zf));
    g.add(at(mesh(new THREE.BoxGeometry(8, 9, 1.6), '#2a2018'), wx, wy, zf + 0.2));
  }
  if (o.beams !== false)
    for (let x = x0 + 10; x < x1 - 6; x += 18) {
      const b = mesh(new THREE.CylinderGeometry(1.6, 1.6, 9, 5), '#6a4a2c');
      b.rotation.x = Math.PI / 2;
      g.add(at(b, x, H - 6, zf + 3));
    }
  if (!o.noAdd) addObj(g, yf, 'house');
  return g;
}

/** Barraca de feira com toldo listrado. */
function stall(x0: number, x1: number, yf: number, d: number, h: number, c1: string, c2: string, o: { group?: THREE.Group; noAdd?: boolean } = {}) {
  const g = o.group ?? new THREE.Group();
  const W = x1 - x0, D = d * S, H = h * S;
  const cx = (x0 + x1) / 2, zb = yf * S - D, zf = yf * S;
  for (const x of [x0 + 3, x1 - 3]) for (const z of [zb + 3, zf - 3]) g.add(at(mesh(new THREE.CylinderGeometry(1.8, 2, H, 5), '#6a4a2c'), x, H / 2, z));
  const th = 16 * S;
  g.add(at(mottled(box(W - 8, th, D * 0.5), '#8a5e36', 0.1), cx, th / 2, zf - D * 0.3));
  const goods = ['#e8892e', '#d94a3a', '#e8c440', '#7aa83a', '#a0522d'];
  for (let i = 0; i < Math.floor(W / 8); i++) {
    const s = mesh(new THREE.IcosahedronGeometry(rr(2.5, 4), 0), goods[Math.floor(rnd() * goods.length)]);
    g.add(at(s, x0 + 8 + rnd() * (W - 16), th + 2.5, zf - D * 0.3 + rr(-D * 0.2, D * 0.2)));
  }
  for (let i = 0; i < 2; i++) {
    const pot = mesh(new THREE.CylinderGeometry(4, 5, 10, 7), '#b0683a');
    g.add(at(pot, x0 + 6 + i * 9, 5, zf + 5));
  }
  // toldo inclinado (mais alto atrás)
  const n = Math.max(4, Math.round(W / 14));
  const sw = W / n;
  for (let i = 0; i < n; i++) {
    const strip = mesh(new THREE.BoxGeometry(sw + 0.2, 1.2, D + 10), i % 2 ? c2 : c1);
    strip.rotation.x = 0.32;
    g.add(at(strip, x0 + sw * (i + 0.5), H + 2, zb + (D + 10) / 2 - 2));
    const flap = mesh(new THREE.BoxGeometry(sw + 0.2, 7, 1), i % 2 ? c2 : c1);
    g.add(at(flap, x0 + sw * (i + 0.5), H - 4.5 - 1.6, zf + 6.5));
  }
  if (!o.noAdd) addObj(g, yf + 4, 'stall');
  return g;
}

function crate(x: number, yf: number, s = 16) {
  const g = new THREE.Group();
  const b = mottled(box(s, s * 0.9, s), '#9a6a3a', 0.12);
  g.add(at(b, x, s * 0.45, yf * S - s / 2));
  g.add(at(mesh(new THREE.BoxGeometry(s + 0.4, 2, s + 0.4), '#6a4422'), x, s * 0.45, yf * S - s / 2));
  return g;
}
function barrel(x: number, yf: number, r = 7) {
  const g = new THREE.Group();
  g.add(at(mottled(new THREE.CylinderGeometry(r * 0.9, r, r * 2.4, 9, 2), '#8a5a30', 0.1), x, r * 1.2, yf * S - r));
  for (const y of [0.5, 1.9]) g.add(at(mesh(new THREE.CylinderGeometry(r * 1.01, r * 1.01, 1.2, 9), '#4a3a2a'), x, y * r, yf * S - r));
  return g;
}
function amphora(x: number, yf: number, s = 1, c = '#b5703f') {
  const pts = [[0, 0], [4, 0.5], [6, 4], [7, 9], [5, 14], [3, 16], [3.5, 18], [0, 18]].map(([a, b]) => new THREE.Vector2(a * s, b * s));
  const m = mottled(new THREE.LatheGeometry(pts, 8), c, 0.08);
  return at(m, x, 0, yf * S - 6 * s);
}

function synagogue() {
  const g = new THREE.Group();
  const x0 = 1208, x1 = 1440, cx = (x0 + x1) / 2;
  const stone = '#e0cba0';
  // pódio e escadaria
  g.add(at(mottled(box(x1 - x0, 12 * S, 150 * S), '#cdb48a', 0.05), cx, 6 * S, 548 * S - 75 * S));
  for (let i = 0; i < 3; i++) decor.add(at(mottled(box(130 - i * 10, (4 + i * 4) * S, 6 * S), '#d6c096', 0.05), 1322, (2 + i * 2) * S, (566 - i * 6) * S - 3 * S));
  // salão
  const hf = 515, hd = 68, hh = 66;
  g.add(at(mottled(box(x1 - x0 - 16, hh * S, hd * S), stone, 0.05), cx, 12 * S + (hh * S) / 2, hf * S - (hd * S) / 2));
  // pórtico: colunas, arquitrave e frontão
  const colH = 62 * S, top = 12 * S + colH;
  for (let i = 0; i < 6; i++) {
    const x = x0 + 22 + i * ((x1 - x0 - 44) / 5);
    g.add(at(mottled(new THREE.CylinderGeometry(6, 7, colH, 10, 4), '#efe0bc', 0.04), x, 12 * S + colH / 2, 538 * S));
    g.add(at(mesh(new THREE.BoxGeometry(17, 4, 17), '#d6c096'), x, 12 * S + 2, 538 * S));
    g.add(at(mesh(new THREE.BoxGeometry(17, 4, 17), '#d6c096'), x, top - 2, 538 * S));
  }
  const zf = 548 * S, zb = (hf - hd) * S;
  g.add(at(mottled(box(x1 - x0, 10, zf - zb), '#d8c29a', 0.04), cx, top + 5, (zf + zb) / 2));
  const tri = new THREE.Shape();
  tri.moveTo(-(x1 - x0) / 2, 0);
  tri.lineTo((x1 - x0) / 2, 0);
  tri.lineTo(0, 26 * S);
  tri.closePath();
  const ped = new THREE.ExtrudeGeometry(tri, { depth: zf - zb, bevelEnabled: false });
  const pm = mottled(ped, '#d9c49c', 0.05);
  g.add(at(pm, cx, top + 10, zb));
  // estrela no frontão
  for (const rot of [0, Math.PI]) {
    const st = new THREE.Shape();
    for (let i = 0; i < 3; i++) {
      const a = rot + Math.PI / 2 + (i * Math.PI * 2) / 3;
      i ? st.lineTo(Math.cos(a) * 11, Math.sin(a) * 11) : st.moveTo(Math.cos(a) * 11, Math.sin(a) * 11);
    }
    st.closePath();
    const sm = mesh(new THREE.ShapeGeometry(st), '#5a4a32');
    g.add(at(sm, cx, top + 10 + 10 * S, zf + 0.8));
  }
  // porta e estandartes azuis
  g.add(at(mesh(new THREE.BoxGeometry(30, 44 * S * 0.9, 2), '#5a3a22'), cx, 12 * S + 22 * S * 0.9, hf * S + 1));
  for (const x of [cx - 58, cx + 58]) {
    g.add(at(mesh(new THREE.BoxGeometry(14, 30 * S, 1), '#3a5a9a'), x, 12 * S + 45 * S, hf * S + 1));
    g.add(at(mesh(new THREE.BoxGeometry(14, 4, 1.2), '#e8c440'), x, 12 * S + 31 * S, hf * S + 1.2));
  }
  // vasos de plantas na escada
  for (const x of [1240, 1405]) {
    g.add(amphora(x, 570, 1, '#a0603a'));
    g.add(at(mottled(new THREE.IcosahedronGeometry(9, 1), '#4f8f30', 0.1, 1), x, 22, 570 * S - 6));
  }
  addObj(g, 550, 'house');
}

function well(cx: number, yc: number, s = 1) {
  const g = new THREE.Group();
  g.scale.setScalar(s);
  g.position.set(cx * (1 - s), 0, yc * S * (1 - s));
  const z = yc * S;
  g.add(at(mottled(new THREE.CylinderGeometry(30, 32, 24 * S, 14, 3, true), '#9a9a96', 0.12, 1), cx, 12 * S, z));
  g.add(at(mottled(new THREE.CylinderGeometry(22, 22, 24 * S, 14, 1, true), '#6a6a66', 0.1), cx, 12 * S, z));
  g.add(at(mottled(new THREE.TorusGeometry(26, 5, 5, 16), '#b0aea6', 0.1), cx, 24 * S, z).rotateX(Math.PI / 2));
  g.add(at(mesh(new THREE.CircleGeometry(22, 14), '#1e3a50'), cx, 20 * S, z).rotateX(-Math.PI / 2));
  for (const x of [cx - 30, cx + 30]) g.add(at(mesh(new THREE.BoxGeometry(5, 52 * S, 5), '#6a4a2c'), x, 26 * S, z));
  g.add(at(mesh(new THREE.CylinderGeometry(2.5, 2.5, 64, 6), '#6a4a2c'), cx, 48 * S, z).rotateZ(Math.PI / 2));
  g.add(at(mesh(new THREE.CylinderGeometry(4, 3.5, 7, 7), '#7a5230'), cx, 38 * S, z));
  g.add(at(mesh(new THREE.CylinderGeometry(0.5, 0.5, 14, 3), '#cbb48a'), cx, 44 * S, z));
  addObj(g, yc + 30 / S, 'well');
}

function netRack(x0: number, x1: number, yf: number) {
  const g = new THREE.Group();
  const H = 52 * S, z = yf * S - 4;
  for (const x of [x0, x1]) g.add(at(mesh(new THREE.BoxGeometry(5, H, 5), '#6a4a2c'), x, H / 2, z));
  g.add(at(mesh(new THREE.BoxGeometry(x1 - x0 + 10, 4, 4), '#6a4a2c'), (x0 + x1) / 2, H - 4, z));
  for (let i = 0; i <= 8; i++) {
    const x = x0 + 4 + (i * (x1 - x0 - 8)) / 8;
    g.add(at(mesh(new THREE.BoxGeometry(0.8, H * 0.6, 0.8), '#d8ccb0'), x, H * 0.6, z + 1));
  }
  for (let j = 0; j < 6; j++) g.add(at(mesh(new THREE.BoxGeometry(x1 - x0 - 8, 0.8, 0.8), '#d8ccb0'), (x0 + x1) / 2, H * 0.33 + j * H * 0.1, z + 1));
  addObj(g, yf, 'net');
}

function sign(x: number, yf: number) {
  const g = new THREE.Group();
  g.add(at(mesh(new THREE.BoxGeometry(4, 34, 4), '#6a4a2c'), x, 17, yf * S - 2));
  g.add(at(mottled(box(30, 13, 3), '#9a6a3a', 0.1), x, 30, yf * S));
  addObj(g, yf, 'sign');
}
function deadTree(x: number, yf: number, s = 1) {
  const g = new THREE.Group();
  const trunk = mesh(new THREE.CylinderGeometry(2 * s, 3.5 * s, 30 * s, 5), '#6a5038');
  g.add(at(trunk, x, 15 * s, yf * S));
  for (let i = 0; i < 5; i++) {
    const b = mesh(new THREE.CylinderGeometry(0.8 * s, 1.6 * s, rr(12, 20) * s, 4), '#6a5038');
    const a = rnd() * Math.PI * 2;
    b.rotation.set(Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9);
    g.add(at(b, x + Math.sin(a) * 6 * s, rr(20, 32) * s, yf * S - Math.cos(a) * 6 * s));
  }
  addObj(g, yf, 'tree');
}

function boat(x0: number, x1: number, yc: number, sail: boolean) {
  const g = new THREE.Group();
  const L = x1 - x0, cx = (x0 + x1) / 2, z = yc * S;
  // casco: meia esfera alongada (madeira por dentro e por fora)
  const hg = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const hull = mottled(hg, '#8a5a30', 0.12);
  (hull.material as THREE.Material) = mat('#fff', { vc: true, side: THREE.DoubleSide });
  hull.scale.set(L * 0.5, 16, L * 0.19);
  g.add(at(hull, cx, 12, z));
  const rim = mesh(new THREE.TorusGeometry(1, 0.05, 4, 28), '#5a3a1e');
  rim.rotation.x = Math.PI / 2;
  rim.scale.set(L * 0.5, L * 0.19, 40);
  g.add(at(rim, cx, 12, z));
  for (let i = -1; i <= 1; i++) g.add(at(mesh(new THREE.BoxGeometry(4, 2.5, L * 0.3), '#6a4422'), cx + i * L * 0.2, 8, z));
  if (sail) {
    const mh = 66 * S;
    g.add(at(mesh(new THREE.CylinderGeometry(1.6, 2, mh, 6), '#6a4a2c'), cx - 5, mh / 2 + 6, z));
    g.add(at(mesh(new THREE.CylinderGeometry(1.2, 1.2, 58, 5), '#6a4a2c'), cx - 5, mh, z + 2).rotateZ(Math.PI / 2 - 0.25));
    const sg = new THREE.PlaneGeometry(52, mh * 0.7, 6, 6);
    const p = sg.getAttribute('position');
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(((p.getX(i) + 26) / 52) * Math.PI) * 7);
    sg.computeVertexNormals();
    const sl = mesh(sg, '#f0e6cc', { side: THREE.DoubleSide });
    sl.rotation.z = -0.25;
    g.add(at(sl, cx - 5, mh * 0.62, z + 4));
  }
  addObj(g, yc + 12, 'boat', false);
}

function camp() {
  // lona sobre postes, cerca, bancos, barris e pedras da fogueira (Marcos 1: o deserto e o Jordão)
  const g = new THREE.Group();
  const x0 = 404, x1 = 520, yb = 206, yf = 236;
  const H = 46 * S;
  for (const x of [x0, x1]) for (const y of [yb, yf]) g.add(at(mesh(new THREE.CylinderGeometry(2, 2.4, H + (y === yb ? 8 : 0), 5), '#6a4a2c'), x, (H + (y === yb ? 8 : 0)) / 2, y * S));
  const tg = new THREE.PlaneGeometry(x1 - x0 + 14, (yf - yb) * S + 14, 8, 6);
  const tp = tg.getAttribute('position');
  for (let i = 0; i < tp.count; i++) tp.setZ(i, -Math.sin(((tp.getX(i) + (x1 - x0 + 14) / 2) / (x1 - x0 + 14)) * Math.PI) * 6);
  tg.computeVertexNormals();
  const tarp = mesh(tg, '#e8dcc0', { side: THREE.DoubleSide });
  tarp.rotation.x = -Math.PI / 2 + 0.12;
  g.add(at(tarp, (x0 + x1) / 2, H + 2, ((yb + yf) / 2) * S));
  g.add(at(mottled(box(30, 10, 10), '#7a5230', 0.1), 430, 5, 230 * S));
  addObj(g, yf + 2, 'tent');
  const b1 = new THREE.Group();
  b1.add(barrel(372, 262, 8));
  b1.add(barrel(388, 266, 7));
  addObj(b1, 266, 'crate');
  // cerca de madeira ao redor do acampamento
  const fence = (ax: number, ay: number, bx: number, by: number) => {
    const fg = new THREE.Group();
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, (by - ay) * S) / 26));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      fg.add(at(mesh(new THREE.BoxGeometry(4, 26, 4), '#7a5230'), ax + (bx - ax) * t, 13, (ay + (by - ay) * t) * S));
    }
    for (const hy of [10, 20]) {
      const a = P(ax, ay, hy), b = P(bx, by, hy);
      const rail = mesh(new THREE.BoxGeometry(a.distanceTo(b), 2.5, 2.5), '#8a6038');
      rail.position.copy(a).lerp(b, 0.5);
      rail.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
      fg.add(rail);
    }
    addObj(fg, Math.max(ay, by), 'fence');
  };
  fence(548, 214, 640, 214);
  fence(642, 216, 652, 318);
  // pedras da fogueira
  const fr = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    fr.add(at(mottled(new THREE.DodecahedronGeometry(4.5, 0), '#8a8680', 0.15), FIRE.x + Math.cos(a) * 22, 2, (FIRE.y + 8) * S + Math.sin(a) * 15));
  }
  decor.add(fr);
}

function pier() {
  const deck = (x0: number, y0: number, x1: number, y1: number, h: number, along: 'x' | 'z') => {
    const W = x1 - x0, D = (y1 - y0) * S;
    const cx = (x0 + x1) / 2, cz = y0 * S + D / 2;
    if (along === 'x') {
      for (let x = x0; x < x1; x += 9) decor.add(at(mottled(new THREE.BoxGeometry(8.4, 3, D), x % 2 ? '#8a6038' : '#7a5230', 0.1), x + 4.5, h, cz));
    } else {
      for (let z = y0 * S; z < y1 * S; z += 9) decor.add(at(mottled(new THREE.BoxGeometry(W, 3, 8.4), '#8a6038', 0.1), cx, h, z + 4.5));
    }
    for (const x of [x0 + 3, x1 - 3]) for (let z = y0 * S + 4; z <= y1 * S; z += 40) {
      decor.add(at(mesh(new THREE.CylinderGeometry(3, 3.4, h + 26, 6), '#5e4028'), x, (h + 26) / 2 - 12, z));
    }
  };
  deck(1060, 742, 1345, 784, 6, 'x');
  deck(920, 742, 1070, 812, 5, 'z');
  deck(866, 806, 1070, 868, 4, 'z');
}

function steps(x0: number, x1: number, y0: number, y1: number, n: number) {
  const D = ((y1 - y0) * S) / n;
  for (let i = 0; i < n; i++) decor.add(at(mottled(box(x1 - x0, (n - i) * 3 + 1, D), '#c8b48a', 0.08), (x0 + x1) / 2, ((n - i) * 3 + 1) / 2, y0 * S + D * (i + 0.5)));
}

function reeds(x0: number, y0: number, x1: number, y1: number) {
  for (let i = 0; i < ((x1 - x0) * (y1 - y0)) / 160; i++) {
    const x = rr(x0, x1), y = rr(y0 + 10, y1);
    const h = rr(10, 22);
    const r = mesh(new THREE.CylinderGeometry(0.5, 0.9, h, 3), rnd() < 0.7 ? '#6a9a3a' : '#a89a4a');
    r.rotation.z = rr(-0.25, 0.25);
    decor.add(at(r, x, h / 2, y * S));
    if (rnd() < 0.3) decor.add(at(mesh(new THREE.CylinderGeometry(1.4, 1.4, 4, 5), '#7a4a2a'), x, h, y * S));
  }
}

// ---------------- rochedos (campo de altura a cada 4 px) ----------------
type RockStyle = { hMax: (px: number, py: number) => number; top: (px: number, py: number) => string; side: (px: number, py: number, band: number) => string; jitter?: number; flatTop?: boolean };
const GAL_STYLE: RockStyle = {
  hMax: (px, py) => (py < 345 && px > 690 ? 62 : px < 230 && py < 150 ? 70 : 0),
  top: (px, py) => (py < 345 && px > 690 ? '#d8a862' : GAL_GROUND[Math.min(127, Math.floor(py / 8))]?.[Math.min(191, Math.floor(px / 8))] === 'g' ? '#6aa63c' : '#9a9286'),
  side: (px, py, band) => (py < 345 && px > 690 ? (band ? '#b5743c' : '#a3652f') : band ? '#8c7f6c' : '#7c705f'),
};
function rockTerrain(W = G3_W, H = G3_H, solid: (cx: number, cy: number) => boolean = (cx, cy) => GAL_ROCK[cy][cx] === '#', st: RockStyle = GAL_STYLE) {
  const G = 4, nx = W / G + 1, ny = H / G + 1;
  const CW = W / 16, CH = H / 16;
  const isRock = (x: number, y: number) => {
    const cx = Math.floor((x * G) / 16), cy = Math.floor((y * G) / 16);
    const c = (xx: number, yy: number) => (xx < 0 || yy < 0 || xx >= CW || yy >= CH ? 0 : solid(xx, yy) ? 1 : 0);
    // um nó é rocha se todas as células que o tocam forem rocha (assim a rocha fica dentro do bloqueio)
    const ex = (x * G) % 16 === 0, ey = (y * G) % 16 === 0;
    let v = c(cx, cy);
    if (ex) v &= c(cx - 1, cy);
    if (ey) v &= c(cx, cy - 1);
    if (ex && ey) v &= c(cx - 1, cy - 1);
    return v;
  };
  const R = new Uint8Array(nx * ny);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) R[y * nx + x] = isRock(x, y);
  const dN = new Float32Array(nx * ny), dS = new Float32Array(nx * ny), dA = new Float32Array(nx * ny).fill(1e9);
  for (let x = 0; x < nx; x++) {
    let run = 0;
    for (let y = 0; y < ny; y++) dN[y * nx + x] = run = R[y * nx + x] ? run + 1 : 0;
    run = 0;
    for (let y = ny - 1; y >= 0; y--) dS[y * nx + x] = run = R[y * nx + x] ? run + 1 : 0;
  }
  for (let i = 0; i < nx * ny; i++) if (!R[i]) dA[i] = 0;
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = y * nx + x;
    if (x > 0) dA[i] = Math.min(dA[i], dA[i - 1] + 1);
    if (y > 0) dA[i] = Math.min(dA[i], dA[i - nx] + 1);
    if (x > 0 && y > 0) dA[i] = Math.min(dA[i], dA[i - nx - 1] + 1.4);
    if (x < nx - 1 && y > 0) dA[i] = Math.min(dA[i], dA[i - nx + 1] + 1.4);
  }
  for (let y = ny - 1; y >= 0; y--) for (let x = nx - 1; x >= 0; x--) {
    const i = y * nx + x;
    if (x < nx - 1) dA[i] = Math.min(dA[i], dA[i + 1] + 1);
    if (y < ny - 1) dA[i] = Math.min(dA[i], dA[i + nx] + 1);
    if (x < nx - 1 && y < ny - 1) dA[i] = Math.min(dA[i], dA[i + nx + 1] + 1.4);
    if (x > 0 && y < ny - 1) dA[i] = Math.min(dA[i], dA[i + nx - 1] + 1.4);
  }
  const hMax = st.hMax;
  const Hh = new Float32Array(nx * ny);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = y * nx + x;
    if (!R[i]) continue;
    const px = x * G, py = y * G;
    // altura na tela (px): a face norte sobe devagar para a rocha nunca sair da área bloqueada
    let h = Math.min(hMax(px, py), (dN[i] - 1) * G * 0.85, (dS[i] - 1) * G * 3.2, (dA[i] - 0.5) * G * 2.4);
    if (!st.flatTop) h += (fbm(px * 0.06, py * 0.06) - 0.5) * 10 * Math.min(1, h / 12);
    Hh[i] = Math.max(0, Math.min(h, (dN[i] - 1) * G * 0.9));
  }
  const pos: number[] = [], col: number[] = [];
  const vtx = (x: number, y: number) => {
    const i = y * nx + x;
    const h = Hh[i];
    const j = h > 0 ? st.jitter ?? 1.2 : 0;
    const px = x * G + (hash(x, y) - 0.5) * 2 * j, py = y * G + (hash(y, x) - 0.5) * 2 * j;
    return [px, h * S + 0.4, py * S, h] as const;
  };
  const cTop = new THREE.Color(), cSide = new THREE.Color();
  for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const i = y * nx + x;
    if (!(Hh[i] > 0.3 || Hh[i + 1] > 0.3 || Hh[i + nx] > 0.3 || Hh[i + nx + 1] > 0.3)) continue;
    const a = vtx(x, y), b = vtx(x + 1, y), c = vtx(x, y + 1), d = vtx(x + 1, y + 1);
    for (const [p, q, r] of [[a, c, b], [b, c, d]]) {
      const v1 = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]), v2 = new THREE.Vector3(r[0] - p[0], r[1] - p[1], r[2] - p[2]);
      const n = v1.cross(v2).normalize();
      const px = (p[0] + q[0] + r[0]) / 3, py = (p[2] + q[2] + r[2]) / 3 / S, hh = (p[3] + q[3] + r[3]) / 3;
      const k = 0.92 + hash(Math.floor(px / 3), Math.floor(py / 3)) * 0.16;
      if (n.y > 0.8 && hh > 3) {
        cTop.set(st.top(px, py)).multiplyScalar(k);
        col.push(cTop.r, cTop.g, cTop.b, cTop.r, cTop.g, cTop.b, cTop.r, cTop.g, cTop.b);
      } else {
        const band = Math.floor(hh / 7 + fbm(px * 0.05, py * 0.05) * 2) % 2;
        cSide.set(st.side(px, py, band)).multiplyScalar(k);
        col.push(cSide.r, cSide.g, cSide.b, cSide.r, cSide.g, cSide.b, cSide.r, cSide.g, cSide.b);
      }
      pos.push(p[0], p[1], p[2], q[0], q[1], q[2], r[0], r[1], r[2]);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat('#fff', { vc: true }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** Pedregulhos arredondados nas células de rocha fora do deserto e do penhasco da cachoeira. */
function boulders() {
  const greys = ['#8f8a82', '#9a948a', '#7f7a72', '#a39c90'];
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 96; x++) {
      if (GAL_ROCK[y][x] !== '#') continue;
      const cx = x * 16 + 8, cy = y * 16 + 8;
      if ((cy < 345 && cx > 690) || (cx < 230 && cy < 150)) continue;
      if (Math.hypot(cx - FIRE.x, cy - FIRE.y - 8) < 30) continue;
      if (rnd() < 0.3) continue; // nem toda célula ganha pedra: fica mais natural (a colisão continua)
      const n = rnd() < 0.35 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const r = i ? rr(5, 7) : rr(9, 12.5);
        const col = rnd() < 0.25 ? ['#9a8a74', '#8a7a64'][Math.floor(rnd() * 2)] : greys[Math.floor(rnd() * greys.length)];
        const b = mottled(new THREE.DodecahedronGeometry(r, 1), col, 0.1, r * 0.2);
        b.scale.set(rr(0.9, 1.2), rr(0.6, 0.8), rr(0.8, 1));
        b.rotation.y = rnd() * 6;
        const ox = rr(-5, 5), oy = i ? rr(2, 6) : rr(0, 4);
        decor.add(at(b, cx + ox, r * 0.3, (cy + oy) * S));
        if (rnd() < 0.5) {
          const moss = mottled(new THREE.SphereGeometry(r * 0.75, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2.6), '#5d8f36', 0.15);
          moss.scale.set(1, 0.5, 0.9);
          decor.add(at(moss, cx + ox, r * 0.3 + r * 0.38, (cy + oy) * S));
        }
        if (rnd() < 0.35 && GAL_GROUND[Math.floor(cy / 8)][Math.floor(cx / 8)] === 'g') {
          const tuft = mottled(new THREE.IcosahedronGeometry(4, 0), '#5a9a36', 0.15, 0.7);
          decor.add(at(tuft, cx + rr(-9, 9), 2, (cy + 7) * S));
        }
      }
    }
}

// ---------------- chão pintado (textura do terreno) ----------------
function paintGround() {
  const W = G3_W, H = G3_H;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(W, H);
  const d = img.data;
  const cw = 192, chh = 128;
  const cls = (x: number, y: number) => GAL_GROUND[Math.max(0, Math.min(chh - 1, y))][Math.max(0, Math.min(cw - 1, x))];
  // distância até a margem dentro da água (células de 8 px)
  const wd = new Float32Array(cw * chh).fill(99);
  const q: number[] = [];
  for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) if (cls(x, y) !== 'w') { wd[y * cw + x] = 0; q.push(x, y); }
  for (let qi = 0; qi < q.length; qi += 2) {
    const x = q[qi], y = q[qi + 1], v = wd[y * cw + x];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= cw || yy >= chh || wd[yy * cw + xx] <= v + 1) continue;
      wd[yy * cw + xx] = v + 1;
      q.push(xx, yy);
    }
  }
  const wdist = (px: number, py: number) => {
    const fx = px / 8 - 0.5, fy = py / 8 - 0.5;
    const x0 = Math.max(0, Math.min(cw - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(chh - 2, Math.floor(fy)));
    const tx = Math.max(0, Math.min(1, fx - x0)), ty = Math.max(0, Math.min(1, fy - y0));
    const a = wd[y0 * cw + x0], b = wd[y0 * cw + x0 + 1], c = wd[(y0 + 1) * cw + x0], e = wd[(y0 + 1) * cw + x0 + 1];
    return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + e * tx) * ty;
  };
  const wfield = (px: number, py: number) => {
    const fx = px / 8 - 0.5, fy = py / 8 - 0.5;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
    const w = (xx: number, yy: number) => (cls(xx, yy) === 'w' ? 1 : 0);
    return (w(x0, y0) * (1 - tx) + w(x0 + 1, y0) * tx) * (1 - ty) + (w(x0, y0 + 1) * (1 - tx) + w(x0 + 1, y0 + 1) * tx) * ty;
  };
  const C: Record<string, number[]> = {
    g: [104, 166, 58], s: [221, 188, 128], d: [216, 170, 104], p: [214, 196, 158], r: [150, 120, 84],
  };
  const set = (i: number, r: number, g: number, b: number) => {
    d[i] = Math.max(0, Math.min(255, r));
    d[i + 1] = Math.max(0, Math.min(255, g));
    d[i + 2] = Math.max(0, Math.min(255, b));
    d[i + 3] = 255;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    // bordas orgânicas entre os tipos de chão
    const wx = x + (vnoise(x * 0.05, y * 0.05) - 0.5) * 18 + (vnoise(x * 0.17, y * 0.17) - 0.5) * 6, wy = y + (vnoise(x * 0.05 + 40, y * 0.05) - 0.5) * 18 + (vnoise(x * 0.17 + 9, y * 0.17) - 0.5) * 6;
    let k = cls(Math.floor(wx / 8), Math.floor(wy / 8));
    const n1 = fbm(x * 0.02, y * 0.02), dn = hash(x, y);
    const wv = wfield(x + (vnoise(x * 0.09, y * 0.09) - 0.5) * 7, y + (vnoise(x * 0.09 + 17, y * 0.09) - 0.5) * 7);
    if (k === 'w' && wv <= 0.5) {
      // margem: usa o chão vizinho que não é água
      k = 's';
      for (const [dx, dy] of [[0, 0], [8, 0], [-8, 0], [0, 8], [0, -8], [8, 8], [-8, -8], [8, -8], [-8, 8], [16, 0], [-16, 0], [0, 16], [0, -16]]) {
        const c = cls(Math.floor((x + dx) / 8), Math.floor((y + dy) / 8));
        if (c !== 'w') { k = c; break; }
      }
    }
    if (wv > 0.5) {
      const dist = wdist(x, y);
      const t = Math.min(1, dist / 7);
      let r = 94 - t * 64, g = 196 - t * 86, b = 214 - t * 44;
      const rip = Math.sin(x * 0.3 + Math.sin(y * 0.21) * 2.5 + y * 0.08) + vnoise(x * 0.09, y * 0.3) * 1.6;
      if (rip > 1.75) { r += 28; g += 30; b += 22; }
      if (dist < 0.9) { const f = (0.9 - dist) * (0.6 + vnoise(x * 0.2, y * 0.2) * 0.8); r += f * 150; g += f * 70; b += f * 40; }
      set(i, r, g, b);
      continue;
    }
    const c = C[k] ?? C.s;
    let r = c[0], g = c[1], b = c[2];
    const v = (n1 - 0.5) * 34 + (dn - 0.5) * 14;
    if (k === 'g') {
      r += v * 0.7 - 8; g += v - 4; b += v * 0.4 - 6;
      const patch = vnoise(x * 0.012 + 3, y * 0.012);
      if (patch > 0.62) { r -= 22; g -= 14; b -= 12; } // manchas de sombra/musgo
      if (dn > 0.93) { r -= 30; g -= 34; b -= 20; }
      else if (dn < 0.05) { r += 26; g += 28; b += 10; }
      const fl = hash(Math.floor(x / 3), Math.floor(y / 3));
      if (fl > 0.997) { const fc = [[248, 244, 230], [200, 120, 216], [242, 200, 76]][Math.floor(fl * 1000) % 3]; r = fc[0]; g = fc[1]; b = fc[2]; }
    } else if (k === 'p') {
      // calçamento de pedras
      const row = Math.floor(y / 11), off = row % 2 ? 7 : 0;
      const col = Math.floor((x + off) / 15);
      const lx = (x + off) % 15, ly = y % 11;
      const sv = (hash(col, row) - 0.5) * 26;
      if (lx === 0 || ly === 0) { if (vnoise(x * 0.03, y * 0.03) > 0.55) { r = 96; g = 128; b = 62; } else { r = 156; g = 138; b = 104; } }
      else { r += sv + v * 0.4; g += sv + v * 0.4; b += sv * 0.9 + v * 0.3; if (lx === 1 || ly === 1) { r += 12; g += 12; b += 10; } if (lx === 14 || ly === 10) { r -= 14; g -= 14; b -= 12; } }
    } else if (k === 'd') {
      const rip = Math.sin(x * 0.11 + y * 0.03 + n1 * 6);
      r += v + rip * 6; g += v * 0.9 + rip * 5; b += v * 0.7 + rip * 3;
      if (dn > 0.985) { r -= 40; g -= 40; b -= 34; }
    } else {
      r += v; g += v * 0.9; b += v * 0.7;
      if (dn > 0.975) { r -= 36; g -= 34; b -= 30; }
    }
    // escurece um pouco a borda da trilha junto da grama
    if (k === 's') {
      const nb = cls(Math.floor((x + 6) / 8), Math.floor(y / 8)) === 'g' || cls(Math.floor((x - 6) / 8), Math.floor(y / 8)) === 'g' || cls(Math.floor(x / 8), Math.floor((y + 6) / 8)) === 'g' || cls(Math.floor(x / 8), Math.floor((y - 6) / 8)) === 'g';
      if (nb) { r -= 18; g -= 20; b -= 18; }
    }
    set(i, r, g, b);
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

/** Contorno escuro de 1 px em volta do objeto (dá o acabamento de pixel-art). */
function outline(cx: CanvasRenderingContext2D, w: number, h: number) {
  const img = cx.getImageData(0, 0, w, h);
  const a = img.data;
  const src = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) src[i] = a[i * 4 + 3] > 110 ? 1 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (src[i]) continue;
    if ((x > 0 && src[i - 1]) || (x < w - 1 && src[i + 1]) || (y > 0 && src[i - w]) || (y < h - 1 && src[i + w])) {
      a[i * 4] = 28; a[i * 4 + 1] = 18; a[i * 4 + 2] = 12; a[i * 4 + 3] = 190;
    }
  }
  cx.putImageData(img, 0, 0);
}

/** Pinheiro: cones empilhados (mistura com as árvores copadas, como numa floresta densa). */
function pine(cx: number, cy: number, r: number) {
  const g = new THREE.Group();
  const yb = cy + r * 0.95;
  const base = P(cx, yb);
  const H = r * 2.3;
  g.add(at(mottled(new THREE.CylinderGeometry(r * 0.07, r * 0.12, H * 0.5, 6), '#5a3a24', 0.1), base.x, H * 0.25, base.z));
  const greens = ['#2f6a34', '#3a7a3a', '#2a5e30', '#44863e'];
  for (let i = 0; i < 4; i++) {
    const t = i / 4;
    const rad = r * (0.78 - t * 0.17);
    const cone = mottled(new THREE.ConeGeometry(rad, r * 0.75, 8, 2), greens[i % greens.length], 0.12, rad * 0.08);
    cone.rotation.y = rnd() * 3;
    g.add(at(cone, base.x, H * 0.3 + t * H * 0.55, base.z));
  }
  addObj(g, yb, 'tree');
}

/** Vegetação rasteira (tufos, flores, cogumelos e samambaias) numa malha só, no chão. */
function groundCover(CW = 192, CH = 128, kindAt: (cx: number, cy: number) => string = (cx, cy) => GAL_GROUND[cy][cx], rockAt: (cx: number, cy: number) => boolean = (cx, cy) => GAL_ROCK[cy >> 1][cx >> 1] === '#') {
  const parts: THREE.BufferGeometry[] = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const add = (geo: THREE.BufferGeometry, color: string, x: number, y: number, h: number, rx = 0, rz = 0, ry = 0, sc = 1) => {
    const gg = geo.index ? geo.toNonIndexed() : geo.clone();
    const c = hex(color);
    const k = 0.85 + rnd() * 0.3;
    const cols = new Float32Array(gg.getAttribute('position').count * 3);
    for (let i = 0; i < cols.length; i += 3) { cols[i] = c.r * k; cols[i + 1] = c.g * k; cols[i + 2] = c.b * k; }
    gg.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    gg.deleteAttribute('uv');
    m.compose(new THREE.Vector3(x, h, y * S), q.setFromEuler(e.set(rx, ry, rz)), new THREE.Vector3(sc, sc, sc));
    gg.applyMatrix4(m);
    parts.push(gg);
  };
  const blade = new THREE.ConeGeometry(0.9, 7, 3);
  const leaf = new THREE.SphereGeometry(1, 5, 3).scale(3.6, 0.6, 1.3).translate(3.2, 0, 0);
  const flower = new THREE.IcosahedronGeometry(1.4, 0);
  const cap = new THREE.SphereGeometry(2.4, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2);
  const stem = new THREE.CylinderGeometry(0.7, 0.9, 3, 5);
  for (let cy = 0; cy < CH; cy++) for (let cx = 0; cx < CW; cx++) {
    const k = kindAt(cx, cy);
    if (k !== 'g' && !(k === 's' && rnd() < 0.08)) continue;
    if (rockAt(cx, cy)) continue;
    const n = rnd();
    if (n > 0.55) continue;
    const x = cx * 8 + rnd() * 8, y = cy * 8 + rnd() * 8;
    const greens = ['#4f8f2f', '#62a63a', '#3f7a28', '#78b848'];
    if (n < 0.33) {
      // tufo de grama
      for (let i = 0; i < 5; i++) add(blade, greens[Math.floor(rnd() * 4)], x + rr(-2.5, 2.5), y + rr(-1.5, 1.5), 3, rr(-0.4, 0.4), rr(-0.4, 0.4));
    } else if (n < 0.44) {
      // samambaia: folhas achatadas em leque
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        add(leaf, greens[i % 2 ? 0 : 2], x, y, 2.2, 0, -0.35, a + rr(-0.2, 0.2), 1);
      }
    } else if (n < 0.51) {
      // flores
      const fc = ['#f4f0e0', '#c879d8', '#f2c94c', '#e8604a', '#7ab0f0'][Math.floor(rnd() * 5)];
      for (let i = 0; i < 3; i++) {
        const fx = x + rr(-3, 3), fy = y + rr(-2, 2);
        add(blade, '#4f8f2f', fx, fy, 3);
        add(flower, fc, fx, fy, 6.5);
      }
    } else if (n < 0.525) {
      // cogumelos
      for (let i = 0; i < 2; i++) {
        const fx = x + rr(-3, 3), fy = y + rr(-2, 2);
        add(stem, '#efe4cc', fx, fy, 1.5);
        add(cap, rnd() < 0.6 ? '#c0392b' : '#a07040', fx, fy, 3);
      }
    } else {
      // pedrinhas
      add(flower, '#9a948a', x, y, 0.8, rnd(), rnd(), rnd(), rr(1, 1.8));
    }
  }
  if (!parts.length) return;
  const geo = mergeGeometries(parts);
  if (!geo) return;
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat('#fff', { vc: true }));
  mesh.receiveShadow = true;
  decor.add(mesh);
}

// ---------------- cena completa ----------------
/** Cavalo parado (cabeça para o lado `dir`: 1 direita, -1 esquerda). */
function horse(x: number, yf: number, dir = 1, coat = '#7a4a2a', block = true) {
  const g = new THREE.Group();
  const z = (yf - 5) * S;
  const body = mottled(new THREE.SphereGeometry(1, 12, 8), coat, 0.06);
  body.scale.set(15, 7.5, 6.5);
  g.add(at(body, x, 21, z));
  for (const [dx, dz] of [[-10, -3], [-9, 3], [9, -3], [10, 3]]) g.add(at(mottled(new THREE.CylinderGeometry(1.5, 1.2, 16, 6), coat, 0.06), x + dx * dir, 8, z + dz));
  for (const [dx, dz] of [[-10, -3], [-9, 3], [9, -3], [10, 3]]) g.add(at(mesh(new THREE.CylinderGeometry(1.4, 1.6, 2, 6), '#2a1e16'), x + dx * dir, 1, z + dz));
  const neck = mottled(new THREE.CylinderGeometry(3, 4.2, 14, 8), coat, 0.06);
  neck.rotation.z = -0.75 * dir;
  g.add(at(neck, x + 15 * dir, 30, z));
  const head = mottled(new THREE.BoxGeometry(11, 5, 5), coat, 0.06);
  head.rotation.z = -0.45 * dir;
  g.add(at(head, x + 23 * dir, 34, z));
  g.add(at(mesh(new THREE.BoxGeometry(2, 4, 1.5), coat), x + 18 * dir, 40, z - 1.5));
  g.add(at(mesh(new THREE.BoxGeometry(2, 4, 1.5), coat), x + 18 * dir, 40, z + 1.5));
  const mane = mesh(new THREE.BoxGeometry(12, 3, 2), '#2a1a12');
  mane.rotation.z = -0.75 * dir;
  g.add(at(mane, x + 13 * dir, 34, z));
  const tail = mesh(new THREE.CylinderGeometry(1.8, 0.6, 13, 6), '#2a1a12');
  tail.rotation.z = 0.35 * dir;
  g.add(at(tail, x - 16 * dir, 17, z));
  addObj(g, yf, 'horse', block);
  return g;
}
/** Carroça de madeira com carga, atrelada a um cavalo. */
function cart(x: number, yf: number, dir = 1, coat = '#7a4a2a') {
  const g = new THREE.Group();
  const z = (yf - 8) * S;
  g.add(at(mottled(box(34, 4, 18 * S), '#8a5a32', 0.1), x, 13, z));
  for (const dz of [-9 * S, 9 * S]) g.add(at(mottled(box(34, 6, 1.4), '#7a4a28', 0.1), x, 18, z + dz));
  g.add(at(mottled(box(1.4, 6, 18 * S), '#7a4a28', 0.1), x - 17 * dir, 18, z));
  for (const dz of [-10.5 * S, 10.5 * S]) {
    const w = mottled(new THREE.CylinderGeometry(9, 9, 2, 14), '#5a3a20', 0.08);
    w.rotation.x = Math.PI / 2;
    g.add(at(w, x - 2 * dir, 9, z + dz));
    const hub = mesh(new THREE.CylinderGeometry(2, 2, 2.6, 8), '#3a2614');
    hub.rotation.x = Math.PI / 2;
    g.add(at(hub, x - 2 * dir, 9, z + dz));
  }
  // varais até o cavalo
  for (const dz of [-5, 5]) {
    const sh = mesh(new THREE.CylinderGeometry(0.8, 0.8, 26, 6), '#6a4424');
    sh.rotation.z = Math.PI / 2 - 0.12 * dir;
    g.add(at(sh, x + 28 * dir, 16, z + dz));
  }
  // carga: sacos e jarros
  for (let k = 0; k < 4; k++) g.add(at(mottled(new THREE.SphereGeometry(5, 8, 6), ['#d8c8a0', '#c8b48a', '#e0d0a8'][k % 3], 0.08), x - 10 * dir + k * 6 * dir, 19, z + (k % 2 ? 3 : -3)));
  g.add(at(amphora(0, 0, 0.8), x + 8 * dir, 15, z + 0.5));
  addObj(g, yf, 'cart');
  horse(x + 46 * dir, yf - 1, dir, coat);
}

function buildScene() {
  seed = 7;
  objs.length = 0;
  decor.clear();
  const fixT: Record<string, number[]> = { '515,795': [505, 760, 42], '553,60': [553, 55, 82], '430,138': [425, 140, 30] };
  for (const t of TREES) { const [cx, cy, r] = fixT[t[0] + ',' + t[1]] ?? t; if ((cx < 240 && (cx + cy) % 3 !== 0) || (cx < 60)) pine(cx, cy, r); else tree(cx, cy, r); }
  const fixP: Record<string, number[] | null> = { '845,712': null, '1444,307': [1468, 302, 54], '1075,361': null, '1175,369': [1192, 369, 46] };
  for (const p of PALMS) { const v = fixP[p[0] + ',' + p[1]]; if (v === null) continue; const [cx, cy, r] = v ?? p; palm(cx, cy, r); }
  BUSHES.forEach(([cx, cy, r], i) => bush(cx, cy, r, i % 3 === 0));
  bush(560, 330, 20, true);
  bush(580, 470, 18);
  // casas e construções da cidade (Cafarnaum)
  synagogue();
  house(712, 862, 526, 44, 47, { win: [745, 800], door: undefined, beams: true });
  house(700, 935, 640, 40, 72, { door: 872, win: [730, 785, 830] });
  {
    // casa da sacada (pano vermelho) com a escada externa
    const g = new THREE.Group();
    house(858, 990, 528, 30, 44, { win: [905, 955], group: g, noAdd: true });
    const cloth = mesh(new THREE.BoxGeometry(32, 28 * S, 1.5), '#c0392b');
    g.add(at(cloth, 868, 44 * S - 10, 528 * S + 2));
    for (let i = 0; i < 7; i++) {
      const sx = 992 + i * 8;
      g.add(at(mottled(box(9, (44 - i * 6) * S, 16 * S), '#d3b383', 0.06), sx + 4.5, ((44 - i * 6) * S) / 2, (478 + 10 + i * 10) * S));
    }
    addObj(g, 548, 'house');
  }
  house(902, 1062, 476, 40, 48, { win: [930, 990, 1040] });
  house(1092, 1205, 556, 30, 84, { door: 1185, win: [1120, 1160] });
  stall(1078, 1176, 566, 34, 54, '#3a6aa8', '#f2ead8');
  stall(922, 1016, 628, 34, 46, '#3a6aa8', '#e8893a');
  for (const [x, y] of [[930, 640], [944, 646], [958, 640]]) {
    const g = new THREE.Group();
    g.add(amphora(x, y, 1.1));
    addObj(g, y, 'crate');
  }
  house(628, 745, 656, 30, 50, { door: 690, win: [650, 720] });
  stall(700, 790, 692, 34, 52, '#c0392b', '#f2ead8');
  house(510, 680, 792, 44, 80, { door: 610, win: [540, 650] });
  house(655, 815, 846, 40, 74, { door: 735, win: [690, 785] });
  house(1470, 1536, 452, 30, 66, { win: [1500] });
  stall(1432, 1536, 522, 34, 58, '#c0392b', '#e8893a');
  house(1408, 1536, 620, 40, 64, { win: [1440, 1500] });
  house(1385, 1512, 700, 40, 60, { win: [1420, 1480] });
  stall(1350, 1456, 750, 30, 56, '#c86a2a', '#f2ead8');
  well(1120, 657);
  netRack(1232, 1296, 748);
  const cr = (list: (THREE.Group | THREE.Mesh)[], depth: number) => {
    const g = new THREE.Group();
    list.forEach((m) => g.add(m));
    addObj(g, depth, 'crate');
  };
  cr([crate(882, 792, 18), crate(904, 790, 15), crate(892, 774, 14)], 793);
  cr([crate(812, 840, 18)], 840);
  cr([barrel(1490, 746, 8), barrel(1510, 744, 8), crate(1500, 728, 14)], 746);
  cr([amphora(1395, 718, 1), amphora(1410, 716, 0.9)], 718);
  cr([crate(1520, 520, 16), barrel(1500, 516, 7)], 520);
  // campo, deserto e caminhos
  camp();
  sign(760, 238);
  sign(630, 322);
  sign(395, 538);
  deadTree(920, 205, 0.8);
  deadTree(790, 28, 0.9);
  deadTree(700, 120, 0.8);
  // juncos e degraus (decoração baixa: fica no fundo e não bloqueia)
  for (const [x0, y0, x1, y1] of [[253, 272, 385, 354], [138, 304, 216, 386], [104, 164, 133, 196], [675, 928, 703, 986], [1470, 752, 1536, 802]]) reeds(x0, y0, x1, y1);
  steps(228, 316, 760, 800, 4);
  boulders();
  // cavalos e carroças (estrada e praça) e cavalos pastando no campo
  cart(330, 590, 1, '#7a4a2a');
  cart(1240, 600, -1, '#d8d0c0');
  horse(200, 600, 1, '#5a3a22');
  horse(250, 640, -1, '#e8e0d0');
  horse(150, 880, 1, '#2a2220');
  groundCover();
  pier();
  boat(1050, 1230, 862, true);
  boat(1272, 1400, 838, false);
  // entrada da caverna na face do penhasco
  const cave = new THREE.Group();
  const arch = new THREE.Shape();
  arch.moveTo(-22, 0);
  arch.lineTo(-22, 14);
  arch.absarc(0, 14, 22, Math.PI, 0, true);
  arch.lineTo(22, 0);
  arch.closePath();
  cave.add(at(mesh(new THREE.ShapeGeometry(arch), '#140c08'), 1330, 0, 128 * S + 1));
  decor.add(cave);
}

/** Renderiza a cena montada (objs + decor) num fundo e em sprites; devolve a cobertura de silhueta por célula de 8 px. */
/** objetos baixos (caixotes, bancos, pedras pequenas…): o jogador sobe neles pulando */
export const LOW_KINDS = new Set(['crate', 'jar', 'basket', 'bench', 'rock', 'cairn', 'table', 'barrel', 'backpack', 'stone']);
/** altura (px do mapa) do topo de um objeto baixo */
export const LOW_H = 13;
export interface LightOpts {
  hemi: [number, number, number];
  sun: [number, number];
  /** direção do sol (a partir do centro) */
  dir?: [number, number, number];
  shadowBias?: number;
  /** chão transparente: só a sombra aparece (cenário 3D por cima do mapa 2D) */
  shadowOnly?: boolean;
}
export async function renderScene(W: number, H: number, groundCanvas: HTMLCanvasElement, extras: THREE.Object3D[], light?: LightOpts) {
  const RS = G3_RS;
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(light?.hemi[0] ?? 0xffeedd, light?.hemi[1] ?? 0x6a5a40, light?.hemi[2] ?? 1.3);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(light?.sun[0] ?? 0xffe2b8, light?.sun[1] ?? 3.0);
  const ctr = new THREE.Vector3(W / 2, 0, (H / 2) * S);
  sun.position.copy(ctr).add(new THREE.Vector3(...(light?.dir ?? [-520, 1000, -420])));
  sun.target.position.copy(ctr);
  scene.add(sun, sun.target);
  hemi.layers.enableAll();
  sun.layers.enableAll();
  sun.castShadow = true;
  const maxTex = renderer.capabilities.maxTextureSize;
  sun.shadow.mapSize.set(Math.min(4096, maxTex), Math.min(4096, maxTex));
  const sc = sun.shadow.camera as THREE.OrthographicCamera;
  const ext = Math.max(W, H * S) * 0.85 + 200;
  sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 10; sc.far = 3200 + ext;
  sc.updateProjectionMatrix();
  sc.layers.enableAll();
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.8;

  const gtex = new THREE.CanvasTexture(groundCanvas);
  gtex.colorSpace = THREE.SRGBColorSpace;
  gtex.magFilter = THREE.NearestFilter;
  gtex.minFilter = THREE.LinearFilter;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(W, H * S), light?.shadowOnly ? new THREE.ShadowMaterial({ opacity: 0.45, color: 0x0a0612 }) : new THREE.MeshLambertMaterial({ map: gtex }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.copy(ctr);
  ground.receiveShadow = true;
  scene.add(ground);
  for (const e of extras) { scene.add(e); e.traverse((c) => { if ((c as THREE.Light).isLight) c.layers.enableAll(); }); }
  scene.add(decor);
  decor.traverse((o) => o.layers.set(0));
  for (const o of objs) {
    scene.add(o.g);
    o.g.traverse((c) => c.layers.set(2));
  }

  const cam = new THREE.OrthographicCamera(0, 1, 0, -1, 1, 8000);
  const D = 4000;
  cam.position.set(0, D * K, D * K);
  cam.lookAt(0, 0, 0);
  const view = (sx0: number, sy0: number, sx1: number, sy1: number) => {
    cam.left = sx0; cam.right = sx1; cam.top = -sy0; cam.bottom = -sy1;
    cam.updateProjectionMatrix();
    const w = Math.max(1, Math.round((sx1 - sx0) * RS)), h = Math.max(1, Math.round((sy1 - sy0) * RS));
    renderer.setSize(w, h, false);
    return [w, h];
  };
  renderer.shadowMap.needsUpdate = true;

  // fundo em blocos (chão + água + rochedos + decoração baixa)
  const bg = document.createElement('canvas');
  bg.width = Math.round(W * RS);
  bg.height = Math.round(H * RS);
  const bctx = bg.getContext('2d')!;
  cam.layers.set(0);
  const TX = Math.ceil(W / 800), TY = Math.ceil(H / 640);
  for (let ty = 0; ty < TY; ty++) for (let tx = 0; tx < TX; tx++) {
    const sx0 = (tx * W) / TX, sy0 = (ty * H) / TY;
    view(sx0, sy0, sx0 + W / TX, sy0 + H / TY);
    renderer.render(scene, cam);
    bctx.drawImage(canvas, Math.round(sx0 * RS), Math.round(sy0 * RS));
    await new Promise((r) => setTimeout(r, 0));
  }

  // cada objeto vira um sprite (renderizado sozinho, mas com as sombras de todos)
  const cols = Math.ceil(W / G3_CELL), rows = Math.ceil(H / G3_CELL);
  const cover = new Float32Array(cols * rows);
  const coverLow = new Float32Array(cols * rows); // objetos baixos: dá para subir pulando
  const sprites: G3Sprite[] = [];
  const bb = new THREE.Box3();
  cam.layers.set(1);
  for (const o of objs) {
    bb.setFromObject(o.g);
    let sx0 = Infinity, sy0 = Infinity, sx1 = -Infinity, sy1 = -Infinity;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) {
      const sy = (z - y) * K;
      sx0 = Math.min(sx0, x); sx1 = Math.max(sx1, x); sy0 = Math.min(sy0, sy); sy1 = Math.max(sy1, sy);
    }
    sx0 = Math.floor(sx0 - 2); sy0 = Math.floor(sy0 - 2); sx1 = Math.ceil(sx1 + 2); sy1 = Math.ceil(sy1 + 2);
    o.g.traverse((c) => c.layers.set(1));
    const [w, h] = view(sx0, sy0, sx1, sy1);
    renderer.render(scene, cam);
    o.g.traverse((c) => c.layers.set(2));
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const cx = cv.getContext('2d', { willReadFrequently: true })!;
    cx.drawImage(canvas, 0, 0);
    sprites.push({ canvas: cv, x: sx0, y: sy0, w: sx1 - sx0, h: sy1 - sy0, depth: o.depth, kind: o.kind, ref: o.ref });
    if (o.block) {
      const dst = LOW_KINDS.has(o.kind) ? coverLow : cover;
      const a = cx.getImageData(0, 0, w, h).data;
      for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
        if (a[(py * w + px) * 4 + 3] < 110) continue;
        const gx = Math.floor((sx0 + px / RS) / G3_CELL), gy = Math.floor((sy0 + py / RS) / G3_CELL);
        if (gx >= 0 && gy >= 0 && gx < cols && gy < rows) dst[gy * cols + gx] += 1;
      }
    }
    outline(cx, w, h);
  }
  renderer.dispose();
  renderer.forceContextLoss();
  return { bg, sprites, cover, coverLow, cols, rows, full: G3_CELL * RS * (G3_CELL * RS) };
}

export async function buildGalileia3D(): Promise<Galileia3D> {
  buildScene();
  const { bg, sprites, cover, cols, rows, full } = await renderScene(G3_W, G3_H, paintGround(), [rockTerrain()]);
  // colisão: silhueta dos objetos + rochedos + água (o píer fica livre)
  const blocked = new Uint8Array(cols * rows);
  const water = new Uint8Array(cols * rows);
  const onPier = (x: number, y: number) => [[920, 742, 1070, 812], [866, 806, 1070, 868], [1060, 742, 1345, 784]].some(([a, b, c, d]) => x >= a && x < c && y >= b && y < d);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = y * cols + x;
    const px = x * G3_CELL + 4, py = y * G3_CELL + 4;
    const isW = GAL_GROUND[y][x] === 'w';
    water[i] = isW ? 1 : 0;
    if (cover[i] > full * 0.4) blocked[i] = 1;
    if (GAL_ROCK[Math.floor(py / 16)][Math.floor(px / 16)] === '#' && Math.hypot(Math.floor(px / 16) * 16 + 8 - FIRE.x, Math.floor(py / 16) * 16 + 8 - FIRE.y - 8) >= 30) blocked[i] = 1;
    if (isW && !onPier(px, py)) blocked[i] = 1;
  }
  return { bg, sprites, blocked, water, cols, rows, fall: { x0: 104, x1: 166, y0: 18, y1: 112 } };
}

// =====================================================================
// Mapas procedurais (Marcos 6 a 16) em 3D: o mesmo motor da Galileia,
// alimentado pela grade de blocos e pela lista de objetos do construtor.
// =====================================================================

export interface Proc3D {
  bg: HTMLCanvasElement;
  sprites: G3Sprite[];
  blocked: Uint8Array;
  water: Uint8Array;
  cols: number;
  rows: number;
  /** índices de built.objects que viraram modelo 3D (o resto continua 2D) */
  handled: number[];
  /** brilhos aditivos (luzes neon, lâmpadas) em px do mapa; fire = fogo com partículas */
  glows?: { x: number; y: number; color: number; r: number; fire?: boolean }[];
  /** células de objetos baixos (subir pulando) */
  low?: Uint8Array;
  /** só alguns objetos em 3D: o mapa 2D continua visível por baixo */
  hybrid?: boolean;
}

const TILE_RGB: Record<string, number[]> = {
  grass: [104, 166, 58], grass2: [96, 158, 54], dgrass: [78, 136, 48], darkgrass: [62, 112, 44], flowers: [100, 160, 56],
  sand: [221, 190, 130], dirt: [168, 128, 86], stone: [200, 186, 156], marble: [232, 226, 212], rock: [146, 134, 116],
  field: [190, 158, 92], soil: [124, 92, 56], mountain: [176, 150, 116], snow: [238, 240, 246], floor: [156, 122, 88],
  cliff: [128, 110, 88], wall: [150, 130, 100], water: [60, 140, 190], deep: [40, 100, 160],
};
const CRISP = new Set(['stone', 'marble', 'floor', 'field', 'soil']);
const GREEN = new Set(['grass', 'grass2', 'dgrass', 'darkgrass', 'flowers']);
const isWaterT = (t: string) => t === 'water' || t === 'deep';

function paintTiles(W: number, H: number, tile: (tx: number, ty: number) => string) {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(W, H);
  const d = img.data;
  const tw = W / 16, th = H / 16;
  // distância (em blocos) até a margem, dentro da água
  const wd = new Float32Array(tw * th).fill(99);
  const q: number[] = [];
  for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) if (!isWaterT(tile(x, y))) { wd[y * tw + x] = 0; q.push(x, y); }
  for (let qi = 0; qi < q.length; qi += 2) {
    const x = q[qi], y = q[qi + 1], v = wd[y * tw + x];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= tw || yy >= th || wd[yy * tw + xx] <= v + 1) continue;
      wd[yy * tw + xx] = v + 1;
      q.push(xx, yy);
    }
  }
  const wdist = (px: number, py: number) => {
    const fx = px / 16 - 0.5, fy = py / 16 - 0.5;
    const x0 = Math.max(0, Math.min(tw - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(th - 2, Math.floor(fy)));
    const tx = Math.max(0, Math.min(1, fx - x0)), ty = Math.max(0, Math.min(1, fy - y0));
    return (wd[y0 * tw + x0] * (1 - tx) + wd[y0 * tw + x0 + 1] * tx) * (1 - ty) + (wd[(y0 + 1) * tw + x0] * (1 - tx) + wd[(y0 + 1) * tw + x0 + 1] * tx) * ty;
  };
  const set = (i: number, r: number, g: number, b: number) => {
    d[i] = Math.max(0, Math.min(255, r)); d[i + 1] = Math.max(0, Math.min(255, g)); d[i + 2] = Math.max(0, Math.min(255, b)); d[i + 3] = 255;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const base = tile(Math.floor(x / 16), Math.floor(y / 16));
    let k = base;
    if (!CRISP.has(base)) {
      const wx = x + (vnoise(x * 0.06, y * 0.06) - 0.5) * 14, wy = y + (vnoise(x * 0.06 + 40, y * 0.06) - 0.5) * 14;
      const kk = tile(Math.floor(wx / 16), Math.floor(wy / 16));
      if (!CRISP.has(kk)) k = kk;
    }
    if (isWaterT(k) && isWaterT(base) || (isWaterT(base) && wdist(x, y) > 0.3)) {
      const dist = wdist(x, y);
      const t = Math.min(1, dist / 5);
      let r = 94 - t * 64, g = 196 - t * 86, b = 214 - t * 44;
      const rip = Math.sin(x * 0.3 + Math.sin(y * 0.21) * 2.5 + y * 0.08) + vnoise(x * 0.09, y * 0.3) * 1.6;
      if (rip > 1.75) { r += 28; g += 30; b += 22; }
      if (dist < 0.6) { const f = (0.6 - dist) * 1.4 * (0.6 + vnoise(x * 0.2, y * 0.2) * 0.8); r += f * 150; g += f * 70; b += f * 40; }
      set(i, r, g, b);
      continue;
    }
    if (isWaterT(k)) k = 'sand';
    const c = TILE_RGB[k] ?? TILE_RGB.sand;
    let r = c[0], g = c[1], b = c[2];
    const n1 = fbm(x * 0.02, y * 0.02), dn = hash(x, y);
    const v = (n1 - 0.5) * 30 + (dn - 0.5) * 14;
    if (GREEN.has(k)) {
      r += v * 0.7 - 8; g += v - 4; b += v * 0.4 - 6;
      if (vnoise(x * 0.012 + 3, y * 0.012) > 0.62) { r -= 20; g -= 12; b -= 10; }
      if (dn > 0.93) { r -= 30; g -= 34; b -= 20; } else if (dn < 0.05) { r += 24; g += 26; b += 10; }
      const fl = hash(Math.floor(x / 3), Math.floor(y / 3));
      if (fl > (k === 'flowers' ? 0.97 : 0.997)) { const fc = [[248, 244, 230], [200, 120, 216], [242, 200, 76], [232, 96, 74]][Math.floor(fl * 1000) % 4]; r = fc[0]; g = fc[1]; b = fc[2]; }
    } else if (k === 'stone' || k === 'marble') {
      const big = k === 'marble' ? 1.6 : 1;
      const row = Math.floor(y / (11 * big)), off = row % 2 ? 7 * big : 0;
      const col = Math.floor((x + off) / (15 * big));
      const lx = (x + off) % (15 * big), ly = y % (11 * big);
      const sv = (hash(col, row) - 0.5) * (k === 'marble' ? 12 : 26);
      if (lx < 1 || ly < 1) { if (k === 'stone' && vnoise(x * 0.03, y * 0.03) > 0.55) { r = 96; g = 128; b = 62; } else { r -= 46; g -= 46; b -= 44; } }
      else { r += sv + v * 0.3; g += sv + v * 0.3; b += sv * 0.9 + v * 0.25; if (lx < 2 || ly < 2) { r += 12; g += 12; b += 10; } }
    } else if (k === 'floor') {
      const plank = Math.floor(y / 6);
      r += (hash(plank, Math.floor((x + plank * 13) / 40)) - 0.5) * 24; g = r * 0.78; b = r * 0.56;
      if (y % 6 === 0) { r -= 30; g -= 26; b -= 20; }
    } else if (k === 'field' || k === 'soil') {
      const furrow = Math.sin(y * 0.8) > 0.4;
      r += v * 0.6 + (furrow ? -18 : 6); g += v * 0.5 + (furrow ? -16 : 4); b += v * 0.4 + (furrow ? -12 : 2);
      if (k === 'field' && hash(x >> 1, y >> 1) > 0.9) { r += 30; g += 26; b -= 10; }
    } else if (k === 'snow') {
      r += v * 0.3; g += v * 0.3; b += v * 0.2;
    } else {
      r += v; g += v * 0.9; b += v * 0.7;
      if (dn > 0.975) { r -= 36; g -= 34; b -= 30; }
    }
    // borda escura da trilha junto da grama
    if (!GREEN.has(k) && !CRISP.has(k)) {
      const nb = [[6, 0], [-6, 0], [0, 6], [0, -6]].some(([dx, dy]) => GREEN.has(tile(Math.floor((x + dx) / 16), Math.floor((y + dy) / 16))));
      if (nb) { r -= 16; g -= 18; b -= 16; }
    }
    set(i, r, g, b);
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

function stoneBox(x: number, yf: number, w: number, dScr: number, hScr: number, color: string) {
  return at(mottled(box(w, hScr * S, dScr * S), color, 0.06), x, (hScr * S) / 2, yf * S - (dScr * S) / 2);
}
function templeAt(cx: number, yf: number, W: number, Ht: number) {
  const g = new THREE.Group();
  const x0 = cx - W / 2, x1 = cx + W / 2;
  const pod = Math.max(8, Ht * 0.08), colH = Ht * 0.42, ped = Ht * 0.16, depth = Ht - pod - colH - ped - 8;
  g.add(stoneBox(cx, yf, W, Math.max(20, depth * 0.9) + 14, pod, '#cdb48a'));
  for (let i = 0; i < 3; i++) decor.add(at(mottled(box(W * 0.4 - i * 8, (3 + i * 3) * S, 5 * S), '#d6c096', 0.05), cx, (1.5 + i * 1.5) * S, (yf + 14 - i * 5) * S - 2.5 * S));
  const hf = yf - 14;
  g.add(at(mottled(box(W - 14, colH * S, Math.max(16, depth) * S), '#e0cba0', 0.05), cx, pod * S + (colH * S) / 2, hf * S - (Math.max(16, depth) * S) / 2));
  const nCol = Math.max(4, Math.round(W / 26));
  for (let i = 0; i < nCol; i++) {
    const x = x0 + 12 + (i * (W - 24)) / (nCol - 1);
    g.add(at(mottled(new THREE.CylinderGeometry(4.5, 5.5, colH * S, 10, 3), '#efe0bc', 0.04), x, pod * S + (colH * S) / 2, (yf - 6) * S));
  }
  const top = pod * S + colH * S;
  const zf = (yf - 2) * S, zb = (hf - Math.max(16, depth)) * S;
  g.add(at(mottled(box(W, 8, zf - zb), '#d8c29a', 0.04), cx, top + 4, (zf + zb) / 2));
  const tri = new THREE.Shape();
  tri.moveTo(-W / 2, 0); tri.lineTo(W / 2, 0); tri.lineTo(0, ped * S); tri.closePath();
  g.add(at(mottled(new THREE.ExtrudeGeometry(tri, { depth: zf - zb, bevelEnabled: false }), '#d9c49c', 0.05), cx, top + 8, zb));
  g.add(at(mesh(new THREE.BoxGeometry(W * 0.12, colH * S * 0.7, 2), '#5a3a22'), cx, pod * S + colH * S * 0.35, hf * S + 1));
  addObj(g, yf + 8, 'house');
}
function towerAt(cx: number, yf: number, W: number, Ht: number) {
  const g = new THREE.Group();
  const d = W * 0.7, h = Ht - d;
  g.add(stoneBox(cx, yf, W, d, h, '#bfa880'));
  for (let i = 0; i < 4; i++) for (const zz of [0, 1]) {
    const x = cx - W / 2 + 4 + (i * (W - 8)) / 3;
    g.add(at(mottled(box(7, 8, 6), '#c8b28a', 0.06), x, h * S + 4, (yf - (zz ? d - 3 : 3)) * S));
  }
  g.add(at(mesh(new THREE.BoxGeometry(W * 0.3, h * S * 0.35, 2), '#3a2a1a'), cx, h * S * 0.18, yf * S + 1));
  g.add(at(mesh(new THREE.BoxGeometry(6, 10, 2), '#2a2018'), cx, h * S * 0.7, yf * S + 1));
  addObj(g, yf, 'house');
}
function gateAt(cx: number, yf: number, W: number, Ht: number) {
  const g = new THREE.Group();
  const tw = W * 0.28, d = 22;
  for (const sx of [-1, 1]) g.add(stoneBox(cx + sx * (W / 2 - tw / 2), yf, tw, d, Ht - d, '#bfa880'));
  g.add(at(mottled(box(W - tw * 2 + 2, (Ht - d) * S * 0.3, d * S), '#c8b28a', 0.06), cx, (Ht - d) * S * 0.85, yf * S - (d * S) / 2));
  for (let i = 0; i < 6; i++) g.add(at(mottled(box(6, 7, 6), '#c8b28a', 0.06), cx - W / 2 + 4 + (i * (W - 8)) / 5, (Ht - d) * S + 3.5, (yf - 3) * S));
  addObj(g, yf, 'house');
}
function tentAt(cx: number, yf: number, W: number, Ht: number, v: number) {
  const g = new THREE.Group();
  const d = Ht * 0.45, h = Ht - d;
  const tri = new THREE.Shape();
  tri.moveTo(-W / 2, 0); tri.lineTo(W / 2, 0); tri.lineTo(0, h * S); tri.closePath();
  const cloth = ['#8a5a3a', '#a8784a', '#6a4a3a', '#c8a878'][v % 4];
  g.add(at(mottled(new THREE.ExtrudeGeometry(tri, { depth: d * S, bevelEnabled: false }), cloth, 0.1), cx, 0, (yf - d) * S));
  const door = new THREE.Shape();
  door.moveTo(-W * 0.14, 0); door.lineTo(W * 0.14, 0); door.lineTo(0, h * S * 0.55); door.closePath();
  g.add(at(mesh(new THREE.ShapeGeometry(door), '#2a1a10'), cx, 0.5, yf * S + 0.6));
  for (const sx of [-1, 1]) g.add(at(mesh(new THREE.CylinderGeometry(0.6, 0.6, 18, 3), '#5a3a22'), cx + sx * (W / 2 + 4), 6, yf * S + 4).rotateZ(sx * 0.6));
  addObj(g, yf, 'tent');
}
function rocksAt(cx: number, yf: number, r: number, n: number, moss: boolean) {
  const g = new THREE.Group();
  const greys = ['#8f8a82', '#9a948a', '#7f7a72', '#a39c90'];
  for (let i = 0; i < n; i++) {
    const rad = i ? r * rr(0.45, 0.7) : r;
    const b = mottled(new THREE.DodecahedronGeometry(rad, 1), greys[Math.floor(rnd() * 4)], 0.1, rad * 0.2);
    b.scale.set(rr(0.9, 1.2), rr(0.65, 0.85), rr(0.8, 1));
    const ox = i ? rr(-r, r) : 0, oy = i ? rr(-2, 3) : 0;
    g.add(at(b, cx + ox, rad * 0.35, (yf - rad * 0.6 + oy) * S));
    if (moss && rnd() < 0.6) {
      const m = mottled(new THREE.SphereGeometry(rad * 0.75, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2.6), '#5d8f36', 0.15);
      m.scale.set(1, 0.5, 0.9);
      g.add(at(m, cx + ox, rad * 0.35 + rad * 0.4, (yf - rad * 0.6 + oy) * S));
    }
  }
  addObj(g, yf, r < 10 ? 'rock' : 'bigrock');
}
function tombAt(cx: number, yf: number) {
  const g = new THREE.Group();
  const rock = mottled(new THREE.DodecahedronGeometry(30, 1), '#9a9286', 0.1, 4);
  rock.scale.set(1.2, 0.9, 0.7);
  g.add(at(rock, cx, 20, (yf - 22) * S));
  const arch = new THREE.Shape();
  arch.moveTo(-9, 0); arch.lineTo(-9, 8); arch.absarc(0, 8, 9, Math.PI, 0, true); arch.lineTo(9, 0); arch.closePath();
  g.add(at(mesh(new THREE.ShapeGeometry(arch), '#140c08'), cx, 0, (yf - 22) * S + 22 * 0.7 * 1.02));
  addObj(g, yf, 'rock');
}
function smallObj(o: string, x: number, y: number, v: number) {
  const g = new THREE.Group();
  const z = y * S;
  if (o === 'table') {
    g.add(at(mottled(box(30, 3, 16), '#8a5e36', 0.1), x, 14, z - 10));
    for (const dx of [-12, 12]) for (const dz of [-16, -4]) g.add(at(mesh(new THREE.BoxGeometry(2.5, 14, 2.5), '#5a3a22'), x + dx, 7, z + dz));
    for (let i = 0; i < 3; i++) g.add(at(mesh(new THREE.CylinderGeometry(3, 2.5, 3, 7), ['#e8dcc0', '#b5703f', '#d9a441'][i]), x - 8 + i * 8, 17, z - 10));
  } else if (o === 'bench') {
    g.add(at(mottled(box(28, 3, 8), '#8a5e36', 0.1), x, 8, z - 5));
    for (const dx of [-11, 11]) g.add(at(mesh(new THREE.BoxGeometry(3, 8, 6), '#5a3a22'), x + dx, 4, z - 5));
  } else if (o === 'altar') {
    g.add(at(mottled(box(26, 18, 18), '#cdbf9e', 0.06), x, 9, z - 10));
    g.add(at(mottled(box(30, 3, 22), '#e0d4b4', 0.05), x, 19.5, z - 10));
  } else if (o === 'pillar') {
    g.add(at(mottled(new THREE.CylinderGeometry(6, 7, 60, 10, 4), '#efe0bc', 0.04), x, 30, z - 6));
    g.add(at(mesh(new THREE.BoxGeometry(18, 5, 18), '#d6c096'), x, 2.5, z - 6));
    g.add(at(mesh(new THREE.BoxGeometry(18, 5, 18), '#d6c096'), x, 61, z - 6));
  } else if (o === 'cross') {
    g.add(at(mottled(box(6, 70, 6), '#6a4a2c', 0.12), x, 35, z - 4));
    g.add(at(mottled(box(40, 6, 6), '#6a4a2c', 0.12), x, 52, z - 4));
  } else if (o === 'fence') {
    for (const dx of [-14, 0, 14]) g.add(at(mesh(new THREE.BoxGeometry(3.5, 20, 3.5), '#7a5230'), x + dx, 10, z - 4));
    for (const hy of [7, 15]) g.add(at(mesh(new THREE.BoxGeometry(32, 2.5, 2.5), '#8a6038'), x, hy, z - 4));
  } else if (o === 'cairn') {
    for (let i = 0; i < 4; i++) g.add(at(mottled(new THREE.DodecahedronGeometry(7 - i * 1.3, 0), '#9a948a', 0.1, 0.8), x + rr(-2, 2), 4 + i * 7, z - 8));
  } else if (o === 'jar') {
    g.add(amphora(x - 4, y, 1.1));
    g.add(amphora(x + 6, y + 2, 0.8, '#a0603a'));
  } else if (o === 'basket') {
    g.add(at(mottled(new THREE.CylinderGeometry(8, 6, 9, 9, 2, true), '#c8a060', 0.12), x, 4.5, z - 6));
    for (let i = 0; i < 5; i++) g.add(at(mesh(new THREE.IcosahedronGeometry(2.6, 0), ['#e8892e', '#d94a3a', '#7aa83a'][i % 3]), x + rr(-4, 4), 9, z - 6 + rr(-3, 3)));
  } else if (o === 'crate') {
    g.add(crate(x, y, 16));
    if (v % 2) g.add(crate(x + 4, y - 4, 12));
  } else return null;
  return g;
}

const MODELED = new Set(['tree', 'olive', 'fig', 'mustard', 'palm', 'bush', 'deadtree', 'rock', 'bigrock', 'house', 'temple', 'tower', 'gate', 'well', 'stall', 'tent', 'tomb',
  'table', 'bench', 'altar', 'pillar', 'cross', 'fence', 'cairn', 'jar', 'basket', 'crate', 'sign', 'boat', 'net']);

export async function buildProc3D(built: BuiltMap, n: number): Promise<Proc3D> {
  seed = 1000 + n * 77;
  objs.length = 0;
  decor.clear();
  const W = built.w * 16, H = built.h * 16;
  const tile = (tx: number, ty: number) => built.grid[Math.max(0, Math.min(built.h - 1, ty))][Math.max(0, Math.min(built.w - 1, tx))];
  const handled: number[] = [];
  const OLIVE = ['#7a8a5a', '#8a9a68', '#6a7a4c', '#94a674', '#76865a'];
  const FIG = ['#3f7a2a', '#4a8a30', '#356a24', '#56963a', '#2f6022'];
  const MUST = ['#8aa83a', '#9ab848', '#7a9830', '#a8c060', '#6a8a2a'];
  built.objects.forEach((o, i) => {
    if (!MODELED.has(o.o)) return;
    const x = (o.x + 0.5) * 16, y = (o.y + 1) * 16;
    curRef = i;
    const before = objs.length;
    switch (o.o) {
      case 'tree': {
        const r = 21 + (o.v % 3) * 2;
        if (o.v % 4 === 0) pine(x, y - 0.95 * r, r);
        else tree(x, y - 0.95 * r, r);
        break;
      }
      case 'olive': tree(x, y - 0.95 * 19, 19, OLIVE); break;
      case 'fig': tree(x, y - 0.95 * 22, 22, FIG); break;
      case 'mustard': tree(x, y - 0.95 * 20, 20, MUST); break;
      case 'palm': palm(x, y - 2.25 * 15, 15); break;
      case 'bush': bush(x, y - 0.55 * 11, 11, o.v % 3 === 0); break;
      case 'deadtree': deadTree(x, y, 0.9); break;
      case 'rock': rocksAt(x, y, 8, 1 + (o.v % 2), GREEN.has(tile(o.x, o.y))); break;
      case 'bigrock': rocksAt(x, y, 15, 3, GREEN.has(tile(o.x, o.y))); break;
      case 'house': {
        const w = (o.w ?? 6) * 16, ht = (o.h ?? 4) * 16;
        const yf = y - 4, d = ht * 0.42, h = ht * 0.58;
        const x0 = x - w / 2 + 2, x1 = x + w / 2 - 2;
        house(x0, x1, yf, d, h, { door: x + (o.v % 2 ? w * 0.18 : -w * 0.18), win: [x0 + w * 0.18, x1 - w * 0.18].filter((wx) => Math.abs(wx - (x + (o.v % 2 ? w * 0.18 : -w * 0.18))) > 16), color: ADOBE[o.v % ADOBE.length] });
        break;
      }
      case 'temple': templeAt(x, y - 6, (o.w ?? 8) * 16, (o.h ?? 6) * 16); break;
      case 'tower': towerAt(x, y - 2, (o.w ?? 2) * 16 + 8, (o.h ?? 5) * 16); break;
      case 'gate': gateAt(x, y - 2, (o.w ?? 5) * 16, (o.h ?? 4) * 16); break;
      case 'well': well(x, y - 12, 0.55); break;
      case 'stall': stall(x - 22, x + 22, y - 2, 18, 34, ['#3a6aa8', '#c0392b', '#c86a2a', '#6a8a3a'][o.v % 4], '#f2ead8'); break;
      case 'tent': tentAt(x, y - 2, (o.w ?? 3) * 16, (o.h ?? 3) * 16, o.v); break;
      case 'tomb': tombAt(x, y - 2); break;
      case 'sign': sign(x, y - 2); break;
      case 'boat': boat(x - 38, x + 38, y - 8, o.v % 2 === 0); break;
      case 'net': netRack(x - 22, x + 22, y - 2); break;
      default: {
        const g = smallObj(o.o, x, y, o.v);
        if (g) addObj(g, y, o.o, o.solid);
      }
    }
    // obstáculos que o construtor marcou como passáveis continuam passáveis
    for (let k = before; k < objs.length; k++) if (!o.solid) objs[k].block = false;
    if (objs.length > before) handled.push(i);
    curRef = undefined;
  });
  // penhascos e muros: rocha/pedra em 3D dentro dos blocos sólidos
  const solidT = (cx: number, cy: number) => { const t = tile(cx, cy); return t === 'cliff' || t === 'wall'; };
  const style: RockStyle = {
    hMax: (px, py) => (tile(Math.floor(px / 16), Math.floor(py / 16)) === 'wall' ? 34 : 44),
    top: (px, py) => {
      const t = tile(Math.floor(px / 16), Math.floor(py / 16));
      if (t === 'wall') return '#d2bf98';
      const below = tile(Math.floor(px / 16), Math.floor(py / 16) - 2);
      return GREEN.has(below) ? '#6aa63c' : below === 'snow' ? '#eef0f4' : '#a8987c';
    },
    side: (px, py, band) => (tile(Math.floor(px / 16), Math.floor(py / 16)) === 'wall' ? (band ? '#b8a27a' : '#a88f68') : band ? '#8c7f6c' : '#7c705f'),
  };
  groundCover(W / 8, H / 8, (cx, cy) => { const t = tile(cx >> 1, cy >> 1); return GREEN.has(t) ? 'g' : t === 'sand' || t === 'dirt' || t === 'mountain' ? 's' : 'x'; }, (cx, cy) => solidT(cx >> 1, cy >> 1));
  const { bg, sprites, cover, coverLow, cols, rows, full } = await renderScene(W, H, paintTiles(W, H, tile), [rockTerrain(W, H, solidT, style)]);
  const blocked = new Uint8Array(cols * rows);
  const low = new Uint8Array(cols * rows);
  for (let i = 0; i < low.length; i++) if (coverLow[i] > full * 0.4 && cover[i] <= full * 0.4) low[i] = 1;
  const water = new Uint8Array(cols * rows);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = y * cols + x;
    if (cover[i] > full * 0.4) blocked[i] = 1;
    if (isWaterT(tile(x >> 1, y >> 1))) water[i] = 1;
  }
  return { bg, sprites, blocked, water, cols, rows, handled, low };
}

// ---- kit para outros cenários 3D (mundo real) ----
export const K3 = { P, mat, mesh, mottled, box, at, rnd, rr, hash, fbm, vnoise, hex, crate, barrel, S, K };
export function k3Reset(sd: number) { seed = sd; objs.length = 0; decor.clear(); }
export function k3Add(g: THREE.Group, depth: number, kind: string, block = true) { addObj(g, depth, kind, block); }
export function k3Ref(r: number | undefined) { curRef = r; }
export function k3Count() { return objs.length; }
export function k3Unblock(from: number) { for (let k = from; k < objs.length; k++) objs[k].block = false; }
export const k3Decor = decor;
