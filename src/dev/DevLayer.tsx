// Camada DEV dentro do jogo: etiqueta "DEV MODE", informações de depuração,
// painel de ferramentas e atalhos Alt+…  (só existe em versões de desenvolvimento)
import { useEffect, useState } from 'react';
import { store } from '../core/store';
import { bus } from '../core/bus';
import { input } from '../core/input';
import { getChapter } from '../data/chapters';
import {
  dev, SPEEDS, setSpeed, speedStep, setPaused, stepOnce, patchGameLoop, world, devLoad, devStep,
  devRestartPhase, devRestartCheckpoint, devRestartSession, completeObjective, advanceObjective, skipDialog,
  campaignOrder, chapterLabel, checkpoints,
} from './devTools';

/** Atalhos DEV. Alt+D, Alt+F e Alt+E abrem barra de endereço/menus do navegador no Windows,
 * por isso o painel usa Alt+Q e o passo da simulação usa Alt+S. */
export const DEV_SHORTCUTS: [string, string][] = [
  ['Alt + Q', 'Abrir/fechar painel DEV (no lugar de Alt+D, que foca a barra de endereço)'],
  ['Alt + N', 'Próxima fase'],
  ['Alt + B', 'Fase anterior'],
  ['Alt + R', 'Reiniciar fase'],
  ['Alt + ↑ / ↓', 'Aumentar / reduzir velocidade'],
  ['Alt + 0', 'Velocidade normal (1x)'],
  ['Alt + P', 'Pausar / retomar simulação'],
  ['Alt + S', 'Avançar um passo (no lugar de Alt+F, que abre o menu do navegador)'],
  ['Alt + I', 'Mostrar/esconder informações de depuração'],
  ['F8', 'Painel de depuração do protagonista (sobre o personagem)'],
];

function useDevTick(ms = 0) {
  const [, set] = useState(0);
  useEffect(() => {
    const off = bus.on('dev-changed', () => set((x) => x + 1));
    const t = ms ? window.setInterval(() => set((x) => x + 1), ms) : 0;
    return () => { off(); if (t) clearInterval(t); };
  }, [ms]);
}

export default function DevLayer() {
  useDevTick(200);
  // relógio da simulação controlável (a cada novo jogo/fase)
  useEffect(() => {
    const t = window.setInterval(() => patchGameLoop((window as any).__game), 300);
    patchGameLoop((window as any).__game);
    return () => clearInterval(t);
  }, []);
  // atalhos DEV
  useEffect(() => {
    const off = bus.on('dev-panel', (v: boolean) => { dev.panel = v; bus.emit('dev-changed'); });
    const h = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.code;
      const act: Record<string, () => void> = {
        KeyQ: () => { dev.panel = !dev.panel; },
        KeyN: () => devStep(1),
        KeyB: () => devStep(-1),
        KeyR: () => devRestartPhase(),
        ArrowUp: () => speedStep(1),
        ArrowDown: () => speedStep(-1),
        Digit0: () => setSpeed(1),
        Numpad0: () => setSpeed(1),
        KeyP: () => setPaused(!dev.paused),
        KeyS: () => stepOnce(),
        KeyI: () => { dev.info = !dev.info; },
      };
      const fn = act[k];
      if (!fn) return;
      e.preventDefault();
      e.stopPropagation();
      fn();
      bus.emit('dev-changed');
    };
    window.addEventListener('keydown', h, true);
    // Alt sozinho ativa o menu do navegador em alguns sistemas: evita durante a sessão DEV
    const up = (e: KeyboardEvent) => { if (e.key === 'Alt') e.preventDefault(); };
    window.addEventListener('keyup', up, true);
    return () => { off(); window.removeEventListener('keydown', h, true); window.removeEventListener('keyup', up, true); };
  }, []);

  return (
    <>
      <div className="pointer-events-none absolute bottom-1 left-1/2 z-[70] -translate-x-1/2 rounded bg-[#b0201a] px-2 py-0.5 font-mono text-[11px] font-bold tracking-widest text-white shadow">
        DEV MODE · {dev.paused ? 'PAUSADO' : `${dev.speed}x`}
      </div>
      {dev.info && <DevInfo />}
      {dev.panel && <DevPanel />}
    </>
  );
}

function DevInfo() {
  const sc = world();
  const p = sc?.player;
  const f = dev.infoFlags;
  const d = getChapter(store.ui.chapter);
  const lines: string[] = [];
  if (f.fps) lines.push(`FPS ${Math.round((window as any).__game?.loop?.actualFps ?? 0)} · velocidade ${dev.paused ? 'pausado' : dev.speed + 'x'}`);
  if (f.phase) lines.push(`Fase ${d.n} · ${d.title}`);
  if (f.objective) lines.push(`Objetivo: ${sc?.currentStep?.()?.title ?? '—'}`);
  if (p) {
    if (f.pos) lines.push(`Posição ${Math.round(p.x)}, ${Math.round(p.y)} (célula ${Math.floor(p.x / sc.cellW)}, ${Math.floor(p.y / sc.cellW)})`);
    if (f.vel) lines.push(`Velocidade ${Math.round(p.vel?.length?.() ?? 0)} · real ${Math.round(p.realSpeed ?? 0)}`);
    if (f.state) lines.push(`Estado ${p.state} ← ${p.prevState}`);
    if (f.frame) lines.push(`Quadro ${p.sprite?.frame?.name}`);
    if (f.dir) lines.push(`Direção ${p.dir8}`);
    if (f.z) lines.push(`Altura ${p.z?.toFixed(1)} · vz ${Math.round(p.vz ?? 0)} · chão ${p.jumpPhase === 'ground' ? 'sim' : 'não'} · agachado ${p.crouched ? 'sim' : 'não'}`);
  }
  return (
    <div className="pointer-events-none absolute left-1/2 top-1 z-[70] -translate-x-1/2 whitespace-pre rounded bg-black/75 px-2 py-1 font-mono text-[11px] leading-tight text-[#9fffb0]">
      {lines.join('\n')}
    </div>
  );
}

function Btn({ children, onClick, on }: { children: React.ReactNode; onClick: () => void; on?: boolean }) {
  return (
    <button
      className={`rounded border px-2 py-1 text-xs transition active:scale-95 ${on ? 'border-[#ffcf4a] bg-[#5a4210] text-[#ffe08a]' : 'border-[#4a5568] bg-[#1f2937] text-[#e5e7eb] hover:bg-[#374151]'}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <h4 className="mb-1 border-b border-[#4a5568] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#ffcf4a]">{title}</h4>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function DevPanel() {
  const order = campaignOrder();
  const [sel, setSel] = useState(store.ui.chapter);
  const [cp, setCp] = useState(0);
  const sc = world();
  const p = sc?.player;
  const f = dev.infoFlags;
  const flags: [keyof typeof f, string][] = [['fps', 'FPS'], ['pos', 'Posição'], ['vel', 'Velocidade'], ['state', 'Estado da animação'], ['frame', 'Quadro'], ['dir', 'Direção'], ['z', 'Altura do salto'], ['objective', 'Objetivo atual'], ['phase', 'Fase atual']];
  const inspect = (actions: Parameters<typeof input.force>[0][], ms: number, slow = false) => {
    if (slow) setSpeed(0.25);
    actions.forEach((a) => input.force(a, true));
    window.setTimeout(() => { actions.forEach((a) => input.force(a, false)); }, ms / Math.max(0.25, dev.speed));
  };
  return (
    <div className="absolute right-2 top-2 z-[75] max-h-[calc(100%-1rem)] w-[min(26rem,calc(100vw-1rem))] overflow-y-auto rounded-lg border border-[#4a5568] bg-[#111827]/95 p-3 text-[#e5e7eb] shadow-2xl">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-bold text-[#ffcf4a]">🛠 Ferramentas DEV</h3>
        <Btn onClick={() => { dev.panel = false; bus.emit('dev-changed'); }}>✕ Fechar (Alt+Q)</Btn>
      </div>

      <Section title="Progressão">
        <select className="w-full rounded bg-[#1f2937] p-1 text-xs" value={sel} onChange={(e) => { setSel(+e.target.value); setCp(0); }}>
          {order.map((n) => <option key={n} value={n}>{chapterLabel(n)}</option>)}
        </select>
        <select className="w-full rounded bg-[#1f2937] p-1 text-xs" value={cp} onChange={(e) => setCp(+e.target.value)}>
          {checkpoints(sel).map((c) => <option key={c.i} value={c.i}>{c.label}</option>)}
        </select>
        <Btn onClick={() => devLoad(sel, cp)}>▶ Carregar fase/checkpoint</Btn>
        <Btn onClick={() => devStep(-1)}>◀ Fase anterior</Btn>
        <Btn onClick={() => devStep(1)}>Próxima fase ▶</Btn>
        <Btn onClick={devRestartPhase}>↺ Reiniciar fase</Btn>
        <Btn onClick={devRestartCheckpoint}>↺ Reiniciar checkpoint</Btn>
        <Btn onClick={() => { void completeObjective(); }}>✔ Concluir objetivo atual</Btn>
        <Btn onClick={advanceObjective}>⏭ Avançar objetivo</Btn>
        <Btn onClick={skipDialog}>⏩ Ignorar diálogo atual</Btn>
      </Section>

      <Section title="Velocidade da simulação">
        {SPEEDS.map((v) => <Btn key={v} on={dev.speed === v} onClick={() => setSpeed(v)}>{String(v).replace('.', ',')}x</Btn>)}
      </Section>

      <Section title="Controle de testes">
        <Btn on={dev.paused} onClick={() => setPaused(true)}>⏸ Pausar</Btn>
        <Btn onClick={() => setPaused(false)}>▶ Retomar</Btn>
        <Btn onClick={stepOnce}>⏯ Avançar 1 passo</Btn>
        <Btn onClick={() => setSpeed(1)}>1x Velocidade normal</Btn>
        <Btn onClick={devRestartSession}>⟲ Reiniciar sessão DEV</Btn>
      </Section>

      <Section title="Depuração (na tela)">
        <Btn on={dev.info} onClick={() => { dev.info = !dev.info; bus.emit('dev-changed'); }}>{dev.info ? 'Ocultar informações' : 'Mostrar informações'}</Btn>
        {flags.map(([k, label]) => (
          <Btn key={k} on={f[k]} onClick={() => { f[k] = !f[k]; dev.info = true; bus.emit('dev-changed'); }}>{label}</Btn>
        ))}
        <Btn on={!!p?.debug} onClick={() => { if (p) p.debug = !p.debug; bus.emit('dev-changed'); }}>Rótulo sobre o personagem (F8)</Btn>
      </Section>

      <Section title="Inspeção do protagonista">
        {p ? (
          <div className="w-full rounded bg-black/40 p-2 font-mono text-[11px] leading-tight text-[#9fffb0]">
            animação {p.state} ← {p.prevState} ({p.stateT?.toFixed(2)}s) · quadro {p.sprite?.frame?.name} · direção {p.dir8}<br />
            vel. horizontal {Math.round(p.vel?.x ?? 0)}, {Math.round(p.vel?.y ?? 0)} · real {Math.round(p.realSpeed ?? 0)}<br />
            vel. vertical {Math.round(p.vz ?? 0)} · altura {p.z?.toFixed(1)} · chão {p.jumpPhase === 'ground' ? 'sim' : 'não'} · agachado {p.crouched ? 'sim' : 'não'}
          </div>
        ) : <p className="text-xs opacity-70">Sem protagonista nesta tela.</p>}
        <Btn on={dev.paused} onClick={() => setPaused(!dev.paused)}>{dev.paused ? '▶ Descongelar' : '❄ Congelar'}</Btn>
        <Btn onClick={stepOnce}>+1 quadro</Btn>
        <Btn on={dev.speed === 0.25} onClick={() => setSpeed(dev.speed === 0.25 ? 1 : 0.25)}>🐢 Câmera lenta</Btn>
        <Btn onClick={() => inspect(['MOVE_RIGHT'], 1500)}>Testar caminhada</Btn>
        <Btn onClick={() => inspect(['MOVE_RIGHT', 'RUN'], 1500)}>Testar corrida</Btn>
        <Btn onClick={() => inspect(['CROUCH'], 1500)}>Testar agachamento</Btn>
        <Btn onClick={() => input.tap('JUMP')}>Testar salto</Btn>
        <Btn onClick={() => { setSpeed(0.25); input.tap('JUMP'); }}>Testar aterrissagem (lento)</Btn>
      </Section>

      <Section title="Atalhos DEV">
        <table className="w-full text-[11px]">
          <tbody>{DEV_SHORTCUTS.map(([k, d]) => <tr key={k}><td className="pr-2 font-mono text-[#ffcf4a]">{k}</td><td>{d}</td></tr>)}</tbody>
        </table>
      </Section>
    </div>
  );
}
