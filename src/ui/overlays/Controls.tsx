// Menu de Controles: ver e personalizar as teclas de cada ação.
// Captura direta do teclado ("Pressione uma nova tecla"), conflitos com
// confirmação, Aplicar / Restaurar padrão / Voltar e aviso de alterações não aplicadas.
import { useEffect, useRef, useState } from 'react';
import { ACTION_GROUPS, RESERVED, input, keyName, type Action, type Binding } from '../../core/input';
import { sfx } from '../../audio/audio';

type Slot = 0 | 1;
type Conflict = { action: Action; slot: Slot; code: string; other: Action; otherSlot: Slot };

const ESSENTIAL = new Set(ACTION_GROUPS.flatMap((g) => g.actions.filter((a) => a.essential).map((a) => a.id)));

export default function Controls({ onClose }: { onClose: () => void }) {
  const [draft, setDraft] = useState<Record<Action, Binding>>(() => input.copy());
  const [capture, setCapture] = useState<{ action: Action; slot: Slot } | null>(null);
  const [conflict, setConflict] = useState<Conflict | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const dirty = JSON.stringify(draft) !== JSON.stringify(input.bindings);
  const st = useRef({ capture, conflict, leaving, dirty });
  st.current = { capture, conflict, leaving, dirty };

  const set = (a: Action, slot: Slot, code: string | null, d = draft) => {
    const n = { ...d, [a]: [...d[a]] as Binding };
    n[a][slot] = code;
    return n;
  };

  const assign = (a: Action, slot: Slot, code: string) => {
    const c = input.conflict(draft, a, code);
    if (c) { setConflict({ action: a, slot, code, other: c.action, otherSlot: c.slot }); return; }
    setDraft(set(a, slot, code));
    sfx('select');
  };

  const back = () => {
    if (st.current.dirty) setLeaving(true);
    else onClose();
  };

  // teclado: captura da nova tecla e ESC em níveis (cancela captura → fecha aviso → volta)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const s = st.current;
      if (s.capture) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.code === 'Escape') { setCapture(null); input.suspend(false); input.reset(); return; } // cancela, mantém a anterior
        if (RESERVED.has(e.code)) return;
        const cap = s.capture;
        setCapture(null);
        input.suspend(false);
        input.reset(); // a tecla capturada não dispara nenhuma ação depois
        assign(cap.action, cap.slot, e.code);
        return;
      }
      if (e.code !== 'Escape') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (s.conflict) setConflict(null);
      else if (s.leaving) setLeaving(false);
      else back();
    };
    window.addEventListener('keydown', h, true);
    return () => { window.removeEventListener('keydown', h, true); input.suspend(false); };
  });

  const startCapture = (a: Action, slot: Slot) => {
    sfx('blip');
    setMsg(null);
    setCapture({ action: a, slot });
    input.suspend(true); // a tecla não pode acionar a gameplay durante a captura
  };

  const removeSecondary = (a: Action) => setDraft(set(a, 1, null));

  const apply = () => {
    // nenhuma ação essencial pode ficar sem tecla
    const missing = [...ESSENTIAL].filter((a) => !draft[a][0] && !draft[a][1]);
    if (missing.length) { setMsg(`Defina uma tecla para: ${missing.map((a) => input.label(a)).join(', ')}.`); sfx('error'); return; }
    input.apply(draft);
    sfx('quest');
    setMsg('Controles aplicados e salvos.');
  };

  const resolve = (mode: 'swap' | 'replace') => {
    if (!conflict) return;
    const { action, slot, code, other, otherSlot } = conflict;
    let n = set(action, slot, code);
    // trocar: a outra ação recebe a tecla antiga desta; substituir: a outra fica sem essa tecla
    n = set(other, otherSlot, mode === 'swap' ? draft[action][slot] : null, n);
    if (ESSENTIAL.has(other) && !n[other][0] && !n[other][1]) {
      setMsg(`"${input.label(other)}" é essencial e ficaria sem tecla. Use "Trocar teclas".`);
      sfx('error');
      setConflict(null);
      return;
    }
    setDraft(n);
    setConflict(null);
    sfx('select');
  };

  const keyBtn = (a: Action, slot: Slot) => {
    const active = capture?.action === a && capture.slot === slot;
    const code = draft[a][slot];
    return (
      <button
        className={`min-w-[7.5rem] rounded border-2 px-2 py-1 text-sm font-bold transition active:scale-95 ${
          active ? 'animate-pulse border-[#d9a441] bg-[#2a1a10] text-[#ffe08a]' : 'border-[#7a5230] bg-[#fbf2da] hover:border-[#2a1a10] hover:bg-[#fff6dc]'
        }`}
        onClick={() => startCapture(a, slot)}
        aria-label={`${input.label(a)}: tecla ${slot ? 'secundária' : 'principal'} ${keyName(code)}`}
      >
        {active ? 'Pressione uma nova tecla' : keyName(code)}
      </button>
    );
  };

  return (
    <div className="relative">
      <p className="mb-3 text-sm opacity-80">Clique numa tecla e pressione a nova. <b>Esc</b> cancela. Esc também é a tecla fixa de pausa.</p>
      <div className="max-h-[52vh] space-y-4 overflow-y-auto pr-1">
        {ACTION_GROUPS.map((g) => (
          <div key={g.title}>
            <h4 className="title mb-1 border-b border-[#7a5230]/40 font-bold text-[#5a2a10]">{g.title}</h4>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs opacity-70"><th className="py-1 font-normal">Ação</th><th className="font-normal">Principal</th><th className="font-normal">Secundária</th></tr></thead>
              <tbody>
                {g.actions.map((x) => (
                  <tr key={x.id} className="border-t border-[#7a5230]/20">
                    <td className="py-1 pr-2">{x.label}</td>
                    <td className="py-1 pr-2">{keyBtn(x.id, 0)}</td>
                    <td className="py-1">
                      <span className="inline-flex items-center gap-1">
                        {keyBtn(x.id, 1)}
                        {draft[x.id][1] && (
                          <button className="rounded px-1 text-xs opacity-70 hover:bg-[#7a5230]/20 hover:opacity-100" title="Remover tecla secundária" onClick={() => removeSecondary(x.id)}>✕</button>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        <div>
          <h4 className="title mb-1 border-b border-[#7a5230]/40 font-bold text-[#5a2a10]">Fixas</h4>
          <p className="text-sm">Pausar / Cancelar: <b>Esc</b> (reservada).</p>
        </div>
      </div>
      {msg && <p className="mt-2 text-sm font-bold text-[#5a2a10]">{msg}</p>}
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button className="btn" onClick={() => { setDraft(input.defaults()); setMsg('Padrão restaurado — clique em Aplicar para salvar.'); sfx('blip'); }}>Restaurar padrão</button>
        <button className="btn" onClick={back}>Voltar</button>
        <button className="btn btn-gold" disabled={!dirty} onClick={apply}>Aplicar</button>
      </div>

      {conflict && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-4">
          <div className="parch max-w-sm p-4 text-center">
            <p className="mb-3 font-bold">A tecla {keyName(conflict.code)} já está atribuída à ação {input.label(conflict.other)}.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <button className="btn btn-gold" onClick={() => resolve('swap')}>Trocar teclas</button>
              <button className="btn" onClick={() => resolve('replace')}>Substituir</button>
              <button className="btn" onClick={() => setConflict(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
      {leaving && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-4">
          <div className="parch max-w-sm p-4 text-center">
            <p className="mb-3 font-bold">Há alterações nos controles que não foram aplicadas.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <button className="btn btn-gold" onClick={() => { apply(); if (!ESSENTIAL.size || [...ESSENTIAL].every((a) => draft[a][0] || draft[a][1])) onClose(); }}>Aplicar e sair</button>
              <button className="btn" onClick={onClose}>Descartar</button>
              <button className="btn" onClick={() => setLeaving(false)}>Continuar editando</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
