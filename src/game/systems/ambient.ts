// Moradores: gente que vive no mapa (anda devagar, conversa) para o mundo parecer habitado.
// Ficam longe dos pontos de missão, só em lugares alcançáveis e nunca entram em paredes.
import Phaser from 'phaser';
import type { WorldScene } from '../scenes/WorldScene';
import { Actor } from './Actor';
import { LOOKS } from '../../data/looks';
import { store } from '../../core/store';

const BIB_LOOKS = ['homem', 'homem2', 'homem3', 'mulher', 'mulher2', 'mulher3', 'idoso', 'idosa', 'crianca', 'crianca2', 'mercador', 'campones', 'pescador', 'viajante'];
const BIB_NAMES = ['Ana', 'Eliseu', 'Miriam', 'Tobias', 'Rebeca', 'Josué', 'Lia', 'Natanael', 'Raquel', 'Baruque', 'Sara', 'Jonas', 'Débora', 'Calebe', 'Ester', 'Gideão'];
const BIB_LINES = [
  'A paz esteja com você!',
  'Dizem que o Mestre passou por aqui. Curou até um paralítico!',
  'O pão de hoje saiu quentinho. Quer um pedaço?',
  'Cuidado com o sol do meio-dia, viajante.',
  'Já ouviu falar do Nazareno? Ele fala com autoridade.',
  'Meu filho foi pescar no lago e ainda não voltou.',
  'As ovelhas fugiram de novo... ai, ai.',
  'Que Deus abençoe a sua jornada.',
  'Os fariseus andam de olho em todo mundo.',
  'A colheita deste ano promete, graças a Deus.',
  'Ouvi dizer que ele multiplicou pães para uma multidão!',
  'Fique um pouco, a sombra da figueira é fresca.',
];
const REAL_LOOKS = ['refugiado', 'refugiada', 'mecanico', 'contrabandista', 'idosoReal', 'criancaReal', 'operadora'];
const REAL_NAMES = ['Davi', 'Lúcia', 'Tomé', 'Rute', 'Caio', 'Jéssica', 'Bento', 'Nina', 'Ítalo', 'Vera'];
const REAL_LINES = [
  'Não fala alto... os drones escutam tudo.',
  'Tem água limpa no setor 4, dizem.',
  'Meu irmão sumiu na última batida.',
  'Sem o chip ninguém compra nem vende. Some daqui rápido.',
  'Ainda existem os que oram, escondidos.',
  'A chuva queima a pele. Fica debaixo dos toldos.',
  'Eu guardei uma Bíblia de papel. Ninguém pode saber.',
  'Quando a sirene tocar, abaixa a cabeça e anda.',
];
const IN_LINES = ['Descansa um pouco, filho.', 'Aqui embaixo a gente ainda canta baixinho.', 'Fecha a porta devagar, por favor.'];

export function spawnAmbient(sc: WorldScene) {
  const def = sc.def;
  const amb = def.map.ambience;
  const real = amb === 'neon' || amb === 'shelter' || amb === 'cave';
  const inside = amb === 'shelter' || amb === 'cave';
  if (amb === 'cave') return;
  const stealth = def.steps.some((s) => (s.challenge as { kind?: string } | undefined)?.kind === 'stealth');
  const want = inside ? 2 : stealth ? 3 : real ? 6 : sc.worldW * sc.worldH > 2.5e6 ? 9 : 6;

  // raster de bloqueios (8 px): zonas de colisão + tiles sólidos
  const G = 8, W = Math.ceil(sc.worldW / G), H = Math.ceil(sc.worldH / G);
  const blk = new Uint8Array(W * H);
  for (const z of [...sc.walls.getChildren(), ...(sc.lowWalls?.getChildren() ?? [])] as Phaser.GameObjects.Zone[]) {
    const x0 = Math.floor((z.x - z.width / 2) / G), x1 = Math.ceil((z.x + z.width / 2) / G), y0 = Math.floor((z.y - z.height / 2) / G), y1 = Math.ceil((z.y + z.height / 2) / G);
    for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) blk[y * W + x] = 1;
  }
  if (sc.layer) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (sc.layer.getTileAtWorldXY(x * G + 4, y * G + 4)?.collides) blk[y * W + x] = 1;
  const freeAt = (x: number, y: number) => {
    for (const [dx, dy] of [[0, 0], [-8, 0], [8, 0], [0, -6], [-8, -6], [8, -6]]) {
      const cx = Math.floor((x + dx) / G), cy = Math.floor((y + dy) / G);
      if (cx < 1 || cy < 1 || cx >= W - 1 || cy >= H - 1 || blk[cy * W + cx]) return false;
    }
    return true;
  };
  // células alcançáveis a partir do início (passos de meia célula do capítulo)
  const C = sc.cellW / 2, cw = Math.ceil(sc.worldW / C), ch = Math.ceil(sc.worldH / C);
  const seen = new Uint8Array(cw * ch);
  const sp = sc.w(def.spawn);
  const start = Math.floor(sp.x / C) + Math.floor(sp.y / C) * cw;
  const q = [start];
  while (q.length) {
    const i = q.pop()!;
    if (seen[i]) continue;
    const x = i % cw, y = (i - x) / cw;
    if (i !== start && !freeAt((x + 0.5) * C, (y + 0.5) * C)) continue;
    seen[i] = 1;
    if (x > 0) q.push(i - 1);
    if (x < cw - 1) q.push(i + 1);
    if (y > 0) q.push(i - cw);
    if (y < ch - 1) q.push(i + cw);
  }
  // longe dos pontos importantes
  const busy: { x: number; y: number }[] = [sp];
  def.npcs.forEach((n) => busy.push(sc.w(n.at)));
  def.scrolls.forEach((s) => busy.push(sc.w(s.at)));
  def.steps.forEach((s) => s.at && busy.push(sc.w(s.at)));
  def.side.forEach((s) => s.findAt && busy.push(sc.w(s.findAt)));
  if (def.messageAt) busy.push(sc.w(def.messageAt));
  const cands: number[] = [];
  for (let i = 0; i < seen.length; i++) {
    if (!seen[i]) continue;
    const x = ((i % cw) + 0.5) * C, y = (Math.floor(i / cw) + 0.5) * C;
    if (busy.some((b) => Math.hypot(b.x - x, b.y - y) < sc.cellW * 3.2)) continue;
    cands.push(i);
  }
  let seed = def.n * 9301 + 49297;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const looks = real ? REAL_LOOKS : BIB_LOOKS, names = real ? REAL_NAMES : BIB_NAMES, lines = inside ? IN_LINES : real ? REAL_LINES : BIB_LINES;
  const placed: { x: number; y: number }[] = [];
  for (let k = 0; k < want && cands.length; k++) {
    let pick = -1;
    for (let t = 0; t < 40; t++) {
      const i = cands[Math.floor(rnd() * cands.length)];
      const x = ((i % cw) + 0.5) * C, y = (Math.floor(i / cw) + 0.5) * C;
      if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < sc.cellW * 5)) continue;
      pick = i;
      break;
    }
    if (pick < 0) break;
    const x = ((pick % cw) + 0.5) * C, y = (Math.floor(pick / cw) + 0.5) * C;
    placed.push({ x, y });
    const lookKey = looks[Math.floor(rnd() * looks.length)];
    const name = names[Math.floor(rnd() * names.length)];
    const id = `amb:${name}:${lookKey}`;
    const a = new Actor(sc, id, name, LOOKS[lookKey], x, y);
    a.face((['down', 'left', 'right', 'up'] as const)[Math.floor(rnd() * 4)]);
    sc.physics.add.collider(sc.player.sprite, a.sprite);
    sc.extras.push(a);
    const myLines = [lines[Math.floor(rnd() * lines.length)], lines[Math.floor(rnd() * lines.length)]];
    let talk = 0;
    const it = {
      x, y, r: 40, label: `Falar com ${name}`, noAura: true,
      act: async () => {
        a.faceTo(sc.player.x, sc.player.y);
        a.target = null;
        await store.dialog([{ who: id, text: myLines[talk++ % myLines.length] }]);
      },
    };
    sc.interactables.push(it);
    // passeio curto e seguro perto de casa
    const home = { x, y };
    const R = sc.cellW * 2.6;
    const clear = (tx: number, ty: number) => {
      const d = Math.hypot(tx - a.x, ty - a.y), n = Math.ceil(d / 6);
      for (let s = 1; s <= n; s++) if (!freeAt(a.x + ((tx - a.x) * s) / n, a.y + ((ty - a.y) * s) / n)) return false;
      return true;
    };
    const tick = () => {
      if (!a.sprite.active) return;
      it.x = a.x;
      it.y = a.y;
      if (!a.target && !sc.busy && rnd() < 0.6 && Math.hypot(sc.player.x - a.x, sc.player.y - a.y) > sc.cellW * 1.5) {
        for (let t = 0; t < 6; t++) {
          const ang = rnd() * Math.PI * 2, r = R * (0.3 + rnd() * 0.7);
          const tx = home.x + Math.cos(ang) * r, ty = home.y + Math.sin(ang) * r * 0.7;
          if (!clear(tx, ty)) continue;
          a.target = { x: tx, y: ty, speed: 24 };
          sc.time.delayedCall(4500, () => { if (a.target && !a.target.resolve) { a.target = null; a.walk(0, 0); } });
          break;
        }
      }
      sc.time.delayedCall(1800 + rnd() * 3200, tick);
    };
    sc.time.delayedCall(rnd() * 3000, tick);
    const follow = () => { it.x = a.x; it.y = a.y; };
    sc.events.on('update', follow);
    sc.events.once('shutdown', () => sc.events.off('update', follow));
  }
}
