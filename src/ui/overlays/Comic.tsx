// Cutscene em quadrinhos, estilo HQ vintage: papel envelhecido, retícula de
// pontos, cores desbotadas, caixas de narração amarelas e balões de fala.
// Os quadros são "fotos" da própria cena do jogo, tiradas na hora.
import { useEffect, useState } from 'react';
import { store, useStore, type ComicPanel } from '../../core/store';
import { sfx } from '../../audio/audio';
import { input } from '../../core/input';
import { speaker } from '../common';

const PAPER = '#efe0bb';
const INK = '#1a120c';

function Panel({ p, shown, chapter, delay }: { p: ComicPanel; shown: boolean; chapter: number; delay: number }) {
  const name = store.save?.player.name ?? 'Elias';
  const fix = (t?: string) => (t ?? '').replace(/\{nome\}/g, name);
  const who = p.who ? speaker(p.who, chapter) : null;
  const sys = p.who === 'eden' || p.who === 'sistema';
  return (
    <div
      className={`relative min-h-0 overflow-hidden transition-all duration-300 ${p.wide ? 'col-span-2' : ''} ${shown ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
      style={{ border: `3px solid ${INK}`, background: '#3a2a1c', boxShadow: '3px 3px 0 rgba(26,18,12,.35)', transitionDelay: `${delay}ms` }}
    >
      {p.img && (
        <img
          src={p.img}
          alt=""
          draggable={false}
          className="pixelated absolute inset-0 h-full w-full object-cover"
          style={{ filter: 'sepia(.55) contrast(1.2) saturate(.85) brightness(1.3)' }}
        />
      )}
      {/* retícula de pontos (impressão antiga) + manchas do papel */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(26,18,12,.28) 1px, transparent 1.4px)',
          backgroundSize: '4px 4px',
          mixBlendMode: 'multiply',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(60,36,14,.45) 100%)' }}
      />
      {p.caption && (
        <div
          className="absolute left-2 top-2 max-w-[78%] px-2 py-1 text-[11px] uppercase leading-snug sm:text-[13px]"
          style={{ background: '#f4d46c', border: `2px solid ${INK}`, color: INK, fontFamily: '"Special Elite", "Courier New", monospace', boxShadow: `2px 2px 0 ${INK}` }}
        >
          {fix(p.caption)}
          {p.ref && <span className="ml-1 normal-case italic opacity-80">— {p.ref}</span>}
        </div>
      )}
      {p.text && (
        <div className="absolute inset-x-2 bottom-2 flex justify-center sm:inset-x-4">
          <div
            className="relative max-w-[92%] rounded-[50%/38%] px-4 py-2 text-center sm:px-6 sm:py-3"
            style={{ background: sys ? '#1b0d12' : '#fffdf4', border: `2.5px solid ${INK}`, color: sys ? '#ff4a5e' : INK, boxShadow: `2px 2px 0 ${INK}` }}
          >
            {who && (
              <div className="mb-0.5 text-[11px] uppercase tracking-wider sm:text-xs" style={{ fontFamily: '"Bangers", Impact, sans-serif', color: sys ? '#ff8a9a' : '#8a2a10' }}>
                {who.name}
              </div>
            )}
            <div className="text-[13px] leading-snug sm:text-[15px]" style={{ fontFamily: '"Special Elite", "Courier New", monospace' }}>
              {p.ref ? '“' : ''}{fix(p.text)}{p.ref ? '”' : ''}
            </div>
            {p.ref && <div className="mt-0.5 text-[10px] italic opacity-75">{p.ref}</div>}
            {/* rabicho do balão */}
            <span
              className="absolute -top-[9px] left-[22%] h-4 w-4 rotate-45"
              style={{ background: sys ? '#1b0d12' : '#fffdf4', borderLeft: `2.5px solid ${INK}`, borderTop: `2.5px solid ${INK}` }}
            />
          </div>
        </div>
      )}
      {p.sfx && (
        <div
          className="pointer-events-none absolute right-3 top-3 -rotate-12 text-3xl sm:text-5xl"
          style={{ fontFamily: '"Bangers", Impact, sans-serif', color: '#ffd84a', WebkitTextStroke: `2px ${INK}`, textShadow: `3px 3px 0 ${INK}` }}
        >
          {p.sfx}
        </div>
      )}
    </div>
  );
}

export default function Comic() {
  const s = useStore();
  const c = s.ui.comic;
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(1); // quadros visíveis na página atual

  useEffect(() => { setPage(0); setShown(1); if (c) sfx('page'); }, [c]);

  const close = () => {
    if (!store.ui.comic) return;
    const r = store.ui.comic.resolve;
    store.setUi({ comic: null });
    r();
  };
  const advance = () => {
    if (!c) return;
    const pg = c.pages[page];
    if (shown < pg.panels.length) { setShown(shown + 1); sfx('blip'); return; }
    if (page + 1 < c.pages.length) { setPage(page + 1); setShown(1); sfx('page'); return; }
    close();
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (!store.ui.comic) return;
      if (input.matches(e, 'CONFIRM') || input.matches(e, 'INTERACT')) { e.preventDefault(); e.stopPropagation(); advance(); }
      else if (e.code === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    };
    window.addEventListener('keydown', h, true);
    return () => window.removeEventListener('keydown', h, true);
  });

  if (!c) return null;
  const pg = c.pages[page];
  const n = pg.panels.length;
  const rows = n === 1 ? 'grid-rows-1' : n === 2 && !pg.panels[0].wide ? 'grid-rows-1' : 'grid-rows-2';
  const ch = s.ui.chapter;
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/80 p-2 sm:p-5 fade-in" onClick={advance}>
      <div
        className="relative flex h-full max-h-[640px] w-full max-w-[1040px] flex-col p-2 sm:p-3"
        style={{
          background: `${PAPER} radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.35), transparent 60%)`,
          boxShadow: '0 10px 40px rgba(0,0,0,.6), inset 0 0 60px rgba(120,80,30,.35)',
          border: '1px solid #b8976a',
        }}
      >
        <div className="mb-1.5 flex items-center justify-between px-1" style={{ color: INK }}>
          <span className="text-lg tracking-wide sm:text-xl" style={{ fontFamily: '"Bangers", Impact, sans-serif' }}>
            MARCOS · O ÚLTIMO CHAMADO
          </span>
          <span className="text-[11px] sm:text-xs" style={{ fontFamily: '"Special Elite", monospace' }}>
            pág. {page + 1}/{c.pages.length}
          </span>
        </div>
        <div className={`grid min-h-0 flex-1 grid-cols-2 gap-2 sm:gap-3 ${rows}`}>
          {pg.panels.map((p, i) => (
            <Panel
              key={`${page}-${i}`}
              p={{ ...p, wide: n === 1 || (n === 3 && i === 0) || (n === 2 && !!pg.panels[0].wide) || (n === 3 ? false : !!p.wide) }}
              shown={i < shown}
              chapter={ch}
              delay={0}
            />
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] sm:text-xs" style={{ color: INK, fontFamily: '"Special Elite", monospace' }}>
          <button
            className="rounded px-2 py-0.5 hover:bg-black/10"
            style={{ border: `1.5px solid ${INK}` }}
            onClick={(e) => { e.stopPropagation(); close(); }}
          >
            Pular ⏭
          </button>
          <span className="animate-pulse">▶ clique ou Espaço</span>
        </div>
      </div>
    </div>
  );
}
