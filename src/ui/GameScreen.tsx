import { useEffect, useRef, useState } from 'react';
import Stamina from './hud/Stamina';
import { enterLandscapeFullscreen, isTouchDevice, toggleFullscreen } from './fullscreen';
import { store, useStore, isDevSession } from '../core/store';
import { bus } from '../core/bus';
import { input } from '../core/input';
import { lazy, Suspense } from 'react';
import type Phaser from 'phaser';

// Ferramentas DEV: módulo isolado; na versão final (__ENABLE_DEV_TOOLS__ = false)
// este import nem entra no pacote.
const DevLayer = __ENABLE_DEV_TOOLS__ ? lazy(() => import('../dev/DevLayer')) : null;
import { startGame, stopGame } from '../game/PhaserGame';
import { sfx } from '../audio/audio';
import Hud from './hud/Hud';
import Touch from './hud/Touch';
import Dialogue from './overlays/Dialogue';
import Panels from './overlays/Panels';
import Message from './overlays/Message';
import Cinematic from './overlays/Cinematic';
import Minigame from './minigames/Minigame';
import SystemAlert from './overlays/SystemAlert';
import NeuralLink from './overlays/NeuralLink';
import Letter from './overlays/Letter';
import Comic from './overlays/Comic';
import { getChapter } from '../data/chapters';
import { rainAmbience } from '../audio/audio';
import { useNet } from '../net/net';

export default function GameScreen() {
  const s = useStore();
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (host.current) startGame(host.current, s.ui.chapter);
    const st = getChapter(s.ui.chapter).story;
    rainAmbience(!!st && st.world === 'real' && st.rain !== false);
    return () => {
      rainAmbience(false, 600);
      stopGame();
      store.persist();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const u = store.ui;
      if (u.dialog || u.message || u.minigame || u.cinematic || u.neural || u.letter || u.alert || u.comic) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return; // combinações são dos atalhos DEV / navegador
      const toggle = (p: NonNullable<typeof u.panel>) => {
        sfx('open');
        store.setUi({ panel: u.panel === p ? null : p });
      };
      if (u.panel === 'pause') return; // na pausa, só o menu responde (inclusive ao ESC, em níveis)
      // ESC é fixo: abre a pausa ou fecha o painel aberto
      if (e.code === 'Escape') return toggle(u.panel ? (u.panel as any) : 'pause');
      // demais teclas: ações configuráveis (menu Controles)
      if (input.matches(e, 'INVENTORY')) toggle('inventory');
      else if (input.matches(e, 'MISSIONS')) bus.emit('toggle-quest');
      else if (input.matches(e, 'MAP')) toggle('map');
      else if (input.matches(e, 'JOURNAL')) toggle('journal');
      else if (input.matches(e, 'SCROLLS')) toggle('scrolls');
      else if (input.matches(e, 'LEGEND')) toggle('legend');
      else if (input.matches(e, 'FULLSCREEN')) toggleFullscreen();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);
  // celular/tablet: no primeiro toque entra em tela cheia deitada
  useEffect(() => {
    if (!isTouchDevice()) return;
    const once = () => { enterLandscapeFullscreen(); window.removeEventListener('pointerdown', once); };
    window.addEventListener('pointerdown', once);
    return () => window.removeEventListener('pointerdown', once);
  }, []);
  // pausa de verdade: com o menu de pausa aberto a simulação para (física, timers,
  // animações, NPCs); ao voltar, as teclas são soltas para não andar sozinho
  const paused = s.ui.panel === 'pause';
  useEffect(() => {
    const sc = (window as any).__game?.scene?.getScene('world') as Phaser.Scene | undefined;
    if (!sc?.sys?.settings) return;
    if (paused) { if (sc.sys.isActive()) sc.scene.pause(); }
    else if (sc.sys.isPaused()) sc.scene.resume();
    input.reset();
  }, [paused]);
  // salva ao fechar/recarregar a página
  useEffect(() => {
    const h = () => store.persist();
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, []);
  // aviso para girar o aparelho quando estiver em pé
  const [portrait, setPortrait] = useState(false);
  useEffect(() => {
    const check = () => setPortrait(isTouchDevice() && window.innerHeight > window.innerWidth);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  const u = s.ui;
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {portrait && (
        <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[#1a120c]/95 p-6 text-center text-[#fbe9c4]">
          <div className="rotate-90 animate-pulse text-6xl">📱</div>
          <div className="title text-xl font-bold">Gire o aparelho</div>
          <div className="text-sm opacity-85">O jogo é feito para jogar deitado (na horizontal), em tela cheia.</div>
          <button className="btn btn-gold px-4 py-2" onClick={() => enterLandscapeFullscreen()}>Tela cheia</button>
        </div>
      )}
      <div ref={host} className="absolute inset-0" />
      {/* faixas cinematográficas durante cenas */}
      <div className={`pointer-events-none absolute inset-x-0 top-0 z-20 bg-black transition-all duration-700 ${u.cutscene ? 'h-[9vh]' : 'h-0'}`} />
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-black transition-all duration-700 ${u.cutscene ? 'h-[9vh]' : 'h-0'}`} />
      {!u.cutscene && !u.message && <Hud />}
      {!u.cutscene && !u.message && !u.panel && !u.dialog && !u.minigame && !u.alert && !u.neural && !u.letter && !u.comic && <Stamina />}
      {!u.cutscene && !u.message && !u.panel && !u.dialog && !u.minigame && !u.alert && !u.neural && !u.letter && !u.comic && <Touch />}
      <Dialogue />
      <Panels />
      {u.message && <Message />}
      {u.minigame && <Minigame />}
      <Cinematic />
      <SystemAlert />
      <Letter />
      <Comic />
      <NeuralLink />
      {!u.cutscene && <CoopBadge chapter={u.chapter} />}
      {DevLayer && isDevSession() && <Suspense fallback={null}><DevLayer /></Suspense>}
      <div className="pointer-events-none absolute left-1/2 top-24 z-50 flex -translate-x-1/2 flex-col items-center gap-1.5 sm:top-20">
        {u.toast.map((t) => (
          <div key={t.id} className="wood fade-in flex items-center gap-2 px-3 py-1.5 text-sm">
            {t.icon && <span className="text-lg">{t.icon}</span>}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Selo da sala cooperativa: código e quem está no mesmo capítulo. */
function CoopBadge({ chapter }: { chapter: number }) {
  const n = useNet();
  const r = n.room;
  if (!r?.ready) return null;
  const here = r.peers.filter((p) => p.chapter === chapter).length;
  return (
    <div className="pointer-events-none absolute bottom-2 left-1/2 z-30 -translate-x-1/2 rounded bg-black/55 px-2 py-0.5 text-[11px] text-[#fbe9c4]">
      👥 Sala {r.code} · {here}/{r.peers.length} aqui
    </div>
  );
}
