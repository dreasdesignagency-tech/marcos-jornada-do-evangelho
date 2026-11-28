// Borda natural dos mapas (reutilizável em todos os mapas).
//
// Separação entre COLISÃO e VISUAL:
// - Colisão: a área explorável é o retângulo do mapa (0..worldW × 0..worldH).
//   O jogador fica preso a ele pelos limites físicos do mundo (world bounds),
//   que valem para andar, correr, pular (o pulo só sobe o desenho; o corpo
//   físico fica no chão) e andar na diagonal.
// - Visual: em volta do mapa desenhamos uma MARGEM decorativa, sem colisão
//   nenhuma, com uma barreira natural coerente com o cenário (floresta densa,
//   penhascos, água ou muralha). Assim a câmera pode manter o personagem no
//   centro da tela mesmo na beira do mapa, sem mostrar "vazio".
//
// Nenhum mapa tem saída pela borda (as transições são por passos da história e
// portais dentro do mapa), então a borda não bloqueia quests, NPCs ou caminhos.
// Um mapa futuro com saída pela borda pode usar `border: 'none'` ou abrir a
// passagem dentro da área explorável.
import Phaser from 'phaser';
import type { ChapterDef, TileName } from '../../data/types';
import { buildTileset, tileIndex, T } from '../gfx/procgen';

export type BorderTheme = 'forest' | 'mountain' | 'water' | 'wall' | 'fog' | 'none';

const FOREST_BASES = new Set<TileName>(['grass', 'grass2', 'dgrass', 'darkgrass', 'flowers', 'field', 'soil']);
const MOUNTAIN_BASES = new Set<TileName>(['sand', 'dirt', 'stone', 'marble', 'rock', 'mountain', 'snow', 'cliff']);

/** Tema da borda: o definido no mapa (`map.border`) ou um automático pelo tipo de chão. */
export function pickBorderTheme(def: ChapterDef): BorderTheme {
  const m = def.map as ChapterDef['map'] & { border?: BorderTheme };
  if (m.border) return m.border;
  if (m.kind === 'ref') return 'forest';
  if (FOREST_BASES.has(m.base)) return 'forest';
  if (MOUNTAIN_BASES.has(m.base)) return 'mountain';
  if (m.base === 'water' || m.base === 'deep') return 'water';
  if (m.base === 'cwall' || m.base === 'cavewall') return 'fog'; // interiores: névoa escura em volta
  return 'wall'; // cidade: muralha de concreto
}

interface BorderScene extends Phaser.Scene {
  worldW: number;
  worldH: number;
  objTexture(o: string, v: number): { key: string };
}

/** Textura de um tile do tileset (para preencher a margem com TileSprite). */
function tileTexture(scene: Phaser.Scene, name: TileName, v = 0) {
  const key = `border_tile_${name}_${v}`;
  if (!scene.textures.exists(key)) {
    if (!scene.textures.exists('tileset')) scene.textures.addCanvas('tileset', buildTileset());
    const ts = scene.textures.get('tileset').getSourceImage() as HTMLCanvasElement;
    const cols = Math.floor(ts.width / T);
    const i = tileIndex(name, v);
    const c = document.createElement('canvas');
    c.width = T; c.height = T;
    c.getContext('2d')!.drawImage(ts, (i % cols) * T, Math.floor(i / cols) * T, T, T, 0, 0, T, T);
    scene.textures.addCanvas(key, c);
  }
  return key;
}

/** Cor média de um tile (para o fundo além da margem). */
function tileColor(scene: Phaser.Scene, key: string, dark = 0.6) {
  const img = scene.textures.get(key).getSourceImage() as HTMLCanvasElement;
  const d = img.getContext('2d')!.getImageData(0, 0, img.width, img.height).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  const k = (v: number) => Math.round((v / n) * dark);
  return (k(r) << 16) | (k(g) << 8) | k(b);
}

const lerpTint = (k: number, dark: number) => {
  const v = Math.round(255 - (255 - dark) * Phaser.Math.Clamp(k, 0, 1));
  return (v << 16) | (v << 8) | v;
};

export interface BorderInfo {
  theme: BorderTheme;
  /** largura da margem decorativa em px de mundo */
  margin: number;
  /** cor do fundo além da margem */
  bg: number;
}

/**
 * Desenha a margem decorativa em volta do mapa.
 * @param margin largura da margem (px de mundo): metade da tela visível + folga para a HUD
 * @param scale escala do mundo (MS)
 */
export function buildMapBorder(scene: BorderScene, theme: BorderTheme, margin: number, scale: number): BorderInfo {
  const W = scene.worldW, H = scene.worldH, M = Math.ceil(margin);
  const tile = (name: TileName, x: number, y: number, w: number, h: number, depth: number, tint = 0xffffff) =>
    scene.add.tileSprite(x, y, w, h, tileTexture(scene, name)).setOrigin(0).setTileScale(scale).setDepth(depth).setTint(tint);

  if (theme === 'none') return { theme, margin: 0, bg: 0x1a120c };
  if (theme === 'fog') {
    // interiores: além do mapa, só escuridão (a névoa do próprio mapa faz a transição)
    scene.add.rectangle(-M, -M, W + 2 * M, H + 2 * M, 0x07060a).setOrigin(0).setDepth(-10100);
    return { theme, margin: M, bg: 0x07060a };
  }

  // chão da margem (fica atrás do chão do mapa, que cobre a área explorável)
  const mapDef = (scene as unknown as { def?: ChapterDef }).def?.map;
  const base: TileName | null = mapDef && mapDef.kind === 'proc' ? mapDef.base : null;
  // floresta: a grama do mapa continua, sombreada pelas árvores (sem faixa escura na borda)
  const forestFloor: TileName = base && FOREST_BASES.has(base) ? base : 'grass';
  const wallTile: TileName = base === 'cavewall' || base === 'cwall' ? base : 'cwall';
  const groundTile: TileName = theme === 'forest' ? forestFloor : theme === 'mountain' ? 'mountain' : theme === 'water' ? 'deep' : wallTile;
  const groundTint = theme === 'forest' ? 0xb8c0b0 : theme === 'wall' ? 0xb0a8b8 : 0xd8d8d8;
  tile(groundTile, -M, -M, W + 2 * M, H + 2 * M, -10100, groundTint);
  const bg = tileColor(scene, tileTexture(scene, theme === 'forest' ? 'darkgrass' : groundTile), 0.45);

  // faixa colada na borda (penhasco / água rasa)
  const edge = (name: TileName, th: number) => {
    tile(name, -th, -th, W + 2 * th, th, -10090);
    tile(name, -th, H, W + 2 * th, th, -10090);
    tile(name, -th, 0, th, H, -10090);
    tile(name, W, 0, th, H, -10090);
  };
  if (theme === 'mountain') edge('cliff', T * scale * 2);
  if (theme === 'water') edge('water', T * scale * 2);

  // objetos da barreira (árvores, pedras, juncos), carimbados em 4 RenderTextures
  const objs: string[] = theme === 'forest' ? ['tree'] : theme === 'mountain' ? ['bigrock', 'rock'] : theme === 'water' ? ['reeds'] : [];
  if (objs.length) {
    const keys = [0, 1, 2].flatMap((v) => objs.map((o) => scene.objTexture(o, v).key));
    const f0 = scene.textures.getFrame(keys[0]);
    const tw = f0.width * scale, th = f0.height * scale;
    const dense = theme === 'forest' ? 1 : theme === 'mountain' ? 1.8 : 2.6;
    const dx = tw * 0.58 * dense, dy = th * 0.34 * dense;
    // regiões (em px de mundo) de cada faixa; a de baixo fica NA FRENTE do jogador
    const bands = {
      top: new Phaser.Geom.Rectangle(-M - tw, -M - th, W + 2 * M + 2 * tw, M + th),
      bottom: new Phaser.Geom.Rectangle(-M - tw, H - th, W + 2 * M + 2 * tw, M + th * 2),
      left: new Phaser.Geom.Rectangle(-M - tw, -th, M + tw * 1.5, H + th),
      right: new Phaser.Geom.Rectangle(W - tw / 2, -th, M + tw * 1.5, H + th),
    };
    type Stamp = { key: string; x: number; y: number; s: number; tint: number };
    const lists: Record<keyof typeof bands, Stamp[]> = { top: [], bottom: [], left: [], right: [] };
    const rnd = new Phaser.Math.RandomDataGenerator([`border${W}x${H}`]);
    for (let y = -M; y <= H + M + th; y += dy) {
      const row = Math.round(y / dy);
      for (let x = -M; x <= W + M; x += dx) {
        const bx = x + (row % 2 ? dx / 2 : 0) + rnd.realInRange(-dx, dx) * 0.22;
        const by = y + rnd.realInRange(-dy, dy) * 0.25;
        // base da árvore precisa ficar FORA da área explorável (com o tronco junto da borda)
        // embaixo as copas ficam na frente do jogador: a árvore começa abaixo do
        // limite para a copa não cobrir a área jogável (o personagem nunca some)
        const outTop = by < -2, outBottom = by > H + th * 0.88;
        const outLeft = bx < -tw * 0.12, outRight = bx > W + tw * 0.12;
        if (!(outTop || outBottom || outLeft || outRight)) continue;
        const band: keyof typeof bands = outBottom ? 'bottom' : outTop ? 'top' : outLeft ? 'left' : 'right';
        // distância até a borda → mais escuro quanto mais fundo na mata
        const dist = Math.max(-by, by - H, -bx, bx - W, 0);
        lists[band].push({
          key: keys[rnd.between(0, keys.length - 1)], x: bx, y: by,
          s: scale * rnd.realInRange(0.95, 1.15), tint: lerpTint(dist / M, 0x60),
        });
      }
    }
    for (const name of Object.keys(bands) as (keyof typeof bands)[]) {
      const r = bands[name];
      const list = lists[name].sort((a, b) => a.y - b.y);
      if (!list.length) continue;
      const rt = scene.add.renderTexture(r.x, r.y, Math.ceil(r.width), Math.ceil(r.height)).setOrigin(0);
      for (const st of list) rt.stamp(st.key, undefined, st.x - r.x, st.y - r.y, { originX: 0.5, originY: 1, scale: st.s, tint: st.tint });
      // embaixo: na frente do jogador (as copas cobrem quem encosta na borda de baixo)
      rt.setDepth(name === 'bottom' ? Math.min(H + 400, 8900) : -1);
    }
  }
  return { theme, margin: M, bg };
}
