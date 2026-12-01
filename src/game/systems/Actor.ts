// Personagem animado (jogador ou NPC) com sombra, rótulo e movimentação.
//
// Organização:
//  - MOTION: todos os parâmetros ajustáveis (velocidades, aceleração, pulo, FPS…)
//  - Física: `drive()` (jogador) acelera/desacelera de forma independente do FPS;
//    `walk()` (NPCs, cutscenes) aplica a velocidade direto, como antes.
//  - Física vertical (pulo): z = altura do desenho; o corpo físico fica no chão,
//    então as colisões e hitboxes existentes não mudam.
//  - Estados visuais: IDLE, IDLE_VARIATION, WALK, RUN_START, RUN, RUN_STOP,
//    CROUCH_ENTER, CROUCH_IDLE, CROUCH_WALK, CROUCH_EXIT, JUMP_PREPARE,
//    JUMP_ASCEND, JUMP_APEX, JUMP_FALL, LAND.
//  - Quadros: só POSES da folha gerada (charFrames). Nada de scale/achatamento.
import Phaser from 'phaser';
import type { Dir, Look } from '../../data/types';
import { recolor } from '../gfx/recolor';
import {
  buildCharSheet, frameIndex, V_BLINK, V_CROUCH, V_INHALE, V_LIFT, V_NORMAL, VARIANTS, type Dir8,
} from '../gfx/charFrames';

/** Parâmetros ajustáveis do movimento (px de mundo, segundos). */
export const MOTION = {
  walkSpeed: 68, // 100% (referência)
  runSpeed: 150, // corrida (aprovada pelo time; ~220% da caminhada)
  crouchSpeed: 32, // ~47% da caminhada
  airControl: 0.9, // velocidade máxima no ar (90%)
  accelWalk: 0.08, // s até a velocidade de caminhada
  accelRun: 0.11, // s até a velocidade de corrida
  decelWalk: 0.07, // s para parar andando
  decelRun: 0.11, // s para parar correndo
  // pulo: força e gravidade CALCULADAS a partir da altura e da duração
  jumpHeightFrac: 0.38, // altura máxima = 38% da altura do personagem
  jumpDuration: 0.55, // s no ar
  jumpPrepare: 0.055, // s de antecipação (joelhos dobram)
  landRecover: 0.09, // s de aterrissagem
  jumpBuffer: 0.1, // s: apertar pular um pouco antes de tocar o chão ainda vale
  // animação
  walkStride: 7.5, // px por quadro de caminhada (≈9 fps na velocidade normal)
  runStride: 10.5, // px por quadro de corrida (≈14 fps)
  crouchFps: 7,
  crouchRate: 18, // níveis/s ao agachar (3 níveis ≈ 0,17 s)
  runStart: 0.12, // s de arrancada
  runStop: 0.12, // s de freada (cancelável)
  runLeanDeg: 4, // inclinação discreta de lado (provisória, ver LIMITAÇÕES)
  runBobPx: 1.5, // corpo sobe na suspensão da corrida (desloca, não deforma)
  breathCycle: 2.6, // s
  blinkMin: 3, blinkMax: 7, blinkTime: 0.12, // s
  idleVariationAfter: [7, 11] as [number, number], // s parado até olhar para o lado
  idleVariationTime: 1.4,
};

export const RUN_SPEED = MOTION.runSpeed;
export const WALK_SPEED = MOTION.walkSpeed;
export const CROUCH_SPEED = MOTION.crouchSpeed;

const WALK_COLS = [1, 2, 3, 0]; // contato A, passagem, contato B, passagem

export type ActorState =
  | 'IDLE' | 'IDLE_VARIATION' | 'WALK' | 'RUN_START' | 'RUN' | 'RUN_STOP'
  | 'CROUCH_ENTER' | 'CROUCH_IDLE' | 'CROUCH_WALK' | 'CROUCH_EXIT'
  | 'JUMP_PREPARE' | 'JUMP_ASCEND' | 'JUMP_APEX' | 'JUMP_FALL' | 'LAND';

export type MoveMode = 'walk' | 'run' | 'crouch';

export function lookKey(look: Look) {
  const s = JSON.stringify(look);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return 'char_' + (h >>> 0).toString(36);
}

/** Resolução dos personagens: cada pixel da arte vira CR×CR (bordas suavizadas, nítido no zoom). */
export const CR = 3;
const SHEET_COLS = 16;

/** Scale3x (AdvMAME3x) de um quadro: suaviza diagonais sem inventar cores. */
function scale3x(src: Uint32Array, w: number, h: number, dst: Uint32Array, dw: number, ox: number, oy: number) {
  const px = (x: number, y: number) => src[Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const A = px(x - 1, y - 1), B = px(x, y - 1), C = px(x + 1, y - 1), D = px(x - 1, y), E = px(x, y), F = px(x + 1, y), G = px(x - 1, y + 1), H = px(x, y + 1), I = px(x + 1, y + 1);
    const db = D === B && D !== H && B !== F, bf = B === F && B !== D && F !== H, dh = D === H && D !== B && H !== F, hf = H === F && D !== H && B !== F;
    const o = [
      db ? D : E, (db && E !== C) || (bf && E !== A) ? B : E, bf ? F : E,
      (db && E !== G) || (dh && E !== A) ? D : E, E, (bf && E !== I) || (hf && E !== C) ? F : E,
      dh ? D : E, (dh && E !== I) || (hf && E !== G) ? H : E, hf ? F : E,
    ];
    const bx = ox + x * 3, by = oy + y * 3;
    for (let k = 0; k < 9; k++) dst[(by + Math.floor(k / 3)) * dw + bx + (k % 3)] = o[k];
  }
}

/** Folha em alta resolução: Scale3x por quadro + luz de borda suave (volume). */
function hiResSheet(sheet: HTMLCanvasElement): HTMLCanvasElement {
  const n = VARIANTS * 32, rows = Math.ceil(n / SHEET_COLS);
  const fw = 32, fh = 48, W = SHEET_COLS * fw * CR, H = rows * fh * CR;
  const all = new Uint32Array(sheet.getContext('2d')!.getImageData(0, 0, sheet.width, sheet.height).data.buffer);
  const src = new Uint32Array(fw * fh);
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const octx = out.getContext('2d')!;
  const img = octx.createImageData(W, H);
  const dst = new Uint32Array(img.data.buffer);
  for (let i = 0; i < n; i++) {
    const x0 = (i % 4) * fw, y0 = Math.floor(i / 4) * fh;
    for (let y = 0; y < fh; y++) src.set(all.subarray((y0 + y) * sheet.width + x0, (y0 + y) * sheet.width + x0 + fw), y * fw);
    scale3x(src, fw, fh, dst, W, (i % SHEET_COLS) * fw * CR, Math.floor(i / SHEET_COLS) * fh * CR);
  }
  // luz de borda: pixels opacos com o vizinho de cima/esquerda transparente ficam um pouco mais claros
  const d = img.data;
  for (let y = 1; y < H; y++) for (let x = 1; x < W; x++) {
    const i = (y * W + x) * 4;
    if (d[i + 3] < 200) continue;
    if (d[i - W * 4 + 3] < 40 || d[i - 4 + 3] < 40) {
      d[i] = Math.min(255, d[i] * 1.14 + 8); d[i + 1] = Math.min(255, d[i + 1] * 1.14 + 8); d[i + 2] = Math.min(255, d[i + 2] * 1.12 + 6);
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

/** `hd`: protagonista em alta resolução (os demais usam a folha original, mais leve). */
export function ensureCharTexture(scene: Phaser.Scene, look: Look, hd = false) {
  const key = lookKey(look) + (hd ? '_hd' : '');
  if (!scene.textures.exists(key)) {
    if (hd) {
      const tex = scene.textures.addCanvas(key, hiResSheet(buildCharSheet(recolor(look))))!;
      for (let i = 0; i < VARIANTS * 32; i++) tex.add(i, 0, (i % SHEET_COLS) * 32 * CR, Math.floor(i / SHEET_COLS) * 48 * CR, 32 * CR, 48 * CR);
    } else {
      const tex = scene.textures.addCanvas(key, buildCharSheet(recolor(look)))!;
      for (let i = 0; i < VARIANTS * 32; i++) tex.add(i, 0, (i % 4) * 32, Math.floor(i / 4) * 48, 32, 48);
    }
  }
  return key;
}

/** Textura da nuvem de poeira (pixel art com volume: luz em cima, sombra embaixo). */
function ensurePuffTexture(scene: Phaser.Scene) {
  if (scene.textures.exists('dust_puff')) return;
  const S = 12;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d')!;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const dx = x + 0.5 - S / 2, dy = y + 0.5 - S / 2;
      const d = Math.hypot(dx, dy * 1.08);
      if (d > S / 2 - 0.3) continue;
      const lit = -(dx * 0.55 + dy * 0.85) / (S / 2);
      let v = 222;
      if (lit > 0.35) v = 255;
      else if (lit > -0.15) v = 238;
      else if (lit < -0.6) v = 196;
      const a = d > S / 2 - 1.3 ? 200 : 255;
      g.fillStyle = `rgba(${v},${v},${v},${a / 255})`;
      g.fillRect(x, y, 1, 1);
    }
  }
  scene.textures.addCanvas('dust_puff', c);
}

function lighten(c: number, k: number) {
  const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255;
  const m = (v: number) => Math.round(v + (255 - v) * k);
  return (m(r) << 16) | (m(g) << 8) | m(b);
}

type JumpPhase = 'ground' | 'crouch' | 'air' | 'land';

export class Actor {
  scene: Phaser.Scene;
  id: string;
  name: string;
  look: Look;
  key: string;
  /** resolução da folha do personagem (CR no protagonista, 1 nos demais) */
  cr = 1;
  sprite: Phaser.Physics.Arcade.Sprite;
  shadow: Phaser.GameObjects.Ellipse;
  label?: Phaser.GameObjects.Text;
  emote?: Phaser.GameObjects.Text;
  /** direção cardeal (usada pela lógica do jogo) */
  facing: Dir = 'down';
  /** direção visual com diagonais */
  dir8: Dir8 = 'down';
  moving = false;
  home: { x: number; y: number };
  wander = 0;
  nextWander = 0;
  target: { x: number; y: number; speed: number; resolve?: () => void } | null = null;
  baseScale: number;
  hidden = false;
  isPlayer: boolean;
  /** correndo / agachado (definidos pela cena) */
  running = false;
  crouching = false;
  /** cor do chão em (x, y) — a cena fornece; usada na poeira */
  groundColorAt?: (x: number, y: number) => number;
  /** modo de depuração (F8): mostra estado, velocidade, pulo… */
  debug = false;

  // ---- estado visual ----
  state: ActorState = 'IDLE';
  prevState: ActorState = 'IDLE';
  stateT = 0;
  private phase = 0; // posição contínua no ciclo de passos (preservada ao virar)
  private crouchLevel = 0; // 0 em pé … 3 agachado
  private lastStep = -1;
  private trailT = 0;
  private windT = 0;
  private wasRunning = false;
  private lean = 0;
  private lastTime = 0;
  private breathT = Math.random() * MOTION.breathCycle;
  private blinkAt = 0;
  private blinkUntil = 0;
  private idleT = 0;
  private idleVarAt = 0;
  private idleVarDir: Dir8 | null = null;
  // ---- física ----
  vel = new Phaser.Math.Vector2();
  private decelFrom = 0;
  /** velocidade real (px/s), medida pelo deslocamento — respeita colisões */
  realSpeed = 0;
  private instSpeed = 0;
  private lastPos = { x: 0, y: 0 };
  private debugText?: Phaser.GameObjects.Text;

  // ---- pulo ----
  jumpPhase: JumpPhase = 'ground';
  z = 0; // altura do desenho acima do chão (px de mundo)
  /** altura da superfície onde está de pé (topo de caixote, banco…) */
  ground = 0;
  /** altura da superfície sob os pés (para subir/descer de objetos baixos) */
  surfaceAt?: (x: number, y: number) => number;
  vz = 0;
  private phaseT = 0;
  private jumpBufferUntil = 0;
  private kneelUntil = 0;

  constructor(scene: Phaser.Scene, id: string, name: string, look: Look, x: number, y: number, isPlayer = false) {
    this.scene = scene;
    this.isPlayer = isPlayer;
    this.id = id;
    this.name = name;
    this.look = look;
    this.cr = isPlayer ? CR : 1;
    this.key = ensureCharTexture(scene, look, isPlayer);
    ensurePuffTexture(scene);
    this.baseScale = look.scale ?? 1;
    this.home = { x, y };
    this.shadow = scene.add.ellipse(x, y, 20 * this.baseScale, 7 * this.baseScale, 0x1e140a, 0.3);
    this.sprite = scene.physics.add.sprite(x, y, this.key, 0);
    this.sprite.setOrigin(0.5, 1); // âncora fixa no centro dos pés (nunca recentraliza por conteúdo)
    this.sprite.setScale(this.baseScale / this.cr);
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;
    body.setSize(14 * this.cr, 8 * this.cr);
    body.setOffset(9 * this.cr, 39 * this.cr);
    if (!isPlayer) {
      body.setImmovable(true);
      body.pushable = false;
    }
    this.sprite.setData('actor', this);
    this.lastPos = { x, y };
    this.scheduleBlink(0);
  }

  /** sombra suave extra (fases escuras, como a cidade com chuva) */
  private softShadow?: Phaser.GameObjects.Image;

  /** Sombra bem marcada: elipse escura + penumbra suave em volta dos pés. */
  setStrongShadow(on = true) {
    if (on) {
      this.shadow.setFillStyle(0x000000, 0.62).setSize(24 * this.baseScale, 9 * this.baseScale);
      if (!this.softShadow && this.scene.textures.exists('light')) {
        this.softShadow = this.scene.add.image(this.x, this.y, 'light').setTint(0x000000).setAlpha(0.55);
      }
    } else {
      this.shadow.setFillStyle(0x1e140a, 0.3).setSize(20 * this.baseScale, 7 * this.baseScale);
      this.softShadow?.destroy();
      this.softShadow = undefined;
    }
  }

  get x() { return this.sprite.x; }
  get y() { return this.sprite.y; }
  get airborne() { return this.jumpPhase !== 'ground'; }
  get crouched() { return this.crouchLevel > 1.5; }
  /** altura do personagem na tela (px de mundo) */
  private get height() { return 44 * this.baseScale; }

  // ---------------- efeitos (já existentes; nenhum efeito novo nesta etapa) ----------------

  private dustColor() {
    const c = this.groundColorAt ? this.groundColorAt(this.x, this.y) : 0xb8a27a;
    return lighten(c, 0.7);
  }

  private puff(x: number, y: number, color: number, dx: number, dy: number, size: number, life: number, front = false) {
    const s = this.baseScale * size;
    const p = this.scene.add.image(x, y, 'dust_puff').setTint(color).setScale(0.45 * s).setAlpha(0.95);
    p.setOrigin(0.5, 0.75).setDepth(front ? this.y + 1 : this.y - 1);
    this.scene.tweens.add({ targets: p, x: x + dx, y: y + dy, scale: (1.25 + Math.random() * 0.35) * s, duration: life, ease: 'Cubic.out' });
    this.scene.tweens.add({ targets: p, alpha: 0, duration: life, ease: 'Quad.in', onComplete: () => p.destroy() });
  }

  private windLine(strength = 1) {
    const v = this.vel.clone();
    if (v.length() < 1) return;
    v.normalize();
    const len = (8 + Math.random() * 10) * this.baseScale * strength;
    const h = (8 + Math.random() * 28) * this.baseScale;
    const sideOff = (Math.random() - 0.5) * 14 * this.baseScale;
    const x = this.x - v.x * 10 + -v.y * sideOff;
    const y = this.y - h - this.z + v.x * sideOff * 0.3;
    const line = this.scene.add.rectangle(x, y, len, 1, 0xffffff, 0.55).setDepth(this.y + 2);
    line.setRotation(Math.atan2(v.y, v.x));
    this.scene.tweens.add({ targets: line, x: x - v.x * 22, y: y - v.y * 22, scaleX: 0.2, alpha: 0, duration: 260 + Math.random() * 120, ease: 'Quad.out', onComplete: () => line.destroy() });
  }

  private airRing(size: number, alpha = 0.6) {
    const r = this.scene.add.ellipse(this.x, this.y - 1, 26 * this.baseScale, 9 * this.baseScale)
      .setStrokeStyle(1.5, 0xffffff, alpha).setDepth(this.y - 1).setScale(0.35);
    this.scene.tweens.add({ targets: r, scale: size, alpha: 0, duration: 380, ease: 'Cubic.out', onComplete: () => r.destroy() });
  }

  private stepDust() {
    if (this.hidden || this.realSpeed < 40) return;
    const c = this.dustColor();
    const v = this.vel.clone().normalize();
    const n = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < n; i++) {
      const side = (Math.random() - 0.5) * 8;
      this.puff(this.x - v.x * (4 + i * 2) + -v.y * side, this.y - Math.random() * 2, c,
        -v.x * (10 + Math.random() * 12) + (Math.random() - 0.5) * 6, -4 - Math.random() * 6 - v.y * 6,
        0.7 + Math.random() * 0.6, 420 + Math.random() * 260, i === 0 && v.y < 0);
    }
  }

  private burstDust(n: number, spread: number, size = 1) {
    if (this.hidden) return;
    const c = this.dustColor();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      this.puff(this.x + Math.cos(a) * 5, this.y - 1 + Math.sin(a) * 2, c,
        Math.cos(a) * spread * (0.7 + Math.random() * 0.5), Math.sin(a) * spread * 0.35 - 3 - Math.random() * 4,
        (0.8 + Math.random() * 0.6) * size, 460 + Math.random() * 260, Math.sin(a) > 0.3);
    }
  }

  // ---------------- ações ----------------

  /**
   * Pede um pulo. No chão (ou agachado): começa já. No ar ou aterrissando: fica
   * guardado por `jumpBuffer` e sai assim que tocar o chão. Sem pulo duplo.
   */
  jump(): boolean {
    if (this.hidden) return false;
    if (this.jumpPhase === 'ground') {
      this.jumpPhase = 'crouch';
      this.phaseT = 0;
      this.jumpBufferUntil = 0;
      return true;
    }
    this.jumpBufferUntil = this.lastTime / 1000 + MOTION.jumpBuffer;
    return false;
  }

  /** Ajoelha/agacha por um tempo (ex.: oração), usando a pose — sem achatar. */
  kneel(ms: number) {
    this.kneelUntil = this.lastTime + ms;
  }

  setLabel(show: boolean) {
    if (show && !this.label) {
      this.label = this.scene.add.text(0, 0, this.name, {
        fontFamily: '"Press Start 2P"', fontSize: '7px', color: '#fff6dc', stroke: '#2a1a10', strokeThickness: 3, resolution: 3,
      }).setOrigin(0.5, 1);
    }
    if (this.label) this.label.setVisible(show && !this.hidden);
  }

  setEmote(text: string | null, color = '#ffd34a') {
    if (!text) {
      this.emote?.setVisible(false);
      return;
    }
    if (!this.emote) {
      this.emote = this.scene.add.text(0, 0, text, {
        fontFamily: '"Press Start 2P"', fontSize: '10px', color, stroke: '#2a1a10', strokeThickness: 3, resolution: 3,
      }).setOrigin(0.5, 1);
      this.scene.tweens.add({ targets: this.emote, scale: 1.25, yoyo: true, repeat: -1, duration: 500 });
    }
    this.emote.setText(text).setColor(color).setVisible(!this.hidden);
  }

  face(d: Dir) {
    this.facing = d;
    this.dir8 = d;
    this.idleVarDir = null;
    this.applyFrame();
  }

  faceTo(x: number, y: number) {
    const dx = x - this.x, dy = y - this.y;
    if (Math.abs(dx) > Math.abs(dy)) this.face(dx > 0 ? 'right' : 'left');
    else this.face(dy > 0 ? 'down' : 'up');
  }

  /** escolhe a direção visual (8 direções) com histerese para não piscar */
  private pickDir(vx: number, vy: number): Dir8 {
    const a = Math.atan2(vy, vx);
    const sector = Math.round(a / (Math.PI / 4));
    const names: Record<string, Dir8> = {
      '0': 'right', '1': 'downright', '2': 'down', '3': 'downleft', '4': 'left', '-4': 'left',
      '-3': 'upleft', '-2': 'up', '-1': 'upright',
    };
    const cand = names[String(sector)];
    if (!this.moving || cand === this.dir8) return cand;
    const centers: Record<Dir8, number> = { right: 0, downright: 1, down: 2, downleft: 3, left: 4, upleft: -3, up: -2, upright: -1 };
    let cur = centers[this.dir8] * (Math.PI / 4);
    if (this.dir8 === 'left') cur = Math.PI;
    const diff = Math.abs(Phaser.Math.Angle.Wrap(a - cur));
    // inversão de sentido (> 90°): troca na hora; pequenas variações: histerese
    return diff > Math.PI / 2 || diff > Math.PI / 8 + 0.12 ? cand : this.dir8;
  }

  private setDirFromVel(vx: number, vy: number) {
    this.dir8 = this.pickDir(vx, vy);
    this.facing = Math.abs(vx) >= Math.abs(vy) ? (vx > 0 ? 'right' : 'left') : (vy > 0 ? 'down' : 'up');
  }

  /** Velocidade direta (NPCs, cutscenes, perseguições): sem aceleração. */
  walk(vx: number, vy: number) {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;
    if (!body || !this.sprite.active) return;
    this.vel.set(vx, vy);
    body.setVelocity(vx, vy);
    const m = Math.abs(vx) > 1 || Math.abs(vy) > 1;
    if (m) {
      this.setDirFromVel(vx, vy);
      this.moving = true;
    } else this.moving = false;
  }

  /**
   * Jogador: comando (ix, iy ∈ [-1,1], já normalizado na diagonal) + modo.
   * Acelera e desacelera em ~0,1 s, de forma independente do FPS.
   */
  drive(ix: number, iy: number, mode: MoveMode, dt: number) {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;
    if (!body || !this.sprite.active) return;
    const mag = Math.min(1, Math.hypot(ix, iy));
    const max = (mode === 'run' ? MOTION.runSpeed : this.crouched || mode === 'crouch' ? MOTION.crouchSpeed : MOTION.walkSpeed)
      * this.baseScale * (this.airborne ? MOTION.airControl : 1);
    const tx = mag > 0 ? (ix / mag) * max * mag : 0, ty = mag > 0 ? (iy / mag) * max * mag : 0;
    const speeding = mag > 0 && Math.hypot(tx, ty) >= this.vel.length() - 1;
    let ref: number, t: number;
    if (speeding) {
      // acelerar: chega em `max` em accelWalk/accelRun
      this.decelFrom = 0;
      ref = max;
      t = mode === 'run' ? MOTION.accelRun : MOTION.accelWalk;
    } else {
      // frear: taxa fixa calculada no início da freada (para em decelWalk/decelRun)
      if (!this.decelFrom) this.decelFrom = Math.max(1, this.vel.length());
      ref = this.decelFrom;
      t = this.decelFrom > MOTION.walkSpeed * this.baseScale * 1.2 ? MOTION.decelRun : MOTION.decelWalk;
    }
    const rate = ref / Math.max(0.02, t); // px/s²
    const dx = tx - this.vel.x, dy = ty - this.vel.y;
    const dl = Math.hypot(dx, dy), step = rate * dt;
    if (dl <= step || dl < 0.5) this.vel.set(tx, ty);
    else this.vel.set(this.vel.x + (dx / dl) * step, this.vel.y + (dy / dl) * step);
    body.setVelocity(this.vel.x, this.vel.y);
    if (mag > 0.05) {
      // orientação segue o comando (vira na hora, mesmo ainda freando)
      this.setDirFromVel(ix, iy);
      this.moving = true;
    } else {
      this.moving = this.vel.length() > 4;
    }
  }

  moveTo(x: number, y: number, speed = 60): Promise<void> {
    return new Promise((resolve) => {
      this.target = { x, y, speed, resolve };
    });
  }

  setVisible(v: boolean) {
    this.hidden = !v;
    this.sprite.setVisible(v);
    this.shadow.setVisible(v);
    (this.sprite.body as Phaser.Physics.Arcade.Body).enable = v;
    this.label?.setVisible(false);
    this.emote?.setVisible(v && this.emote.visible);
  }

  teleport(x: number, y: number) {
    this.sprite.setPosition(x, y);
    this.home = { x, y };
    this.lastPos = { x, y };
  }

  // ---------------- estados ----------------

  private scheduleBlink(now: number) {
    this.blinkAt = now + Phaser.Math.FloatBetween(MOTION.blinkMin, MOTION.blinkMax);
  }

  private setState(s: ActorState) {
    if (s === this.state) return;
    this.prevState = this.state;
    this.state = s;
    this.stateT = 0;
  }

  /** decide o estado visual a partir do estado físico */
  private updateState(dt: number) {
    this.stateT += dt;
    // andando: deslocamento real OU intenção de andar sem parede na frente (resposta no 1º quadro);
    // empurrando a parede = não "anda no lugar"
    const b = (this.sprite.body as Phaser.Physics.Arcade.Body).blocked;
    const v = this.vel;
    const pushing = (b.left && v.x < -1) || (b.right && v.x > 1) || (b.up && v.y < -1) || (b.down && v.y > 1);
    const walking = this.moving && (this.instSpeed > 3 || this.realSpeed > 6 || (v.length() > 3 && !pushing));
    const runningNow = this.running && walking;
    if (this.jumpPhase === 'crouch') return this.setState('JUMP_PREPARE');
    if (this.jumpPhase === 'air') {
      return this.setState(Math.abs(this.vz) < this.jumpV * 0.18 ? 'JUMP_APEX' : this.vz > 0 ? 'JUMP_ASCEND' : 'JUMP_FALL');
    }
    if (this.jumpPhase === 'land') return this.setState('LAND');
    const wantCrouch = this.crouching || this.lastTime < this.kneelUntil;
    if (wantCrouch || this.crouchLevel > 0.05) {
      if (wantCrouch && this.crouchLevel < 2.95) return this.setState('CROUCH_ENTER');
      if (!wantCrouch) return this.setState('CROUCH_EXIT');
      return this.setState(walking ? 'CROUCH_WALK' : 'CROUCH_IDLE');
    }
    if (runningNow) {
      if (this.state === 'RUN' || (this.state === 'RUN_START' && this.stateT >= MOTION.runStart)) return this.setState('RUN');
      if (this.state === 'RUN_START') return;
      return this.setState(this.state === 'RUN_STOP' ? 'RUN' : 'RUN_START'); // voltar a correr cancela a freada
    }
    if ((this.state === 'RUN' || this.state === 'RUN_START') && !runningNow) return this.setState('RUN_STOP');
    if (this.state === 'RUN_STOP' && this.stateT < MOTION.runStop && !walking) return;
    if (walking) return this.setState('WALK');
    if (this.state === 'IDLE_VARIATION' && this.stateT < MOTION.idleVariationTime) return;
    if (this.isPlayer && this.idleT > this.idleVarAt && this.idleVarAt > 0) {
      // olha discretamente para um lado (vizinho da direção atual) e volta
      const side: Partial<Record<Dir8, Dir8[]>> = {
        down: ['downleft', 'downright'], up: ['upleft', 'upright'], left: ['downleft', 'upleft'], right: ['downright', 'upright'],
      };
      const opts = side[this.dir8];
      if (opts) {
        this.idleVarDir = opts[Math.floor(Math.random() * opts.length)];
        this.idleVarAt = this.idleT + Phaser.Math.FloatBetween(...MOTION.idleVariationAfter) + MOTION.idleVariationTime;
        return this.setState('IDLE_VARIATION');
      }
    }
    this.idleVarDir = null;
    this.setState('IDLE');
  }

  // ---------------- quadros ----------------

  private crouchVariant(level: number) {
    const l = Math.round(level);
    return l <= 0 ? V_NORMAL : V_CROUCH[Math.min(3, l) - 1];
  }

  /** escolhe o quadro (pose) do estado atual — só troca quando muda de fato */
  private applyFrame() {
    if (!this.sprite?.active) return;
    let variant = V_NORMAL;
    let col = 0;
    let dir = this.dir8;
    const p = Math.floor(this.phase) % 4;
    switch (this.state) {
      case 'JUMP_PREPARE': variant = this.crouchVariant(1 + Math.min(1, this.phaseT / MOTION.jumpPrepare)); col = this.moving ? WALK_COLS[p] : 0; break;
      case 'JUMP_ASCEND': col = 1; break; // pernas em impulso
      case 'JUMP_APEX': col = 0; break; // transição curta no topo
      case 'JUMP_FALL': col = 3; break; // pés se preparando para o contato
      case 'LAND': variant = this.crouchVariant(this.phaseT < MOTION.landRecover * 0.5 ? 2 : 1); col = this.moving ? WALK_COLS[p] : 0; break;
      case 'CROUCH_ENTER': case 'CROUCH_EXIT': case 'CROUCH_IDLE':
        variant = this.crouchVariant(this.crouchLevel); break;
      case 'CROUCH_WALK': variant = p % 2 ? V_CROUCH[1] : V_CROUCH[2]; col = WALK_COLS[p]; break;
      case 'WALK': case 'RUN_START': case 'RUN':
        col = WALK_COLS[p];
        variant = p % 2 ? V_LIFT : V_NORMAL; // passagem: corpo 1px acima
        break;
      case 'RUN_STOP': col = 0; break; // pés plantados na freada
      default: {
        // IDLE / IDLE_VARIATION: respiração (pose de inspirar) + piscadas
        if (this.state === 'IDLE_VARIATION') dir = this.idleVarDir ?? this.dir8;
        const t = this.lastTime / 1000;
        const inhale = (this.breathT % MOTION.breathCycle) < MOTION.breathCycle * 0.42;
        variant = t < this.blinkUntil ? V_BLINK : inhale ? V_INHALE : V_NORMAL;
      }
    }
    const f = frameIndex(variant, dir, col);
    if (Number(this.sprite.frame.name) !== f) this.sprite.setFrame(f);
  }

  /** força/gravidade do pulo calculadas pela altura e duração desejadas */
  private get jumpV() { return (4 * this.height * MOTION.jumpHeightFrac) / MOTION.jumpDuration; }
  private get gravity() { return (8 * this.height * MOTION.jumpHeightFrac) / (MOTION.jumpDuration * MOTION.jumpDuration); }

  private stepJump(dt: number) {
    this.phaseT += dt;
    if (this.jumpPhase === 'crouch' && this.phaseT >= MOTION.jumpPrepare) {
      this.jumpPhase = 'air';
      this.phaseT = 0;
      this.vz = this.jumpV;
      this.crouchLevel = 0;
      this.burstDust(4, 14, 1.0);
      this.airRing(1.5, 0.55);
      for (let i = 0; i < 3; i++) this.windLine(0.8);
    } else if (this.jumpPhase === 'air') {
      // fórmula exata (não acumula erro): mesma altura e duração em qualquer FPS
      const t = this.phaseT, v0 = this.jumpV, g = this.gravity;
      this.vz = v0 - g * t;
      this.z = v0 * t - 0.5 * g * t * t;
      const surf = this.surfaceAt ? this.surfaceAt(this.x, this.y) : 0;
      // descendo sobre um objeto baixo: pousa em cima (com uma pequena folga para facilitar)
      if (this.vz < 0 && this.ground + this.z <= surf + (surf > this.ground ? 5 : 0) && t > 0) {
        this.ground = surf;
        this.z = 0;
        this.vz = 0;
        this.jumpPhase = 'land';
        this.phaseT = 0;
        this.burstDust(6, 20, 1.1);
        this.airRing(2, 0.7);
      }
    } else if (this.jumpPhase === 'land') {
      const buffered = this.lastTime / 1000 <= this.jumpBufferUntil;
      if (this.phaseT >= MOTION.landRecover || (buffered && this.phaseT >= MOTION.landRecover * 0.4)) {
        this.jumpPhase = 'ground';
        if (buffered) this.jump(); // pulo guardado sai na hora
      }
    }
  }

  update(time: number) {
    const dt = this.lastTime ? Math.min(0.05, (time - this.lastTime) / 1000) : 0;
    this.lastTime = time;
    // saiu da borda de um objeto: cai (começa no topo da parábola, sem impulso)
    if (this.surfaceAt && this.jumpPhase === 'ground' && this.ground > 0) {
      const surf = this.surfaceAt(this.x, this.y);
      if (surf < this.ground - 0.5) {
        const apexT = this.jumpV / this.gravity;
        this.ground -= this.jumpV * apexT - 0.5 * this.gravity * apexT * apexT;
        this.jumpPhase = 'air';
        this.phaseT = apexT;
      }
    }
    if (this.target) {
      const dx = this.target.x - this.x, dy = this.target.y - this.y;
      const d = Math.hypot(dx, dy);
      if (d < 3) {
        this.walk(0, 0);
        const res = this.target.resolve;
        this.target = null;
        res?.();
      } else {
        this.walk((dx / d) * this.target.speed, (dy / d) * this.target.speed);
      }
    } else if (this.wander > 0 && !this.hidden) {
      if (time > this.nextWander) {
        this.nextWander = time + 1500 + Math.random() * 2500;
        if (Math.random() < 0.55) {
          const a = Math.random() * Math.PI * 2;
          const rr = Math.random() * this.wander;
          this.target = { x: this.home.x + Math.cos(a) * rr, y: this.home.y + Math.sin(a) * rr, speed: 26 };
          setTimeout(() => { if (this.target && !this.target.resolve) { this.target = null; this.walk(0, 0); } }, 2200);
        }
      }
    }

    // velocidade REAL (com colisões): passos acompanham o deslocamento de verdade
    if (dt > 0) {
      this.instSpeed = Math.hypot(this.x - this.lastPos.x, this.y - this.lastPos.y) / dt / this.baseScale;
      this.realSpeed += (this.instSpeed - this.realSpeed) * Math.min(1, dt * 20);
    }
    this.lastPos = { x: this.x, y: this.y };

    // agachar/levantar: passa pelos 3 níveis de pose
    const wantCrouch = (this.crouching || time < this.kneelUntil) && !this.airborne ? 3 : 0;
    if (this.crouchLevel !== wantCrouch) {
      const step = MOTION.crouchRate * dt;
      this.crouchLevel = wantCrouch > this.crouchLevel ? Math.min(wantCrouch, this.crouchLevel + step) : Math.max(wantCrouch, this.crouchLevel - step);
    }

    this.stepJump(dt);
    this.updateState(dt);

    // repouso: respiração, piscadas e olhadas — qualquer ação cancela na hora
    const idle = this.state === 'IDLE' || this.state === 'IDLE_VARIATION' || this.state === 'CROUCH_IDLE';
    if (idle) {
      this.idleT += dt;
      this.breathT += dt;
      const t = time / 1000;
      if (t >= this.blinkAt) { this.blinkUntil = t + MOTION.blinkTime; this.scheduleBlink(t); }
      if (this.idleVarAt === 0) this.idleVarAt = Phaser.Math.FloatBetween(...MOTION.idleVariationAfter);
    } else {
      this.idleT = 0;
      this.idleVarAt = 0;
      this.blinkUntil = 0;
    }

    // ciclo de passos: avança pela distância percorrida (sem patinar)
    const running = this.state === 'RUN' || this.state === 'RUN_START';
    if ((this.state === 'WALK' || running || this.state === 'CROUCH_WALK') && dt > 0) {
      const stride = this.state === 'CROUCH_WALK' ? MOTION.crouchSpeed / MOTION.crouchFps : running ? MOTION.runStride : MOTION.walkStride;
      this.phase += (this.realSpeed * dt) / stride;
      const p = Math.floor(this.phase) % 4;
      if (p !== this.lastStep) {
        this.lastStep = p;
        if (running && p % 2 === 0) this.stepDust();
      }
    } else if (!this.moving) {
      this.lastStep = -1;
    }

    // efeitos de corrida já existentes
    if (running && !this.hidden) {
      if (!this.wasRunning) { this.airRing(1.3, 0.45); this.burstDust(5, 10, 0.9); }
      this.trailT += dt;
      if (this.trailT > 0.07) {
        this.trailT = 0;
        const v = this.vel.clone().normalize();
        this.puff(this.x - v.x * 6, this.y - 1, this.dustColor(), -v.x * 8, -3 - Math.random() * 3, 0.55 + Math.random() * 0.3, 360);
      }
      this.windT += dt;
      if (this.windT > 0.09) { this.windT = 0; this.windLine(); }
    }
    this.wasRunning = running;

    this.applyFrame();

    // escala SEMPRE fixa: nenhuma deformação do corpo
    const sc = this.baseScale / this.cr;
    if (!this.scene.tweens.isTweening(this.sprite) && (this.sprite.scaleX !== sc || this.sprite.scaleY !== sc)) this.sprite.setScale(sc);

    // altura do desenho: pulo + suspensão da corrida (desloca, não deforma)
    const bob = running ? MOTION.runBobPx * Math.abs(Math.sin(this.phase * Math.PI)) : 0;
    const lift = this.z + this.ground + bob;
    const hh = lift / (this.sprite.scaleY || 1);
    this.sprite.setDisplayOrigin(16 * this.cr, 48 * this.cr + hh);
    (this.sprite.body as Phaser.Physics.Arcade.Body).setOffset(9 * this.cr, 39 * this.cr + hh);

    // inclinação discreta só de lado ao correr (provisória até existir pose de corrida)
    const side = this.dir8 === 'right' ? 1 : this.dir8 === 'left' ? -1 : 0;
    const want = running ? side * MOTION.runLeanDeg : 0;
    this.lean += (want - this.lean) * Math.min(1, dt * 14);
    const ang = Math.abs(this.lean) < 0.3 ? 0 : this.lean;
    if (this.sprite.angle !== ang) this.sprite.setAngle(ang);

    // em cima de um objeto: desenha na frente dele
    this.sprite.setDepth(this.y + (this.ground > 1 ? 26 : 0));
    const hk = Phaser.Math.Clamp(1 - (this.z + bob) / 70, 0.45, 1);
    this.shadow
      .setPosition(this.x, this.y - 1 - Math.max(0, this.surfaceAt ? this.surfaceAt(this.x, this.y) : 0))
      .setDepth(this.y - 2 + (this.ground > 1 ? 26 : 0))
      .setScale(hk * (1 + 0.12 * (this.crouchLevel / 3)), hk)
      .setAlpha(hk);
    if (this.softShadow) {
      this.softShadow
        .setPosition(this.x, this.y - 1)
        .setDepth(this.y - 3)
        .setScale(((44 * this.baseScale) / 128) * hk, ((16 * this.baseScale) / 128) * hk)
        .setAlpha(0.55 * hk)
        .setVisible(!this.hidden);
    }
    const top = this.y - 50 * this.baseScale - this.z - this.ground + this.crouchLevel * 1.5 * this.baseScale;
    this.label?.setPosition(this.x, top).setDepth(9050);
    this.emote?.setPosition(this.x, top - (this.label?.visible ? 10 : 0)).setDepth(9051);
    this.updateDebug(top);
  }

  /** F8: estado, estado anterior, direção, quadro, velocidade, pulo e tempo no estado */
  private updateDebug(top: number) {
    if (!this.debug) { if (this.debugText) { this.debugText.destroy(); this.debugText = undefined; } return; }
    if (!this.debugText) {
      this.debugText = this.scene.add.text(0, 0, '', {
        fontFamily: 'monospace', fontSize: '7px', color: '#9fffb0', backgroundColor: '#000000aa', resolution: 3,
      }).setOrigin(0.5, 1).setDepth(9800);
    }
    this.debugText.setText([
      `${this.state} ← ${this.prevState}  ${this.stateT.toFixed(2)}s`,
      `dir ${this.dir8}  quadro ${this.sprite.frame.name}`,
      `vel ${this.vel.length().toFixed(0)} real ${this.realSpeed.toFixed(0)}`,
      `z ${this.z.toFixed(1)} vz ${this.vz.toFixed(0)} chão ${this.jumpPhase === 'ground' ? 'sim' : 'não'}`,
    ]).setPosition(this.x, top - 14);
  }

  destroy() {
    this.sprite.destroy();
    this.shadow.destroy();
    this.softShadow?.destroy();
    this.label?.destroy();
    this.emote?.destroy();
    this.debugText?.destroy();
  }
}
