import { useEffect, useRef, useState } from 'react';
import { store, useStore, isDevSession } from '../../core/store';
import { bus } from '../../core/bus';
import { sfx } from '../../audio/audio';
import Controls from './Controls';
import { getChapter } from '../../data/chapters';
import { breakdown, percent, requirements, resetChapterRun } from '../../core/progression';
import { restartChapter } from '../../game/PhaserGame';
import { Panel, Bar } from '../common';
import { ItemsList } from '../screens/Diary';
import { MiniMap } from '../hud/Hud';
import { SettingsContent } from '../screens/Misc';
import { DiaryContent } from '../screens/Diary';
import LegendContent, { SpecialMissions } from './Legend';

export default function Panels() {
  const s = useStore();
  const u = s.ui;
  if (!u.panel) return null;
  const close = () => store.setUi({ panel: null });
  const def = getChapter(u.chapter);
  const p = s.progress(u.chapter);

  if (u.panel === 'inventory') {
    return (
      <Panel title="Inventário" onClose={close}>
        <p className="mb-3 text-sm opacity-80">Cada personagem entrega um item. Ele será útil em um capítulo seguinte — mostre-o a quem precisar.</p>
        <ItemsList />
      </Panel>
    );
  }
  if (u.panel === 'map') {
    return (
      <Panel title={`Mapa — ${def.setting}`} onClose={close} wide>
        <div className="flex flex-col items-center gap-3">
          <div className="hidden sm:block"><MiniMap size={720} big /></div>
          <div className="sm:hidden"><MiniMap size={300} big /></div>
          <p className="text-sm">🔵 Você · ⭐ Objetivo · 🟠 Personagem da missão · 🟡 Pergaminho · ⚪ Personagens</p>
        </div>
      </Panel>
    );
  }
  if (u.panel === 'legend') {
    return (
      <Panel title="Missão lendária" onClose={close}>
        <LegendContent />
      </Panel>
    );
  }
  if (u.panel === 'journal' && def.story) {
    return (
      <Panel title="Diário de Missões" onClose={close} wide>
        <p className="ref">{def.story.label} · {def.setting}</p>
        <h3 className="title mb-2 text-xl font-bold">{def.title}</h3>
        <Bar value={percent(def, p) / 100} />
        <h4 className="title mt-3 font-bold">Missão principal</h4>
        <ul className="text-sm">
          {def.steps.map((st) => (
            <li key={st.id} className={p.steps.includes(st.id) ? 'opacity-60' : ''}>{p.steps.includes(st.id) ? '✔' : '○'} {st.title}</li>
          ))}
        </ul>
        {def.side.length > 0 && (
          <>
            <h4 className="title mt-3 font-bold">Missões secundárias</h4>
            <ul className="text-sm">{def.side.map((q) => <li key={q.id}>{p.side.includes(q.id) ? '✔' : '○'} {q.title} — <span className="opacity-75">{q.hint}</span></li>)}</ul>
          </>
        )}
        <SpecialMissions />
        <h4 className="title mt-3 font-bold">Lugares</h4>
        <ul className="text-sm">{def.zones.map((z) => <li key={z.id}>{p.zones.includes(z.id) ? '🧭 ' + z.name : '○ ???'}</li>)}</ul>
      </Panel>
    );
  }
  if (u.panel === 'journal') {
    const b = breakdown(def, p);
    const req = requirements(def, p);
    return (
      <Panel title="Diário de Missões" onClose={close} wide>
        <p className="ref">{def.ref} · {def.setting}</p>
        <h3 className="title mb-2 text-xl font-bold">{def.title}</h3>
        <Bar value={percent(def, p) / 100} />
        <p className="mb-3 mt-1 text-sm">{percent(def, p)}% concluído · {b.total}/1.000 PJ</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h4 className="title font-bold">Missões principais</h4>
            <ul className="text-sm">
              {def.steps.map((st) => (
                <li key={st.id} className={p.steps.includes(st.id) ? 'opacity-60' : ''}>
                  {p.steps.includes(st.id) ? '✔' : '○'} {st.title}
                </li>
              ))}
            </ul>
            <h4 className="title mt-3 font-bold">Missões secundárias</h4>
            <ul className="text-sm">
              {def.side.map((q) => (
                <li key={q.id}>{p.side.includes(q.id) ? '✔' : '○'} {q.title} — <span className="opacity-75">{q.hint}</span></li>
              ))}
            </ul>
            <h4 className="title mt-3 font-bold">Para desbloquear o próximo capítulo</h4>
            <ul className="text-sm">
              <li>{req.main ? '✔' : '○'} Concluir as missões principais</li>
              <li>{req.scrolls ? '✔' : '○'} Encontrar os registros bíblicos ({p.scrolls.length}/{def.scrolls.length})</li>
              <li>{req.message ? '✔' : '○'} Ler a Mensagem do Capítulo</li>
              <li>{req.quiz ? '✔' : '○'} Concluir o desafio de conhecimento</li>
            </ul>
            <SpecialMissions />
          </div>
          <div>
            <h4 className="title font-bold">Pontos de Jornada</h4>
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['Exploração', b.explore, 100, `${p.zones.length}/${def.zones.length} lugares`],
                  ['Missões principais', b.main, 250, ''],
                  ['Missões secundárias', b.side, 150, ''],
                  ['Diálogos e ensinamentos', b.dialog, 100, ''],
                  ['Pergaminhos', b.scroll, 100, ''],
                  ['Desafio de conhecimento', b.quiz, 200, ''],
                  ['Mensagem final', b.message, 100, ''],
                ].map(([k, v, m, x]) => (
                  <tr key={k as string} className="border-t border-[#7a5230]/30"><td>{k} <span className="text-xs opacity-60">{x}</span></td><td className="text-right font-bold">{v}/{m}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs opacity-70">Cada atividade pontua uma única vez. A melhor pontuação do capítulo fica salva.</p>
            <h4 className="title mt-3 font-bold">Lugares</h4>
            <ul className="text-sm">{def.zones.map((z) => <li key={z.id}>{p.zones.includes(z.id) ? '🧭 ' + z.name : '○ ???'}</li>)}</ul>
          </div>
        </div>
      </Panel>
    );
  }
  if (u.panel === 'scrolls') {
    return (
      <Panel title="Pergaminhos e Diário do Evangelho" onClose={close} wide>
        <DiaryContent />
      </Panel>
    );
  }
  return <PauseMenu chapter={u.chapter} close={close} />;
}

type PauseView = 'main' | 'settings' | 'controls' | 'confirm-title';

/**
 * Menu de pausa: ESC volta um nível por vez (submenu → pausa → jogo).
 * A simulação fica parada enquanto ele está aberto (ver GameScreen).
 */
function PauseMenu({ chapter, close }: { chapter: number; close: () => void }) {
  const [view, setView] = useState<PauseView>('main');
  const list = useRef<HTMLDivElement>(null);
  const viewRef = useRef(view);
  viewRef.current = view;

  // ESC em níveis (o menu de Controles trata o próprio ESC antes deste)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (viewRef.current === 'controls') return; // Controles trata o próprio ESC (captura, aviso de alterações)
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (viewRef.current === 'main') close();
        else setView('main');
        return;
      }
      // navegação por teclado no menu principal
      if (viewRef.current === 'main' && (e.code === 'ArrowDown' || e.code === 'ArrowUp')) {
        const btns = [...(list.current?.querySelectorAll('button') ?? [])] as HTMLButtonElement[];
        if (!btns.length) return;
        e.preventDefault();
        const i = btns.indexOf(document.activeElement as HTMLButtonElement);
        const n = e.code === 'ArrowDown' ? (i + 1) % btns.length : (i - 1 + btns.length) % btns.length;
        btns[n].focus();
        sfx('blip');
      }
    };
    window.addEventListener('keydown', h, true);
    return () => window.removeEventListener('keydown', h, true);
  }, [close]);

  // foco no primeiro botão ao abrir/voltar (setas + Enter funcionam de cara)
  useEffect(() => {
    if (view === 'main') (list.current?.querySelector('button') as HTMLButtonElement | null)?.focus();
  }, [view]);

  const item = 'w-full rounded-md border-2 border-[#7a5230] bg-[#fbf2da] px-4 py-2.5 text-center text-base font-bold text-[#3a2210] shadow-[0_2px_0_#7a5230] outline-none transition '
    + 'hover:-translate-y-0.5 hover:border-[#2a1a10] hover:bg-[#fff6dc] focus-visible:border-[#d9a441] focus-visible:ring-2 focus-visible:ring-[#d9a441] active:translate-y-0.5 active:shadow-none';
  const go = (v: PauseView) => { sfx('select'); setView(v); };

  if (view === 'settings') {
    return (
      <Panel title="Configurações" onClose={() => setView('main')}>
        <SettingsContent />
        <div className="mt-4 flex justify-end"><button className="btn" onClick={() => go('main')}>← Voltar</button></div>
      </Panel>
    );
  }
  if (view === 'controls') {
    return (
      <Panel title="Controles" wide>
        <Controls onClose={() => setView('main')} />
      </Panel>
    );
  }
  if (view === 'confirm-title') {
    return (
      <Panel title="Voltar ao menu principal?" onClose={() => setView('main')}>
        <p className="mb-4 text-sm">O progresso é salvo automaticamente. {isDevSession() ? 'A sessão DEV será encerrada e o save de testes descartado.' : ''}</p>
        <div className="flex justify-end gap-2">
          <button className="btn" onClick={() => go('main')}>Cancelar</button>
          <button className="btn btn-gold" onClick={() => { store.persist(); store.setUi({ panel: null, screen: 'title' }); }}>Menu principal</button>
        </div>
      </Panel>
    );
  }
  return (
    <Panel title="Jogo pausado" onClose={close}>
      <div ref={list} className="mx-auto flex max-w-sm flex-col gap-2.5">
        <button className={item} onClick={() => { sfx('select'); close(); }}>▶ Continuar</button>
        <button className={item} onClick={() => { sfx('select'); resetChapterRun(chapter); store.setUi({ panel: null }); restartChapter(chapter); }}>↺ Reiniciar capítulo</button>
        <button className={item} onClick={() => go('settings')}>⚙ Configurações</button>
        <button className={item} onClick={() => go('controls')}>⌨ Controles</button>
        {__ENABLE_DEV_TOOLS__ && isDevSession() && (
          <button className={item.replace('bg-[#fbf2da]', 'bg-[#f2d98a]')} onClick={() => { sfx('select'); close(); bus.emit('dev-panel', true); }}>🛠 Ferramentas DEV</button>
        )}
        <button className={item} onClick={() => go('confirm-title')}>⌂ Menu principal</button>
      </div>
      <p className="mt-4 text-center text-xs opacity-70">Esc — voltar ao jogo · ↑ ↓ e Enter para escolher</p>
    </Panel>
  );
}
