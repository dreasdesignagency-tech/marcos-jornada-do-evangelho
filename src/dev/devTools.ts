// FERRAMENTAS DE DESENVOLVIMENTO (isoladas).
// Só são carregadas quando __ENABLE_DEV_TOOLS__ é true (npm run dev / build:dev).
// Na versão final (npm run build) nada daqui entra no pacote.
import type { Look } from '../data/types';
import { store, isDevSession } from '../core/store';
import { getChapter, CHAPTERS } from '../data/chapters';
import { STORY } from '../data/story';
import { completeChapter } from '../core/progression';
import { PROLOGUE, CAVE } from '../core/story';
import { bus } from '../core/bus';
import { goChapter } from '../ui/screens/Title';
import { restartChapter } from '../game/PhaserGame';

// ---------------- campanha ----------------

/** Ordem oficial da campanha: prólogo → Marcos 1 → caverna → Marcos 2…16 (lida dos dados). */
export function campaignOrder(): number[] {
  const story = Object.keys(STORY).map(Number);
  const prologue = PROLOGUE.filter((n) => story.includes(n));
  const gospel = CHAPTERS.map((_, i) => i + 1);
  const extras = story.filter((n) => !prologue.includes(n as never) && n !== CAVE).sort((a, b) => a - b);
  return [...prologue, ...extras, gospel[0], ...(story.includes(CAVE) ? [CAVE] : []), ...gospel.slice(1)];
}

export function chapterLabel(n: number) {
  const d = getChapter(n);
  return d.story ? `${d.story.label} — ${d.title}` : `Marcos ${n} — ${d.title}`;
}

/** Checkpoints = início da fase + cada objetivo principal (na ordem oficial). */
export function checkpoints(n: number) {
  const d = getChapter(n);
  // checkpoint k = k objetivos concluídos → o próximo é steps[k]
  return [
    { i: 0, label: 'Início da fase' },
    ...d.steps.slice(1).map((s, k) => ({ i: k + 1, label: `Antes de: ${s.title}` })),
    ...(d.steps.length ? [{ i: d.steps.length, label: 'Todos os objetivos concluídos' }] : []),
  ];
}

// ---------------- presets (estado válido para testar) ----------------

function give(id: string | undefined) {
  const s = store.save;
  if (id && s && !s.inventory.includes(id)) s.inventory.push(id);
}

function giveStepItems(n: number, upTo: number) {
  const d = getChapter(n);
  for (const st of d.steps.slice(0, upTo)) {
    give(st.gives);
    if (st.npc) give(d.npcs.find((x) => x.id === st.npc)?.gives);
  }
}

function flag(f: string) {
  const s = store.save!;
  if (!s.story) s.story = { flags: [], fragments: [], letters: [] };
  if (!s.story.flags.includes(f)) s.story.flags.push(f);
}

/** Conclui uma fase como o jogador faria (sistema oficial de progressão). */
function completeAll(n: number) {
  const d = getChapter(n);
  const p = store.progress(n);
  p.steps = d.steps.map((s) => s.id);
  p.zones = d.zones.map((z) => z.id);
  p.scrolls = d.scrolls.map((s) => s.id);
  p.talked = d.npcs.map((x) => x.id);
  p.messageRead = true;
  p.quiz = { done: true, points: d.quiz.length * 60, firstTry: d.quiz.length };
  giveStepItems(n, d.steps.length);
  for (const x of d.npcs) give(x.gives);
  completeChapter(n);
  // marcos narrativos que acontecem no fim de cada etapa
  if (n === PROLOGUE[PROLOGUE.length - 1]) flag('connected');
  if (n === 1) flag('rastro');
  if (n === CAVE) { flag('letter-read'); flag('legend'); give('fragmento_1'); }
}

/** Monta um save DEV válido para começar na fase `n`, no checkpoint `cp`. */
export function applyPreset(n: number, cp: number) {
  const order = campaignOrder();
  const idx = order.indexOf(n);
  for (const prev of order.slice(0, Math.max(0, idx))) completeAll(prev);
  const d = getChapter(n);
  const p = store.progress(n);
  const k = Math.max(0, Math.min(cp, d.steps.length));
  p.steps = d.steps.slice(0, k).map((s) => s.id);
  if (k > 0) p.zones = [d.zones[0]?.id].filter(Boolean) as string[]; // já esteve ali (sem repetir a abertura)
  giveStepItems(n, k);
  store.persist();
}

// ---------------- sessão ----------------

export interface DevConfig { chapter: number; cp: number; speed: number; debug: boolean }
function makeDevState() {
  return {
    session: null as null | (DevConfig & { name: string; look: Look }),
    /** configuração escolhida ao criar a sessão (para "Reiniciar sessão DEV") */
    start: null as null | (DevConfig & { name: string; look: Look }),
    panel: false,
    info: false,
    infoFlags: { fps: true, pos: true, vel: true, state: true, frame: true, dir: true, z: true, objective: true, phase: true },
    speed: 1,
    paused: false,
    stepReq: 0,
  };
}
/** Estado DEV único (compartilhado mesmo se o módulo for recarregado pelo servidor de desenvolvimento). */
export const dev: ReturnType<typeof makeDevState> = ((window as any).__devState ??= makeDevState());
const emit = () => bus.emit('dev-changed');

/** Começa (ou recomeça) uma sessão DEV numa fase/checkpoint. */
export function devStart(name: string, look: Look, cfg: DevConfig) {
  dev.session = { ...cfg, name, look };
  dev.start = { ...cfg, name, look };
  dev.speed = cfg.speed;
  dev.paused = false;
  dev.stepReq = 0;
  dev.panel = false; // cada sessão começa limpa (estados temporários da anterior descartados)
  dev.info = cfg.debug;
  devLoad(cfg.chapter, cfg.cp);
}

/** Carrega uma fase/checkpoint com estado válido (save DEV novo; nada de teletransporte). */
export function devLoad(n: number, cp: number) {
  const ses = dev.session;
  if (!ses) return;
  ses.chapter = n;
  ses.cp = cp;
  store.beginDevSession(ses.name, ses.look); // save DEV limpo (eventos/flags da fase anterior somem)
  applyPreset(n, cp);
  const sameScreen = store.ui.screen === 'game' && store.ui.chapter === n;
  store.setUi({ dialog: null, comic: null, alert: null, cinematic: null, neural: false, letter: null, message: false, minigame: null, panel: null, counter: null, cutscene: false });
  if (sameScreen) restartChapter(n); // reinicia a cena: timers, NPCs e objetos são recriados (sem duplicar)
  else goChapter(n);
  emit();
}

export function devStep(delta: number) {
  const order = campaignOrder();
  const i = order.indexOf(store.ui.chapter);
  const n = order[Math.max(0, Math.min(order.length - 1, i + delta))];
  if (n !== undefined) devLoad(n, 0);
}
export const devRestartPhase = () => devLoad(store.ui.chapter, 0);
export const devRestartCheckpoint = () => devLoad(store.ui.chapter, dev.session?.cp ?? 0);
/** Recomeça a sessão DEV do zero, na fase/checkpoint/velocidade escolhidos ao criá-la. */
export const devRestartSession = () => { const s = dev.start; if (s) devStart(s.name, s.look, { chapter: s.chapter, cp: s.cp, speed: s.speed, debug: s.debug }); };

// ---------------- simulação ----------------

export const SPEEDS = [0.25, 0.5, 1, 1.5, 2, 3, 5];
export function setSpeed(v: number) { dev.speed = v; emit(); }
export function speedStep(dir: 1 | -1) {
  const i = SPEEDS.indexOf(dev.speed);
  setSpeed(SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, (i < 0 ? 2 : i) + dir))]);
}
export function setPaused(p: boolean) { dev.paused = p; emit(); }
export function stepOnce() { dev.paused = true; dev.stepReq++; emit(); }

/**
 * Controla o relógio do Phaser: a velocidade escala TUDO (física, animações,
 * timers, tweens, eventos), com passos de no máximo 1/60 s para não quebrar
 * colisões em velocidades altas. Menus e comandos continuam em tempo real.
 */
export function patchGameLoop(game: any) {
  if (!game?.loop || game.__devPatched) return;
  const orig = game.loop.callback;
  let simT = 0;
  game.loop.callback = (time: number, delta: number) => {
    if (!simT) simT = time;
    if (!isDevSession()) { simT += delta; return orig(simT, delta); }
    if (dev.paused) {
      if (dev.stepReq > 0) { dev.stepReq--; simT += 1000 / 60; orig(simT, 1000 / 60); }
      return;
    }
    const total = Math.min(delta, 50) * dev.speed;
    const n = Math.max(1, Math.ceil(total / (1000 / 60)));
    for (let i = 0; i < n; i++) { simT += total / n; orig(simT, total / n); }
  };
  game.__devPatched = true;
}

// ---------------- ferramentas da fase ----------------

export function world(): any { return (window as any).__game?.scene?.getScene('world'); }

/** Conclui o objetivo atual pelo fluxo normal da fase (com cena/itens). */
export async function completeObjective() {
  const sc = world();
  const st = sc?.currentStep?.();
  if (!sc || !st) return;
  if (sc.ch) sc.ch = null;
  await sc.completeStep(st);
  emit();
}
/** Avança o objetivo: recarrega a fase no próximo checkpoint (estado consistente). */
export function advanceObjective() {
  const sc = world();
  const d = getChapter(store.ui.chapter);
  const doneCount = d.steps.filter((s) => store.progress(store.ui.chapter).steps.includes(s.id)).length;
  if (!sc) return;
  devLoad(store.ui.chapter, Math.min(d.steps.length, doneCount + 1));
}
// acesso pelo console do navegador (só versões de desenvolvimento): window.__devTools
(window as any).__devTools = {
  dev, devStart, devLoad, devStep, setSpeed, setPaused, stepOnce, campaignOrder, checkpoints,
  completeObjective: () => completeObjective(), advanceObjective: () => advanceObjective(), skipDialog: () => skipDialog(),
};

/** Pula o diálogo/quadrinho/alerta atual. */
export function skipDialog() {
  const u = store.ui;
  for (const k of ['dialog', 'comic', 'alert'] as const) {
    const v = u[k] as { resolve: (x?: boolean) => void } | null | undefined;
    if (v) { store.setUi({ [k]: null }); v.resolve(true); }
  }
  if (u.cinematic) { store.setUi({ cinematic: null }); bus.emit('cinematic-closed'); }
}
