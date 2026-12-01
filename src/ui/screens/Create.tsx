// VIAJANTE TEMPORAL — criador de personagem.
// Esquerda: prévia animada (direção + animação), Aleatório, Restaurar padrão e nome.
// Direita: abas Aparência · Cabelo · Vestuário · Acessórios (só esta área rola).
// Rodapé fixo: Voltar / Começar o prólogo.
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

// Opção "Modo desenvolvedor": módulo DEV isolado (fora da versão final)
const DevNewGame = __ENABLE_DEV_TOOLS__ ? lazy(() => import('../../dev/DevNewGame')) : null;
import type { Look } from '../../data/types';
import { DEFAULT_LOOK, SKIN, HAIR, TUNIC } from '../../data/looks';
import { recolor, FW, FH } from '../../game/gfx/recolor';
import { buildCharSheet, V_NORMAL, V_LIFT, V_CROUCH, V_INHALE, V_BLINK, type Dir8, ROW8 } from '../../game/gfx/charFrames';
import {
  BODY_TYPES, HAIR_STYLES, OUTFITS, CLOAKS, CLOAK_COLORS, GLASSES, BEARDS, SHOES, withDefaults,
} from '../../game/gfx/appearance';
import { defaultName, isDefaultName } from '../../core/hero';
import { store } from '../../core/store';
import { sfx } from '../../audio/audio';
import { goChapter } from './Title';
import { Motes } from '../common';

/** cores de detalhe (cintos, alças, botas) */
const DETAIL = ['#3a2a1a', '#5a3a22', '#8a5a3a', '#2a2420', '#4a3424', '#6a6a70', '#b08a4a'];

// ---------------- prévia ----------------

/** Prévia simples (4 direções girando) — usada também em outras telas. */
export function SpritePreview({ look, scale = 5 }: { look: Look; scale?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const sheet = useMemo(() => recolor(look), [look]);
  useEffect(() => {
    let f = 0, raf = 0, last = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 140) return;
      last = now;
      const c = ref.current;
      if (!c) return;
      const g = c.getContext('2d')!;
      g.imageSmoothingEnabled = false;
      g.clearRect(0, 0, c.width, c.height);
      const row = [0, 1, 3, 2][Math.floor((now - t0) / 2400) % 4];
      f = (f + 1) % 4;
      g.drawImage(sheet, f * FW, row * FH, FW, FH, 0, 0, FW * scale, FH * scale);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [sheet, scale]);
  return <canvas ref={ref} width={FW * scale} height={FH * scale} className="pixelated" />;
}

type Anim = 'idle' | 'walk' | 'run' | 'crouch' | 'jump';
const ANIMS: { id: Anim; label: string }[] = [
  { id: 'idle', label: 'Parado' }, { id: 'walk', label: 'Caminhando' }, { id: 'run', label: 'Correndo' },
  { id: 'crouch', label: 'Agachando' }, { id: 'jump', label: 'Pulando' },
];
/** giro no sentido horário (setas da prévia) */
const TURN: Dir8[] = ['down', 'downleft', 'left', 'upleft', 'up', 'upright', 'right', 'downright'];

/** Prévia grande: mesmas folhas e variantes do jogo (8 direções, agachar, pulo, respiração, piscada). */
function BigPreview({ look, dir, anim, scale = 4 }: { look: Look; dir: Dir8; anim: Anim; scale?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const frames = useMemo(() => buildCharSheet(recolor(look)), [look]);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const H = FH * scale + 14 * scale;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const c = ref.current;
      if (!c) return;
      const t = now - t0;
      const g = c.getContext('2d')!;
      g.imageSmoothingEnabled = false;
      g.clearRect(0, 0, c.width, c.height);
      let variant = V_NORMAL, col = 0, lift = 0;
      if (anim === 'idle') {
        variant = t % 3600 > 3450 ? V_BLINK : Math.floor(t / 900) % 2 ? V_INHALE : V_NORMAL;
      } else if (anim === 'walk') {
        col = Math.floor(t / 150) % 4;
      } else if (anim === 'run') {
        col = Math.floor(t / 90) % 4;
        variant = col % 2 ? V_LIFT : V_NORMAL;
      } else if (anim === 'crouch') {
        const k = Math.min(2, Math.floor((t % 2400) / 140));
        variant = (t % 2400) < 1900 ? V_CROUCH[k] : V_CROUCH[0];
      } else if (anim === 'jump') {
        const p = (t % 1100) / 550; // 0..2 (pulo de 0,55 s + pausa)
        if (p < 1) { lift = 4 * p * (1 - p) * 14; variant = V_LIFT; col = 1; }
      }
      const sx = col * FW, sy = (variant * 8 + ROW8[dir]) * FH;
      // sombra
      const sh = 1 - lift / 22;
      g.fillStyle = 'rgba(30,20,10,.32)';
      g.beginPath();
      g.ellipse(c.width / 2, H - 9 * scale, 9 * scale * sh, 2.5 * scale * sh, 0, 0, Math.PI * 2);
      g.fill();
      g.drawImage(frames, sx, sy, FW, FH, (c.width - FW * scale) / 2, H - 9 * scale - (FH - 2) * scale - lift * scale, FW * scale, FH * scale);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [frames, dir, anim, scale]);
  return <canvas ref={ref} width={FW * scale + 8 * scale} height={FH * scale + 14 * scale} className="pixelated max-h-full max-w-full object-contain" style={{ height: '100%', width: 'auto' }} />;
}

/** miniatura (rosto ou corpo inteiro) de um visual */
function Thumb({ look, part = 'body', row = 0 }: { look: Look; part?: 'face' | 'body' | 'feet'; row?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify(look) + part + row;
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const sheet = recolor(look);
    const g = c.getContext('2d')!;
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, c.width, c.height);
    const [sx, sy, w, h] = part === 'face' ? [6, 4, 20, 26] : part === 'feet' ? [6, 30, 20, 18] : [2, 2, 28, 46];
    const s = Math.min(c.width / w, c.height / h);
    g.drawImage(sheet, sx, row * FH + sy, w, h, (c.width - w * s) / 2, (c.height - h * s) / 2, w * s, h * s);
  }, [key]);
  return <canvas ref={ref} width={56} height={part === 'body' ? 84 : 56} className="pixelated mx-auto block h-auto w-full max-w-[56px]" />;
}

// ---------------- controles ----------------

function Section({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="mb-3">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <h3 className="title text-sm font-bold text-[#5a2a10]">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

function Swatches({ label, colors, value, onPick }: { label: string; colors: string[]; value: string; onPick: (c: string) => void }) {
  // value vazio = cor original da skin (nenhuma amostra marcada)
  const custom = !!value && !colors.some((c) => c.toLowerCase() === value.toLowerCase());
  return (
    <div className="flex flex-wrap gap-1.5">
      {colors.map((c) => (
        <button
          key={c}
          aria-label={`${label} ${c}`}
          title={c}
          onClick={() => { sfx('blip'); onPick(c); }}
          className={`h-7 w-7 rounded border-2 transition ${value.toLowerCase() === c.toLowerCase() ? 'scale-110 border-[#2a1a10] ring-2 ring-[#d9a441]' : 'border-[#7a5230]'}`}
          style={{ background: c }}
        />
      ))}
      <label
        className={`relative h-7 w-7 cursor-pointer overflow-hidden rounded border-2 border-dashed text-center text-base leading-6 ${custom ? 'border-[#2a1a10] ring-2 ring-[#d9a441]' : 'border-[#7a5230]'}`}
        title="Cor personalizada"
        style={custom ? { background: value } : undefined}
      >
        <span className="mix-blend-difference text-white">+</span>
        <input type="color" aria-label={`${label}: cor personalizada`} className="absolute inset-0 cursor-pointer opacity-0" value={value || '#4a3020'} onChange={(e) => onPick(e.target.value)} />
      </label>
    </div>
  );
}

function Cards<T extends string>({ items, value, onPick, thumb, cols = 4 }: {
  items: { id: T; label: string }[]; value: T; onPick: (id: T) => void; thumb?: (id: T) => ReactNode; cols?: number;
}) {
  return (
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => { sfx('blip'); onPick(it.id); }}
          aria-pressed={value === it.id}
          className={`flex flex-col items-center gap-0.5 rounded border-2 p-1 text-[11px] leading-tight transition ${value === it.id ? 'border-[#2a1a10] bg-[#d9a441]/40 ring-2 ring-[#d9a441]' : 'border-[#7a5230] bg-[#fbf2da]/60 hover:bg-[#fbf2da]'}`}
        >
          {thumb?.(it.id)}
          <span className="text-center">{it.label}</span>
        </button>
      ))}
    </div>
  );
}

// ---------------- tela ----------------

type Tab = 'look' | 'hair' | 'outfit' | 'acc';
const TABS: { id: Tab; label: string }[] = [
  { id: 'look', label: 'Aparência' }, { id: 'hair', label: 'Cabelo' }, { id: 'outfit', label: 'Vestuário' }, { id: 'acc', label: 'Acessórios' },
];

/** visual padrão completo (todos os campos com id estável) */
function defaultLook(body: 'm' | 'f' = 'm'): Look {
  return {
    ...DEFAULT_LOOK, body, // couro sem cor = couro original da skin hairStyle: body === 'f' ? 'long' : 'messy', outfit: 'survivor',
    cloak: 'scarf', glasses: 'none', beard: 'none', shoes: 'boots',
  };
}

const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];

/** Aleatório: combinações válidas e harmônicas (não mexe no nome nem no modo DEV). */
function randomLook(): Look {
  const body = Math.random() < 0.5 ? 'm' : 'f';
  const outfit = pick(OUTFITS);
  const hairStyle = body === 'f'
    ? pick(['long', 'long', 'ponytail', 'ponytail', 'bun', 'fringe', 'wavy', 'curly', 'classic'] as const)
    : pick(['messy', 'messy', 'classic', 'fade', 'side', 'wavy', 'curly', 'fringe'] as const);
  return {
    skin: pick(SKIN),
    hair: pick(HAIR),
    body,
    hairStyle,
    outfit: outfit.id,
    tunic: Math.random() < 0.6 ? outfit.tunic : pick(TUNIC),
    leather: outfit.leather ?? pick(DETAIL),
    cloak: pick(['scarf', 'scarf', 'short', 'long', 'none'] as const),
    mantle: pick(CLOAK_COLORS),
    glasses: Math.random() < 0.2 ? pick(['round', 'rect', 'thin', 'dark'] as const) : 'none',
    beard: body === 'm' && Math.random() < 0.3 ? pick(['stubble', 'short', 'goatee', 'full', 'long'] as const) : 'none',
    shoes: outfit.shoes ?? (Math.random() < 0.7 ? 'boots' : pick(['travel', 'shoes'] as const)),
  };
}

export default function Create() {
  const [look, setLook] = useState<Look>(() => defaultLook('m'));
  const [name, setName] = useState<string>(defaultName('m'));
  /** o jogador digitou um nome próprio? (aí o nome não muda mais sozinho) */
  const [customName, setCustomName] = useState(false);
  const [tab, setTab] = useState<Tab>('look');
  const [dir, setDir] = useState<Dir8>('down');
  const [anim, setAnim] = useState<Anim>('idle');
  const app = withDefaults(look);
  const body = app.body;

  const set = (p: Partial<Look>) => setLook((l) => ({ ...l, ...p }));
  // nome padrão acompanha o corpo enquanto o jogador não escrever um nome próprio
  useEffect(() => { if (!customName) setName(defaultName(body)); }, [body, customName]);

  const setBody = (b: 'm' | 'f') => {
    setLook((l) => ({
      ...l,
      body: b,
      // cabelo padrão acompanha o corpo; barba some no corpo feminino
      hairStyle: b === 'f' && (l.hairStyle ?? 'messy') === 'messy' ? 'long' : b === 'm' && l.hairStyle === 'long' ? 'messy' : l.hairStyle,
      beard: b === 'f' ? 'none' : l.beard,
    }));
  };
  const setOutfit = (id: NonNullable<Look['outfit']>) => {
    const o = OUTFITS.find((x) => x.id === id)!;
    set({ outfit: id, tunic: o.tunic, leather: o.leather, shoes: o.shoes ?? 'boots' });
  };
  const random = () => { setLook(randomLook()); sfx('select'); };
  const restore = () => { setLook(defaultLook(body)); sfx('select'); };

  const [devStart, setDevStart] = useState<((name: string, look: Look) => void) | null>(null);
  const start = () => {
    const nm = name.trim().slice(0, 20) || defaultName(body);
    sfx('quest');
    if (__ENABLE_DEV_TOOLS__ && devStart) { devStart(nm, look); return; } // sessão DEV: save separado
    store.startNew(nm, look);
    goChapter(101);
  };
  const turn = (d: 1 | -1) => { sfx('blip'); setDir((x) => TURN[(TURN.indexOf(x) + d + TURN.length) % TURN.length]); };

  // variações para as miniaturas (só a aba aberta é desenhada)
  const v = (p: Partial<Look>): Look => ({ ...look, ...p });

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#3a2616,#120b06)] p-2 sm:p-3">
      <Motes n={14} />
      <div className="parch relative z-10 flex h-full max-h-[680px] w-full max-w-5xl flex-col overflow-hidden p-3 sm:p-4 fade-in">
        <h2 className="title shrink-0 text-center text-lg font-bold text-[#5a2a10] sm:text-2xl [@media(max-height:480px)]:text-base">Viajante temporal</h2>

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(150px,34%)_1fr] gap-3 pt-2">
          {/* ---------- esquerda: prévia ---------- */}
          <div className="flex min-h-0 flex-col items-center gap-1.5">
            <div className="relative flex min-h-[130px] w-full flex-1 items-center justify-center overflow-hidden rounded-lg border-2 border-[#7a5230] bg-[#c9b07a]/50 p-1">
              <button className="btn absolute left-1 top-1/2 z-10 -translate-y-1/2 px-2 py-1 text-sm" aria-label="Girar para a esquerda" onClick={() => turn(-1)}>◀</button>
              <div className="absolute inset-1 flex items-center justify-center">
                <BigPreview look={look} dir={dir} anim={anim} />
              </div>
              <button className="btn absolute right-1 top-1/2 z-10 -translate-y-1/2 px-2 py-1 text-sm" aria-label="Girar para a direita" onClick={() => turn(1)}>▶</button>
            </div>
            <label className="flex w-full items-center gap-2 text-xs">
              <span className="title font-bold">Animação</span>
              <select
                value={anim}
                onChange={(e) => { sfx('blip'); setAnim(e.target.value as Anim); }}
                className="min-w-0 flex-1 cursor-pointer rounded border-2 border-[#7a5230] bg-[#fbf2da] px-1 py-0.5 text-sm outline-none focus:border-[#2a1a10]"
              >
                {ANIMS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
              </select>
            </label>
            <div className="flex w-full gap-1.5">
              <button className="btn flex-1 px-1 py-1 text-[11px] leading-tight" onClick={random}>🎲 Aleatório</button>
              <button className="btn flex-1 px-1 py-1 text-[11px] leading-tight" onClick={restore}>↺ Restaurar padrão</button>
            </div>
            <label className="flex w-full items-center gap-2">
              <span className="title text-xs font-bold">Nome</span>
              <input
                value={name}
                maxLength={20}
                placeholder={defaultName(body)}
                aria-label="Nome do protagonista"
                onChange={(e) => { setName(e.target.value); setCustomName(!isDefaultName(e.target.value)); }}
                className="min-w-0 flex-1 rounded border-2 border-[#7a5230] bg-[#fbf2da] px-2 py-0.5 text-base outline-none focus:border-[#2a1a10]"
              />
            </label>
            <p className="text-center text-[11px] leading-tight opacity-80 [@media(max-height:560px)]:hidden">
              {name.trim() || defaultName(body)}, 21 anos, carrega o pingente da irmã. Nome e aparência podem ser alterados.
            </p>
          </div>

          {/* ---------- direita: abas ---------- */}
          <div className="flex min-h-0 flex-col">
            <div className="flex shrink-0 gap-1" role="tablist">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => { sfx('blip'); setTab(t.id); }}
                  className={`title flex-1 rounded-t border-2 border-b-0 px-1 py-1 text-xs font-bold sm:text-sm ${tab === t.id ? 'border-[#7a5230] bg-[#fbf2da] text-[#5a2a10]' : 'border-[#7a5230]/60 bg-[#c9b07a]/50 opacity-80'}`}
                >{t.label}</button>
              ))}
            </div>
            <div className="scrollbar min-h-0 flex-1 overflow-y-auto rounded-b border-2 border-[#7a5230] bg-[#fbf2da]/70 p-2.5" role="tabpanel">
              {tab === 'look' && (<>
                <Section title="Tipo de corpo">
                  <Cards cols={2} items={BODY_TYPES} value={body} onPick={setBody}
                    thumb={(b) => <Thumb part="body" look={v({ body: b, hairStyle: b === 'f' && app.hairStyle === 'messy' ? 'long' : look.hairStyle, beard: b === 'f' ? 'none' : look.beard })} />} />
                </Section>
                <Section title="Tom de pele">
                  <Swatches label="Tom de pele" colors={SKIN} value={look.skin} onPick={(c) => set({ skin: c })} />
                </Section>
              </>)}

              {tab === 'hair' && (<>
                <Section title="Estilo">
                  <Cards cols={5} items={HAIR_STYLES} value={app.hairStyle} onPick={(id) => set({ hairStyle: id })}
                    thumb={(id) => <Thumb part="face" look={v({ hairStyle: id })} row={id === 'ponytail' || id === 'long' ? 1 : 0} />} />
                </Section>
                <Section title="Cor do cabelo">
                  <Swatches label="Cor do cabelo" colors={HAIR} value={look.hair} onPick={(c) => set({ hair: c })} />
                </Section>
              </>)}

              {tab === 'outfit' && (<>
                <Section title="Conjunto">
                  <Cards cols={3} items={OUTFITS} value={app.outfit.id} onPick={setOutfit}
                    thumb={(id) => { const o = OUTFITS.find((x) => x.id === id)!; return <Thumb part="body" look={v({ outfit: id, tunic: o.tunic, leather: o.leather, shoes: o.shoes ?? 'boots' })} />; }} />
                </Section>
                <Section title="Cor da roupa">
                  <Swatches label="Cor da roupa" colors={TUNIC} value={look.tunic} onPick={(c) => set({ tunic: c })} />
                </Section>
                <Section title="Cor dos detalhes">
                  <Swatches label="Cor dos detalhes" colors={DETAIL} value={look.leather ?? ''} onPick={(c) => set({ leather: c })} />
                </Section>
                <Section title="Manto / cachecol">
                  <Cards cols={4} items={CLOAKS} value={app.cloak} onPick={(id) => set({ cloak: id })}
                    thumb={(id) => <Thumb part="body" look={v({ cloak: id })} row={1} />} />
                </Section>
                {app.cloak !== 'none' && (
                  <Section title="Cor do manto">
                    <Swatches label="Cor do manto" colors={CLOAK_COLORS} value={look.mantle} onPick={(c) => set({ mantle: c })} />
                  </Section>
                )}
                <Section title="Calçados">
                  <Cards cols={3} items={SHOES} value={app.shoes} onPick={(id) => set({ shoes: id })}
                    thumb={(id) => <Thumb part="feet" look={v({ shoes: id })} />} />
                </Section>
              </>)}

              {tab === 'acc' && (<>
                <Section title="Óculos">
                  <Cards cols={3} items={GLASSES} value={app.glasses} onPick={(id) => set({ glasses: id })}
                    thumb={(id) => <Thumb part="face" look={v({ glasses: id })} />} />
                </Section>
                {body === 'm' ? (
                  <Section title="Barba">
                    <Cards cols={3} items={BEARDS} value={app.beard} onPick={(id) => set({ beard: id })}
                      thumb={(id) => <Thumb part="face" look={v({ beard: id })} />} />
                  </Section>
                ) : (
                  <p className="text-xs opacity-70">Barba disponível no tipo de corpo masculino.</p>
                )}
              </>)}

              {DevNewGame && (
                <div className="mt-4 border-t-2 border-dashed border-[#7a5230]/60 pt-3">
                  <Suspense fallback={null}><DevNewGame onActive={(fn) => setDevStart(() => fn)} /></Suspense>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ---------- rodapé fixo ---------- */}
        <div className="flex shrink-0 flex-wrap justify-end gap-2 pt-2">
          <button className="btn" onClick={() => store.setUi({ screen: 'title' })}>Voltar</button>
          <button className="btn btn-gold" onClick={start}>{devStart ? 'Começar sessão DEV ➜' : 'Começar o prólogo ➜'}</button>
        </div>
      </div>
    </div>
  );
}
