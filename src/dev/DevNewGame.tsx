// "Modo desenvolvedor" na tela de Novo jogo (só versões de desenvolvimento).
import { useState } from 'react';
import type { Look } from '../data/types';
import { campaignOrder, chapterLabel, checkpoints, devStart, SPEEDS } from './devTools';

export default function DevNewGame({ onActive }: { onActive: (start: ((name: string, look: Look) => void) | null) => void }) {
  const order = campaignOrder();
  const [on, setOn] = useState(false);
  const [chapter, setChapter] = useState(order[0]);
  const [cp, setCp] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [debug, setDebug] = useState(true);
  const sync = (o: boolean, c = chapter, k = cp, s = speed, d = debug) =>
    onActive(o ? (name, look) => devStart(name, look, { chapter: c, cp: k, speed: s, debug: d }) : null);
  return (
    <div className="rounded border-2 border-dashed border-[#b0201a]/70 bg-[#b0201a]/10 p-2 text-sm">
      <label className="flex items-center gap-2 font-bold text-[#8a1a12]">
        <input type="checkbox" checked={on} onChange={(e) => { setOn(e.target.checked); sync(e.target.checked); }} className="h-4 w-4 accent-[#b0201a]" />
        🛠 Modo desenvolvedor <span className="text-xs font-normal opacity-70">(versão interna · save separado)</span>
      </label>
      {on && (
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <label className="block">Capítulo / fase
            <select className="mt-0.5 w-full rounded border border-[#7a5230] bg-[#fbf2da] p-1" value={chapter}
              onChange={(e) => { const c = +e.target.value; setChapter(c); setCp(0); sync(true, c, 0); }}>
              {order.map((n) => <option key={n} value={n}>{chapterLabel(n)}</option>)}
            </select>
          </label>
          <label className="block">Checkpoint
            <select className="mt-0.5 w-full rounded border border-[#7a5230] bg-[#fbf2da] p-1" value={cp}
              onChange={(e) => { const k = +e.target.value; setCp(k); sync(true, chapter, k); }}>
              {checkpoints(chapter).map((c) => <option key={c.i} value={c.i}>{c.label}</option>)}
            </select>
          </label>
          <label className="block">Velocidade inicial
            <select className="mt-0.5 w-full rounded border border-[#7a5230] bg-[#fbf2da] p-1" value={speed}
              onChange={(e) => { const s = +e.target.value; setSpeed(s); sync(true, chapter, cp, s); }}>
              {SPEEDS.map((v) => <option key={v} value={v}>{String(v).replace('.', ',')}x</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 pt-4">
            <input type="checkbox" checked={debug} onChange={(e) => { setDebug(e.target.checked); sync(true, chapter, cp, speed, e.target.checked); }} className="h-4 w-4 accent-[#b0201a]" />
            Exibir informações de depuração
          </label>
        </div>
      )}
    </div>
  );
}
