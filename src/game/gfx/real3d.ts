// Mundo real em 3D: o bunker da família (cômodos com canos, neon e bagunça de oficina)
// e as ruas destruídas lá fora. Usa o mesmo renderizador da Galileia (sombra, contorno,
// cada objeto vira sprite com profundidade e colisão pela silhueta).
import * as THREE from 'three';
import type { BuiltMap } from '../maps/builder';
import { K3, k3Add, k3Count, k3Decor, k3Ref, k3Reset, k3Unblock, renderScene, type LightOpts, type Proc3D } from './galileia3d';

const { mesh, mottled, box, at, rr, rnd, hash, fbm, S } = K3;
const K = Math.SQRT1_2;

// ---------------- primitivas ----------------
/** Caixa sobre o retângulo da TELA (x0..x0+w, y0..y0+d), com altura h a partir da elevação e. */
function bx(x0: number, y0: number, w: number, d: number, h: number, color: string, e = 0, amt = 0.06) {
  const m = amt ? mottled(box(w, h, d * S), color, amt) : mesh(new THREE.BoxGeometry(w, h, d * S), color);
  return at(m, x0 + w / 2, e + h / 2, (y0 + d / 2) * S);
}
function cyl(x: number, y: number, r: number, h: number, color: string, e = 0, seg = 12) {
  return at(mottled(new THREE.CylinderGeometry(r, r, h, seg, 1), color, 0.05), x, e + h / 2, y * S);
}
const glowMats = new Map<string, THREE.Material>();
function glowMat(color: string) {
  let m = glowMats.get(color);
  if (!m) glowMats.set(color, (m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color) })));
  return m;
}
/** Peça que brilha (neon, tela, lâmpada): não recebe sombra nem escurece. */
function gbx(x0: number, y0: number, w: number, d: number, h: number, color: string, e = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d * S), glowMat(color));
  return at(m, x0 + w / 2, e + h / 2, (y0 + d / 2) * S);
}
function gsphere(x: number, y: number, r: number, color: string, e: number) {
  return at(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), glowMat(color)), x, e, y * S);
}
/** cano horizontal ao longo de x */
function pipeX(x0: number, x1: number, y: number, e: number, r: number, color = '#7a7470') {
  const m = mottled(new THREE.CylinderGeometry(r, r, x1 - x0, 10, 1), color, 0.05);
  m.rotation.z = Math.PI / 2;
  return at(m, (x0 + x1) / 2, e, y * S);
}
/** cano horizontal ao longo de y (profundidade) */
function pipeY(x: number, y0: number, y1: number, e: number, r: number, color = '#7a7470') {
  const m = mottled(new THREE.CylinderGeometry(r, r, (y1 - y0) * S, 10, 1), color, 0.05);
  m.rotation.x = Math.PI / 2;
  return at(m, x, e, ((y0 + y1) / 2) * S);
}
function pipeV(x: number, y: number, e0: number, e1: number, r: number, color = '#7a7470') {
  return at(mottled(new THREE.CylinderGeometry(r, r, e1 - e0, 10, 1), color, 0.05), x, (e0 + e1) / 2, y * S);
}

const lights: THREE.Object3D[] = [];
/** brilhos 2D aditivos para o jogo (posição na tela do mapa) */
export interface Glow { x: number; y: number; color: number; r: number; fire?: boolean }
const glows: Glow[] = [];
function light(x: number, y: number, e: number, color: number, intensity = 1.6, dist = 170, glow = 0) {
  const l = new THREE.PointLight(color, intensity, dist, 0);
  l.position.set(x, e, y * S);
  lights.push(l);
  if (glow) glows.push({ x, y: y - e * K, color, r: glow });
}
function add(g: THREE.Group, fy: number, kind: string, block = true) {
  k3Add(g, fy, kind, block);
}

// ---------------- móveis e máquinas ----------------
const CLUTTER = ['#c84a3a', '#e0b040', '#4a7ac0', '#6aa060', '#d8d0c0', '#8a5a9a', '#e07a30', '#5ab0b0', '#b0b0b0'];
function clutterOn(g: THREE.Group, x0: number, x1: number, y0: number, y1: number, e: number, n: number) {
  for (let i = 0; i < n; i++) {
    const w = rr(2, 6), d = rr(2, 5), h = rr(1.5, 6);
    const x = rr(x0, x1 - w), y = rr(y0, y1 - d);
    const c = CLUTTER[Math.floor(rnd() * CLUTTER.length)];
    if (rnd() < 0.3) g.add(cyl(x + w / 2, y + d / 2, Math.min(w, d) / 2, h, c, e, 8));
    else g.add(bx(x, y, w, d, h, c, e, 0.12));
  }
}

function bed(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 13, fy - 42, 26, 3, 22, '#3a3a44'));
  g.add(bx(x - 12, fy - 40, 24, 38, 8, '#4a4a54'));
  g.add(bx(x - 11, fy - 39, 22, 36, 5, '#d8d0c0', 8));
  g.add(bx(x - 11.5, fy - 27, 23, 25, 2.5, '#8a3a34', 12.5));
  g.add(bx(x - 8, fy - 38, 16, 7, 3.5, '#f0ece0', 13));
  add(g, fy, 'bed');
}
function nightstand(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 7, fy - 12, 14, 11, 14, '#7a5a3a'));
  g.add(bx(x - 6, fy - 2, 12, 0.6, 4, '#5a4028', 4));
  g.add(bx(x - 3, fy - 8, 6, 1.5, 8, '#c0a060', 14));
  g.add(bx(x - 2.2, fy - 7, 4.4, 0.6, 6, '#e8d8b0', 15));
  add(g, fy, 'photo');
}
function deskLamp(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 15, fy - 14, 30, 13, 15, '#8a6a48'));
  g.add(bx(x - 14, fy - 2, 12, 0.6, 10, '#6a4e34', 3));
  clutterOn(g, x - 13, x + 2, fy - 13, fy - 3, 15, 5);
  g.add(cyl(x + 8, fy - 8, 3, 1.5, '#3a3a3a', 15));
  g.add(cyl(x + 8, fy - 8, 0.8, 12, '#3a3a3a', 16));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(5, 6, 12, 1, true), glowMat('#ffd890')), x + 8, 30, (fy - 8) * S));
  light(x + 8, fy - 6, 32, 0xffb060, 1.7, 150, 60);
  add(g, fy, 'lamp');
}
function locker(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const c = ['#4a6a62', '#4a5e78', '#5a6a4a'][v % 3];
  g.add(bx(x - 8, fy - 9, 16, 8, 36, c, 0, 0.05));
  g.add(bx(x - 0.4, fy - 1.2, 0.8, 0.4, 34, '#2a3432', 1));
  for (const dx of [-5, 3]) for (let k = 0; k < 3; k++) g.add(bx(x + dx, fy - 1.2, 3, 0.4, 0.8, '#2a3432', 28 + k * 1.8));
  g.add(bx(x - 2.5, fy - 1.3, 1, 0.5, 3, '#c8c8c8', 18));
  g.add(bx(x + 1.5, fy - 1.3, 1, 0.5, 3, '#c8c8c8', 18));
  add(g, fy, 'locker');
}
function backpack(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 5, fy - 6, 10, 5, 9, '#6a5636', 0, 0.1));
  g.add(bx(x - 5.2, fy - 2, 10.4, 1.4, 5, '#5a4628', 4));
  g.add(bx(x - 3, fy - 7.5, 6, 1.5, 2, '#3a2e1e', 7));
  add(g, fy, 'backpack', false);
}
function neonOrb(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 2, fy - 16, 4, 3, 4, '#3a3a3a', 26));
  g.add(gsphere(x, fy - 12, 4.5, '#6af8ff', 30));
  for (let k = 0; k < 3; k++) g.add(at(new THREE.Mesh(new THREE.TorusGeometry(5.5 + k, 0.35, 6, 18), glowMat('#3ad0ff')), x, 30, (fy - 12) * S));
  light(x + 4, fy - 6, 30, 0x40e0ff, 1.8, 150, 70);
  add(g, fy, 'neonorb', false);
}
function shelf(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const W = 30;
  g.add(bx(x - W / 2, fy - 9, W, 1, 44, '#5a5048'));
  for (const sx of [x - W / 2, x + W / 2 - 1.5]) g.add(bx(sx, fy - 9, 1.5, 8, 44, '#6a6258'));
  for (let k = 0; k < 4; k++) {
    const e = 4 + k * 11;
    g.add(bx(x - W / 2, fy - 9, W, 8, 1.2, '#7a7064', e));
    clutterOn(g, x - W / 2 + 1.5, x + W / 2 - 1.5, fy - 8, fy - 2, e + 1.2, 6);
  }
  if (v % 2 === 0) {
    g.add(gbx(x + 3, fy - 8.5, 7, 1, 7, '#ff4ad8', 36));
    light(x + 6, fy - 2, 40, 0xff40c0, 1.8, 160, 70);
  }
  add(g, fy, 'shelf');
}
function workbench(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const W = 34;
  g.add(bx(x - W / 2, fy - 14, 12, 12, 14, '#c8bca8'));
  for (let k = 0; k < 3; k++) g.add(bx(x - W / 2 + 1, fy - 2.2, 10, 0.4, 0.8, '#6a6258', 3 + k * 4));
  g.add(bx(x - W / 2 + 13, fy - 14, 10, 12, 14, '#4a6a62'));
  g.add(bx(x + W / 2 - 2, fy - 14, 2, 12, 14, '#5a5048'));
  g.add(bx(x - W / 2, fy - 15, W, 14, 2, '#c8a070', 14));
  clutterOn(g, x - W / 2 + 1, x + W / 2 - 1, fy - 14, fy - 3, 16, 9);
  // painel de ferramentas e neon na parede
  g.add(bx(x - 12, fy - 16, 24, 1, 16, '#6a6058', 22));
  for (let k = 0; k < 6; k++) g.add(bx(x - 10 + k * 3.6, fy - 15.3, 1.2, 0.6, rr(4, 8), CLUTTER[k % CLUTTER.length], 28));
  if (v % 2) {
    g.add(gbx(x - 10, fy - 15.5, 20, 1, 1.2, '#ff5ad0', 40));
    light(x, fy - 6, 42, 0xff50c8, 1.6, 150, 70);
  }
  add(g, fy, 'workbench');
}
function radioConsole(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 16, fy - 14, 32, 13, 14, '#5a5a62'));
  g.add(bx(x - 16, fy - 15, 32, 14, 1.5, '#8a8a90', 14));
  g.add(bx(x - 14, fy - 14, 12, 8, 10, '#3a3a40', 15.5));
  g.add(gbx(x - 13, fy - 6.3, 10, 0.4, 7, '#7affb0', 17));
  g.add(bx(x + 1, fy - 13, 12, 7, 7, '#6a5a3a', 15.5));
  for (let k = 0; k < 4; k++) g.add(cyl(x + 3 + k * 2.6, fy - 5.8, 0.9, 1, '#d8d0c0', 19));
  g.add(gbx(x + 2, fy - 5.9, 4, 0.3, 1.5, '#ffb040', 21));
  g.add(cyl(x + 11, fy - 12, 0.5, 16, '#2a2a2a', 22.5));
  light(x - 8, fy - 2, 26, 0x60ffb0, 1.0, 110, 40);
  add(g, fy, 'console');
}
function machine(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 11, fy - 16, 22, 15, 10, '#5a6658'));
  g.add(bx(x - 9, fy - 15, 18, 10, 14, '#6a7868', 10));
  const wh = at(mottled(new THREE.CylinderGeometry(5, 5, 3, 16), '#8a8a8a', 0.05), x + 9.5, 18, (fy - 9) * S);
  wh.rotation.z = Math.PI / 2;
  g.add(wh);
  g.add(cyl(x - 4, fy - 9, 2, 8, '#c84a3a', 24));
  g.add(bx(x - 8, fy - 5.5, 6, 0.6, 4, '#e0c040', 16));
  g.add(gbx(x + 1, fy - 5.6, 2, 0.4, 2, '#ff3a3a', 20));
  add(g, fy, 'machine');
}
function cabinet(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const c = v % 2 ? '#d86a30' : '#7a8a78';
  g.add(bx(x - 7, fy - 11, 14, 10, 24, c, 0, 0.05));
  for (let k = 0; k < 3; k++) {
    g.add(bx(x - 6, fy - 1.3, 12, 0.4, 0.6, '#3a3a3a', 6 + k * 7));
    g.add(bx(x - 2, fy - 1.4, 4, 0.5, 1.2, '#c8c8c8', 3 + k * 7));
  }
  clutterOn(g, x - 6, x + 6, fy - 10, fy - 2, 24, 3);
  add(g, fy, 'cabinet');
}
function chair(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    g.add(bx(x + Math.cos(a) * 3 - 0.6, fy - 5 + Math.sin(a) * 3 - 0.6, 1.2, 1.2, 1, '#2a2a2a'));
  }
  g.add(cyl(x, fy - 5, 0.8, 7, '#3a3a3a', 1));
  g.add(bx(x - 5.5, fy - 10, 11, 10, 3, '#6a6466', 8));
  const back = bx(x - 5.5, fy - 11 - (v % 2) * 0, 11, 2.5, 12, '#5a5456', 10);
  g.add(back);
  g.add(bx(x - 7, fy - 8, 1.5, 6, 1.5, '#4a4446', 12));
  g.add(bx(x + 5.5, fy - 8, 1.5, 6, 1.5, '#4a4446', 12));
  add(g, fy, 'chair');
}
function table(x: number, fy: number) {
  const g = new THREE.Group();
  for (const [dx, dy] of [[-12, -12], [11, -12], [-12, -2], [11, -2]]) g.add(bx(x + dx, fy + dy, 1.5, 1.5, 12, '#4a4a4a'));
  g.add(bx(x - 13, fy - 14, 26, 13, 1.6, '#8a7a62', 12));
  clutterOn(g, x - 11, x + 11, fy - 13, fy - 3, 13.6, 5);
  add(g, fy, 'table');
}
function planter(x: number, fy: number) {
  const g = new THREE.Group();
  const W = 52, D = 18;
  g.add(bx(x - W / 2, fy - D, W, D, 9, '#8a6a44', 0, 0.08));
  g.add(bx(x - W / 2 + 1.5, fy - D + 1.5, W - 3, D - 3, 1, '#4a3424', 9));
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) {
    const px = x - W / 2 + 4 + c * 6.2, py = fy - D + 4.5 + r * 8;
    const pl = mottled(new THREE.IcosahedronGeometry(rr(2.6, 3.6), 0), ['#5aa83a', '#6ab848', '#4a9a30'][Math.floor(rnd() * 3)], 0.12);
    g.add(at(pl, px, 12 + rr(0, 1.5), py * S));
    if (rnd() < 0.35) g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.9, 6, 4), K3.mat(['#e04a3a', '#f0c040'][Math.floor(rnd() * 2)])), px + 1.5, 14, (py + 1) * S));
  }
  // barra de luz de cultivo
  for (const sx of [x - W / 2 + 1, x + W / 2 - 2]) g.add(bx(sx, fy - D / 2 - 0.5, 1, 1, 34, '#3a3a3a', 9));
  g.add(bx(x - W / 2 + 1, fy - D / 2 - 1, W - 2, 2, 1.5, '#3a3a3a', 42));
  g.add(gbx(x - W / 2 + 3, fy - D / 2 - 0.8, W - 6, 1.6, 0.6, '#ffe080', 41.6));
  light(x, fy - D / 2, 40, 0xffc860, 1.5, 120, 60);
  add(g, fy, 'planter');
}
function tank(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const r = 7;
  g.add(cyl(x, fy - r, r, 30, v % 2 ? '#7a8a94' : '#8a9aa0', 0, 16));
  g.add(at(mottled(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#8a9aa0', 0.04), x, 30, (fy - r) * S));
  for (const e of [6, 18]) g.add(cyl(x, fy - r, r + 0.4, 1.4, '#4a5258', e, 16));
  g.add(cyl(x + 5, fy - 2, 1.2, 4, '#c84a3a', 12, 8));
  add(g, fy, 'tank');
}
function counter(x: number, fy: number) {
  const g = new THREE.Group();
  const W = 62;
  g.add(bx(x - W / 2, fy - 14, W, 13, 15, '#c8c0b0'));
  g.add(bx(x - W / 2, fy - 15, W, 14, 1.6, '#9a9a9e', 15));
  for (let k = 0; k < 5; k++) g.add(bx(x - W / 2 + 2 + k * 12, fy - 1.3, 10, 0.4, 11, '#b0a898', 2));
  // fogão, panelas e prateleira na parede
  g.add(bx(x - 8, fy - 13, 16, 11, 1, '#2a2a2a', 16.6));
  g.add(cyl(x - 4, fy - 8, 3.2, 5, '#8a8a8a', 17.6));
  g.add(cyl(x + 4, fy - 8, 2.6, 3.5, '#a85a3a', 17.6));
  g.add(bx(x - W / 2 + 2, fy - 16, W - 4, 2, 1, '#7a6a58', 34));
  clutterOn(g, x - W / 2 + 3, x + W / 2 - 3, fy - 16, fy - 14.2, 35, 10);
  clutterOn(g, x + 12, x + W / 2 - 2, fy - 13, fy - 3, 16.6, 6);
  light(x, fy - 4, 46, 0xffd8a0, 1.2, 160);
  add(g, fy, 'counter');
}
function diningTable(x: number, fy: number) {
  const g = new THREE.Group();
  const W = 50;
  for (const dx of [-W / 2 + 2, W / 2 - 4]) g.add(bx(x + dx, fy - 20, 2, 12, 11, '#5a4430'));
  g.add(bx(x - W / 2, fy - 21, W, 14, 1.8, '#c89a62', 11));
  for (const by of [fy - 27, fy - 5]) {
    g.add(bx(x - W / 2 + 2, by, W - 4, 4.5, 1.6, '#a87a48', 6));
    for (const dx of [-W / 2 + 4, W / 2 - 6]) g.add(bx(x + dx, by + 1, 2, 2.5, 6, '#5a4430'));
  }
  clutterOn(g, x - W / 2 + 3, x + W / 2 - 3, fy - 20, fy - 9, 12.8, 6);
  add(g, fy, 'dtable');
}
function bunk(x: number, fy: number) {
  const g = new THREE.Group();
  for (const [dx, dy] of [[-12, -40], [10, -40], [-12, -3], [10, -3]]) g.add(bx(x + dx, fy + dy, 2, 2, 34, '#4a4a54'));
  for (const e of [7, 25]) {
    g.add(bx(x - 12, fy - 40, 24, 39, 2, '#5a5a64', e));
    g.add(bx(x - 11, fy - 39, 22, 36, 3.5, '#c8c0b0', e + 2));
    g.add(bx(x - 11.5, fy - 26, 23, 23, 1.5, ['#3a5a7a', '#6a4a3a'][e > 10 ? 1 : 0], e + 5.5));
  }
  add(g, fy, 'bunk');
}
function waterJar(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(cyl(x, fy - 6, 6, 16, '#3a6aa0', 0, 14));
  g.add(cyl(x, fy - 6, 6.3, 1.2, '#2a4a70', 12, 14));
  g.add(cyl(x, fy - 6, 2, 2, '#e0e0e0', 16, 10));
  add(g, fy, 'jar');
}
function generator(x: number, fy: number) {
  const g = new THREE.Group();
  g.add(bx(x - 26, fy - 30, 52, 29, 6, '#3a3a3e'));
  // listras de alerta na base
  for (let k = 0; k < 13; k++) g.add(bx(x - 26 + k * 4, fy - 1.4, 2, 0.5, 6, k % 2 ? '#1a1a1a' : '#e0b020', 0));
  g.add(bx(x - 20, fy - 27, 26, 20, 22, '#7a3a32', 6));
  g.add(bx(x - 21, fy - 28, 28, 22, 2, '#5a2a24', 28));
  for (let k = 0; k < 4; k++) {
    const cy = at(mottled(new THREE.CylinderGeometry(3, 3, 22, 12), '#9a9a9a', 0.05), x - 16 + k * 6, 32, (fy - 18) * S);
    cy.rotation.x = Math.PI / 2;
    g.add(cy);
  }
  g.add(cyl(x + 14, fy - 18, 7, 26, '#6a6a70', 6, 14));
  g.add(cyl(x + 14, fy - 18, 7.4, 1.5, '#e0b020', 20, 14));
  g.add(pipeV(x + 20, fy - 26, 6, 60, 2, '#5a5a5a'));
  g.add(gbx(x - 14, fy - 6.6, 4, 0.5, 3, '#ff2a1a', 18));
  g.add(gbx(x - 6, fy - 6.6, 4, 0.5, 3, '#30ff60', 18));
  light(x, fy - 10, 40, 0xff3020, 2.2, 210, 110);
  add(g, fy, 'generator');
}
function wallFan(x: number, fy: number) {
  const g = new THREE.Group();
  for (const dx of [-12, 12]) {
    g.add(bx(x + dx - 10, fy - 6, 20, 5, 20, '#c86a5a', 20));
    const ring = at(new THREE.Mesh(new THREE.TorusGeometry(7, 1, 6, 20), K3.mat('#4a2a2a')), x + dx, 30, (fy - 0.8) * S);
    g.add(ring);
    for (let k = 0; k < 4; k++) {
      const b = at(mesh(new THREE.BoxGeometry(12, 1.6, 0.6), '#3a2222'), x + dx, 30, (fy - 0.9) * S);
      b.rotation.z = (k * Math.PI) / 4;
      g.add(b);
    }
  }
  light(x, fy + 4, 34, 0xff4a3a, 1.2, 130, 60);
  add(g, fy, 'fan', false);
}
function stairsUp(x: number, fy: number) {
  const g = new THREE.Group();
  for (let k = 0; k < 6; k++) g.add(bx(x - 12, fy - 6 - k * 4, 24, 5, 4 + k * 5, '#6a6a72', 0, 0.04));
  for (const sx of [x - 13, x + 12]) {
    g.add(bx(sx, fy - 30, 1, 28, 1, '#aab', 30));
    for (let k = 0; k < 3; k++) g.add(bx(sx, fy - 6 - k * 10, 1, 1, 30 - k * 4, '#99a'));
  }
  g.add(gbx(x - 10, fy - 31, 20, 1, 1.5, '#50f0ff', 36));
  light(x, fy - 12, 40, 0x50f0ff, 1.6, 150, 70);
  add(g, fy, 'stairsup', false);
}
function cablesDecor(x: number, fy: number) {
  for (let k = 0; k < 4; k++) {
    const pts: THREE.Vector3[] = [];
    let px = x - 20, py = fy - 8 + k * 2;
    for (let i = 0; i < 8; i++) {
      pts.push(new THREE.Vector3(px, 0.6, py * S));
      px += rr(4, 7);
      py += rr(-2, 2);
    }
    const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.6, 5), K3.mat(['#2a2a2a', '#3a3a6a', '#6a2a2a', '#2a5a3a'][k]));
    t.receiveShadow = true;
    k3Decor.add(t);
  }
}

// ---------------- paredes do bunker ----------------
function bunkerWalls(built: BuiltMap) {
  const { w, h, grid } = built;
  const wall = (x: number, y: number) => x < 0 || y < 0 || x >= w || y >= h || grid[y][x] === 'cwall';
  const nearFloor = (x: number, y: number) => {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!wall(x + dx, y + dy)) return true;
    return false;
  };
  const WALL = '#8c8078', TOP = '#2e282a', HMAX = 60;
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      if (!wall(x, y) || !nearFloor(x, y)) { x++; continue; }
      // tipo da célula: fundo (chão ao sul), frente (chão ao norte) ou lateral
      const kind = (cx: number) => (!wall(cx, y + 1) ? 'back' : !wall(cx, y - 1) ? 'front' : 'side');
      let run = 0;
      for (let yy = y; yy >= 0 && wall(x, yy); yy--) run++;
      const k0 = kind(x);
      let x1 = x + 1;
      while (x1 < w && wall(x1, y) && nearFloor(x1, y) && kind(x1) === k0) x1++;
      const g = new THREE.Group();
      const X0 = x * 16, X1 = x1 * 16, Y0 = y * 16, Y1 = (y + 1) * 16;
      if (k0 === 'front') {
        // parapeito baixo com cano grosso por cima (corte da maquete)
        const hh = 12;
        g.add(bx(X0, Y0, X1 - X0, 16, hh, '#5e5652', 0, 0.05));
        g.add(bx(X0, Y0, X1 - X0, 16, 1, TOP, hh));
        g.add(pipeX(X0, X1, Y1 - 3, hh + 2.5, 2.6, '#8a827c'));
        for (let px = X0 + 10; px < X1 - 4; px += 40) g.add(bx(px, Y1 - 6, 3, 6, 6, '#4a4440', hh));
      } else {
        // altura limitada para não esconder o cômodo de trás
        let runN = 0;
        for (let yy = y; yy >= 0 && wall(x, yy); yy--) runN++;
        const hh = k0 === 'back' ? Math.min(HMAX, Math.max(18, (runN * 16 - 10) / K)) : Math.min(HMAX, 40);
        g.add(bx(X0, Y0, X1 - X0, 16, hh, WALL, 0, 0.04));
        g.add(bx(X0, Y0, X1 - X0, 16, 1, TOP, hh));
        if (k0 === 'back') {
          // painéis, rodapé e canos na face visível
          for (let px = X0; px < X1; px += 32) g.add(bx(px + 0.5, Y1 - 0.6, 0.8, 0.6, hh, '#5a524c'));
          g.add(bx(X0, Y1 - 0.8, X1 - X0, 0.8, 3, '#4a4440'));
          g.add(pipeX(X0, X1, Y1 + 1.2, hh - 6, 2.2, '#8a827c'));
          if (hh > 30) g.add(pipeX(X0, X1, Y1 + 1, hh - 12, 1.3, '#9a5a3a'));
          for (let px = X0 + 6; px < X1; px += 48) if (hash(px, y) < 0.5) g.add(pipeV(px, Y1 + 1, 0, hh - 6, 1.4, '#7a7470'));
          // cartazes, prateleiras de parede e neon
          for (let px = X0 + 10; px < X1 - 12; px += 30) {
            const r0 = hash(px * 3, y * 7);
            if (r0 < 0.45) g.add(bx(px, Y1 - 0.2, 7, 0.4, 9, ['#e8d8c0', '#f0c040', '#e86aa8', '#d8e8f0'][Math.floor(r0 * 11) % 4], 14 + r0 * 10));
            else if (r0 < 0.7 && hh > 34) {
              g.add(bx(px - 4, Y1, 18, 3, 1, '#7a6a58', hh - 20));
              clutterOn(g, px - 3, px + 13, Y1 + 0.3, Y1 + 2.7, hh - 19, 4);
            } else if (r0 < 0.8 && hh > 34) {
              const c = r0 < 0.75 ? '#ff4ad8' : '#4af0ff';
              g.add(gbx(px, Y1 - 0.3, 14, 0.6, 1.2, c, hh - 16));
              light(px + 7, Y1 + 6, hh - 14, r0 < 0.75 ? 0xff40c0 : 0x40e8ff, 0.9, 110);
              glows.push({ x: px + 7, y: Y1 - (hh - 16) * K, color: r0 < 0.75 ? 0xff40c0 : 0x40e8ff, r: 50 });
            }
          }
        } else {
          // lateral: cano ao longo
          const east = !wall(x1, y), west = !wall(x - 1, y);
          if (east) g.add(pipeY(X1 + 1.5, Y0, Y1, hh - 6, 2, '#8a827c'));
          if (west) g.add(pipeY(X0 - 1.5, Y0, Y1, hh - 6, 2, '#8a827c'));
        }
      }
      add(g, Y1, 'wall', false);
      x = x1;
    }
  }
}

// ---------------- chão ----------------
function paintBunkerFloor(W: number, H: number, tile: (tx: number, ty: number) => string) {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(W, H);
  const d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = tile(x >> 4, y >> 4);
    const n = fbm(x / 22, y / 22), grime = fbm(x / 7 + 40, y / 7);
    let r = 0, g = 0, b = 0;
    if (t === 'concrete') {
      // cerâmica grande (16 px), rejunte escuro, manchas
      const lx = x % 16, ly = y % 16, tv = hash(x >> 4, y >> 4);
      const base = 178 + tv * 18 - n * 30;
      r = base; g = base * 0.88; b = base * 0.76;
      if (lx === 0 || ly === 0) { r *= 0.62; g *= 0.6; b *= 0.6; }
      else if (lx === 1 || ly === 1) { r *= 1.06; g *= 1.06; b *= 1.06; }
    } else if (t === 'plank') {
      const bd = Math.floor(y / 5), lx = (x + bd * 11) % 28;
      const base = 120 + hash(bd, Math.floor((x + bd * 11) / 28)) * 26 - n * 20;
      r = base; g = base * 0.74; b = base * 0.5;
      if (y % 5 === 0 || lx === 0) { r *= 0.7; g *= 0.7; b *= 0.7; }
    } else if (t === 'grate') {
      const base = 70 - n * 20;
      r = base * 1.05; g = base; b = base * 0.98;
      if (x % 4 === 0 || y % 4 === 0) { r *= 0.45; g *= 0.45; b *= 0.45; }
      if (x % 32 < 2 || y % 32 < 2) { r *= 1.4; g *= 1.4; b *= 1.4; }
    } else if (t === 'metal') {
      const base = 96 - n * 24;
      r = base; g = base * 1.02; b = base * 1.08;
      const px = x % 6, py = y % 6;
      if ((px === 1 && py === 1) || (px === 4 && py === 4)) { r += 22; g += 22; b += 22; }
    } else {
      r = 20; g = 17; b = 19;
    }
    if (t !== 'cwall') {
      const k = 1 - Math.max(0, grime - 0.6) * 0.55;
      r *= k; g *= k; b *= k;
    }
    const i = (y * W + x) * 4;
    d[i] = Math.max(0, Math.min(255, r));
    d[i + 1] = Math.max(0, Math.min(255, g));
    d[i + 2] = Math.max(0, Math.min(255, b));
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // tapete no quarto e mancha de óleo perto do gerador
  for (let y = 0; y < H / 16; y++) for (let x = 0; x < W / 16; x++) {
    if (tile(x, y) === 'plank' && hash(x, y) < 0.05) {
      ctx.fillStyle = 'rgba(40,20,10,0.25)';
      ctx.beginPath();
      ctx.ellipse(x * 16 + 8, y * 16 + 8, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (tile(x, y) === 'concrete' && hash(x * 5, y * 3) < 0.04) {
      ctx.fillStyle = 'rgba(30,24,20,0.28)';
      ctx.beginPath();
      ctx.ellipse(x * 16 + 8, y * 16 + 8, rr(4, 10), rr(3, 6), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return cv;
}

// ---------------- rua destruída (lá fora) ----------------
function helicopter(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const body = v % 2 ? '#7a8a62' : '#6a7686';
  const cy = fy - 16; // centro da fuselagem na tela
  // esquis
  for (const dy of [-9, 5]) {
    g.add(pipeX(x - 26, x + 22, cy + dy, 2, 1.2, '#2a2a2a'));
    for (const dx of [-14, 10]) g.add(bx(x + dx, cy + dy - 0.5, 1.2, 1, 7, '#2a2a2a'));
  }
  // fuselagem e cabine
  const f = mottled(new THREE.SphereGeometry(1, 16, 10), body, 0.05);
  f.scale.set(22, 12, 11 * S);
  g.add(at(f, x, 17, cy * S));
  const glass = at(new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI, 0, Math.PI / 2), K3.mat('#2a3a4a')), x - 12, 18, cy * S);
  glass.scale.set(10, 9, 8 * S);
  glass.rotation.y = Math.PI / 2;
  g.add(glass);
  // cauda
  const tail = mottled(new THREE.CylinderGeometry(2.2, 4, 36, 10), body, 0.05);
  tail.rotation.z = Math.PI / 2;
  g.add(at(tail, x + 34, 20, cy * S));
  g.add(bx(x + 50, cy - 1, 3, 2, 14, body, 16));
  g.add(at(mesh(new THREE.BoxGeometry(1, 12, 0.8), '#1a1a1a'), x + 52, 24, (cy + 1.6) * S));
  // rotor parado, pás caídas
  g.add(cyl(x, cy, 2, 5, '#2a2a2a', 28));
  for (let k = 0; k < 4; k++) {
    const b = at(mesh(new THREE.BoxGeometry(46, 0.8, 3), '#1e1e22'), x, 33 - (k % 2) * 0.6, cy * S);
    b.rotation.y = (k * Math.PI) / 2 + 0.4;
    b.translateX(23);
    g.add(b);
  }
  // faixa e luzes de navegação
  g.add(bx(x - 4, cy + 4.5, 12, 0.5, 4, '#c8c0a0', 14));
  g.add(gsphere(x + 52, cy, 1.2, '#ff3030', 30));
  g.add(gsphere(x - 6, cy + 5, 1, '#30ff60', 10));
  glows.push({ x: x + 52, y: cy - 30 * K, color: 0xff3030, r: 26 });
  light(x - 10, cy + 20, 60, 0xd8e4ff, 1.3, 170);
  add(g, fy, 'heli');
}
function burningCar(x: number, fy: number, v: number) {
  const g = new THREE.Group();
  const cy = fy - 10;
  const c = ['#7a4a34', '#5a5052', '#8a5a3a'][v % 3];
  g.add(bx(x - 22, cy - 9, 44, 18, 9, c, 3, 0.18));
  g.add(bx(x - 12, cy - 8, 22, 16, 8, '#3a2c26', 12, 0.25));
  // capô amassado e porta caída
  const hood = bx(x - 22, cy - 8, 11, 16, 2, '#4a3026', 12, 0.2);
  hood.rotation.z = 0.25;
  g.add(hood);
  const door = bx(x - 4, cy + 10, 12, 1.2, 7, c, 0, 0.2);
  door.rotation.x = -1.2;
  g.add(door);
  for (const [dx, dy] of [[-15, -9], [13, -9], [-15, 9], [13, 9]]) {
    const w = at(mottled(new THREE.CylinderGeometry(4, 4, 3, 10), '#151313', 0.1), x + dx, 4, (cy + dy) * S);
    w.rotation.x = Math.PI / 2;
    g.add(w);
  }
  // brasas
  for (let k = 0; k < 7; k++) g.add(gbx(x - 10 + rr(0, 16), cy - 6 + rr(0, 10), rr(1.5, 3), rr(1, 2.5), 0.5, ['#ff6a1a', '#ffb03a', '#ff3a10'][k % 3], 20.2));
  light(x, cy, 26, 0xff7a2a, 2.2, 170);
  glows.push({ x, y: cy - 24 * K, color: 0xff7a2a, r: 90, fire: true });
  add(g, fy, 'carfire');
}
function churchRuin(cx: number, fy: number) {
  // cx/fy: centro da fachada (no fundo da igreja)
  const STONE = '#8a8278', DARK = '#5a544c';
  const yN = fy - 16; // linha da parede norte
  const x0 = cx - 104, x1 = cx + 104;
  const wallSeg = (a: number, b: number, h0: number, h1: number) => {
    const g = new THREE.Group();
    const n = Math.max(1, Math.round((b - a) / 8));
    for (let i = 0; i < n; i++) {
      const xa = a + ((b - a) * i) / n, w = (b - a) / n;
      const hh = h0 + (h1 - h0) * (i / n) + rr(-6, 6);
      g.add(bx(xa, yN - 10, w + 0.2, 10, Math.max(6, hh), i % 2 ? STONE : '#827a70', 0, 0.12));
    }
    return g;
  };
  // fachada norte: dois trechos com o vão da janela gótica no meio
  const left = wallSeg(x0, cx - 18, 54, 70);
  const right = wallSeg(cx + 18, x1, 66, 34);
  const mid = new THREE.Group();
  mid.add(bx(cx - 18, yN - 10, 36, 10, 14, STONE, 0, 0.1));
  for (const sx of [cx - 18, cx + 12]) mid.add(bx(sx, yN - 10, 6, 10, 64, DARK, 0, 0.08));
  // arco quebrado
  for (let k = 0; k < 7; k++) {
    const a = Math.PI * (k / 6);
    if (k === 4) continue;
    mid.add(bx(cx + Math.cos(a) * 15 - 3, yN - 9, 6, 8, 5, DARK, 62 + Math.sin(a) * 14, 0.08));
  }
  // vitral partido (cacos coloridos que ainda brilham)
  for (let k = 0; k < 9; k++) mid.add(gbx(cx - 10 + rr(0, 18), yN - 5, rr(2, 4), 0.6, rr(2, 5), ['#c04a8a', '#4a8ac8', '#e0b040', '#4ac08a'][k % 4], 20 + rr(0, 30)));
  // cruz partida tombada na frente da fachada
  const cross = new THREE.Group();
  cross.add(bx(cx - 2.5, yN - 2, 5, 4, 30, '#a89a86', 0, 0.06));
  const arm = bx(cx - 11, yN - 2, 22, 4, 5, '#a89a86', 0, 0.06);
  arm.position.y = 20;
  cross.add(arm);
  const top = bx(cx + 4, yN + 6, 5, 4, 12, '#a89a86', 0, 0.06);
  top.rotation.z = 1.25;
  top.position.y = 2;
  cross.add(top);
  for (const [g, d] of [[left, yN], [mid, yN], [right, yN]] as const) add(g, d, 'church');
  add(cross, yN + 6, 'church');
  // torre do sino (cotoco) no canto oeste
  const tower = new THREE.Group();
  tower.add(bx(x0 - 6, yN - 22, 30, 24, 84, '#7a7268', 0, 0.12));
  for (let k = 0; k < 6; k++) tower.add(bx(x0 - 6 + k * 5, yN - 22, 5, 24, rr(2, 14), '#7a7268', 84, 0.15));
  tower.add(bx(x0 + 3, yN + 1.6, 12, 0.6, 18, '#1a1612', 52));
  add(tower, yN + 2, 'church');
  // paredes laterais quebradas (descendo até virar entulho)
  for (const sx of [x0, x1 - 10]) {
    for (let k = 0; k < 6; k++) {
      const g = new THREE.Group();
      const ya = yN + k * 18, hh = Math.max(4, 50 - k * 10 + rr(-6, 6));
      if (k === 3 && sx === x1 - 10) continue; // brecha
      g.add(bx(sx, ya, 10, 18, hh, k % 2 ? STONE : '#827a70', 0, 0.12));
      add(g, ya + 18, 'church');
    }
  }
  // viga do telhado caída na nave
  const beam = new THREE.Group();
  const bm = bx(cx - 60, yN + 70, 90, 6, 6, '#4a3424', 0, 0.12);
  bm.rotation.y = 0.35;
  bm.rotation.z = 0.12;
  beam.add(bm);
  add(beam, yN + 80, 'church');
  // bancos (alguns tombados)
  for (let r = 0; r < 4; r++) for (const side of [-1, 1]) {
    if ((r + side) % 3 === 0) continue;
    const g = new THREE.Group();
    const bxp = cx + side * 50 - 26, byp = yN + 64 + r * 26;
    const pew = new THREE.Group();
    pew.add(bx(bxp, byp, 52, 6, 7, '#6a4a30', 0, 0.1));
    pew.add(bx(bxp, byp - 2, 52, 2, 14, '#5a3e28', 0, 0.1));
    if ((r * 3 + side + 4) % 4 === 0) { pew.rotation.x = -1.3; pew.position.set(0, 4, 6); }
    g.add(pew);
    add(g, byp + 6, 'church');
  }
  // entulho e fumaça
  for (let k = 0; k < 14; k++) {
    const g = new THREE.Group();
    const px = rr(x0, x1), py = rr(yN + 10, yN + 170);
    g.add(at(mottled(new THREE.DodecahedronGeometry(rr(2.5, 6), 0), ['#8a8278', '#6a645c', '#9a9086'][k % 3], 0.15, 0.6), px, 2, py * S));
    k3Decor.add(g);
  }
  light(cx, yN + 30, 60, 0xffb070, 0.9, 200);
}

const STREET_LIGHT: LightOpts = { hemi: [0xa0a8d8, 0x302838, 1.25], sun: [0xb8c8ff, 1.7], dir: [-320, 1000, 260], shadowOnly: true };

/** Lá fora: só os destaques viram 3D (o resto do distrito continua 2D por baixo). */
export async function buildStreet3D(built: BuiltMap, n: number): Promise<Proc3D> {
  k3Reset(3000 + n * 17);
  lights.length = 0;
  glows.length = 0;
  const W = built.w * 16, H = built.h * 16;
  const handled: number[] = [];
  built.objects.forEach((o, i) => {
    const x = (o.x + 0.5) * 16, y = (o.y + 1) * 16;
    k3Ref(i);
    const before = k3Count();
    if (o.o === 'heli') helicopter(x, y, o.v);
    else if (o.o === 'carfire') burningCar(x, y, o.v);
    else if (o.o === 'church') churchRuin(x, y);
    if (k3Count() > before) handled.push(i);
    k3Ref(undefined);
  });
  const blank = document.createElement('canvas');
  blank.width = W;
  blank.height = H;
  const { bg, sprites, cover, cols, rows, full } = await renderScene(W, H, blank, lights, STREET_LIGHT);
  const blocked = new Uint8Array(cols * rows);
  for (let i = 0; i < blocked.length; i++) if (cover[i] > full * 0.4) blocked[i] = 1;
  return { bg, sprites, blocked, water: new Uint8Array(cols * rows), cols, rows, handled, glows: glows.slice(), hybrid: true };
}

// ---------------- montagem ----------------
const BUNKER_LIGHT: LightOpts = { hemi: [0xc8c0d8, 0x3a3034, 0.85], sun: [0xffe0c0, 1.0], dir: [-300, 1000, 520] };

export async function buildReal3D(built: BuiltMap, n: number): Promise<Proc3D> {
  k3Reset(2000 + n * 31);
  lights.length = 0;
  glows.length = 0;
  const W = built.w * 16, H = built.h * 16;
  const tile = (tx: number, ty: number) => built.grid[Math.max(0, Math.min(built.h - 1, ty))][Math.max(0, Math.min(built.w - 1, tx))];
  const handled: number[] = [];
  bunkerWalls(built);
  built.objects.forEach((o, i) => {
    const x = (o.x + 0.5) * 16, y = (o.y + 1) * 16;
    k3Ref(i);
    const before = k3Count();
    switch (o.o) {
      case 'bed': bed(x, y); break;
      case 'photo': nightstand(x, y); break;
      case 'lamp': deskLamp(x, y); break;
      case 'locker': locker(x, y, o.v); break;
      case 'backpack': backpack(x, y); break;
      case 'crate': { const g = new THREE.Group(); g.add(K3.crate(x, y, 15)); if (o.v % 2) g.add(K3.crate(x + 3, y - 3, 11)); add(g, y, 'crate'); break; }
      case 'neonorb': neonOrb(x, y); break;
      case 'shelf': shelf(x, y, o.v); break;
      case 'workbench': workbench(x, y, o.x); break;
      case 'console': radioConsole(x, y); break;
      case 'machine': machine(x, y); break;
      case 'cabinet': cabinet(x, y, o.x); break;
      case 'chair': chair(x, y, o.v); break;
      case 'table': table(x, y); break;
      case 'planter': planter(x, y); break;
      case 'tank': tank(x, y, o.v); break;
      case 'counter': counter(x, y); break;
      case 'dtable': diningTable(x, y); break;
      case 'bunk': bunk(x, y); break;
      case 'jar': waterJar(x, y); break;
      case 'generator': generator(x, y); break;
      case 'fan': wallFan(x, y); break;
      case 'stairsup': stairsUp(x, y); break;
      case 'cables': cablesDecor(x, y); handled.push(i); break;
      default: break;
    }
    if (!o.solid) k3Unblock(before);
    if (k3Count() > before) handled.push(i);
    k3Ref(undefined);
  });
  // luz geral suave em cada cômodo (para nada ficar preto)
  const seen = new Set<string>();
  for (let y = 0; y < built.h; y += 5) for (let x = 0; x < built.w; x += 6) {
    if (tile(x, y) === 'cwall') continue;
    const key = `${Math.floor(x / 6)},${Math.floor(y / 5)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    light(x * 16 + 8, y * 16 + 8, 70, tile(x, y) === 'grate' ? 0xff6a4a : 0xffd8b0, 0.55, 150);
  }
  const { bg, sprites, cover, coverLow, cols, rows, full } = await renderScene(W, H, paintBunkerFloor(W, H, tile), lights, BUNKER_LIGHT);
  const blocked = new Uint8Array(cols * rows);
  const low = new Uint8Array(cols * rows);
  for (let i = 0; i < blocked.length; i++) {
    if (cover[i] > full * 0.4) blocked[i] = 1;
    else if (coverLow[i] > full * 0.4) low[i] = 1;
  }
  return { bg, sprites, blocked, water: new Uint8Array(cols * rows), cols, rows, handled, glows: glows.slice(), low };
}
