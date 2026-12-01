import { useEffect, useState } from 'react';
import { store, useStore } from './core/store';
import { loadBase } from './game/gfx/recolor';
import { setVolumes, unlockAudio } from './audio/audio';
import Title from './ui/screens/Title';
import Create from './ui/screens/Create';
import Chapters from './ui/screens/Chapters';
import Diary from './ui/screens/Diary';
import { Ranking, Achievements, Settings } from './ui/screens/Misc';
import Ending from './ui/screens/Ending';
import GameScreen from './ui/GameScreen';
import Online from './ui/screens/Online';
import { goChapter } from './ui/screens/Title';
import { initNet, onGo, setMyChapter } from './net/net';

export default function App() {
  const s = useStore();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loadBase().then(() => setReady(true));
    // multiplayer: restaura a conta e segue o anfitrião quando ele abre um capítulo
    initNet();
    const offGo = onGo((ch) => { if (store.save) goChapter(ch); });
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      offGo();
    };
  }, []);
  useEffect(() => {
    const st = s.save?.settings;
    if (st) setVolumes(st.music, st.sfx);
  }, [s.save?.settings.music, s.save?.settings.sfx]);

  // avisa a sala em que capítulo estou
  useEffect(() => { setMyChapter(s.ui.screen === 'game' ? s.ui.chapter : null); }, [s.ui.screen, s.ui.chapter]);

  if (!ready) {
    return (
      <div className="flex h-full items-center justify-center bg-[#1a120c] text-[#f2e4c0]">
        <p className="title animate-pulse text-xl tracking-widest">Desenrolando o pergaminho…</p>
      </div>
    );
  }
  const scr = s.ui.screen;
  return (
    <div className="relative h-full w-full">
      {scr === 'title' && <Title />}
      {scr === 'create' && <Create />}
      {scr === 'chapters' && <Chapters />}
      {scr === 'diary' && <Diary />}
      {scr === 'ranking' && <Ranking />}
      {scr === 'achievements' && <Achievements />}
      {scr === 'settings' && <Settings />}
      {scr === 'ending' && <Ending />}
      {scr === 'online' && <Online />}
      {scr === 'game' && <GameScreen key={s.ui.chapter} />}
      <div className="rotate-msg absolute inset-0 z-[200] flex-col items-center justify-center gap-3 bg-[#0a0610] p-6 text-center text-[#f6e3b0]">
        <div className="text-5xl" style={{ animation: 'floaty 2s ease-in-out infinite', transform: 'rotate(90deg)' }}>📱</div>
        <p className="title text-lg font-bold">Gire o telefone para deitar a tela</p>
        <p className="text-sm opacity-80">MARCOS — O Último Chamado foi feito para jogar com o celular deitado (paisagem).</p>
      </div>
    </div>
  );
}
