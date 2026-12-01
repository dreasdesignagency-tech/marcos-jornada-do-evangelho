// Cena principal: mapa, colisões, câmera, NPCs, missões, desafios, cutscenes e iluminação.
import Phaser from 'phaser';
import type { ChapterDef, StepDef, NpcDef, SceneAction, Pt, Line, ChallengeDef, FxName, Look } from '../../data/types';
import { CHAPTERS, getChapter } from '../../data/chapters';
import { resolveLook, LOOKS } from '../../data/looks';
import { ITEMS } from '../../data/items';
import { store, type ComicPanel, type ComicPage } from '../../core/store';
import { bus, worldInfo, staminaInfo, touchInput } from '../../core/bus';
import { commit, giveItem, hasItem, unlockAchievement, completeChapter } from '../../core/progression';
import { hasFlag, setFlag, addFragment, CAVE } from '../../core/story';
import { goChapter } from '../../ui/screens/Title';
import { OBJ_GLOW, NEON_COLORS, drawDrone } from '../gfx/procgenReal';
import { music, sfx, bleat, waterAmbience } from '../../audio/audio';
import { Actor, type MoveMode } from '../systems/Actor';
import { input } from '../../core/input';
import type { Galileia3D, Proc3D } from '../gfx/galileia3d';
const LOW_H = 14; // altura (px do mundo) do topo dos objetos baixos em 3D; o pulo chega a ~16
import { spawnAmbient } from '../systems/ambient';
import { attachCoop } from '../systems/coop';
import { sendStep } from '../../net/net';
import { FIRE as ANIM_FIRE } from '../gfx/galileiaAnim';

// Estamina: ~15 s de corrida com a barra cheia
const STAMINA_DRAIN = 1 / 15; // por segundo correndo
const STAMINA_REGEN = 1 / 6; // por segundo descansando (cheia em ~6 s)
const STAMINA_DELAY = 0.7; // s sem correr antes de começar a recarregar
const STAMINA_RECOVER = 0.3; // ao esgotar, só volta a correr com 30%
const JUMP_COST = 0.06;

// Galileia em 3D: montada uma vez (Three.js) e reaproveitada nos capítulos 1 a 5.
let gal3d: Galileia3D | null = null;
let gal3dP: Promise<Galileia3D> | null = null;
// Capítulos 6 a 16 em 3D: guarda só o último mapa montado (memória do celular)
let proc3d: { n: number; g: Proc3D; built: BuiltMap } | null = null;
/** capítulos do mundo real montados em 3D (bunker) */
const REAL3D = [102, 103];
const G3_RS = 1.5, G3_W = 1536, G3_H = 1024;
const TOUCH = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
import { buildMap, clearAround, type BuiltMap } from '../maps/builder';
import { buildMapBorder, pickBorderTheme, type BorderInfo } from '../maps/border';
import {
  buildTileset, drawObject, drawPickup, drawScroll, tileIndex, waterIndex, TILE_ORDER, VARIANTS, SOLID_TILES, PAL, T,
} from '../gfx/procgen';

export const MS = 1.5; // escala do mundo (mapas e objetos)

interface Interactable {
  x: number; y: number; r: number; label: string;
  act: () => void | Promise<void>;
  enabled?: () => boolean;
  /** sem aura dourada (NPCs já têm ícones próprios) */
  noAura?: boolean;
}

interface ChallengeRT {
  step: StepDef;
  def: ChallengeDef;
  objs: Phaser.GameObjects.GameObject[];
  actors: Actor[];
  have: number;
  need: number;
  timeLeft?: number;
  data: any;
}

const CROWD_LOOKS = ['homem', 'homem2', 'homem3', 'mulher', 'mulher2', 'mulher3', 'idoso', 'idosa', 'crianca', 'crianca2', 'pescador', 'campones', 'viajante'];

export class WorldScene extends Phaser.Scene {
  def!: ChapterDef;
  cellW = 48; // tamanho da célula em px de mundo
  worldW = 0;
  worldH = 0;
  player!: Actor;
  npcs = new Map<string, Actor>();
  walls!: Phaser.Physics.Arcade.StaticGroup;
  layer?: Phaser.Tilemaps.TilemapLayer;
  waterTiles: { x: number; y: number; deep: boolean; edge: boolean }[] = [];
  waterFrame = 0;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  interactables: Interactable[] = [];
  nearest: Interactable | null = null;
  busy = false;
  marker!: Phaser.GameObjects.Image;
  ring!: Phaser.GameObjects.Ellipse;
  light?: Phaser.GameObjects.RenderTexture;
  lightAlpha = 0;
  lightColor = 0x0a1030;
  glows: { x: number; y: number; r: number; on?: () => boolean }[] = [];
  anim?: { step(dt: number): void; render(): void };
  loading3d = false;
  fall?: Phaser.GameObjects.TileSprite;
  placed: { cx: number; cy: number; o: string; img: Phaser.GameObjects.GameObject }[] = [];
  animTex?: Phaser.Textures.CanvasTexture;
  animAcc = 0;
  rain?: Phaser.GameObjects.Particles.ParticleEmitter;
  overlay!: Phaser.GameObjects.Rectangle;
  ch: ChallengeRT | null = null;
  startedStep = '';
  messageScroll?: Phaser.GameObjects.Image;
  scrollSprites = new Map<string, Phaser.GameObjects.Image>();
  forcedVisible = new Map<string, boolean>();
  lastHint = '';
  stepTimer = 0;
  saveTimer = 0;
  uiTimer = 0;
  carrying?: Phaser.GameObjects.Image;
  unsub: (() => void)[] = [];
  extras: Actor[] = [];
  /** objetos baixos (dá para subir pulando) */
  lowWalls!: Phaser.Physics.Arcade.StaticGroup;
  built?: BuiltMap;
  stamina = 1;
  exhausted = false;
  restT = 0;
  staminaTimer = 0;
  lastBlocked = 0;
  groundCtx?: CanvasRenderingContext2D;
  groundCache = new Map<string, number>();
  sheepList: Phaser.GameObjects.Image[] = [];
  border?: BorderInfo;
  /** copas de árvores (ficam transparentes quando alguém está atrás) */
  canopies: { img: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite; x: number; y: number; top: number; hw: number; a: number }[] = [];
  /** células de água (24 px) para o som de água */
  waterCells = new Set<string>();

  constructor() {
    super('world');
  }

  init(data: { chapter: number }) {
    this.def = getChapter(data.chapter);
    this.npcs = new Map();
    this.interactables = [];
    this.ch = null;
    this.startedStep = '';
    this.busy = false;
    this.glows = [];
    this.anim = undefined;
    this.fall = undefined;
    this.loading3d = false;
    this.animTex = undefined;
    this.placed = [];
    this.cavePortal = undefined;
    this.waterTiles = [];
    this.scrollSprites = new Map();
    this.forcedVisible = new Map();
    this.extras = [];
    this.messageScroll = undefined;
    this.carrying = undefined;
    this.groundCache = new Map();
    this.groundCtx = undefined;
    this.sheepList = [];
    this.waterCells = new Set();
    this.canopies = [];
    this.auras = new Map();
  }

  /** Aura dourada suave em tudo que dá para interagir (aparece só quando está disponível). */
  private auras = new Map<Interactable, { img: Phaser.GameObjects.Image; on: boolean }>();
  updateAuras(time: number) {
    const v = this.cameras.main.worldView;
    // interações que deixaram de existir (ex.: fim de um desafio) perdem a aura
    for (const [it, au] of this.auras) {
      if (!this.interactables.includes(it)) { au.img.destroy(); au.on = false; this.auras.delete(it); }
    }
    for (const it of this.interactables) {
      if (it.noAura) continue;
      const on = !this.busy && !store.ui.cutscene && (!it.enabled || it.enabled());
      let au = this.auras.get(it);
      if (!au) {
        if (!on) continue;
        const img = this.add.image(it.x, it.y - 6, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffcf4a).setScale(0.42).setAlpha(0);
        au = { img, on: false };
        this.auras.set(it, au);
        // ilumina levemente o ponto nos mapas escuros
        this.glows.push({ x: it.x, y: it.y - 6, r: 44, on: () => !!this.auras.get(it)?.on });
      }
      au.on = on;
      const vis = on && it.x > v.x - 60 && it.x < v.right + 60 && it.y > v.y - 60 && it.y < v.bottom + 60;
      if (!vis) { if (au.img.visible) au.img.setVisible(false); continue; }
      const pulse = 0.5 + 0.5 * Math.sin(time / 420 + it.x * 0.05);
      au.img.setVisible(true).setPosition(it.x, it.y - 6).setDepth(it.y + 2)
        .setAlpha(0.28 + 0.22 * pulse).setScale(0.38 + 0.06 * pulse);
    }
  }

  /** Quem está atrás de uma copa (jogador ou personagem visível) deixa a copa semitransparente. */
  fadeCanopies(dt: number) {
    if (!this.canopies.length) return;
    const who: { x: number; y: number }[] = [this.player];
    for (const a of this.npcs.values()) if (!a.hidden) who.push(a);
    const v = this.cameras.main.worldView;
    for (const c of this.canopies) {
      if (c.x < v.x - 80 || c.x > v.right + 80 || c.y < v.y - 20 || c.top > v.bottom + 20) continue;
      let behind = false;
      for (const p of who) {
        // atrás = os pés estão acima da base da árvore e o corpo cai dentro do desenho da copa
        if (p.y < c.y - 4 && p.y > c.top + 8 && Math.abs(p.x - c.x) < c.hw * 0.85) { behind = true; break; }
      }
      const want = behind ? 0.5 : 1;
      if (c.a !== want) {
        c.a += (want - c.a) * Math.min(1, dt * 10);
        if (Math.abs(c.a - want) < 0.02) c.a = want;
        c.img.setAlpha(c.a);
      }
    }
  }

  get prog() {
    return store.progress(this.def.n);
  }

  /** converte célula do capítulo em coordenadas do mundo */
  w(p: Pt): { x: number; y: number } {
    return { x: (p[0] + 0.5) * this.cellW, y: (p[1] + 0.5) * this.cellW };
  }

  preload() {}

  create() {
    if (this.def.map.kind === 'ref' && !gal3d) {
      // primeira vez: monta a Galileia em 3D e recomeça a cena quando estiver pronta
      this.loading3d = true;
      const n = this.def.n;
      const t = this.add.text(this.scale.width / 2, this.scale.height / 2, 'Montando a Galileia em 3D…', { fontFamily: '"Press Start 2P", monospace', fontSize: '12px', color: '#f2e4c0' }).setOrigin(0.5).setScrollFactor(0);
      this.tweens.add({ targets: t, alpha: 0.4, yoyo: true, repeat: -1, duration: 600 });
      gal3dP ??= import('../gfx/galileia3d').then((m) => m.buildGalileia3D());
      gal3dP.then((g) => {
        gal3d = g;
        if (this.sys.isActive() && this.def.n === n) this.scene.restart({ chapter: n });
      }).catch((e) => {
        console.error(e);
        gal3dP = null;
        t.setText('Não deu para montar o mapa 3D. Recarregue a página.');
      });
      return;
    }
    if (this.use3DProc && proc3d?.n !== this.def.n) {
      this.loading3d = true;
      const n = this.def.n;
      const t = this.add.text(this.scale.width / 2, this.scale.height / 2, 'Montando o cenário em 3D…', { fontFamily: '"Press Start 2P", monospace', fontSize: '12px', color: '#f2e4c0' }).setOrigin(0.5).setScrollFactor(0);
      this.tweens.add({ targets: t, alpha: 0.4, yoyo: true, repeat: -1, duration: 600 });
      const built = this.prepareBuilt();
      (REAL3D.includes(n) ? import('../gfx/real3d').then((m) => (n === 102 ? m.buildReal3D(built, n) : m.buildStreet3D(built, n))) : import('../gfx/galileia3d').then((m) => m.buildProc3D(built, n))).then((g) => {
        if (proc3d) {
          const old = `p3_${proc3d.n}`;
          if (this.textures.exists(old + '_bg')) this.textures.remove(old + '_bg');
          proc3d.g.sprites.forEach((_, i) => this.textures.exists(old + '_s' + i) && this.textures.remove(old + '_s' + i));
        }
        proc3d = { n, g, built };
        if (this.sys.isActive() && this.def.n === n) this.scene.restart({ chapter: n });
      }).catch((e) => {
        console.error(e);
        t.setText('Não deu para montar o cenário 3D. Recarregue a página.');
      });
      return;
    }
    this.loading3d = false;
    // figuras de personagem em alta resolução são grandes: cada mapa recria só as que usa
    for (const k of this.textures.getTextureKeys()) if (k.startsWith('char_')) this.textures.remove(k);
    this.makeTextures();
    this.walls = this.physics.add.staticGroup();
    this.lowWalls = this.physics.add.staticGroup();
    if (this.def.map.kind === 'ref') this.buildRef();
    else this.buildProc();

    // COLISÃO: a área explorável é o mapa; o jogador não sai dele (world bounds).
    this.physics.world.setBounds(0, 0, this.worldW, this.worldH);
    // VISUAL: margem decorativa em volta (floresta, penhasco, água ou muralha),
    // larga o bastante para a câmera centralizar o jogador mesmo na borda.
    const zNow = this.calcZoom();
    const margin = Math.max(this.scale.width, this.scale.height) / zNow / 2 + this.cellW * 4;
    this.border = buildMapBorder(this, pickBorderTheme(this.def), margin, MS);

    // jogador
    const s = store.save!;
    const sp = this.w(this.def.spawn);
    const look = this.def.story?.child ? { ...s.player.look, scale: 0.8 } : s.player.look;
    this.player = new Actor(this, 'marcos', s.player.name, look, sp.x, sp.y, true);
    (this.player.sprite.body as Phaser.Physics.Arcade.Body).setCollideWorldBounds(true);
    this.physics.add.collider(this.player.sprite, this.walls);
    // objetos baixos: bloqueiam no chão, mas dá para pular em cima
    const pl = this.player;
    this.physics.add.collider(this.player.sprite, this.lowWalls, undefined, (_a, z) => pl.ground + pl.z < ((z as Phaser.GameObjects.Zone).getData('h') ?? 20) - 1);
    pl.surfaceAt = (x, y) => {
      let h = 0;
      for (const z of this.lowWalls.getChildren() as Phaser.GameObjects.Zone[]) {
        if (Math.abs(x - z.x) < z.width / 2 + 2 && Math.abs(y - 3 - z.y) < z.height / 2 + 3) h = Math.max(h, z.getData('h') ?? 0);
      }
      return h;
    };
    if (this.layer) this.physics.add.collider(this.player.sprite, this.layer);
    // (a respiração em repouso agora é feita pelo próprio Actor, para todos os personagens)
    this.player.groundColorAt = (x, y) => this.groundColor(x, y);
    if (this.sheepList.length) this.physics.add.collider(this.player.sprite, this.sheepList);
    // som leve de água conforme a distância (riachos, lago)
    if (this.waterCells.size) {
      this.time.addEvent({ delay: 250, loop: true, callback: () => this.updateWaterSound() });
      this.events.once('shutdown', () => waterAmbience(0));
      this.events.once('destroy', () => waterAmbience(0));
    }
    this.stamina = 1;
    this.exhausted = false;
    Object.assign(staminaInfo, { value: 1, exhausted: false, running: false });
    bus.emit('stamina');

    this.spawnNpcs();
    spawnAmbient(this);
    if (this.def.map.ambience === 'cave') {
      // chama da lamparina na mão do jogador
      const flame = this.add.image(0, 0, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffa040).setScale(0.5).setDepth(9002);
      const follow = () => {
        const on = hasItem('lamparina_caverna');
        flame.setVisible(on).setPosition(this.player.x + (this.player.facing === 'left' ? -9 : 9), this.player.y - 26);
        if (on) flame.setAlpha(0.55 + Math.sin(this.time.now / 60) * 0.12);
      };
      this.events.on('update', follow);
      this.events.once('shutdown', () => this.events.off('update', follow));
    }
    attachCoop(this);
    this.restoreSceneState();
    this.spawnScrolls();
    this.spawnSide();
    this.setupZones();

    // câmera
    const cam = this.cameras.main;
    cam.setBounds(0, 0, this.worldW, this.worldH);
    this.followPlayer();
    cam.setRoundPixels(true);
    cam.setBackgroundColor(this.border?.bg ?? 0x1a120c);
    if (this.isCity) this.player.setStrongShadow(true);
    this.fitZoom();
    this.scale.on('resize', () => this.fitZoom());

    // marcador de objetivo
    // (o balanço da seta é calculado a cada quadro em volta do objetivo; um tween
    // de "y" aqui prendia a seta perto do topo do mapa, em cima de árvores e paredes)
    this.marker = this.add.image(0, 0, 'arrow').setDepth(9100).setScale(1.2).setVisible(false);
    this.ring = this.add.ellipse(0, 0, 60, 24).setStrokeStyle(2, 0xffe08a, 0.8).setDepth(-4000);
    this.tweens.add({ targets: this.ring, scale: 1.25, alpha: 0.3, yoyo: true, repeat: -1, duration: 800 });

    this.setupLighting();
    this.setupAmbient();
    this.setupInput();
    this.buildMinimap();

    music(this.def.music);
    store.setUi({ location: this.def.setting, counter: null, hotcold: null, interactHint: null });
    this.refreshVisibility();
    this.setupUseSteps();
    for (const st of this.def.steps) if (st.take && this.prog.steps.includes(st.id)) this.takeObject(st);
    if (this.allMainDone() && !this.def.story) this.spawnMessageScroll();
    if (this.def.n === 1 && hasFlag('rastro') && !hasFlag('letter-read')) this.spawnCavePortal();

    this.unsub.push(bus.on('interact', () => this.tryInteract()));
    this.unsub.push(bus.on('message-closed', () => this.afterMessage()));
    const cleanup = () => {
      this.unsub.forEach((u) => u());
      this.unsub = [];
    };
    this.events.once('shutdown', cleanup);
    this.events.once('destroy', cleanup);
    this.game.events.once('destroy', cleanup);

    // abertura do capítulo
    const p = this.prog;
    if (!p.steps.length && !p.zones.length) {
      this.busy = true;
      const st = this.def.story;
      store.setUi({ cinematic: st ? { title: this.def.title, sub: this.def.ref } : { title: `Capítulo ${this.def.n} — ${this.def.title}`, sub: `${this.def.ref} · ${this.def.setting}` } });
      const off = bus.on('cinematic-closed', async () => {
        off();
        // fases da história abrem como HQ vintage; o resto continua igual
        if (st && this.def.intro) {
          await this.delay(350); // deixa a cena aparecer antes da "foto"
          await this.comicIntro(this.def.intro);
        } else {
          await store.dialog([{ who: 'narrador', text: this.def.intro }]);
        }
        this.busy = false;
      });
    }
  }

  /** Fase da cidade com chuva (mundo real, ao ar livre). */
  get isCity() {
    return this.def.story?.world === 'real' && this.def.story?.rain !== false && this.def.map.ambience === 'neon';
  }

  /** Câmera segue o jogador (na cidade: mais rápida, para ele não se perder). */
  followPlayer() {
    const l = this.isCity ? 0.2 : 0.12;
    this.cameras.main.startFollow(this.player.sprite, true, l, l);
  }

  calcZoom() {
    const z = Phaser.Math.Clamp(Math.min(this.scale.height / 380, this.scale.width / 520), 1.1, 3);
    // cidade: câmera mais perto
    return this.isCity ? Phaser.Math.Clamp(z * 1.4, 1.6, 4) : z;
  }

  fitZoom() {
    const h = this.scale.height;
    const wdt = this.scale.width;
    const z = this.calcZoom();
    const cam = this.cameras.main;
    // todas as fases: personagem sempre no centro da tela, mesmo encostado nas
    // bordas do mapa (antes a câmera parava na borda e ele sumia atrás do HUD/minimapa)
    const padX = wdt / z / 2, padY = h / z / 2;
    cam.setBounds(-padX, -padY, this.worldW + padX * 2, this.worldH + padY * 2);
    cam.setZoom(z);
  }

  // ---------------- TEXTURAS ----------------
  makeTextures() {
    const add = (key: string, c: HTMLCanvasElement) => {
      if (!this.textures.exists(key)) this.textures.addCanvas(key, c);
    };
    if (!this.textures.exists('arrow')) {
      const g = this.make.graphics({}, false);
      g.fillStyle(0x2a1a10).fillTriangle(0, 0, 16, 0, 8, 12);
      g.fillStyle(0xffd34a).fillTriangle(3, 2, 13, 2, 8, 9);
      g.generateTexture('arrow', 16, 13);
      g.destroy();
    }
    if (!this.textures.exists('light')) {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d')!;
      const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.5, 'rgba(255,255,255,0.6)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, 128, 128);
      add('light', c);
    }
    if (!this.textures.exists('dot')) {
      const g = this.make.graphics({}, false);
      g.fillStyle(0xffffff).fillRect(0, 0, 2, 2);
      g.generateTexture('dot', 2, 2);
      g.clear();
      g.fillStyle(0xaad8ff).fillRect(0, 0, 1, 6);
      g.generateTexture('raindrop', 1, 6);
      g.clear();
      g.fillStyle(0xffffff).fillRect(0, 1, 7, 2).fillRect(2, 0, 3, 4).fillStyle(0xdddddd).fillRect(5, 2, 3, 1);
      g.generateTexture('dove', 8, 4);
      g.clear();
      g.fillStyle(0x2a2a2a).fillRect(0, 1, 2, 1).fillRect(3, 1, 2, 1).fillRect(2, 2, 1, 1);
      g.generateTexture('bird', 5, 3);
      g.clear();
      g.fillStyle(0x6aa83a).fillRect(0, 0, 3, 2);
      g.generateTexture('leaf', 3, 2);
      g.destroy();
    }
    add('scroll', drawScroll());
    if (!this.textures.exists('drone')) {
      const dc = drawDrone();
      const tex = this.textures.addCanvas('drone', dc)!;
      tex.add(0, 0, 0, 0, dc.width / 2, dc.height);
      tex.add(1, 0, dc.width / 2, 0, dc.width / 2, dc.height);
    }
    for (const k of ['peixe', 'corda', 'pao', 'cesto', 'ramo', 'manto', 'semente', 'especiaria', 'item']) add('pk_' + k, drawPickup(k));
    // canteiros do semeador
    if (!this.textures.exists('plot_boa')) {
      const soils: Record<string, (g: CanvasRenderingContext2D) => void> = {
        caminho: (g) => { g.fillStyle = '#d6aa68'; g.fillRect(0, 4, 32, 20); g.fillStyle = '#b8864a'; for (let i = 0; i < 12; i++) g.fillRect(Math.random() * 30, 6 + Math.random() * 16, 2, 1); g.fillStyle = '#2a2a2a'; g.fillRect(8, 8, 3, 2); g.fillRect(20, 14, 3, 2); },
        pedregoso: (g) => { g.fillStyle = '#8a6a40'; g.fillRect(0, 4, 32, 20); g.fillStyle = '#9a968e'; for (let i = 0; i < 9; i++) g.fillRect(2 + Math.random() * 26, 6 + Math.random() * 14, 4, 3); },
        espinhos: (g) => { g.fillStyle = '#6a4a2a'; g.fillRect(0, 4, 32, 20); g.fillStyle = '#3e5a1a'; for (let i = 0; i < 14; i++) g.fillRect(2 + Math.random() * 28, 4 + Math.random() * 16, 1, 6); g.fillStyle = '#8a7a2a'; for (let i = 0; i < 6; i++) g.fillRect(2 + Math.random() * 28, 6 + Math.random() * 12, 3, 1); },
        boa: (g) => { g.fillStyle = '#4a321c'; g.fillRect(0, 4, 32, 20); g.fillStyle = '#5e4226'; for (let y = 6; y < 24; y += 4) g.fillRect(1, y, 30, 1); },
        broto: (g) => { soils.boa(g); g.fillStyle = '#6ab83a'; for (let x = 4; x < 30; x += 6) { g.fillRect(x, 6, 2, 10); g.fillRect(x - 2, 6, 6, 3); } g.fillStyle = '#e8c860'; for (let x = 4; x < 30; x += 6) g.fillRect(x, 3, 2, 3); },
      };
      for (const [k, fn] of Object.entries(soils)) {
        const c = document.createElement('canvas');
        c.width = 32; c.height = 26;
        fn(c.getContext('2d')!);
        add('plot_' + k, c);
      }
    }
  }

  objTexture(o: string, v: number, w?: number, h?: number) {
    const key = `obj_${o}_${v % 3}_${w ?? 0}_${h ?? 0}`;
    let art: ReturnType<typeof drawObject> | null = null;
    if (!this.textures.exists(key)) {
      art = drawObject(o as any, v % 3, w, h);
      const tex = this.textures.addCanvas(key, art.canvas)!;
      if (art.frames) {
        const fw = art.canvas.width / art.frames;
        for (let i = 0; i < art.frames; i++) tex.add(i, 0, i * fw, 0, fw, art.canvas.height);
      }
      this.registry.set(key, { body: art.body, frames: art.frames });
    }
    return { key, meta: this.registry.get(key) as { body?: { w: number; h: number; oy?: number }; frames?: number } };
  }

  /** Coloca um objeto (pés em x,y) com colisão opcional. */
  placeObj(o: string, x: number, y: number, opts: { v?: number; w?: number; h?: number; solid?: boolean; flat?: boolean } = {}) {
    const { key, meta } = this.objTexture(o, opts.v ?? 0, opts.w, opts.h);
    const img = meta.frames ? this.add.sprite(x, y, key, 0) : this.add.image(x, y, key);
    img.setOrigin(0.5, 1).setScale(MS);
    img.setDepth(opts.flat ? -5000 + y : y);
    if (o === 'sheep') {
      // ovelhas pastam e andam devagar (colisão acompanha a ovelha)
      this.animateSheep(img as Phaser.GameObjects.Image, x, y);
    } else if (opts.solid !== false && meta.body) {
      const b = meta.body;
      const zw = b.w * MS, zh = b.h * MS;
      const z = this.add.zone(x, y - zh / 2 - (b.oy ?? 0) * MS, zw, zh);
      // altura de pé em cima (px do mundo; o pulo chega a ~16)
      const LOW: Record<string, number> = { crate: 14, jar: 12, basket: 8, bench: 10, cot: 10, rock: 10, cairn: 12, scrap: 10, table: 14, stone: 10, backpack: 6 };
      if (LOW[o]) { z.setData('h', LOW[o]); this.lowWalls.add(z); }
      else this.walls.add(z);
    }
    if (meta.frames && (o === 'fire' || o === 'barrelfire' || o === 'torch')) {
      const ak = `${o}_anim`;
      this.anims.exists(ak) ||
        this.anims.create({ key: ak, frames: [0, 1, 2].map((f) => ({ key, frame: f })), frameRate: 8, repeat: -1 });
      (img as Phaser.GameObjects.Sprite).play({ key: ak, startFrame: Math.floor(Math.random() * 3) });
      if (o === 'fire') this.glows.push({ x, y: y - 10, r: 150 });
    }
    const cg = OBJ_GLOW[o as keyof typeof OBJ_GLOW];
    if (cg) {
      const color = o === 'neon' ? NEON_COLORS[(opts.v ?? 0) % 3] : o === 'tarp' && (opts.v ?? 0) % 3 ? 0x2bf2ff : cg.color;
      const gy = y - img.displayHeight * (cg.fy ?? (o === 'screen' ? 0.7 : 0.6));
      this.colorGlow(x, gy, color, cg.r, o === 'neon' || o === 'screen' || o === 'billboard');
      // chão molhado: o neon se reflete em faixas verticais no piso
      if (this.def.map.ambience === 'neon' && this.def.story?.rain !== false) {
        const ref = this.add.image(x, y + cg.r * 0.35, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(color)
          .setScale((cg.r * 0.55) / 128, (cg.r * 2.1) / 128).setAlpha(0.26).setDepth(-3900);
        this.tweens.add({ targets: ref, alpha: 0.16, scaleX: ref.scaleX * 0.8, yoyo: true, repeat: -1, duration: 700 + Math.random() * 900, ease: 'Sine.inOut' });
      }
    }
    if (o === 'emblem') img.setDepth(-5000).setAlpha(0.8);
    if (['tree', 'olive', 'palm', 'fig', 'mustard'].includes(o)) {
      // vento nas árvores
      this.tweens.add({ targets: img, angle: { from: -0.8, to: 0.8 }, yoyo: true, repeat: -1, duration: 1800 + Math.random() * 1400, ease: 'Sine.inOut', delay: Math.random() * 1000 });
    }
    if (['tree', 'olive', 'palm', 'fig', 'mustard', 'deadtree'].includes(o)) {
      // copa: fica semitransparente quando alguém passa por trás dela
      this.canopies.push({ img, x, y, top: y - img.displayHeight, hw: img.displayWidth / 2, a: 1 });
    }
    return img;
  }

  /** Célula (24 px) está bloqueada por parede/água? Usado para as ovelhas não entrarem em nada. */
  blockedAt(x: number, y: number) {
    if (x < 8 || y < 8 || x > this.worldW - 8 || y > this.worldH - 8) return true;
    if (this.layer) return !!this.layer.getTileAtWorldXY(x, y)?.collides;
    // Galileia 3D: grade de colisão de 8 px do mapa (12 px no mundo)
    const g = gal3d;
    if (!g) return false;
    const cx = Math.floor(x / (8 * MS)), cy = Math.floor(y / (8 * MS));
    return !!g.blocked[cy * g.cols + cx];
  }

  /** Ovelha: pasta (abaixa a cabeça), anda devagar perto de casa e bale quando você está perto. */
  animateSheep(img: Phaser.GameObjects.Image, x: number, y: number) {
    this.physics.add.existing(img);
    const b = img.body as Phaser.Physics.Arcade.Body;
    b.setImmovable(true);
    b.moves = false;
    b.setSize(12, 4).setOffset(3, 9);
    this.sheepList.push(img);
    const home = { x, y };
    const R = this.cellW * 1.6; // não se afasta muito de onde nasceu
    const next = (ms: number) => this.time.delayedCall(ms, act);
    const act = () => {
      if (!img.active || !this.scene.isActive()) return;
      const pd = Phaser.Math.Distance.Between(img.x, img.y, this.player.x, this.player.y);
      // balido: mais provável e mais alto quando você está perto
      if (pd < this.cellW * 9 && Math.random() < (pd < this.cellW * 3 ? 0.45 : 0.2)) {
        bleat(Phaser.Math.Clamp(1 - pd / (this.cellW * 9), 0, 1));
        this.tweens.add({ targets: img, scaleY: MS * 1.06, duration: 120, yoyo: true });
      }
      const r = Math.random();
      if (r < 0.35) {
        // pastando: abaixa e levanta a cabeça algumas vezes
        this.tweens.add({ targets: img, scaleY: MS * 0.93, scaleX: MS * 1.03, duration: 280, yoyo: true, hold: 260, repeat: 2, onComplete: () => next(800 + Math.random() * 1600) });
        return;
      }
      if (r < 0.85) {
        // anda devagar até um ponto livre perto de casa
        for (let tries = 0; tries < 6; tries++) {
          const a = Math.random() * Math.PI * 2, d = 8 + Math.random() * 22;
          let tx = img.x + Math.cos(a) * d, ty = img.y + Math.sin(a) * d * 0.6;
          if (Phaser.Math.Distance.Between(tx, ty, home.x, home.y) > R) { tx = (tx + home.x) / 2; ty = (ty + home.y) / 2; }
          if (this.blockedAt(tx, ty) || Phaser.Math.Distance.Between(tx, ty, this.player.x, this.player.y) < this.cellW) continue;
          const dist = Phaser.Math.Distance.Between(img.x, img.y, tx, ty);
          img.setFlipX(tx < img.x); // a arte olha para a direita
          const waddle = this.tweens.add({ targets: img, angle: { from: -3, to: 3 }, duration: 260, yoyo: true, repeat: -1 });
          this.tweens.add({
            targets: img, x: tx, y: ty, duration: (dist / 9) * 1000, ease: 'Sine.inOut', // ~9 px/s: bem devagar
            onUpdate: () => img.setDepth(img.y),
            onComplete: () => { waddle.remove(); img.setAngle(0); next(1500 + Math.random() * 3500); },
          });
          return;
        }
      }
      next(1200 + Math.random() * 2500);
    };
    next(Math.random() * 3000);
  }

  /**
   * Interiores (abrigo, caverna): onde não há cômodo, fica só uma faixa de parede
   * em volta e, depois dela, uma névoa escura — em vez de parede até o fim da tela.
   */
  interiorFog(built: BuiltMap, base: string) {
    if (base !== 'cwall' && base !== 'cavewall') return;
    const { w, h, grid } = built;
    const WALL_KEEP = 2; // blocos de parede visíveis em volta dos cômodos
    // distância (em blocos) de cada célula de parede até o chão mais próximo (BFS)
    const dist = new Int16Array(w * h).fill(-1);
    const q: number[] = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (grid[y][x] !== base) { dist[y * w + x] = 0; q.push(y * w + x); }
    }
    for (let i = 0; i < q.length; i++) {
      const p = q[i], x = p % w, y = (p / w) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const n = ny * w + nx;
        if (dist[n] === -1) { dist[n] = dist[p] + 1; q.push(n); }
      }
    }
    const g = this.add.graphics().setDepth(-8980); // acima do chão/parede, abaixo de objetos e personagens
    const c = this.cellW;
    const FOG = 0x07060a;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const d = dist[y * w + x];
      if (d <= WALL_KEEP) continue;
      const a = d === WALL_KEEP + 1 ? 0.55 : d === WALL_KEEP + 2 ? 0.82 : 0.96;
      g.fillStyle(FOG, a).fillRect(x * c, y * c, c, c);
    }
    // névoa suave se movendo devagar sobre a parte escura
    this.add.particles(0, 0, 'light', {
      x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 9000, speedX: { min: -6, max: 6 }, speedY: { min: -3, max: 3 },
      scale: { start: 0.8, end: 1.6 }, alpha: { start: 0, end: 0.12, ease: 'Sine.inOut' }, tint: 0x1a1622, frequency: 600,
    }).setDepth(-8970);
  }

  /** Volume do som de água conforme a distância até a água mais próxima. */
  updateWaterSound() {
    if (!this.waterCells.size) return;
    const c = 24, R = 9;
    const cx = Math.floor(this.player.x / c), cy = Math.floor(this.player.y / c);
    let best = Infinity;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        if (this.waterCells.has(`${cx + dx},${cy + dy}`)) best = Math.min(best, Math.hypot(dx, dy));
      }
    }
    waterAmbience(best === Infinity ? 0 : Phaser.Math.Clamp(1 - (best - 1) / (R - 1), 0, 1));
  }

  /** Onomatopeia de quadrinho que salta na tela ("PEGO!", "!"). */
  comicBurst(text: string, x: number, y: number, color = '#ffe066') {
    const t = this.add.text(x, y, text, {
      fontFamily: '"Bangers", "Impact", sans-serif', fontSize: '30px', color, stroke: '#140a06', strokeThickness: 7, resolution: 3,
    }).setOrigin(0.5).setDepth(9600).setScale(0.2).setAngle(-8);
    this.tweens.add({ targets: t, scale: 1, angle: 4, duration: 220, ease: 'Back.out' });
    this.tweens.add({ targets: t, alpha: 0, y: y - 24, delay: 900, duration: 500, onComplete: () => t.destroy() });
  }

  /** Visor vermelho brilhante dos guardas armados. */
  addVisor(a: Actor) {
    const v = this.add.rectangle(a.x, a.y, 8, 2, 0xff2a3a).setDepth(9020);
    const g = this.add.image(a.x, a.y, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff2a3a).setScale(0.22).setAlpha(0.6).setDepth(9021);
    const upd = () => {
      if (!a.sprite.active) { v.destroy(); g.destroy(); this.events.off('update', upd); return; }
      const sc = a.baseScale;
      const hy = a.y - 38 * sc;
      const dx = a.facing === 'left' ? -3 : a.facing === 'right' ? 3 : 0;
      v.setPosition(a.x + dx, hy).setVisible(!a.hidden && a.facing !== 'up');
      g.setPosition(a.x + dx, hy).setVisible(v.visible);
    };
    this.events.on('update', upd);
    return [v, g];
  }

  /** Luz colorida (neon, fogo, telas): pinta o ambiente e abre a escuridão. */
  colorGlow(x: number, y: number, color: number, r: number, blink = false) {
    const g = this.add.image(x, y, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(color)
      .setScale((r * 2.4) / 128).setAlpha(0.55).setDepth(9005);
    if (blink) {
      // neon defeituoso: pisca de vez em quando
      this.time.addEvent({
        delay: 900 + Math.random() * 2600, loop: true,
        callback: () => { if (Math.random() < 0.35) this.tweens.add({ targets: g, alpha: 0.08, yoyo: true, duration: 70, repeat: 1 + Math.floor(Math.random() * 3) }); },
      });
    } else {
      this.tweens.add({ targets: g, alpha: 0.3, yoyo: true, repeat: -1, duration: 400 + Math.random() * 500, ease: 'Sine.inOut' });
    }
    this.glows.push({ x, y, r: r * 0.7 });
    return g;
  }

  // ---------------- MAPAS ----------------
  /**
   * Coloca um mapa renderizado em 3D: fundo, modelos com profundidade, colisão pela silhueta
   * (células de 8 px do mapa) e brilhos animados na água. Devolve os sprites (na ordem de g.sprites).
   */
  /** fogo vivo (chamas, fagulhas e fumaça) num ponto do mundo */
  burn(x: number, y: number) {
    this.add.particles(x, y, 'dot', {
      x: { min: -14, max: 14 }, y: { min: -4, max: 4 }, lifespan: { min: 380, max: 700 }, speedY: { min: -70, max: -36 }, speedX: { min: -10, max: 10 },
      scale: { start: 3.2, end: 0.4 }, alpha: { start: 0.95, end: 0 }, tint: [0xffe060, 0xff9a2a, 0xff5a1a], frequency: 24, blendMode: 'ADD',
    }).setDepth(y + 30);
    this.add.particles(x, y - 30, 'dot', {
      x: { min: -10, max: 10 }, lifespan: 2600, speedY: { min: -40, max: -22 }, speedX: { min: 4, max: 16 },
      scale: { start: 2.5, end: 7 }, alpha: { start: 0.35, end: 0 }, tint: 0x2a2228, frequency: 110,
    }).setDepth(9020);
    this.add.particles(x, y - 10, 'dot', {
      x: { min: -10, max: 10 }, lifespan: 1400, speedY: { min: -110, max: -50 }, speedX: { min: -30, max: 30 },
      scale: { start: 0.9, end: 0 }, alpha: { start: 1, end: 0 }, tint: 0xffc04a, frequency: 160, blendMode: 'ADD',
    }).setDepth(9021);
    const l = this.add.image(x, y - 10, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff7a2a).setAlpha(0.45).setScale(1.6).setDepth(9001);
    this.tweens.add({ targets: l, alpha: { from: 0.3, to: 0.55 }, scale: { from: 1.4, to: 1.8 }, yoyo: true, repeat: -1, duration: 120, ease: 'Stepped' });
  }

  place3D(g: { bg: HTMLCanvasElement; sprites: { canvas: HTMLCanvasElement; x: number; y: number; w: number; h: number; depth: number; kind: string }[]; blocked: Uint8Array; water: Uint8Array; cols: number; rows: number }, key: string, waterSound: boolean, bgDepth = -10000) {
    const sc = MS / G3_RS;
    const LIN = Phaser.Textures.FilterMode.LINEAR;
    if (!this.textures.exists(key + '_bg')) {
      this.textures.addCanvas(key + '_bg', g.bg)!.setFilter(LIN);
      g.sprites.forEach((sp, i) => this.textures.addCanvas(key + '_s' + i, sp.canvas)!.setFilter(LIN));
    }
    this.add.image(0, 0, key + '_bg').setOrigin(0).setScale(sc).setDepth(bgDepth);
    // modelos 3D: cada um com a sua profundidade (o jogador passa na frente ou atrás de verdade)
    const imgs = g.sprites.map((sp, i) => {
      const img = this.add.image((sp.x + sp.w / 2) * MS, (sp.y + sp.h) * MS, key + '_s' + i).setOrigin(0.5, 1).setScale(sc).setDepth(sp.depth * MS);
      if (sp.kind === 'tree' || sp.kind === 'palm')
        this.tweens.add({ targets: img, angle: { from: -0.5, to: 0.5 }, yoyo: true, repeat: -1, duration: 1800 + Math.random() * 1400, ease: 'Sine.inOut', delay: Math.random() * 1000 });
      if (sp.kind === 'horse') this.tweens.add({ targets: img, y: img.y - 1, yoyo: true, repeat: -1, duration: 1400 + Math.random() * 900, ease: 'Sine.inOut', delay: Math.random() * 800 });
      if (sp.kind === 'boat') {
        this.tweens.add({ targets: img, y: img.y + 3, yoyo: true, repeat: -1, duration: 1500 + Math.random() * 600, ease: 'Sine.inOut' });
        this.tweens.add({ targets: img, angle: { from: -1.2, to: 1.2 }, yoyo: true, repeat: -1, duration: 2300 + Math.random() * 600, ease: 'Sine.inOut' });
      }
      return img;
    });
    if (waterSound) for (let i = 0; i < g.water.length; i++) if (g.water[i]) this.waterCells.add(`${(i % g.cols) >> 1},${Math.floor(i / g.cols) >> 1}`);
    // colisão: silhueta dos modelos, unida em retângulos
    const cw = 8 * MS, { cols, rows, blocked } = g;
    const used = new Uint8Array(cols * rows);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        if (!blocked[y * cols + x] || used[y * cols + x]) continue;
        let w = 1;
        while (x + w < cols && blocked[y * cols + x + w] && !used[y * cols + x + w]) w++;
        let h = 1;
        grow: while (y + h < rows) {
          for (let i = 0; i < w; i++) if (!blocked[(y + h) * cols + x + i] || used[(y + h) * cols + x + i]) break grow;
          h++;
        }
        for (let yy = y; yy < y + h; yy++) for (let i = 0; i < w; i++) used[yy * cols + x + i] = 1;
        this.walls.add(this.add.zone((x + w / 2) * cw, (y + h / 2) * cw, w * cw, h * cw));
      }
    // objetos baixos (3D): zonas separadas com altura
    const low = (g as { low?: Uint8Array }).low;
    if (low) {
      const usedL = new Uint8Array(cols * rows);
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          if (!low[y * cols + x] || usedL[y * cols + x]) continue;
          let w = 1;
          while (x + w < cols && low[y * cols + x + w] && !usedL[y * cols + x + w]) w++;
          let h = 1;
          growL: while (y + h < rows) {
            for (let i = 0; i < w; i++) if (!low[(y + h) * cols + x + i] || usedL[(y + h) * cols + x + i]) break growL;
            h++;
          }
          for (let yy = y; yy < y + h; yy++) for (let i = 0; i < w; i++) usedL[yy * cols + x + i] = 1;
          const z = this.add.zone((x + w / 2) * cw, (y + h / 2) * cw, w * cw, h * cw);
          z.setData('h', LOW_H);
          this.lowWalls.add(z);
        }
    }
    // água viva: brilhos
    if (!this.textures.exists('g3_glint')) {
      const c = this.textures.createCanvas('g3_glint', 10, 2)!;
      const x = c.getContext();
      x.fillStyle = 'rgba(220,250,255,0.55)';
      x.fillRect(0, 0, 10, 2);
      x.fillStyle = '#ffffff';
      x.fillRect(3, 0, 4, 1);
      c.refresh();
      const f = this.textures.createCanvas('g3_fall', 32, 64)!;
      const fx = f.getContext();
      for (let i = 0; i < 32; i++) {
        fx.fillStyle = ['#8fe0f0', '#c8f4fa', '#ffffff', '#5cc0dc'][i % 4];
        const len = 10 + Math.random() * 40, y0 = Math.random() * 64;
        fx.fillRect(i, y0, 1, len);
        fx.fillRect(i, y0 - 64, 1, len);
      }
      f.refresh();
    }
    const wc: number[] = [];
    for (let i = 0; i < g.water.length; i++) if (g.water[i]) wc.push(i);
    if (wc.length) {
      const place = (o: Phaser.GameObjects.Image) => {
        const i = wc[Math.floor(Math.random() * wc.length)];
        o.setPosition(((i % cols) * 8 + Math.random() * 8) * MS, (Math.floor(i / cols) * 8 + Math.random() * 8) * MS);
      };
      const n = Math.min(TOUCH ? 40 : 70, Math.ceil(wc.length / 12));
      for (let k = 0; k < n; k++) {
        const o = this.add.image(0, 0, 'g3_glint').setDepth(-9500).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setScale(MS * (0.6 + Math.random() * 0.8), MS);
        place(o);
        this.tweens.add({ targets: o, alpha: { from: 0, to: 0.85 }, x: '+=' + 6 * MS, yoyo: true, repeat: -1, duration: 700 + Math.random() * 900, delay: Math.random() * 2500, onRepeat: () => place(o) });
      }
    }
    return imgs;
  }

  buildRef() {
    const g = gal3d!;
    this.cellW = 32 * MS;
    const sc = MS / G3_RS;
    this.worldW = G3_W * MS;
    this.worldH = G3_H * MS;
    this.place3D(g, 'g3', true);
    const fl = g.fall;
    this.fall = this.add.tileSprite(fl.x0 * MS, fl.y0 * MS, (fl.x1 - fl.x0) * MS, (fl.y1 - fl.y0) * MS, 'g3_fall').setOrigin(0).setDepth(-9800).setAlpha(0.92);
    for (let k = 0; k < 10; k++) {
      const o = this.add.image((fl.x0 + Math.random() * (fl.x1 - fl.x0)) * MS, (fl.y1 + Math.random() * 10) * MS, 'g3_glint').setDepth(-9500).setScale(MS).setAlpha(0);
      this.tweens.add({ targets: o, alpha: { from: 0.9, to: 0 }, y: '-=' + 10 * MS, repeat: -1, duration: 600 + Math.random() * 500, delay: Math.random() * 800 });
    }
    // fogueira do acampamento
    this.placeObj('fire', ANIM_FIRE.x * MS, (ANIM_FIRE.y + 10) * MS);
    // tochas nas portas, na sinagoga e no cais (luz quente e chamas animadas)
    for (const [x, y] of [[904, 652], [1215, 566], [1432, 566], [642, 802], [700, 856], [1062, 742], [1342, 742], [560, 300]]) this.placeObj('torch', x * MS, y * MS, { solid: false });
    // brasas subindo da fogueira
    this.add.particles(ANIM_FIRE.x * MS, (ANIM_FIRE.y + 4) * MS, 'dot', {
      x: { min: -12, max: 12 }, speedY: { min: -40, max: -18 }, speedX: { min: -8, max: 8 }, lifespan: 1600,
      alpha: { start: 1, end: 0 }, scale: { start: 1.2, end: 0.4 }, tint: [0xffb040, 0xff7020, 0xffe080], frequency: 140, blendMode: 'ADD',
    }).setDepth(ANIM_FIRE.y * MS + 40);
  }

  /** Capítulos bíblicos com mapa procedural ganham cenário em 3D. */
  get use3DProc() {
    return this.def.map.kind === 'proc' && ((!this.def.story && this.def.n >= 6 && this.def.n <= 16) || REAL3D.includes(this.def.n));
  }

  /** Monta a grade e os objetos do mapa procedural (determinístico). */
  prepareBuilt(): BuiltMap {
    const map = this.def.map as Extract<ChapterDef['map'], { kind: 'proc' }>;
    // mantém livres as posições importantes
    const keep: [number, number][] = [this.def.spawn, ...this.def.npcs.map((n) => n.at), ...this.def.scrolls.map((s) => s.at)];
    this.def.steps.forEach((s) => s.at && keep.push(s.at));
    this.def.side.forEach((s) => s.findAt && keep.push(s.findAt));
    this.def.steps.forEach((s) => {
      const c = s.challenge as any;
      if (!c) return;
      for (const k of ['at', 'targets']) if (Array.isArray(c[k])) c[k].forEach((p: Pt) => keep.push(p));
      if (c.source) keep.push(c.source);
      if (c.target) keep.push(c.target);
      if (c.plots) c.plots.forEach((p: any) => keep.push(p.at));
      if (c.path) c.path.forEach((p: Pt) => keep.push(p));
      if (c.start) keep.push(c.start);
      if (c.goal) keep.push(c.goal);
      if (c.guards) c.guards.forEach((g: any) => g.path.forEach((p: Pt) => keep.push(p)));
    });
    this.def.story?.props?.forEach((p) => keep.push(p.at));
    // objetos que o próprio passo usa (mochila, caixa…) não podem ser removidos
    const useAts = this.def.steps.filter((s) => s.kind === 'use' && s.at).map((s) => s.at!);
    const built = buildMap(map, keep);
    const near = (o: { x: number; y: number }, pts: Pt[]) => pts.some(([x, y]) => Math.abs(o.x - x) < 1.6 && Math.abs(o.y - y) < 1.6);
    const protectedObjs = built.objects.filter((o) => near(o, useAts) || near(o, (this.def.story?.props ?? []).map((p) => p.at)));
    clearAround(built, keep.filter((k) => !useAts.some((u) => u === k) && !(this.def.story?.props ?? []).some((p) => p.at === k)), 1.5);
    for (const o of protectedObjs) if (!built.objects.includes(o)) built.objects.push(o);
    return built;
  }

  buildProc() {
    const map = this.def.map as Extract<ChapterDef['map'], { kind: 'proc' }>;
    this.cellW = T * MS;
    const p3 = this.use3DProc && proc3d?.n === this.def.n ? proc3d : null;
    const built = p3 ? p3.built : this.prepareBuilt();
    this.built = built;
    if (!this.textures.exists('tileset')) this.textures.addCanvas('tileset', buildTileset());
    const data: number[][] = [];
    const r = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) >>> 0;
    for (let y = 0; y < built.h; y++) {
      const row: number[] = [];
      for (let x = 0; x < built.w; x++) {
        const t = built.grid[y][x];
        if (t === 'water' || t === 'deep') {
          const edge = y > 0 && built.grid[y - 1][x] !== 'water' && built.grid[y - 1][x] !== 'deep';
          this.waterTiles.push({ x, y, deep: t === 'deep', edge });
          this.waterCells.add(`${x},${y}`); // tile de 16 px × 1,5 = 24 px
          row.push(waterIndex(t === 'deep', 0, edge));
        } else row.push(tileIndex(t, r(x, y) % VARIANTS));
      }
      data.push(row);
    }
    const tm = this.make.tilemap({ data, tileWidth: T, tileHeight: T });
    const ts = tm.addTilesetImage('tileset', 'tileset', T, T, 0, 0)!;
    this.layer = tm.createLayer(0, ts, 0, 0)!;
    this.layer.setScale(MS).setDepth(-9000);
    if (!p3 || p3.g.hybrid) this.interiorFog(built, map.base);
    const solid: number[] = [];
    for (const name of SOLID_TILES) {
      if (name === 'water' || name === 'deep') continue;
      for (let v = 0; v < VARIANTS; v++) solid.push(tileIndex(name, v));
    }
    for (let i = TILE_ORDER.length * VARIANTS; i < TILE_ORDER.length * VARIANTS + 12; i++) solid.push(i);
    this.layer.setCollision(solid);
    this.worldW = built.w * T * MS;
    this.worldH = built.h * T * MS;
    // cenário 3D: o tilemap fica invisível (só colisão) e os objetos viram modelos
    const imgs3d = p3 ? this.place3D(p3.g, `p3_${this.def.n}`, false, p3.g.hybrid ? -8970 : -10000) : [];
    if (p3 && !p3.g.hybrid) this.layer.setVisible(false);
    // brilho das luzes do cenário 3D (neon pisca de leve)
    if (p3?.g.glows) for (const gl of p3.g.glows) {
      const img = this.add.image(gl.x * MS, gl.y * MS, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(gl.color).setAlpha(0.32).setDepth(9000).setScale((gl.r * MS) / 128);
      if (gl.fire) this.burn(gl.x * MS, (gl.y + 6) * MS);
      this.tweens.add({ targets: img, alpha: 0.2, yoyo: true, repeat: -1, duration: 900 + Math.random() * 1600, ease: 'Sine.inOut', delay: Math.random() * 1000 });
    }
    for (const [oi, o] of built.objects.entries()) {
      if (p3 && p3.g.handled.includes(oi)) {
        const si = p3.g.sprites.findIndex((sp) => (sp as { ref?: number }).ref === oi);
        if (si >= 0) this.placed.push({ cx: o.x, cy: o.y, o: o.o, img: imgs3d[si] });
        continue;
      }
      const x = (o.x + 0.5) * this.cellW, y = (o.y + 1) * this.cellW;
      const flat = ['flower', 'stairs', 'reeds', 'cables', 'hatch', 'backpack', 'emblem'].includes(o.o);
      const img = this.placeObj(o.o, x, y, { v: o.v, w: o.w, h: o.h, solid: o.solid, flat });
      this.placed.push({ cx: o.x, cy: o.y, o: o.o, img });
      if (o.o === 'cityview') img.setDepth(-4500);
      if (o.o === 'lamp') this.glows.push({ x, y: y - 20, r: 90 });
      if (o.o === 'stone') img.setData('stone', true).setName('tombstone');
    }
    // animação da água (só no tilemap 2D)
    if (!p3) this.time.addEvent({
      delay: 380, loop: true, callback: () => {
        this.waterFrame = (this.waterFrame + 1) % 3;
        for (const t of this.waterTiles) this.layer!.putTileAt(waterIndex(t.deep, this.waterFrame, t.edge), t.x, t.y);
      },
    });
  }

  buildMinimap() {
    const W = 192, H = Math.round((192 * this.worldH) / this.worldW);
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d')!;
    if (this.def.map.kind === 'ref') {
      g.drawImage(gal3d!.bg, 0, 0, W, H);
    } else if (this.built) {
      const col: Record<string, string> = {
        grass: PAL.grass[1], grass2: PAL.grass[2], dgrass: PAL.dgrass[1], darkgrass: PAL.darkgrass[1], sand: PAL.sand[0], dirt: PAL.dirt[0],
        stone: PAL.stone[0], marble: PAL.marble[0], rock: PAL.rock[0], water: PAL.water[0], deep: PAL.deep[0], field: '#8a6a3a', soil: '#7a5a34',
        cliff: PAL.rock[2], wall: PAL.adobe[2], flowers: '#7ab04a', mountain: '#b49a78', floor: '#9a7a5a', snow: '#f0f0f4',
        pavers: '#2e2440', asphalt: '#24202c', metal: '#3a3444', grate: '#16131c', concrete: '#46424e', rubble: '#2a2630', puddle: '#4a1a5a',
        cwall: '#0c0a10', plank: '#7a5230', cavefloor: '#3a3028', cavewall: '#0e0b09',
      };
      const sx = W / this.built.w, sy = H / this.built.h;
      for (let y = 0; y < this.built.h; y++)
        for (let x = 0; x < this.built.w; x++) {
          g.fillStyle = col[this.built.grid[y][x]] ?? '#888';
          g.fillRect(Math.floor(x * sx), Math.floor(y * sy), Math.ceil(sx), Math.ceil(sy));
        }
      for (const o of this.built.objects) {
        if (['house', 'temple', 'tower', 'gate'].includes(o.o)) {
          g.fillStyle = '#e2c08e';
          const ww = (o.w ?? 4) * sx, hh = (o.h ?? 3) * sy;
          g.fillRect((o.x + 0.5) * sx - ww / 2, (o.y + 1) * sy - hh, ww, hh);
        } else if (['tree', 'olive', 'palm', 'fig'].includes(o.o)) {
          g.fillStyle = '#2f6e22';
          g.fillRect(o.x * sx, o.y * sy, 2, 2);
        }
      }
    }
    worldInfo.minimap = c.toDataURL();
    worldInfo.w = this.worldW;
    worldInfo.h = this.worldH;
  }

  // ---------------- PERSONAGENS ----------------
  spawnNpcs() {
    for (const n of this.def.npcs) this.addNpc(n);
  }

  addNpc(n: NpcDef) {
    const p = this.w(n.at);
    const a = new Actor(this, n.id, n.name, resolveLook(n.look), p.x, p.y);
    a.face(n.face ?? 'down');
    a.wander = (n.wander ?? 0) * this.cellW;
    this.physics.add.collider(this.player.sprite, a.sprite);
    this.npcs.set(n.id, a);
    if (n.look === 'agente') this.addVisor(a);
    if (n.id === 'jesus') {
      // luz suave e respeitosa ao redor de Jesus
      const glow = this.add.image(p.x, p.y - 24, 'light').setScale(0.9).setAlpha(0.18).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfff0c0);
      this.events.on('update', () => glow.setPosition(a.x, a.y - 24).setDepth(a.y + 1).setVisible(!a.hidden));
      const lt = { x: p.x, y: p.y, r: 110, on: () => { if (a.hidden) return false; lt.x = a.x; lt.y = a.y - 20; return true; } };
      this.glows.push(lt);
    }
    if (n.lines?.length || this.def.steps.some((s) => s.npc === n.id) || this.def.side.some((s) => s.giver === n.id)) {
      this.interactables.push({
        x: 0, y: 0, r: 46, label: `Falar com ${n.name}`, noAura: true,
        enabled: () => !a.hidden,
        act: () => this.talkTo(n, a),
      });
      const it = this.interactables[this.interactables.length - 1];
      this.events.on('update', () => { it.x = a.x; it.y = a.y; });
    }
    return a;
  }

  /** Ao recarregar, reaplica posições/visibilidade definidas pelas cenas já concluídas. */
  restoreSceneState() {
    for (const st of this.def.steps) {
      if (!this.prog.steps.includes(st.id)) break;
      for (const a of st.scene ?? []) {
        if (a.t === 'show') {
          this.forcedVisible.set(a.id, true);
          if (a.at) { const p = this.w(a.at); this.npcs.get(a.id)?.teleport(p.x, p.y); }
        } else if (a.t === 'hide') this.forcedVisible.set(a.id, false);
        else if (a.t === 'move' && a.id !== 'marcos') { const p = this.w(a.to); this.npcs.get(a.id)?.teleport(p.x, p.y); }
      }
    }
  }

  isNpcVisible(n: NpcDef) {
    if (this.forcedVisible.has(n.id)) return this.forcedVisible.get(n.id)!;
    const steps = this.def.steps;
    const cur = this.currentStep();
    const curIdx = cur ? steps.indexOf(cur) : steps.length;
    if (n.showFrom) {
      const i = steps.findIndex((s) => s.id === n.showFrom);
      if (i > curIdx) return false;
    }
    if (n.hideAfter && this.prog.steps.includes(n.hideAfter)) return false;
    return true;
  }

  refreshVisibility() {
    for (const n of this.def.npcs) {
      const a = this.npcs.get(n.id);
      if (!a) continue;
      const v = this.isNpcVisible(n);
      if (v !== !a.hidden) a.setVisible(v);
    }
  }

  // ---------------- PERGAMINHOS / ZONAS / SECUNDÁRIAS ----------------
  spawnScrolls() {
    for (const s of this.def.scrolls) {
      if (this.prog.scrolls.includes(s.id)) continue;
      const p = this.w(s.at);
      const img = this.add.image(p.x, p.y, 'scroll').setScale(MS).setDepth(p.y);
      this.tweens.add({ targets: img, y: p.y - 5, yoyo: true, repeat: -1, duration: 900, ease: 'Sine.inOut' });
      const glow = this.add.image(p.x, p.y, 'light').setScale(0.45).setAlpha(0.35).setBlendMode(Phaser.BlendModes.ADD).setTint(0xffe08a).setDepth(p.y - 1);
      this.tweens.add({ targets: glow, alpha: 0.15, yoyo: true, repeat: -1, duration: 1100 });
      this.scrollSprites.set(s.id, img);
      this.glows.push({ x: p.x, y: p.y, r: 60, on: () => img.active });
      this.interactables.push({
        x: p.x, y: p.y, r: 40, label: 'Ler pergaminho',
        enabled: () => img.active,
        act: async () => {
          await this.pickupAnim(p.x, p.y, false);
          sfx('scroll');
          this.pose('write');
          img.destroy();
          glow.destroy();
          this.prog.scrolls.push(s.id);
          commit(this.def.n);
          store.toast(`Pergaminho registrado: ${s.ref}`, '📜');
          await store.dialog([
            { who: 'narrador', text: `Você encontrou um registro bíblico e o copiou no seu pergaminho.` },
            { who: 'narrador', text: s.text, ref: s.ref },
          ]);
          if (this.allMainDone()) this.spawnMessageScroll();
        },
      });
    }
  }

  spawnSide() {
    for (const q of this.def.side) {
      if (!q.findAt || this.prog.side.includes(q.id)) continue;
      const it = ITEMS[q.needs];
      const p = this.w(q.findAt);
      const img = this.add.image(p.x, p.y, 'pk_item').setScale(MS).setDepth(p.y);
      const txt = this.add.text(p.x, p.y - 4, it?.icon ?? '✦', { fontSize: '14px' }).setOrigin(0.5).setDepth(p.y + 1);
      this.tweens.add({ targets: [img, txt], y: '-=4', yoyo: true, repeat: -1, duration: 700 });
      this.interactables.push({
        x: p.x, y: p.y, r: 36, label: `Pegar ${it?.name ?? 'item'}`,
        enabled: () => img.active && !hasItem(q.needs),
        act: async () => {
          await this.pickupAnim(p.x, p.y, false);
          giveItem(q.needs);
          img.destroy();
          txt.destroy();
        },
      });
    }
  }

  setupZones() {
    worldInfo.zones = this.def.zones.map((z) => ({ ...this.w(z.at), name: z.name, found: this.prog.zones.includes(z.id) }));
  }

  checkZones() {
    let loc = this.def.setting;
    let best = Infinity;
    for (const z of this.def.zones) {
      const p = this.w(z.at);
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, p.x, p.y);
      const r = z.r * this.cellW;
      if (d < r * 1.6 && d < best) {
        best = d;
        loc = z.name;
      }
      if (d < r && !this.prog.zones.includes(z.id)) {
        this.prog.zones.push(z.id);
        const s = store.save!;
        if (!s.seenPlaces.includes(z.name)) s.seenPlaces.push(z.name);
        commit(this.def.n);
        store.toast(`Lugar descoberto: ${z.name}`, '🧭');
        sfx('chime');
        this.setupZones();
      }
    }
    if (store.ui.location !== loc) store.setUi({ location: loc });
  }

  // ---------------- MISSÕES ----------------
  currentStep(): StepDef | null {
    return this.def.steps.find((s) => !this.prog.steps.includes(s.id)) ?? null;
  }

  allMainDone() {
    return this.def.steps.every((s) => this.prog.steps.includes(s.id));
  }

  // ---- investigação por pistas (StepDef.clue): dica progressiva ----
  clueId: string | null = null;
  clueMs = 0;
  clueStage = 0;
  clueHidden(s: StepDef) {
    return !!s.clue && !(this.clueId === s.id && this.clueStage >= 2);
  }
  tickClue(dt: number) {
    const s = this.currentStep();
    if (!s?.clue) { this.clueId = null; return; }
    if (this.clueId !== s.id) { this.clueId = s.id; this.clueMs = 0; this.clueStage = 0; }
    const u = store.ui;
    if (this.busy || u.dialog || u.cutscene || u.panel || u.comic) return; // só conta enquanto o jogador explora
    this.clueMs += dt;
    const after = (s.clue.after ?? 60) * 1000;
    if (this.clueStage === 0 && this.clueMs > after / 2) {
      this.clueStage = 1;
      store.toast(`Dica: ${s.clue.tip ?? s.hint}`, '💡');
    } else if (this.clueStage === 1 && this.clueMs > after) {
      this.clueStage = 2;
      store.toast('O local foi marcado no mapa.', '⭐');
    }
  }

  objectivePos(): { x: number; y: number } | null {
    const s = this.currentStep();
    if (this.def.n === 1 && this.cavePortal && !hasFlag('letter-read')) return { x: this.cavePortal.x, y: this.cavePortal.y - 20 };
    if (this.ch?.def.type === 'stealth') return this.w(this.ch.def.goal);
    if (!s) {
      if (this.messageScroll && !this.prog.messageRead) return { x: this.messageScroll.x, y: this.messageScroll.y - 20 };
      return null;
    }
    if (this.clueHidden(s)) return null; // investigação: o jogador segue a pista

    if (this.ch) {
      const d = this.ch.def;
      if (d.type === 'deliver') {
        if (this.carrying) {
          const t = (this.ch.data.targets as { x: number; y: number; done: boolean }[]).find((t) => !t.done);
          if (t) return t;
        } else return this.w(d.source);
      }
      if (d.type === 'waypoints') return this.w(d.at[this.ch.have] ?? d.at[0]);
      if (d.type === 'crowd') return this.w(d.target);
      if (d.type === 'follow') { const a = this.npcs.get(d.npc); return a ? { x: a.x, y: a.y - 40 } : null; }
      if (d.type === 'hotcold') return null; // o jogador precisa escutar
      if (d.type === 'trial') {
        const id = d.npcs.find((n) => !this.ch!.data.done.has(n));
        const a = id ? this.npcs.get(id) : null;
        return a ? { x: a.x, y: a.y - 46 } : null;
      }
      if (d.type === 'collect' || d.type === 'plant' || d.type === 'lamps') return null;
    }
    if (s.npc) {
      const a = this.npcs.get(s.npc);
      if (a && !a.hidden) return { x: a.x, y: a.y - 46 * a.baseScale };
    }
    if (s.at) return this.w(s.at);
    return null;
  }

  /** `remote`: concluído por um colega da sala (não reenvia). */
  async completeStep(s: StepDef, remote = false) {
    if (this.prog.steps.includes(s.id)) return;
    this.prog.steps.push(s.id);
    commit(this.def.n);
    if (!remote) sendStep(this.def.n, s.id);
    sfx(this.def.solemn ? 'chime' : 'quest');
    if (!remote) store.toast(this.def.solemn ? `Registrado: ${s.title}` : `Missão concluída: ${s.title}`, this.def.solemn ? '🕊️' : '✅');
    this.pose('write');
    this.refreshVisibility();
    if (s.gives) giveItem(s.gives);
    if (s.take) this.takeObject(s);
    if (this.allMainDone()) {
      if (this.def.story) {
        await this.finishStory();
        return;
      }
      this.spawnMessageScroll();
      store.toast('A Mensagem do Capítulo está disponível', '📜');
      if (this.def.n === 1 && !hasFlag('rastro')) await this.unlockHiddenTrail();
    }
  }

  /** Remove do cenário o objeto recolhido num passo 'use' (ex.: a mochila). */
  takeObject(s: StepDef) {
    if (!s.at) return;
    const hit = this.placed.find((p) => p.img.active && Math.abs(p.cx - s.at![0]) < 1.6 && Math.abs(p.cy - s.at![1]) < 1.6);
    if (hit) this.tweens.add({ targets: hit.img, alpha: 0, y: '-=12', duration: 300, onComplete: () => hit.img.destroy() });
  }

  // ---------------- HISTÓRIA: O ÚLTIMO CHAMADO ----------------
  /** Passos 'use' e objetos examináveis do segmento. */
  setupUseSteps() {
    for (const st of this.def.steps) {
      if (st.kind !== 'use' || !st.at) continue;
      const p = this.w(st.at);
      this.interactables.push({
        x: p.x, y: p.y, r: 52, label: st.label ?? st.title,
        enabled: () => this.currentStep() === st && !this.busy,
        act: () => this.runStep(st),
      });
    }
    for (const pr of this.def.story?.props ?? []) {
      const p = this.w(pr.at);
      this.interactables.push({
        x: p.x, y: p.y, r: 48, label: pr.label,
        enabled: () => !pr.from || this.prog.steps.includes(pr.from) || this.currentStep()?.id === pr.from,
        act: async () => { this.busy = true; try { await store.dialog(pr.lines); } finally { this.busy = false; } },
      });
    }
  }

  /** Fim de um segmento de história: memória → abrigo → distrito → arena → conexão neural… */
  async finishStory() {
    const st = this.def.story!;
    completeChapter(this.def.n);
    this.busy = true;
    await this.delay(500);
    if (st.end.kind === 'next') {
      this.cameras.main.fadeOut(1400, 0, 0, 0);
      await this.delay(1500);
      goChapter(st.end.to);
    } else if (st.end.kind === 'neural') {
      store.setUi({ neural: true });
    } else if (st.end.kind === 'letter') {
      store.setUi({ letter: 'abigail-1' });
    }
  }

  /** Ao fim dos objetivos de Marcos 1 o pingente reage: missão oculta "O Rastro Esquecido". */
  async unlockHiddenTrail() {
    this.busy = true;
    try {
      await this.delay(900);
      this.cameras.main.shake(400, 0.004);
      sfx('error');
      await store.dialog([{ who: 'marcos', text: 'O pingente… está vibrando. Isso nunca aconteceu antes.' }]);
      await store.systemAlert([
        'ASSINATURA DESCONHECIDA DETECTADA.',
        'IDENTIFICADOR PESSOAL RECONHECIDO.',
        'MISSÃO OCULTA DESBLOQUEADA.',
        '◆ O RASTRO ESQUECIDO · Raridade: LENDÁRIA',
        'Coordenadas recebidas: caverna ao norte do deserto.',
      ], 'legend');
      setFlag('rastro');
      this.spawnCavePortal();
      store.toast('Missão oculta: O Rastro Esquecido', '◆');
    } finally {
      this.busy = false;
    }
  }

  cavePortal?: { x: number; y: number };
  spawnCavePortal() {
    if (this.cavePortal) return;
    const p = this.w([41, 4]);
    this.cavePortal = p;
    const g = this.add.image(p.x, p.y - 10, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0x7af6ff).setScale(1.1).setAlpha(0.5).setDepth(9006);
    this.tweens.add({ targets: g, scale: 1.5, alpha: 0.2, yoyo: true, repeat: -1, duration: 900 });
    this.add.particles(p.x, p.y - 20, 'dot', {
      x: { min: -26, max: 26 }, y: { min: -20, max: 20 }, lifespan: 900, speedY: { min: -30, max: -10 },
      alpha: { start: 0.9, end: 0 }, scale: { start: 2, end: 0 }, tint: [0x7af6ff, 0xffffff, 0xff6af0], frequency: 90, blendMode: 'ADD',
    }).setDepth(9007);
    this.glows.push({ x: p.x, y: p.y, r: 120 });
    this.interactables.push({ x: p.x, y: p.y, r: 60, label: 'Entrar na caverna', act: () => { sfx('open'); goChapter(CAVE); } });
  }

  /** Alvo para o pingente "sentir" (caverna em Marcos 1 / caixa dentro da caverna). */
  pendantTarget(): { x: number; y: number } | null {
    if (this.def.n === 1 && this.cavePortal && !hasFlag('letter-read')) return this.cavePortal;
    const t = this.def.story?.pendant;
    if (t && !this.allMainDone()) return this.w(t);
    return null;
  }

  async runStep(s: StepDef) {
    this.busy = true;
    try {
      if (s.kind === 'use' && s.at && (s.gives || s.take)) await this.pickupAnim(this.w(s.at).x, this.w(s.at).y);
      if (s.lines?.length) await store.dialog(s.lines);
      if (s.scene?.length) await this.playScene(s.scene);
      await this.completeStep(s);
    } finally {
      this.busy = false;
    }
  }

  updateQuest() {
    if (this.busy || store.blocking) return;
    const s = this.currentStep();
    if (!s) return;
    const near = (p: Pt, r = 1.4) => Phaser.Math.Distance.Between(this.player.x, this.player.y, this.w(p).x, this.w(p).y) < r * this.cellW;
    if (s.kind === 'reach' && s.at && near(s.at, s.r ?? 1.4)) {
      this.runStep(s);
    } else if (s.kind === 'scene') {
      if (!s.at || near(s.at, s.r ?? 1.6)) this.runStep(s);
    } else if (s.kind === 'challenge' && this.startedStep !== s.id && !s.npc) {
      if (!s.at || near(s.at, s.r ?? 1.6)) this.startChallenge(s);
    }
  }

  async talkTo(n: NpcDef, a: Actor) {
    if (this.busy) return;
    this.busy = true;
    a.faceTo(this.player.x, this.player.y);
    this.player.faceTo(a.x, a.y);
    const prevTarget = a.target;
    a.target = null;
    a.walk(0, 0);
    try {
      const p = this.prog;
      const s = this.currentStep();
      const first = !p.talked.includes(n.id);
      // 1) missão principal
      if (s && s.npc === n.id && s.kind === 'talk') {
        this.markTalked(n, first);
        if (s.lines?.length) await store.dialog(s.lines);
        if (s.scene?.length) await this.playScene(s.scene);
        await this.completeStep(s);
        this.giveNpcItem(n);
        return;
      }
      if (s && s.npc === n.id && s.kind === 'challenge' && this.startedStep !== s.id) {
        this.markTalked(n, first);
        if (s.lines?.length) await store.dialog(s.lines);
        this.giveNpcItem(n);
        this.busy = false;
        await this.startChallenge(s);
        return;
      }
      // 2) julgamento (perguntas no mundo)
      if (this.ch?.def.type === 'trial' && this.ch.def.npcs.includes(n.id) && !this.ch.data.done.has(n.id)) {
        this.markTalked(n, first);
        const ok = await store.dialog(n.lines ?? []);
        if (ok !== false) {
          this.ch.data.done.add(n.id);
          this.ch.have = this.ch.data.done.size;
          this.updateCounter();
          sfx('select');
          if (this.ch.have >= this.ch.need) await this.finishChallenge(true);
        }
        this.giveNpcItem(n);
        return;
      }
      // 2b) encontrar quem clama (hotcold)
      if (this.ch?.def.type === 'hotcold' && this.ch.def.npc === n.id) {
        this.markTalked(n, first);
        if (n.lines?.length) await store.dialog(n.lines);
        this.giveNpcItem(n);
        this.ch.have = 1;
        this.busy = false;
        await this.finishChallenge(true);
        return;
      }
      // 3) missão secundária
      const q = this.def.side.find((x) => x.giver === n.id && !p.side.includes(x.id));
      if (q) {
        this.markTalked(n, first);
        if (hasItem(q.needs)) {
          await store.dialog(q.thanks);
          p.side.push(q.id);
          commit(this.def.n);
          sfx('quest');
          store.toast(`Missão secundária concluída: ${q.title}`, '🤝');
          if (q.reward) giveItem(q.reward);
        } else {
          const it = ITEMS[q.needs];
          await store.dialog([
            ...q.ask,
            { who: 'narrador', text: `Item necessário: ${it?.icon ?? ''} ${it?.name ?? q.needs}${q.needsFrom ? ` (encontrado em ${q.needsFrom})` : q.findAt ? ' — procure por perto.' : ''}.` },
          ]);
        }
        this.giveNpcItem(n);
        return;
      }
      // 4) fala comum (com fala curta nas visitas seguintes, se houver)
      this.markTalked(n, first);
      const talk = !first && n.linesAgain?.length ? n.linesAgain : n.lines;
      let laugh: Phaser.Tweens.Tween | null = null;
      if (n.laughs) {
        a.setEmote('♪');
        laugh = this.tweens.add({ targets: a.sprite, angle: { from: -2, to: 2 }, yoyo: true, repeat: -1, duration: 220 });
      }
      try {
        if (talk?.length) await store.dialog(talk);
        else await store.dialog([{ who: n.id, text: '...' }]);
      } finally {
        if (laugh) { laugh.stop(); a.sprite.setAngle(0); a.setEmote(null); }
      }
      this.giveNpcItem(n);
    } finally {
      if (this.pendingUses === n) {
        this.pendingUses = null;
        try { await this.runUses(n); } catch { /* ignore */ }
      }
      this.busy = false;
      a.face(n.face ?? 'down');
      if (prevTarget && !prevTarget.resolve) a.target = null;
    }
  }

  markTalked(n: NpcDef, first: boolean) {
    if (!first) return;
    if (!n.lines?.length) return;
    this.prog.talked.push(n.id);
    const s = store.save!;
    if (!s.seenCharacters.includes(n.name)) s.seenCharacters.push(n.name);
    commit(this.def.n);
  }

  giveNpcItem(n: NpcDef) {
    if (n.gives && !hasItem(n.gives)) giveItem(n.gives);
    this.pendingUses = n;
  }

  pendingUses: NpcDef | null = null;

  /** Reações a itens trazidos de capítulos anteriores. */
  async runUses(n: NpcDef) {
    const s = store.save!;
    s.usedItems ??= [];
    for (const u of n.uses ?? []) {
      const key = `${this.def.n}:${n.id}:${u.item}`;
      if (!hasItem(u.item) || s.usedItems.includes(key)) continue;
      s.usedItems.push(key);
      store.persist();
      const it = ITEMS[u.item];
      store.toast(`Você usou: ${it?.name ?? u.item}`, it?.icon ?? '✦');
      sfx('item');
      await store.dialog([{ who: 'narrador', text: `Você mostra ${it ? `"${it.name}"` : 'um item'} da sua bolsa.` }, ...u.lines]);
    }
  }

  // ---------------- DESAFIOS ----------------
  async startChallenge(s: StepDef) {
    if (!s.challenge) return;
    this.startedStep = s.id;
    const d = s.challenge;
    const overlay = ['sequence', 'select', 'sort', 'balance', 'vigil'].includes(d.type);
    if (overlay) {
      this.busy = true;
      const ok = await store.minigame(d, !!(s.helpItem && hasItem(s.helpItem)));
      if (s.helpItem && hasItem(s.helpItem)) store.toast(`Seu item "${ITEMS[s.helpItem]?.name}" ajudou neste desafio!`, ITEMS[s.helpItem]?.icon);
      this.busy = false;
      if (ok) {
        if (s.scene?.length) {
          this.busy = true;
          await this.playScene(s.scene);
          this.busy = false;
        }
        await this.completeStep(s);
      } else {
        this.startedStep = '';
        // (no multiplayer, um colega pode ter concluído enquanto isso)
        if (!this.prog.steps.includes(s.id)) store.toast('Desafio interrompido — fale novamente para tentar de novo', '↺');
      }
      return;
    }
    const rt: ChallengeRT = { step: s, def: d, objs: [], actors: [], have: 0, need: 0, data: {} };
    this.ch = rt;
    sfx('open');
    switch (d.type) {
      case 'collect': {
        rt.need = d.at.length;
        if (s.helpItem && hasItem(s.helpItem)) {
          rt.need -= 1;
          store.toast(`Seu item "${ITEMS[s.helpItem]?.name}" ajudou neste desafio!`, ITEMS[s.helpItem]?.icon);
        }
        this.spawnCollect(rt);
        if (d.time) rt.timeLeft = d.time;
        break;
      }
      case 'deliver': {
        rt.need = d.targets.length;
        const src = this.w(d.source);
        const img = this.add.image(src.x, src.y, 'pk_' + d.icon).setScale(MS * 1.6).setDepth(src.y);
        this.tweens.add({ targets: img, y: '-=4', yoyo: true, repeat: -1, duration: 600 });
        rt.objs.push(img);
        rt.data.targets = d.targets.map((t, i) => {
          const p = this.w(t);
          const people: Actor[] = [];
          for (let k = 0; k < 3; k++) {
            const lk = LOOKS[CROWD_LOOKS[(i * 3 + k) % CROWD_LOOKS.length]];
            const a = new Actor(this, `grp${i}_${k}`, 'Grupo', lk, p.x + (k - 1) * 22, p.y + (k % 2) * 8);
            a.face('up');
            this.physics.add.collider(this.player.sprite, a.sprite);
            people.push(a);
            rt.actors.push(a);
          }
          return { x: p.x, y: p.y, done: false, people, name: d.targetNames?.[i] ?? `Grupo ${i + 1}` };
        });
        const it: Interactable = {
          x: src.x, y: src.y, r: 46, label: `Pegar ${d.label}`,
          enabled: () => this.ch === rt && !this.carrying,
          act: () => {
            this.carrying = this.add.image(this.player.x, this.player.y - 60, 'pk_' + d.icon).setScale(MS).setDepth(9060);
            sfx('item');
          },
        };
        this.interactables.push(it);
        rt.data.its = [it];
        for (const t of rt.data.targets) {
          const ti: Interactable = {
            x: t.x, y: t.y, r: 56, label: `Entregar a ${t.name}`,
            enabled: () => this.ch === rt && !!this.carrying && !t.done,
            act: () => {
              t.done = true;
              this.carrying?.destroy();
              this.carrying = undefined;
              rt.have++;
              sfx('quest');
              t.people.forEach((a: Actor) => a.setEmote('♥', '#ff8aa0'));
              this.updateCounter();
              if (rt.have >= rt.need) this.finishChallenge(true);
            },
          };
          this.interactables.push(ti);
          rt.data.its.push(ti);
        }
        break;
      }
      case 'crowd': {
        rt.need = 1;
        rt.timeLeft = d.time;
        const st = this.w(d.start);
        this.player.teleport(st.x, st.y);
        const [ax, ay, aw, ah] = d.area;
        for (let i = 0; i < d.people; i++) {
          const lk = LOOKS[CROWD_LOOKS[i % CROWD_LOOKS.length]];
          const p = this.w([ax + Math.random() * aw, ay + Math.random() * ah]);
          const a = new Actor(this, 'crowd' + i, 'Multidão', lk, p.x, p.y);
          const body = a.sprite.body as Phaser.Physics.Arcade.Body;
          body.setImmovable(false);
          body.pushable = true;
          body.setDrag(200, 200);
          this.physics.add.collider(this.player.sprite, a.sprite);
          this.physics.add.collider(a.sprite, this.walls);
          if (this.layer) this.physics.add.collider(a.sprite, this.layer);
          rt.actors.push(a);
        }
        rt.data.area = d.area;
        break;
      }
      case 'plant': {
        rt.need = d.plots.filter((p) => p.soil === 'boa').length;
        rt.data.plots = d.plots.map((pl) => {
          const p = this.w(pl.at);
          const img = this.add.image(p.x, p.y, 'plot_' + pl.soil).setScale(MS).setDepth(-5000 + p.y);
          rt.objs.push(img);
          const obj = { ...pl, img, planted: false };
          const it: Interactable = {
            x: p.x, y: p.y, r: 44, label: 'Semear aqui',
            enabled: () => this.ch === rt && !obj.planted,
            act: async () => {
              const explain: Record<string, Line[]> = {
                caminho: [{ who: 'narrador', text: 'A semente cai à beira do caminho e logo as aves vêm e a comem.' }, { who: 'narrador', text: 'Jesus explicou: são os que ouvem a palavra, mas logo vem Satanás e tira a palavra que foi semeada no coração.', ref: 'Marcos 4:15' }],
                pedregoso: [{ who: 'narrador', text: 'Aqui há pouca terra entre as pedras: a semente brota depressa, mas seca ao sol, pois não tem raiz.' }, { who: 'narrador', text: 'São os que recebem a palavra com alegria, mas não têm raiz em si mesmos e, vindo a angústia, logo se escandalizam.', ref: 'Marcos 4:16-17' }],
                espinhos: [{ who: 'narrador', text: 'Os espinhos crescem e sufocam a planta, que não dá fruto.' }, { who: 'narrador', text: 'São os que ouvem a palavra, mas os cuidados deste mundo e a sedução das riquezas sufocam a palavra.', ref: 'Marcos 4:18-19' }],
              };
              if (pl.soil === 'boa') {
                obj.planted = true;
                img.setTexture('plot_broto');
                this.tweens.add({ targets: img, scaleY: { from: MS * 0.6, to: MS }, duration: 600, ease: 'Back.out' });
                sfx('item');
                rt.have++;
                this.updateCounter();
                if (rt.have >= rt.need) {
                  await store.dialog([{ who: 'narrador', text: 'Boa terra! Jesus disse que estes são os que ouvem a palavra, a recebem e dão fruto, a trinta, a sessenta e a cem por um.', ref: 'Marcos 4:20' }]);
                  this.finishChallenge(true);
                }
              } else {
                sfx('error');
                this.busy = true;
                await store.dialog(explain[pl.soil]);
                this.busy = false;
              }
            },
          };
          this.interactables.push(it);
          return obj;
        });
        break;
      }
      case 'lamps': {
        rt.need = d.duration;
        rt.timeLeft = d.duration;
        rt.data.help = !!(s.helpItem && hasItem(s.helpItem));
        if (rt.data.help) store.toast(`Seu item "${ITEMS[s.helpItem!]?.name}" mantém as chamas por mais tempo!`, ITEMS[s.helpItem!]?.icon);
        rt.data.lamps = d.at.map((pt) => {
          const p = this.w(pt);
          const { key } = this.objTexture('lamp', 0);
          const spr = this.add.sprite(p.x, p.y, key, 0).setOrigin(0.5, 1).setScale(MS * 1.3).setDepth(p.y);
          rt.objs.push(spr);
          const lamp = { spr, fuel: 6 + Math.random() * 6, x: p.x, y: p.y };
          this.glows.push({ x: p.x, y: p.y - 24, r: 110, on: () => this.ch === rt && lamp.fuel > 0 });
          const it: Interactable = {
            x: p.x, y: p.y, r: 40, label: 'Reabastecer a lâmpada',
            enabled: () => this.ch === rt && lamp.fuel < 5,
            act: () => { lamp.fuel = 9 + Math.random() * 5; spr.setFrame(0); sfx('chime'); },
          };
          this.interactables.push(it);
          return lamp;
        });
        break;
      }
      case 'hotcold': {
        rt.need = 1;
        // multidão ao redor
        const tp = this.w(d.target);
        for (let i = 0; i < 10; i++) {
          const lk = LOOKS[CROWD_LOOKS[(i + 3) % CROWD_LOOKS.length]];
          const a = new Actor(this, 'hc' + i, 'Viajante', lk, tp.x + (Math.random() - 0.5) * 360, tp.y + (Math.random() - 0.5) * 220);
          a.wander = 40;
          this.physics.add.collider(this.player.sprite, a.sprite);
          rt.actors.push(a);
        }
        rt.data.next = 0;
        break;
      }
      case 'waypoints': {
        rt.need = d.at.length;
        rt.timeLeft = d.time;
        rt.data.cairns = d.at.map((pt) => {
          const p = this.w(pt);
          const { key } = this.objTexture('cairn', 0);
          const spr = this.add.sprite(p.x, p.y, key, 0).setOrigin(0.5, 1).setScale(MS * 1.2).setDepth(p.y);
          rt.objs.push(spr);
          return { spr, p };
        });
        break;
      }
      case 'follow': {
        rt.need = d.path.length;
        rt.data.i = 0;
        rt.data.warned = false;
        break;
      }
      case 'trial': {
        rt.need = d.npcs.length;
        rt.data.done = new Set<string>();
        break;
      }
      case 'stealth': {
        rt.need = 1;
        rt.data.caught = 0;
        rt.data.grace = 0;
        rt.data.alert = 0; // segundos de alerta (guardas perseguindo)
        rt.data.lastSeen = null as null | { x: number; y: number };
        rt.data.beepT = 0;
        rt.data.warned = false;
        rt.data.cones = this.add.graphics().setDepth(-3500);
        rt.objs.push(rt.data.cones);
        rt.data.guards = d.guards.map((gd, i) => {
          const pts = gd.path.map((pt) => this.w(pt));
          const speed = (gd.speed ?? (gd.kind === 'drone' ? 1.6 : 1.1)) * this.cellW;
          let spr: Phaser.GameObjects.Sprite | null = null;
          let actor: Actor | null = null;
          let shadowE: Phaser.GameObjects.Ellipse | null = null;
          if (gd.kind === 'drone') {
            spr = this.add.sprite(pts[0].x, pts[0].y - 60, 'drone', 0).setScale(MS).setDepth(9300);
            shadowE = this.add.ellipse(pts[0].x, pts[0].y, 24, 9, 0x000000, 0.35).setDepth(-3400);
            rt.objs.push(spr, shadowE);
          } else {
            actor = new Actor(this, 'guarda' + i, 'Agente do Sistema', LOOKS.agente ?? LOOKS.soldado, pts[0].x, pts[0].y);
            rt.actors.push(actor);
            rt.objs.push(...this.addVisor(actor));
          }
          return { kind: gd.kind, pts, i: 1, dir: 1, speed, x: pts[0].x, y: pts[0].y, ang: 0, spr, actor, shadowE, t: Math.random() * 6 };
        });
        sfx('error');
        break;
      }
    }
    this.updateCounter();
  }

  spawnCollect(rt: ChallengeRT) {
    const d = rt.def as Extract<ChallengeDef, { type: 'collect' }>;
    rt.objs.forEach((o) => o.destroy());
    rt.objs = [];
    rt.have = 0;
    rt.data.items = d.at.map((pt) => {
      const p = this.w(pt);
      const img = this.add.image(p.x, p.y, 'pk_' + d.icon).setScale(MS * 1.3).setDepth(p.y);
      const glow = this.add.image(p.x, p.y, 'light').setScale(0.3).setAlpha(0.4).setBlendMode(Phaser.BlendModes.ADD).setTint(0xffe08a).setDepth(p.y - 1);
      this.tweens.add({ targets: img, y: p.y - 4, yoyo: true, repeat: -1, duration: 500 + Math.random() * 300 });
      rt.objs.push(img, glow);
      return { img, glow, x: p.x, y: p.y, taken: false };
    });
  }

  updateCounter() {
    const rt = this.ch;
    if (!rt) return store.setUi({ counter: null });
    const d = rt.def;
    const label =
      d.type === 'collect' ? d.label : d.type === 'deliver' ? `Entregar ${d.label}` : d.type === 'crowd' ? 'Atravesse a multidão' :
      d.type === 'plant' ? 'Sementes na boa terra' : d.type === 'lamps' ? 'Mantenha as lâmpadas acesas' : d.type === 'hotcold' ? 'Escute e encontre quem clama' : d.type === 'stealth' ? d.label :
      d.type === 'waypoints' ? d.label : d.type === 'follow' ? 'Acompanhe de perto' : d.type === 'trial' ? 'Perguntas respondidas' : '';
    const have = d.type === 'lamps' ? Math.round(d.duration - (rt.timeLeft ?? 0)) : d.type === 'follow' ? rt.data.i : rt.have;
    store.setUi({ counter: { label, have, need: rt.need, time: rt.timeLeft !== undefined && d.type !== 'lamps' ? Math.ceil(rt.timeLeft) : d.type === 'lamps' ? Math.ceil(rt.timeLeft ?? 0) : undefined } });
  }

  /** Multiplayer: um colega concluiu o passo que estava em andamento aqui — encerra o desafio sem repetir. */
  abortChallengeFor(stepId: string) {
    const mg = store.ui.minigame as { resolve?: (ok: boolean) => void } | null;
    if (mg && this.startedStep === stepId) {
      store.setUi({ minigame: null });
      mg.resolve?.(false);
    }
    const rt = this.ch;
    if (!rt || rt.step.id !== stepId) return;
    this.ch = null;
    rt.objs.forEach((o) => o.destroy());
    rt.actors.forEach((a) => a.destroy());
    this.carrying?.destroy();
    this.carrying = undefined;
    this.interactables = this.interactables.filter((i) => !(rt.data.its ?? []).includes(i));
    store.setUi({ counter: null, hotcold: null });
    this.startedStep = '';
  }

  async finishChallenge(ok: boolean) {
    const rt = this.ch;
    if (!rt) return;
    this.ch = null;
    rt.objs.forEach((o) => o.destroy());
    rt.actors.forEach((a) => a.destroy());
    this.carrying?.destroy();
    this.carrying = undefined;
    this.interactables = this.interactables.filter((i) => !(rt.data.its ?? []).includes(i));
    store.setUi({ counter: null, hotcold: null });
    if (ok) {
      store.toast('Desafio concluído!', '🏆');
      this.busy = true;
      try {
        if (rt.step.scene?.length) await this.playScene(rt.step.scene);
        await this.completeStep(rt.step);
      } finally {
        this.busy = false;
      }
    } else {
      this.startedStep = '';
    }
  }

  async failChallenge(msg: string) {
    const rt = this.ch;
    if (!rt) return;
    sfx('error');
    this.busy = true;
    await store.dialog([{ who: 'narrador', text: msg }]);
    this.busy = false;
    const d = rt.def;
    if (d.type === 'collect') {
      this.spawnCollect(rt);
      rt.timeLeft = d.time;
    } else if (d.type === 'crowd') {
      const st = this.w(d.start);
      this.player.teleport(st.x, st.y);
      rt.timeLeft = d.time;
    } else if (d.type === 'lamps') {
      rt.timeLeft = d.duration;
      rt.data.lamps.forEach((l: any) => { l.fuel = 6 + Math.random() * 6; l.spr.setFrame(0); });
    } else if (d.type === 'waypoints') {
      rt.have = 0;
      rt.timeLeft = d.time;
      rt.data.cairns.forEach((c: any) => c.spr.setFrame(0));
    }
    this.updateCounter();
  }

  tickChallenge(dt: number) {
    const rt = this.ch;
    if (!rt || this.busy || store.blocking) return;
    const d = rt.def;
    const px = this.player.x, py = this.player.y;
    let dirty = false;
    if (rt.timeLeft !== undefined) {
      const before = Math.ceil(rt.timeLeft);
      rt.timeLeft -= dt;
      if (Math.ceil(rt.timeLeft) !== before) dirty = true;
    }
    switch (d.type) {
      case 'collect':
        for (const it of rt.data.items) {
          if (!it.taken && Phaser.Math.Distance.Between(px, py - 10, it.x, it.y) < 30) {
            it.taken = true;
            it.img.destroy();
            it.glow.destroy();
            rt.have++;
            sfx('item');
            dirty = true;
          }
        }
        if (rt.have >= rt.need) return void this.finishChallenge(true);
        if (rt.timeLeft !== undefined && rt.timeLeft <= 0) return void this.failChallenge('O tempo acabou! Respire fundo e tente outra vez.');
        break;
      case 'crowd': {
        const [ax, ay, aw, ah] = rt.data.area;
        for (const a of rt.actors) {
          if (Math.random() < 0.02) {
            const ang = Math.random() * Math.PI * 2;
            (a.sprite.body as Phaser.Physics.Arcade.Body).setVelocity(Math.cos(ang) * 40, Math.sin(ang) * 40);
          }
          const b = a.sprite.body as Phaser.Physics.Arcade.Body;
          const tx = Phaser.Math.Clamp(a.x, (ax) * this.cellW, (ax + aw) * this.cellW);
          const ty = Phaser.Math.Clamp(a.y, (ay) * this.cellW, (ay + ah) * this.cellW);
          if (tx !== a.x || ty !== a.y) b.setVelocity((tx - a.x) * 2, (ty - a.y) * 2);
          a.walk(b.velocity.x, b.velocity.y);
        }
        const t = this.w(d.target);
        if (Phaser.Math.Distance.Between(px, py, t.x, t.y) < this.cellW * 1.3) { rt.have = 1; return void this.finishChallenge(true); }
        if (rt.timeLeft !== undefined && rt.timeLeft <= 0) return void this.failChallenge('A multidão era grande demais desta vez. Tente encontrar outro caminho entre as pessoas.');
        break;
      }
      case 'lamps': {
        let out = 0;
        for (const l of rt.data.lamps) {
          l.fuel -= dt * (0.7 + Math.random() * 0.6) * (rt.data.help ? 0.7 : 1);
          if (l.fuel <= 0) { l.fuel = 0; l.spr.setFrame(1); out++; }
          else if (l.fuel < 3) l.spr.setAlpha(0.6 + Math.sin(this.time.now / 60) * 0.3);
          else l.spr.setAlpha(1);
        }
        if (out >= Math.ceil(rt.data.lamps.length / 2)) return void this.failChallenge('Muitas lâmpadas se apagaram. Vigiar é estar atento — tente novamente!');
        if ((rt.timeLeft ?? 0) <= 0) return void this.finishChallenge(true);
        break;
      }
      case 'stealth': {
        // Furtividade: drones APITAM quando veem você e chamam os guardas;
        // guardas que veem você correm atrás; se um guarda te ALCANÇAR, o beco recomeça.
        // Agachado (C), os drones e guardas enxergam menos longe.
        const hide = this.player.crouched ? 0.7 : 1;
        const R = d.range * this.cellW;
        const g = rt.data.cones as Phaser.GameObjects.Graphics;
        g.clear();
        rt.data.grace = Math.max(0, rt.data.grace - dt);
        rt.data.alert = Math.max(0, rt.data.alert - dt);
        rt.data.beepT = Math.max(0, rt.data.beepT - dt);
        const alerted = rt.data.alert > 0;
        let droneSees = false, guardSees = false, caught = false;
        for (const gu of rt.data.guards) {
          gu.t += dt;
          // guardas em alerta correm até onde você foi visto; senão, seguem a ronda
          const chase = gu.kind !== 'drone' && alerted && rt.data.lastSeen;
          const tgt = chase ? rt.data.lastSeen : gu.pts[gu.i];
          const dx = tgt.x - gu.x, dy = tgt.y - gu.y;
          const dd = Math.hypot(dx, dy);
          if (!chase && dd < 4) {
            if (gu.i + gu.dir >= gu.pts.length || gu.i + gu.dir < 0) gu.dir *= -1;
            gu.i += gu.dir;
          } else if (dd > 2) {
            const sp = gu.speed * (chase ? 1.9 : 1);
            gu.x += (dx / dd) * sp * dt;
            gu.y += (dy / dd) * sp * dt;
            gu.ang = Phaser.Math.Angle.RotateTo(gu.ang, Math.atan2(dy, dx), (chase ? 7 : 4) * dt);
          }
          if (gu.kind === 'drone') {
            const sweep = gu.ang + Math.sin(gu.t * 1.6) * 0.5;
            const sx = gu.x + Math.cos(sweep) * R * 0.45, sy = gu.y + Math.sin(sweep) * R * 0.45;
            const rr = R * 0.42 * hide;
            const sees = rt.data.grace <= 0 && Phaser.Math.Distance.Between(px, py, sx, sy) < rr;
            if (sees) droneSees = true;
            gu.spr!.setPosition(gu.x, gu.y - 60).setFrame(Math.floor(gu.t * 10) % 2).setTint(sees ? 0xffe066 : 0xffffff);
            gu.shadowE!.setPosition(gu.x, gu.y);
            const col = sees ? (Math.floor(gu.t * 8) % 2 ? 0xffe066 : 0xff2a3a) : 0xff2a3a;
            g.fillStyle(col, sees ? 0.34 : 0.22).fillCircle(sx, sy, rr);
            g.lineStyle(2, col, 0.6).strokeCircle(sx, sy, rr);
          } else {
            const a = gu.actor!;
            a.sprite.setPosition(gu.x, gu.y);
            if (dd < 4) a.walk(0, 0); else a.walk(Math.cos(gu.ang) * (chase ? 70 : 30), Math.sin(gu.ang) * (chase ? 70 : 30));
            a.running = !!chase;
            (a.sprite.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);
            const half = 0.5;
            const rr = R * hide;
            g.fillStyle(chase ? 0xff8a1a : 0xff2a3a, chase ? 0.26 : 0.2).beginPath().moveTo(gu.x, gu.y - 14)
              .arc(gu.x, gu.y - 14, rr, gu.ang - half, gu.ang + half).closePath().fillPath();
            const pd = Phaser.Math.Distance.Between(px, py, gu.x, gu.y);
            const pa = Math.atan2(py - gu.y, px - gu.x);
            if (rt.data.grace <= 0 && pd < rr && Math.abs(Phaser.Math.Angle.Wrap(pa - gu.ang)) < half) guardSees = true;
            if (rt.data.grace <= 0 && pd < this.cellW * 0.9) caught = true; // alcançou você
          }
        }
        if (caught) {
          // pego: o beco recomeça do início (patrulhas voltam ao lugar)
          rt.data.caught++;
          rt.data.grace = 1.5;
          rt.data.alert = 0;
          rt.data.lastSeen = null;
          rt.data.warned = false;
          for (const gu of rt.data.guards) {
            gu.x = gu.pts[0].x; gu.y = gu.pts[0].y; gu.i = Math.min(1, gu.pts.length - 1); gu.dir = 1; gu.ang = 0;
          }
          const st = this.w(d.start);
          this.player.walk(0, 0);
          this.player.teleport(st.x, st.y);
          this.cameras.main.flash(300, 255, 40, 60);
          this.cameras.main.shake(300, 0.008);
          sfx('caught');
          this.comicBurst('PEGO!', st.x, st.y - 70, '#ff3a3a');
          store.toast('Os guardas pegaram você! Recomece do início do beco.', '🚨');
          break;
        }
        if (droneSees || guardSees) {
          if (!alerted || !rt.data.warned) {
            rt.data.warned = true;
            if (guardSees) { sfx('alarm'); this.comicBurst('!', px, py - 70, '#ffb020'); store.toast('Um guarda viu você! Corra e se esconda!', '🚨'); }
            else store.toast('Um drone viu você! Os guardas estão vindo — esconda-se!', '📡');
          }
          if (droneSees && rt.data.beepT <= 0) { sfx('beep'); rt.data.beepT = 0.32; }
          rt.data.alert = 3.5;
          rt.data.lastSeen = { x: px, y: py };
        } else if (!alerted && rt.data.warned) {
          // perderam você de vista: patrulhas voltam ao ponto mais próximo da ronda
          rt.data.warned = false;
          for (const gu of rt.data.guards) {
            if (gu.kind === 'drone') continue;
            let best = 0, bd = Infinity;
            gu.pts.forEach((p: { x: number; y: number }, k: number) => { const dd = Phaser.Math.Distance.Between(gu.x, gu.y, p.x, p.y); if (dd < bd) { bd = dd; best = k; } });
            gu.i = best;
          }
          store.toast('Despistou as patrulhas…', '🤫');
        }
        const goal = this.w(d.goal);
        if (Phaser.Math.Distance.Between(px, py, goal.x, goal.y) < this.cellW * 1.6) {
          rt.have = 1;
          return void this.finishChallenge(true);
        }
        break;
      }
      case 'hotcold': {
        const t = this.w(d.target);
        const dist = Phaser.Math.Distance.Between(px, py, t.x, t.y);
        const v = Phaser.Math.Clamp(1 - dist / (this.cellW * 30), 0, 1);
        if (Math.abs((store.ui.hotcold ?? 0) - v) > 0.04) store.setUi({ hotcold: v });
        if (this.time.now > rt.data.next) {
          rt.data.next = this.time.now + 3200;
          if (dist < this.cellW * 14) {
            const txt = this.add.text(t.x, t.y - 70, d.call, {
              fontFamily: '"EB Garamond"', fontSize: '13px', color: '#fff6dc', stroke: '#2a1a10', strokeThickness: 4, resolution: 3,
            }).setOrigin(0.5).setDepth(9200).setAlpha(Phaser.Math.Clamp(1.2 - dist / (this.cellW * 14), 0.25, 1));
            this.tweens.add({ targets: txt, y: '-=16', alpha: 0, duration: 2600, onComplete: () => txt.destroy() });
          }
        }
        break;
      }
      case 'waypoints': {
        const c = rt.data.cairns[rt.have];
        if (c && Phaser.Math.Distance.Between(px, py, c.p.x, c.p.y) < this.cellW * 1.2) {
          c.spr.setFrame(1);
          rt.have++;
          sfx('chime');
          dirty = true;
          if (rt.have >= rt.need) return void this.finishChallenge(true);
        }
        if ((rt.timeLeft ?? 1) <= 0) return void this.failChallenge('O caminho é longo. Recomece a subida com calma, mas sem parar.');
        break;
      }
      case 'follow': {
        const a = this.npcs.get(d.npc);
        if (!a) break;
        const close = Phaser.Math.Distance.Between(px, py, a.x, a.y) < d.radius * this.cellW;
        if (!a.target && rt.data.i < d.path.length) {
          if (close) {
            const p = this.w(d.path[rt.data.i]);
            a.moveTo(p.x, p.y, 34).then(() => { rt.data.i++; this.updateCounter(); });
          } else if (!rt.data.warned) {
            rt.data.warned = true;
            store.toast(`Fique perto de ${a.name}`, '👣');
          }
        } else if (a.target && !close) {
          a.target = null;
          a.walk(0, 0);
        }
        if (rt.data.i >= d.path.length) return void this.finishChallenge(true);
        break;
      }
    }
    if (this.carrying) this.carrying.setPosition(px, py - 62);
    if (dirty) this.updateCounter();
  }

  // ---------------- MENSAGEM DO CAPÍTULO ----------------
  spawnMessageScroll() {
    if (this.messageScroll) return;
    const at = this.def.messageAt ? this.w(this.def.messageAt) : { x: this.player.x + 40, y: this.player.y + 10 };
    const img = this.add.image(at.x, at.y, 'scroll').setScale(MS * 1.8).setDepth(at.y);
    this.tweens.add({ targets: img, y: at.y - 8, yoyo: true, repeat: -1, duration: 1000, ease: 'Sine.inOut' });
    const glow = this.add.image(at.x, at.y, 'light').setScale(0.9).setAlpha(0.5).setBlendMode(Phaser.BlendModes.ADD).setTint(0xffd36a).setDepth(at.y - 1);
    this.tweens.add({ targets: glow, scale: 1.1, alpha: 0.25, yoyo: true, repeat: -1, duration: 1200 });
    this.glows.push({ x: at.x, y: at.y, r: 140 });
    this.messageScroll = img;
    this.interactables.push({
      x: at.x, y: at.y, r: 48, label: 'Abrir a Mensagem do Capítulo',
      act: async () => {
        const miss = this.def.scrolls.length - this.prog.scrolls.length;
        if (miss > 0) {
          this.busy = true;
          await store.dialog([{ who: 'narrador', text: `Ainda faltam ${miss} registro(s) bíblico(s) para completar o pergaminho deste capítulo. Procure os pergaminhos brilhantes pelo mapa (veja no mapa — tecla M).` }]);
          this.busy = false;
          return;
        }
        store.setUi({ message: true });
      },
    });
  }

  afterMessage() {
    // chamado ao fechar a mensagem; nada a fazer além de atualizar marcador
  }

  // ---------------- QUADRINHOS (HQ vintage) ----------------
  /** Foto da tela do jogo neste instante (espera clarões/tremores da câmera acabarem). */
  async snapshot(): Promise<HTMLImageElement | null> {
    const cam = this.cameras.main;
    for (let i = 0; i < 40 && (cam.flashEffect.isRunning || cam.fadeEffect.isRunning || cam.shakeEffect.isRunning); i++) await this.delay(50);
    await this.delay(60); // um quadro limpo
    return new Promise((res) => {
      try {
        this.game.renderer.snapshot((img) => res(img instanceof HTMLImageElement ? img : null), 'image/png');
      } catch { res(null); }
    });
  }

  /** Recorta da foto um quadro em volta de um ponto do mundo (close no personagem). */
  cropShot(shot: HTMLImageElement | null, wx?: number, wy?: number, wide = false): string | undefined {
    if (!shot) return undefined;
    const cam = this.cameras.main;
    const W = shot.width, H = shot.height;
    let w = W, h = H, x = 0, y = 0;
    if (!wide && wx !== undefined && wy !== undefined) {
      w = Math.min(W, Math.round(H * 0.62 * 1.3));
      h = Math.min(H, Math.round(H * 0.62));
      const sx = (wx - cam.worldView.x) * cam.zoom, sy = (wy - cam.worldView.y) * cam.zoom;
      x = Phaser.Math.Clamp(Math.round(sx - w / 2), 0, W - w);
      y = Phaser.Math.Clamp(Math.round(sy - h * 0.45), 0, H - h);
    }
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d')!.drawImage(shot, x, y, w, h, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.85);
  }

  /** Transforma falas/narrações em páginas de HQ (até 3 quadros por página). */
  async comicLines(lines: { who?: string; text: string; ref?: string }[], sfxWord?: string) {
    if (!lines.length) return;
    const shot = await this.snapshot();
    const panels: ComicPanel[] = lines.map((l, i) => {
      const narr = !l.who || l.who === 'narrador';
      const actor = l.who === 'marcos' ? this.player : l.who ? this.npcs.get(l.who) : undefined;
      const img = actor && !actor.hidden ? this.cropShot(shot, actor.x, actor.y - 26) : this.cropShot(shot, undefined, undefined, true);
      const p: ComicPanel = narr ? { img, caption: l.text, ref: l.ref, wide: true } : { img, who: l.who, text: l.text, ref: l.ref };
      if (i === 0 && sfxWord) p.sfx = sfxWord;
      return p;
    });
    const pages: ComicPage[] = [];
    for (let i = 0; i < panels.length; i += 3) pages.push({ panels: panels.slice(i, i + 3) });
    await store.comic(pages);
  }

  /** Abertura de fase da história como HQ: plano geral + close no personagem. */
  async comicIntro(text: string) {
    const parts = text.match(/[^.!?…]+[.!?…]+["”]?\s*/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
    const groups: string[] = [];
    const per = Math.ceil(parts.length / Math.min(3, parts.length));
    for (let i = 0; i < parts.length; i += per) groups.push(parts.slice(i, i + per).join(' '));
    const shot = await this.snapshot();
    const panels: ComicPanel[] = groups.map((g, i) => ({
      img: i === 1 ? this.cropShot(shot, this.player.x, this.player.y - 26) : this.cropShot(shot, undefined, undefined, true),
      caption: g,
      wide: i === 0,
      sfx: i === 0 && this.isCity ? 'SHHHH…' : undefined,
    }));
    await store.comic([{ panels }]);
  }

  /** Cutscene: um personagem acompanha outro pelo mesmo trajeto (rastro), alguns passos atrás. */
  private followStop?: () => void;
  startSceneFollow(id: string, target: string) {
    const get = (k: string) => (k === 'marcos' ? this.player : this.npcs.get(k));
    const fol = get(id), lead = get(target);
    if (!fol || !lead) return;
    if (fol.hidden) fol.setVisible(true);
    const GAP = this.cellW * 1.3; // distância atrás de quem lidera
    const trail: { x: number; y: number }[] = [{ x: lead.x, y: lead.y }];
    const tick = () => {
      const last = trail[trail.length - 1];
      if (Phaser.Math.Distance.Between(last.x, last.y, lead.x, lead.y) > 4) trail.push({ x: lead.x, y: lead.y });
      // comprimento do rastro do ponto mais antigo até quem lidera
      let len = 0;
      for (let i = trail.length - 1; i > 0; i--) len += Phaser.Math.Distance.Between(trail[i].x, trail[i].y, trail[i - 1].x, trail[i - 1].y);
      while (trail.length > 1 && len > GAP) {
        const d = Phaser.Math.Distance.Between(trail[0].x, trail[0].y, trail[1].x, trail[1].y);
        if (len - d < GAP) break;
        len -= d;
        trail.shift();
      }
      const p = trail[0];
      const far = Phaser.Math.Distance.Between(fol.x, fol.y, p.x, p.y);
      const leadSpeed = (lead.sprite.body as Phaser.Physics.Arcade.Body).velocity.length() || 60;
      if (far > 5) fol.target = { x: p.x, y: p.y, speed: Math.max(55, leadSpeed * (far > GAP ? 1.25 : 1)) };
      else if (fol.target && !fol.target.resolve) { fol.target = null; fol.walk(0, 0); fol.faceTo(lead.x, lead.y); }
    };
    this.events.on('update', tick);
    this.followStop = () => {
      this.events.off('update', tick);
      if (fol.target && !fol.target.resolve) { fol.target = null; fol.walk(0, 0); }
    };
  }

  stopSceneFollow() {
    this.followStop?.();
    this.followStop = undefined;
  }

  // ---------------- CUTSCENES ----------------
  async playScene(actions: SceneAction[]) {
    store.setUi({ cutscene: true });
    const cam = this.cameras.main;
    // fases da história: as falas viram páginas de HQ vintage
    // e as cenas com Jesus também (pedido do jogador)
    const asComic = !!this.def.story || actions.some((x) => x.t === 'say' && x.who === 'jesus');
    const buf: { who?: string; text: string; ref?: string }[] = [];
    const flush = async () => {
      if (!buf.length) return;
      const lines = buf.splice(0);
      await this.comicLines(lines);
    };
    try {
      for (const a of actions) {
        if (asComic && (a.t === 'say' || a.t === 'narr')) {
          buf.push({ who: a.t === 'say' ? a.who : 'narrador', text: a.text, ref: a.ref });
          continue;
        }
        await flush();
        switch (a.t) {
          case 'say': await store.dialog([{ who: a.who, text: a.text, ref: a.ref }]); break;
          case 'narr': await store.dialog([{ who: 'narrador', text: a.text, ref: a.ref }]); break;
          case 'move': {
            const actor = a.id === 'marcos' ? this.player : this.npcs.get(a.id);
            if (!actor) break;
            if (actor.hidden) actor.setVisible(true);
            const p = this.w(a.to);
            const pr = actor.moveTo(p.x, p.y, a.speed ?? 55);
            if (a.wait !== false) await Promise.race([pr, this.delay(9000)]);
            break;
          }
          case 'cam': {
            if (a.to === 'player') {
              cam.pan(this.player.x, this.player.y, a.ms ?? 700, 'Sine.easeInOut');
              await this.delay(a.ms ?? 700);
              this.followPlayer();
            } else {
              cam.stopFollow();
              const p = this.w(a.to);
              cam.pan(p.x, p.y, a.ms ?? 900, 'Sine.easeInOut');
              await this.delay(a.ms ?? 900);
            }
            break;
          }
          case 'fx': await this.fx(a.name, a.on); break;
          case 'show': {
            this.forcedVisible.set(a.id, true);
            const ac = this.npcs.get(a.id);
            if (ac) {
              if (a.at) { const p = this.w(a.at); ac.teleport(p.x, p.y); }
              ac.setVisible(true);
            }
            break;
          }
          case 'hide': {
            this.forcedVisible.set(a.id, false);
            this.npcs.get(a.id)?.setVisible(false);
            break;
          }
          case 'face': {
            const ac = a.id === 'marcos' ? this.player : this.npcs.get(a.id);
            ac?.face(a.dir);
            break;
          }
          case 'wait': await this.delay(a.ms); break;
          case 'pose': this.pose(a.pose); await this.delay(600); break;
          case 'follow': {
            this.stopSceneFollow();
            if (a.target) this.startSceneFollow(a.id, a.target);
            break;
          }
        }
      }
      await flush();
    } finally {
      this.stopSceneFollow();
      this.followPlayer();
      store.setUi({ cutscene: false });
    }
  }

  pendantNext = 0;
  /** O pingente de Abigail reage perto de memórias escondidas (barra + faíscas digitais). */
  tickPendant(time: number) {
    const t = this.pendantTarget();
    if (!t || this.ch) {
      if (store.ui.hotcold !== null && !this.ch) store.setUi({ hotcold: null, hotcoldLabel: undefined });
      return;
    }
    const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, t.x, t.y);
    const v = Phaser.Math.Clamp(1 - dist / (this.cellW * 34), 0, 1);
    if (Math.abs((store.ui.hotcold ?? -1) - v) > 0.04) store.setUi({ hotcold: v, hotcoldLabel: '◆ Pingente reagindo…' });
    if (time > this.pendantNext) {
      this.pendantNext = time + 1400 - v * 1100;
      const n = 2 + Math.round(v * 6);
      for (let i = 0; i < n; i++) {
        const d = this.add.image(this.player.x + (Math.random() - 0.5) * 14, this.player.y - 26 + (Math.random() - 0.5) * 10, 'dot')
          .setTint(Math.random() < 0.5 ? 0x7af6ff : 0xff6af0).setBlendMode(Phaser.BlendModes.ADD).setDepth(9200).setScale(1.5);
        this.tweens.add({ targets: d, x: d.x + (Math.random() - 0.5) * 30, y: d.y - 10 - Math.random() * 20, alpha: 0, duration: 600, onComplete: () => d.destroy() });
      }
      if (v > 0.6) sfx('blip');
    }
  }

  delay(ms: number) {
    return new Promise<void>((r) => this.time.delayedCall(ms, r));
  }

  async fx(name: FxName, on = true) {
    const cam = this.cameras.main;
    const jesus = this.npcs.get('jesus');
    const focus = jesus && !jesus.hidden ? jesus : this.player;
    switch (name) {
      case 'flash': cam.flash(900, 255, 250, 225); sfx('chime'); await this.delay(500); break;
      case 'shake': cam.shake(700, 0.006); await this.delay(700); break;
      case 'dove': {
        const d = this.add.image(focus.x + 120, focus.y - 260, 'dove').setScale(3).setDepth(9300);
        const glow = this.add.image(focus.x, focus.y - 40, 'light').setScale(0.1).setAlpha(0.8).setBlendMode(Phaser.BlendModes.ADD).setDepth(9299).setTint(0xfff6d0);
        sfx('chime');
        this.tweens.add({ targets: glow, scale: 2.2, alpha: 0, duration: 2600 });
        await new Promise<void>((res) => this.tweens.add({ targets: d, x: focus.x, y: focus.y - 70, duration: 2200, ease: 'Sine.out', onComplete: () => res() }));
        this.tweens.add({ targets: d, alpha: 0, duration: 1200, delay: 800, onComplete: () => { d.destroy(); glow.destroy(); } });
        break;
      }
      case 'rain':
      case 'storm': {
        if (on) {
          this.rain?.destroy();
          this.rain = this.add.particles(0, 0, 'raindrop', {
            x: { min: -this.scale.width, max: this.scale.width * 2 }, y: -this.scale.height * 0.6,
            speedY: { min: 380, max: 520 }, speedX: { min: -120, max: -60 }, lifespan: 1400, scale: MS, alpha: 0.7, frequency: name === 'storm' ? 6 : 18, quantity: 2,
          }).setScrollFactor(0).setDepth(9500);
          if (name === 'storm') {
            this.setAmbience('storm');
            sfx('thunder');
            cam.shake(1200, 0.008);
            cam.flash(300, 220, 230, 255);
            await this.delay(800);
          }
        } else {
          this.rain?.destroy();
          this.rain = undefined;
        }
        break;
      }
      case 'calm': {
        this.rain?.destroy();
        this.rain = undefined;
        this.setAmbience(this.def.map.ambience === 'storm' ? 'day' : this.def.map.ambience);
        cam.flash(800, 255, 255, 240);
        sfx('chime');
        await this.delay(600);
        break;
      }
      case 'dark': this.tweenLight(0.82, 0x140806); await this.delay(1200); break;
      case 'light': this.setAmbience(this.def.map.ambience); await this.delay(600); break;
      case 'night': this.setAmbience('night'); await this.delay(600); break;
      case 'dawn': this.setAmbience('dawn'); cam.flash(1500, 255, 220, 160); await this.delay(900); break;
      case 'glow': {
        const g = this.add.image(focus.x, focus.y - 30, 'light').setScale(0.2).setAlpha(1).setBlendMode(Phaser.BlendModes.ADD).setDepth(9300).setTint(0xffffff);
        sfx('chime');
        focus.sprite.setTintFill(0xffffff);
        this.tweens.add({ targets: g, scale: 4, duration: 1800, ease: 'Sine.out' });
        await this.delay(2400);
        this.tweens.add({ targets: g, alpha: 0, duration: 1500, onComplete: () => g.destroy() });
        focus.sprite.clearTint();
        break;
      }
      case 'crowd': {
        for (let i = 0; i < 12; i++) {
          const lk = LOOKS[CROWD_LOOKS[i % CROWD_LOOKS.length]];
          const a = new Actor(this, 'ex' + i, 'Povo', lk, focus.x + (Math.random() - 0.5) * 300, focus.y + 40 + Math.random() * 120);
          a.faceTo(focus.x, focus.y);
          this.extras.push(a);
        }
        break;
      }
      case 'stone': {
        const st = this.children.getByName('tombstone') as Phaser.GameObjects.Image | null;
        if (st) {
          sfx('thunder');
          cam.shake(600, 0.004);
          await new Promise<void>((res) => this.tweens.add({ targets: st, x: st.x + 60, angle: 90, duration: 1600, ease: 'Sine.out', onComplete: () => res() }));
        }
        break;
      }
      case 'tear': cam.shake(1400, 0.01); sfx('thunder'); await this.delay(1400); break;
      case 'birds': {
        for (let i = 0; i < 8; i++) {
          const b = this.add.image(cam.worldView.x - 20, cam.worldView.y + 40 + Math.random() * 120, 'bird').setScale(2).setDepth(9400);
          this.tweens.add({ targets: b, x: cam.worldView.right + 40, y: b.y - 60, duration: 5000 + Math.random() * 3000, delay: i * 250, onComplete: () => b.destroy() });
        }
        break;
      }
      case 'sparkle': {
        const e = this.add.particles(focus.x, focus.y - 30, 'dot', {
          speed: { min: 20, max: 90 }, lifespan: 1200, scale: { start: 2, end: 0 }, tint: [0xfff2b0, 0xffffff, 0xffd36a], quantity: 40, emitting: false,
        }).setDepth(9300);
        e.explode(40);
        sfx('chime');
        this.time.delayedCall(1500, () => e.destroy());
        await this.delay(600);
        break;
      }
    }
  }

  /**
   * Pegar um item: no chão o personagem se abaixa; em cima de mesa/prateleira ele estende as mãos.
   * `high` indefinido = decide pelo objeto que estiver no lugar.
   */
  async pickupAnim(x: number, y: number, high?: boolean) {
    const pl = this.player;
    if (!pl?.sprite.active) return;
    if (high === undefined) {
      const HIGH = ['table', 'shelf', 'workbench', 'counter', 'cabinet', 'console', 'altar', 'stall', 'well', 'crate', 'dtable', 'photo', 'lamp', 'locker', 'machine', 'kiosk', 'chest'];
      const c = this.cellW;
      high = this.placed.some((o) => HIGH.includes(o.o) && Math.abs((o.cx + 0.5) * c - x) < c * 1.3 && Math.abs((o.cy + 0.5) * c - y) < c * 1.4);
    }
    pl.walk(0, 0);
    pl.faceTo(x, y);
    if (!high) {
      pl.kneel(700);
      await this.delay(420);
    } else {
      // braços estendidos até o objeto (sem deformar o corpo)
      const sc = pl.baseScale * MS;
      const g = this.add.graphics().setDepth(pl.sprite.depth + 1);
      const skin = Phaser.Display.Color.HexStringToColor(pl.look.skin ?? '#d8a878').color;
      const sleeve = Phaser.Display.Color.HexStringToColor(pl.look.tunic ?? '#8a6a4a').color;
      const sx = pl.x, sy = pl.y - 21 * sc;
      const ang = Math.atan2(y - 18 - sy, x - sx);
      const len = { v: 0 };
      const draw = () => {
        g.clear();
        for (const off of [-4, 4]) {
          const ox = sx + Math.cos(ang + Math.PI / 2) * off * 0.6 * sc, oy = sy + Math.sin(ang + Math.PI / 2) * off * 0.35 * sc;
          const ex = ox + Math.cos(ang) * len.v * sc, ey = oy + Math.sin(ang) * len.v * sc;
          g.lineStyle(3.2 * sc, sleeve, 1).lineBetween(ox, oy, ox + (ex - ox) * 0.6, oy + (ey - oy) * 0.6);
          g.lineStyle(2.6 * sc, skin, 1).lineBetween(ox + (ex - ox) * 0.6, oy + (ey - oy) * 0.6, ex, ey);
          g.fillStyle(skin, 1).fillCircle(ex, ey, 1.8 * sc);
        }
      };
      await new Promise<void>((res) => this.tweens.add({ targets: len, v: 11, duration: 220, ease: 'Quad.out', onUpdate: draw, onComplete: () => res() }));
      await this.delay(180);
      await new Promise<void>((res) => this.tweens.add({ targets: len, v: 0, duration: 200, ease: 'Quad.in', onUpdate: draw, onComplete: () => res() }));
      g.destroy();
    }
    // brilho do item indo para o personagem
    const sp = this.add.image(x, y - 10, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffe08a).setScale(0.25).setDepth(9100);
    sfx('item');
    this.tweens.add({ targets: sp, x: pl.x, y: pl.y - 30, scale: 0.08, alpha: 0.2, duration: 300, ease: 'Quad.in', onComplete: () => sp.destroy() });
  }

  pose(p: 'pray' | 'write' | 'idle') {
    if (p === 'pray') {
      this.player.face('up');
      this.player.kneel(1900); // ajoelha com a pose de agachar (antes: scaleY achatava o corpo)
      const g = this.add.image(this.player.x, this.player.y - 30, 'light').setScale(0.3).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfff0c0).setDepth(9000);
      this.tweens.add({ targets: g, alpha: 0.5, scale: 1, yoyo: true, duration: 1100, onComplete: () => g.destroy() });
      sfx('pray');
    } else if (p === 'write') {
      this.player.face('down');
      const t = this.add.text(this.player.x + 12, this.player.y - 70, '✍', { fontSize: '16px' }).setDepth(9200);
      this.tweens.add({ targets: t, y: '-=10', alpha: 0, duration: 1300, onComplete: () => t.destroy() });
    }
  }

  /**
   * INATIVO: a oração como ação do jogador (antes na tecla R) foi removida da
   * gameplay. O código fica isolado aqui para uso futuro; nada o chama.
   * (A pose 'pray' continua disponível para cenas roteirizadas.)
   */
  async pray() {
    if (this.busy || store.blocking) return;
    this.pose('pray');
    unlockAchievement('pray');
  }

  // ---------------- ILUMINAÇÃO E AMBIENTE ----------------
  /** deslocamento da camada de luz (ela cobre também a margem decorativa) */
  lightOff = 0;
  setupLighting() {
    const M = Math.ceil(this.border?.margin ?? 0);
    this.lightOff = M;
    this.light = this.add.renderTexture(-M, -M, this.worldW + 2 * M, this.worldH + 2 * M).setOrigin(0).setDepth(9000);
    this.overlay = this.add.rectangle(-M, -M, this.worldW + 2 * M, this.worldH + 2 * M, 0xffffff, 0).setOrigin(0).setDepth(8990);
    this.setAmbience(this.def.map.ambience);
  }

  setAmbience(a: string) {
    const conf: Record<string, [number, number, number, number]> = {
      // [alpha da escuridão, cor, alpha do filtro, cor do filtro]
      day: [0, 0x000000, 0.06, 0xffd890],
      dusk: [0.35, 0x2a1020, 0.16, 0xff9a50],
      night: [0.72, 0x060a22, 0, 0],
      dark: [0.62, 0x140806, 0.12, 0x6a2010],
      dawn: [0.12, 0x2a1630, 0.2, 0xffc070],
      storm: [0.5, 0x101820, 0.1, 0x6080a0],
      neon: [0.4, 0x0a0418, 0.12, 0x5a1470],
      warm: [0.08, 0x2a1406, 0.2, 0xffb060],
      shelter: [0.36, 0x0a0608, 0.12, 0xa06a30], // abrigo: mais claro e aconchegante (ainda moram pessoas ali)
      cave: [0.93, 0x020203, 0.06, 0x204050],
    };
    const [la, lc, oa, oc] = conf[a] ?? conf.day;
    this.tweenLight(la, lc);
    this.overlay.setFillStyle(oc, oa);
  }

  tweenLight(alpha: number, color: number) {
    this.lightColor = color;
    this.tweens.addCounter({ from: this.lightAlpha, to: alpha, duration: 1200, onUpdate: (t) => { this.lightAlpha = t.getValue() ?? alpha; } });
  }

  brush?: Phaser.GameObjects.Image;
  renderLight() {
    if (!this.light) return;
    if (this.lightAlpha < 0.01) {
      this.light.setVisible(false);
      return;
    }
    const cam = this.cameras.main;
    this.light.setVisible(true);
    const v = cam.worldView;
    this.light.clear();
    const o = this.lightOff; // coordenadas do mundo → coordenadas da camada de luz
    this.light.fill(this.lightColor, this.lightAlpha, v.x - 50 + o, v.y - 50 + o, v.width + 100, v.height + 100);
    if (!this.brush) this.brush = this.make.image({ key: 'light', add: false });
    const pl = this.brush;
    const stamp = (x: number, y: number, r: number) => {
      pl.setScale((r * 2) / 128).setPosition(x + o, y + o);
      this.light!.erase(pl);
    };
    // caverna: sem a lamparina quase não se enxerga; com ela, uma chama quente que treme
    const cave = this.def.map.ambience === 'cave';
    const lamp = cave && hasItem('lamparina_caverna');
    const pr = !cave ? 120 : lamp ? 175 + Math.sin(this.time.now / 70) * 6 + Math.sin(this.time.now / 23) * 3 : 46;
    stamp(this.player.x, this.player.y - 20, pr);
    for (const l of this.glows) {
      if (l.on && !l.on()) continue;
      if (l.x < v.x - 200 || l.x > v.right + 200 || l.y < v.y - 200 || l.y > v.bottom + 200) continue;
      const flick = 1 + Math.sin(this.time.now / 90 + l.x) * 0.04;
      stamp(l.x, l.y, l.r * flick);
    }
  }

  /** Vinheta (bordas escuras) e luz no ar: deixa qualquer mapa mais ambientado. */
  setupAtmosphere() {
    const amb = this.def.map.ambience;
    if (!this.textures.exists('vignette')) {
      const c = this.textures.createCanvas('vignette', 256, 256)!;
      const x = c.getContext();
      const g = x.createRadialGradient(128, 128, 70, 128, 128, 182);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.7, 'rgba(10,6,4,0.28)');
      g.addColorStop(1, 'rgba(8,4,2,0.62)');
      x.fillStyle = g;
      x.fillRect(0, 0, 256, 256);
      c.refresh();
    }
    const v = this.add.image(0, 0, 'vignette').setOrigin(0).setScrollFactor(0).setDepth(9450);
    const fit = () => {
      const cam = this.cameras.main;
      // compensa o zoom da câmera (objetos com scrollFactor 0 também são escalados)
      v.setDisplaySize(this.scale.width / cam.zoom, this.scale.height / cam.zoom).setPosition(this.scale.width * (1 - 1 / cam.zoom) / 2, this.scale.height * (1 - 1 / cam.zoom) / 2);
    };
    fit();
    this.scale.on('resize', fit);
    this.events.on('update', fit);
    this.events.once('shutdown', () => { this.scale.off('resize', fit); this.events.off('update', fit); });
    if (amb === 'neon' || amb === 'shelter' || amb === 'cave') return;
    // poeira dourada flutuando na luz
    this.add.particles(0, 0, 'dot', {
      x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 7000, speedY: { min: -10, max: -3 }, speedX: { min: -5, max: 6 },
      alpha: { start: 0, end: 0.7, ease: 'Sine.inOut' }, scale: { min: 0.6, max: 1.2 }, tint: [0xfff0b0, 0xffe080, 0xffffff], frequency: TOUCH ? 140 : 70, blendMode: 'ADD',
    }).setDepth(9010);
    if (amb === 'dusk' || amb === 'dawn') {
      // vaga-lumes piscando
      this.add.particles(0, 0, 'dot', {
        x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 3200, speed: { min: 6, max: 18 },
        alpha: { values: [0, 1, 0.2, 1, 0] }, scale: 1.4, tint: [0xd8ff70, 0xfff27a], frequency: TOUCH ? 160 : 90, blendMode: 'ADD',
      }).setDepth(9010);
    }
  }

  setupAmbient() {
    this.setupAtmosphere();
    const amb = this.def.map.ambience;
    const cam = this.cameras.main;
    if (amb === 'neon') return this.setupNeonWorld();
    if (amb === 'shelter' || amb === 'cave') {
      // poeira suspensa na luz fraca
      this.add.particles(0, 0, 'dot', {
        x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 5000, speed: { min: 2, max: 8 },
        alpha: { start: 0, end: 0.5, ease: 'Sine.inOut' }, scale: 1, tint: amb === 'cave' ? 0x8ad0ff : 0xffc890, frequency: 220,
      }).setDepth(9010);
      return;
    }
    if (amb === 'night' || amb === 'dark') {
      // vaga-lumes
      this.add.particles(0, 0, 'dot', {
        x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 4000, speed: { min: 5, max: 15 },
        alpha: { start: 0, end: 1, ease: 'Sine.inOut' }, scale: 1.2, tint: 0xfff2a0, frequency: 120, blendMode: 'ADD',
      }).setDepth(9010);
    } else {
      // folhas e poeira ao vento
      this.add.particles(0, 0, amb === 'dawn' ? 'dot' : 'leaf', {
        x: { min: -this.scale.width, max: this.scale.width * 2 }, y: { min: -this.scale.height, max: this.scale.height * 2 },
        speedX: { min: 15, max: 40 }, speedY: { min: 5, max: 20 }, lifespan: 6000, rotate: { min: 0, max: 360 },
        alpha: { start: 0.8, end: 0 }, frequency: 500, scale: amb === 'dawn' ? 1 : 1.5, tint: amb === 'dawn' ? 0xffe0a0 : 0xffffff,
      }).setScrollFactor(0).setDepth(9400);
    }
    if (amb === 'dawn' || amb === 'day') {
      this.time.addEvent({ delay: 14000, loop: true, callback: () => !this.busy && this.fx('birds') });
    }
    if (amb === 'storm') this.fx('rain');
    void cam;
  }

  /** Mundo real: chuva ácida, drones de patrulha cruzando o céu e clarões distantes. */
  setupNeonWorld() {
    const outdoors = this.def.story?.rain !== false;
    // luzes de serviço piscando dentro das instalações
    if (!outdoors) {
      this.add.particles(0, 0, 'dot', {
        x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 3000, speed: { min: 2, max: 10 },
        alpha: { start: 0, end: 0.6, ease: 'Sine.inOut' }, tint: [0x2bf2ff, 0xff2bd6], frequency: 260, blendMode: 'ADD',
      }).setDepth(9010);
      return;
    }
    this.fx('rain');
    // gotas que respingam no chão
    this.add.particles(0, 0, 'dot', {
      x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 260, scale: { start: 1.4, end: 0 },
      alpha: { start: 0.6, end: 0 }, tint: 0xb8c8ff, frequency: 12, quantity: 2,
    }).setDepth(8000);
    // névoa/fumaça baixa
    this.add.particles(0, 0, 'light', {
      x: { min: 0, max: this.worldW }, y: { min: 0, max: this.worldH }, lifespan: 9000, speedX: { min: 4, max: 12 },
      scale: { start: 0.6, end: 1.4 }, alpha: { start: 0, end: 0.07, ease: 'Sine.inOut' }, tint: 0x6a4a8a, frequency: 420,
    }).setDepth(8995);
    // drones de vigilância com holofote
    const flyover = () => {
      if (!this.scene.isActive()) return;
      const y = 80 + Math.random() * (this.worldH - 160);
      const dir = Math.random() < 0.5 ? 1 : -1;
      const x0 = dir > 0 ? -60 : this.worldW + 60;
      const d = this.add.sprite(x0, y, 'drone', 0).setScale(MS).setDepth(9300);
      d.setFlipX(dir < 0);
      const spot = this.add.image(x0, y + 60, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff3a4a).setScale(0.9).setAlpha(0.35).setDepth(9006);
      const sh = this.add.ellipse(x0, y + 70, 22, 8, 0x000000, 0.35).setDepth(-4000);
      let f = 0;
      const ev = this.time.addEvent({ delay: 90, loop: true, callback: () => d.setFrame((f = 1 - f)) });
      // se o holofote passar por você, o drone APITA (esconda-se fora da luz!)
      let warned = false, beepAt = 0;
      const watch = () => {
        const sees = !this.busy && !store.blocking && !this.ch && !this.player.hidden
          && Phaser.Math.Distance.Between(this.player.x, this.player.y, spot.x, spot.y) < (this.player.crouched ? 30 : 44);
        spot.setTint(sees ? 0xffe066 : 0xff3a4a).setAlpha(sees ? 0.55 : 0.35);
        d.setTint(sees ? 0xffe066 : 0xffffff);
        if (!sees) return;
        if (this.time.now > beepAt) { sfx('beep'); beepAt = this.time.now + 320; }
        if (!warned) { warned = true; store.toast('Um drone de vigilância viu você! Saia da luz e se esconda.', '📡'); }
      };
      this.tweens.add({
        targets: [d, spot, sh], x: dir > 0 ? this.worldW + 60 : -60, duration: 14000 + Math.random() * 6000,
        onUpdate: () => { spot.y = d.y + 60; sh.y = d.y + 70; watch(); },
        onComplete: () => { ev.remove(); d.destroy(); spot.destroy(); sh.destroy(); },
      });
      this.tweens.add({ targets: d, y: y + 18, yoyo: true, repeat: -1, duration: 1400, ease: 'Sine.inOut' });
    };
    this.time.delayedCall(2500, flyover);
    this.time.addEvent({ delay: 16000, loop: true, callback: flyover });
    // tempestade: raios de verdade, clarão e trovão
    const storm = () => {
      if (!this.sys.isActive()) return;
      if (!store.blocking) this.lightning();
      this.time.delayedCall(5000 + Math.random() * 7000, storm);
    };
    this.time.delayedCall(2500, storm);
    if (this.def.n === 103) this.spawnNephilim();
  }

  /** Um raio cai perto da câmera: risco com galhos, clarão na tela e trovão logo depois. */
  lightning() {
    const cam = this.cameras.main;
    const v = cam.worldView;
    const tx = v.x + v.width * (0.15 + Math.random() * 0.7), ty = v.y + v.height * (0.35 + Math.random() * 0.55);
    const g = this.add.graphics().setDepth(9500).setBlendMode(Phaser.BlendModes.ADD);
    const bolt = (x0: number, y0: number, x1: number, y1: number, w: number, depth: number) => {
      const pts: [number, number][] = [[x0, y0]];
      const n = 12;
      for (let i = 1; i < n; i++) {
        const t = i / n;
        pts.push([x0 + (x1 - x0) * t + (Math.random() - 0.5) * 34 * (1 - t * 0.5), y0 + (y1 - y0) * t]);
      }
      pts.push([x1, y1]);
      for (const [col, ww, a] of [[0x7a8aff, w * 4, 0.25], [0xb8c8ff, w * 2, 0.6], [0xffffff, w, 1]] as const) {
        g.lineStyle(ww, col, a);
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        for (const p of pts) g.lineTo(p[0], p[1]);
        g.strokePath();
      }
      if (depth < 2) for (let k = 0; k < 2; k++) {
        const p = pts[3 + Math.floor(Math.random() * 6)];
        bolt(p[0], p[1], p[0] + (Math.random() - 0.5) * 120, p[1] + 40 + Math.random() * 80, w * 0.5, depth + 1);
      }
    };
    bolt(tx + (Math.random() - 0.5) * 80, v.y - 20, tx, ty, 2.4, 0);
    const glow = this.add.image(tx, ty, 'light').setBlendMode(Phaser.BlendModes.ADD).setTint(0xc8d8ff).setScale(3).setAlpha(0.8).setDepth(9499);
    cam.flash(220, 200, 210, 255);
    this.tweens.add({ targets: [g, glow], alpha: { from: 1, to: 0 }, duration: 90, yoyo: true, repeat: 1, onComplete: () => {
      this.tweens.add({ targets: [g, glow], alpha: 0, duration: 260, onComplete: () => { g.destroy(); glow.destroy(); } });
    } });
    // trovão: quanto mais longe do jogador, mais atrasado
    const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, tx, ty);
    this.time.delayedCall(150 + d * 1.4, () => {
      sfx('thunder');
      cam.shake(350, 0.003);
    });
  }

  /** Os nefilins voltaram: gigantes andando devagar pelo distrito (o chão treme a cada passo). */
  spawnNephilim() {
    const routes: [number, number][][] = [
      [[4, 46], [30, 46]],
      [[28, 50], [36, 58], [28, 60]],
      [[4, 16], [30, 24]],
    ];
    const LOOK = { skin: '#a88a72', hair: '#1e1818', tunic: '#3e3028', mantle: '#24201e', leather: '#3a2a1e', beard: true, scale: 3 };
    routes.forEach((r, i) => {
      const pts = r.map((p) => this.w(p));
      const a = new Actor(this, 'nefilim' + i, 'Nefilim', { ...LOOK, tunic: ['#3e3028', '#2e3438', '#40302a'][i] } as Look, pts[0].x, pts[0].y);
      a.setLabel(true);
      a.setStrongShadow(true);
      this.extras.push(a);
      this.physics.add.collider(this.player.sprite, a.sprite);
      let k = 1;
      const next = () => {
        if (!a.sprite.active) return;
        const p = pts[k % pts.length];
        k++;
        a.target = { x: p.x, y: p.y, speed: 22, resolve: () => this.time.delayedCall(1500 + Math.random() * 2500, next) };
      };
      this.time.delayedCall(i * 1200, next);
      // passos pesados: tremor perto do jogador
      this.time.addEvent({ delay: 820, loop: true, callback: () => {
        if (!a.moving || this.busy) return;
        const dd = Phaser.Math.Distance.Between(this.player.x, this.player.y, a.x, a.y);
        if (dd < 420) {
          this.cameras.main.shake(120, 0.0025 * (1 - dd / 420));
          if (dd < 260) sfx('stomp');
        }
      } });
    });
  }

  // ---------------- ENTRADA ----------------
  setupInput() {
    // As teclas vêm do sistema central de AÇÕES (src/core/input.ts), personalizável
    // no menu Controles. Aqui só evitamos que as setas rolem a página.
    // (A tecla R não tem mais função: a oração foi removida da gameplay.)
    const kb = this.input.keyboard!;
    this.cursors = kb.createCursorKeys();
    if (__ENABLE_DEV_TOOLS__) {
      // F8 (só versões de desenvolvimento): depuração do protagonista
      kb.on('keydown-F8', () => { this.player.debug = !this.player.debug; });
    }
  }

  /** Cor média do chão sob os pés (para a poeira ter a cor do solo). */
  groundColor(x: number, y: number): number {
    // cache por bloco de 8px: ler pixels do canvas é caro, e o chão não muda
    const ck = `${Math.floor(x / 8)},${Math.floor(y / 8)}`;
    const hit = this.groundCache.get(ck);
    if (hit !== undefined) return hit;
    const c = this.sampleGround(x, y);
    if (this.groundCache.size > 4000) this.groundCache.clear();
    this.groundCache.set(ck, c);
    return c;
  }

  private sampleGround(x: number, y: number): number {
    const fallback = 0xb8a27a;
    try {
      let canvas: HTMLCanvasElement | undefined;
      let px = 0, py = 0;
      if (this.layer) {
        const tile = this.layer.getTileAtWorldXY(x, y, true);
        if (!tile || tile.index < 0) return fallback;
        canvas = this.textures.get('tileset').getSourceImage() as HTMLCanvasElement;
        const cols = Math.floor(canvas.width / T);
        // posição do pé dentro do tile
        const fx = Phaser.Math.Clamp(Math.floor((x / MS) % T), 2, T - 3);
        const fy = Phaser.Math.Clamp(Math.floor((y / MS) % T), 2, T - 3);
        px = (tile.index % cols) * T + fx;
        py = Math.floor(tile.index / cols) * T + fy;
      } else if (gal3d && this.def.map.kind === 'ref') {
        // Galileia 3D: o fundo foi renderizado na mesma escala do mundo
        canvas = gal3d.bg;
        px = Math.floor((x / MS) * G3_RS);
        py = Math.floor((y / MS) * G3_RS) + 1;
      }
      if (!canvas) return fallback;
      if (!this.groundCtx || this.groundCtx.canvas !== canvas) {
        this.groundCtx = canvas.getContext('2d', { willReadFrequently: true }) ?? undefined;
      }
      const g = this.groundCtx;
      if (!g) return fallback;
      const d = g.getImageData(Math.max(0, px - 2), Math.max(0, py - 2), 5, 5).data;
      let r = 0, gg = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++;
      }
      if (!n) return fallback;
      return (Math.round(r / n) << 16) | (Math.round(gg / n) << 8) | Math.round(b / n);
    } catch {
      return fallback;
    }
  }

  /** Corrida, pulo e estamina do jogador. Devolve o modo de movimento (andar/correr/agachado). */
  updateRunJump(dt: number, time: number, block: boolean, moving: boolean): MoveMode {
    if (block) { this.lastBlocked = time; input.consume('JUMP'); input.consume('INTERACT'); }
    const crouch = !block && (input.isDown('CROUCH') || touchInput.crouch);
    this.player.crouching = crouch;
    const wantRun = !block && !crouch && moving && (input.isDown('RUN') || touchInput.run);
    if (this.exhausted && this.stamina >= STAMINA_RECOVER) this.exhausted = false;
    const running = wantRun && !this.exhausted && this.stamina > 0;
    if (running) {
      this.stamina = Math.max(0, this.stamina - STAMINA_DRAIN * dt);
      this.restT = 0;
      if (this.stamina <= 0) this.exhausted = true;
    } else {
      this.restT += dt;
      if (this.restT >= STAMINA_DELAY) this.stamina = Math.min(1, this.stamina + STAMINA_REGEN * dt);
    }
    this.player.running = running;

    // pulo: ignora o Espaço que acabou de fechar um diálogo
    const jumpPressed = input.consume('JUMP') || touchInput.jump;
    touchInput.jump = false;
    if (jumpPressed && !block && time - this.lastBlocked > 300 && !this.player.target && this.stamina >= JUMP_COST) {
      if (this.player.jump()) {
        this.stamina -= JUMP_COST;
        this.restT = 0;
        sfx('step');
      }
    }

    // barra na tela (~15 atualizações por segundo)
    this.staminaTimer += dt;
    if (this.staminaTimer > 0.066) {
      this.staminaTimer = 0;
      const v = Math.round(this.stamina * 200) / 200;
      if (v !== staminaInfo.value || this.exhausted !== staminaInfo.exhausted || running !== staminaInfo.running) {
        Object.assign(staminaInfo, { value: v, exhausted: this.exhausted, running });
        bus.emit('stamina');
      }
    }
    if (running) return 'run';
    return crouch || this.player.crouched ? 'crouch' : 'walk';
  }

  tryInteract() {
    if (this.busy || store.blocking) return;
    if (this.nearest) {
      sfx('select');
      this.player.walk(0, 0);
      this.nearest.act();
    }
  }

  update(time: number, delta: number) {
    if (this.loading3d) return;
    const dt = delta / 1000;
    if (this.fall) this.fall.tilePositionY -= dt * 70;
    if (this.anim && this.animTex) {
      this.animAcc += dt;
      const afps = TOUCH ? 8 : 12;
      if (this.animAcc >= 1 / afps) {
        this.animAcc %= 1 / afps;
        this.anim.step(1 / afps);
        this.anim.render();
        this.animTex.refresh();
      }
    }
    const s = store.save;
    if (!s) return;
    // movimento
    const block = this.busy || store.blocking;
    let vx = 0, vy = 0;
    if (!block) {
      if (input.isDown('MOVE_LEFT')) vx -= 1;
      if (input.isDown('MOVE_RIGHT')) vx += 1;
      if (input.isDown('MOVE_UP')) vy -= 1;
      if (input.isDown('MOVE_DOWN')) vy += 1;
      if (input.consume('INTERACT')) this.tryInteract();
      const t = store.ui.touch;
      if (Math.abs(t.x) > 0.15 || Math.abs(t.y) > 0.15) { vx = t.x; vy = t.y; }
      const len = Math.hypot(vx, vy);
      if (len > 1) { vx /= len; vy /= len; }
    }
    // 8 direções (cima, baixo, lados e diagonais); Shift corre, C agacha, Espaço pula
    // (velocidade com aceleração/desaceleração curtas, independente do FPS — ver MOTION em Actor.ts)
    const mode = this.updateRunJump(dt, time, block, vx !== 0 || vy !== 0);
    if (!this.player.target) this.player.drive(vx, vy, mode, dt);
    this.player.update(time);
    for (const a of this.npcs.values()) a.update(time);
    this.fadeCanopies(dt);
    this.updateAuras(time);
    for (const a of this.extras) a.update(time);
    if (this.ch) for (const a of this.ch.actors) a.update(time);

    // interações próximas
    let best: Interactable | null = null;
    let bd = Infinity;
    for (const it of this.interactables) {
      if (it.enabled && !it.enabled()) continue;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y - 10, it.x, it.y - 10);
      if (d < it.r && d < bd) { bd = d; best = it; }
    }
    this.nearest = block ? null : best;
    const hint = this.nearest?.label ?? '';
    if (hint !== this.lastHint) {
      this.lastHint = hint;
      store.setUi({ interactHint: hint || null });
    }
    // rótulos de nomes próximos e emotes
    const cur = this.currentStep();
    for (const [id, a] of this.npcs) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, a.x, a.y);
      a.setLabel(d < 110);
      const n = this.def.npcs.find((x) => x.id === id);
      const sideOpen = this.def.side.some((q) => q.giver === id && !this.prog.side.includes(q.id));
      const trialOpen = this.ch?.def.type === 'trial' && this.ch.def.npcs.includes(id) && !this.ch.data.done.has(id);
      if (trialOpen) a.setEmote('?', '#9ad8ff');
      else if (cur?.npc === id) a.setEmote(null);
      else if (sideOpen) a.setEmote('!', '#ffd34a');
      else if (n?.gives && !s.inventory.includes(n.gives)) a.setEmote('✦', '#c9f0a0');
      else if (n?.uses?.some((u) => s.inventory.includes(u.item) && !(s.usedItems ?? []).includes(`${this.def.n}:${id}:${u.item}`))) a.setEmote('🎒', '#ffffff');
      else a.setEmote(null);
    }

    this.checkZones();
    this.updateQuest();
    this.tickClue(delta);
    this.tickChallenge(dt);
    this.tickPendant(time);

    // marcador de objetivo
    const obj = this.objectivePos();
    if (obj && !store.ui.cutscene && !this.busy) {
      // seta logo acima do objetivo, balançando de leve
      this.marker.setVisible(true).setPosition(obj.x, obj.y - 18 - (1 + Math.sin(time / 130)) * 3);
      const st = cur;
      const showRing = !!st && (st.kind === 'reach' || st.kind === 'scene' || (st.kind === 'challenge' && !st.npc && !this.ch)) && !!st.at;
      this.ring.setVisible(showRing);
      if (showRing && st?.at) { const p = this.w(st.at); this.ring.setPosition(p.x, p.y); }
    } else {
      this.marker.setVisible(false);
      this.ring.setVisible(false);
    }

    this.renderLight();

    // tempo de jogo, autosave e informações para o minimapa
    s.playMs += delta;
    this.saveTimer += delta;
    if (this.saveTimer > 8000) { this.saveTimer = 0; store.persist(); }
    this.uiTimer += delta;
    if (this.uiTimer > 200) {
      this.uiTimer = 0;
      worldInfo.player = { x: this.player.x, y: this.player.y };
      worldInfo.objective = obj;
      worldInfo.npcs = [...this.npcs.values()].filter((a) => !a.hidden).map((a) => ({ x: a.x, y: a.y, important: a.id === cur?.npc }));
      worldInfo.scrolls = [...this.scrollSprites.values()].filter((i) => i.active).map((i) => ({ x: i.x, y: i.y }));
      bus.emit('world-tick');
    }
  }
}

export type { Look };
