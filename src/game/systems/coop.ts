// Cooperativo dentro do mapa: mostra os outros jogadores da sala, envia a minha
// posição e aplica as missões concluídas pelos colegas.
import type { WorldScene } from '../scenes/WorldScene';
import type { Dir } from '../../data/types';
import { Actor } from './Actor';
import { store } from '../../core/store';
import { inRoom, myUid, netState, onPos, onStep, peer, sendPos, sendStep } from '../../net/net';

interface Remote { a: Actor; tx: number; ty: number; f: Dir; m: boolean; seen: number }

export function attachCoop(sc: WorldScene) {
  if (!inRoom()) return;
  const n = sc.def.n;
  const remotes = new Map<string, Remote>();

  const spawn = (uid: string, x: number, y: number): Remote | null => {
    const p = peer(uid);
    if (!p) return null;
    const a = new Actor(sc, 'coop:' + uid, p.name, p.look, x, y);
    a.setLabel(true);
    sc.extras.push(a);
    const r: Remote = { a, tx: x, ty: y, f: 'down', m: false, seen: sc.time.now };
    remotes.set(uid, r);
    // colega chegou no capítulo: manda o que eu já concluí (o progresso fica igual para todos)
    for (const id of sc.prog.steps) sendStep(n, id);
    return r;
  };
  const drop = (uid: string) => {
    const r = remotes.get(uid);
    if (!r) return;
    remotes.delete(uid);
    sc.extras = sc.extras.filter((e) => e !== r.a);
    r.a.destroy();
  };

  const offPos = onPos((m) => {
    if (m.uid === myUid()) return;
    if (m.ch !== n) return drop(m.uid);
    const r = remotes.get(m.uid) ?? spawn(m.uid, m.x, m.y);
    if (!r) return;
    r.tx = m.x;
    r.ty = m.y;
    r.f = (m.f as Dir) || 'down';
    r.m = !!m.m;
    r.seen = sc.time.now;
  });

  const offStep = onStep(async (m) => {
    if (m.ch !== n || m.uid === myUid()) return;
    const st = sc.def.steps.find((s) => s.id === m.id);
    if (!st || sc.prog.steps.includes(st.id)) return;
    const who = peer(m.uid)?.name ?? 'Um colega';
    store.toast(`${who} concluiu: ${st.title}`, '🤝');
    sc.abortChallengeFor(st.id);
    await sc.completeStep(st, true);
  });

  // envia a minha posição ~8x por segundo quando muda (e 1x por segundo parado)
  let last = { x: -1, y: -1, f: '', t: 0 };
  const sender = sc.time.addEvent({
    delay: 120, loop: true, callback: () => {
      const pl = sc.player;
      if (!pl?.sprite.active) return;
      const x = Math.round(pl.x), y = Math.round(pl.y), f = pl.facing;
      const now = sc.time.now;
      if (x === last.x && y === last.y && f === last.f && now - last.t < 1000) return;
      const m: 0 | 1 = Math.abs(x - last.x) + Math.abs(y - last.y) > 0 ? 1 : 0;
      last = { x, y, f, t: now };
      sendPos({ ch: n, x, y, f, m });
    },
  });

  // movimento suave até a última posição recebida; some quem saiu da sala
  const follow = (_t: number, dt: number) => {
    const peers = netState().room?.peers ?? [];
    for (const [uid, r] of remotes) {
      if (!peers.some((p) => p.uid === uid) || sc.time.now - r.seen > 15000) { drop(uid); continue; }
      const dx = r.tx - r.a.x, dy = r.ty - r.a.y, d = Math.hypot(dx, dy);
      if (d > 260) { r.a.teleport(r.tx, r.ty); r.a.walk(0, 0); r.a.face(r.f); continue; }
      if (d < 1.5) {
        if (r.a.moving || r.a.facing !== r.f) { r.a.walk(0, 0); r.a.face(r.f); }
        continue;
      }
      const sp = Math.min(Math.max(d * 9, 40), 320);
      // não passa do alvo neste quadro
      const k = Math.min(sp, d / Math.max(dt / 1000, 1 / 120)) / d;
      r.a.walk(dx * k, dy * k);
    }
  };
  sc.events.on('update', follow);

  sc.events.once('shutdown', () => {
    offPos();
    offStep();
    sender.remove();
    sc.events.off('update', follow);
    remotes.clear();
  });
}
