// Comandos do jogo centralizados por AÇÃO (não por tecla).
// Toda a gameplay pergunta "a ação X está ativa?"; as teclas de cada ação podem
// ser personalizadas pelo jogador e ficam salvas SEPARADAS do progresso.
//
// Teclas usam KeyboardEvent.code (posição física), então funcionam igual em
// teclados ABNT2 e US. ESC é reservado (pausa/cancelar) e não pode ser trocado.

export type Action =
  | 'MOVE_UP' | 'MOVE_DOWN' | 'MOVE_LEFT' | 'MOVE_RIGHT' | 'RUN' | 'CROUCH' | 'JUMP'
  | 'INTERACT' | 'CONFIRM'
  | 'INVENTORY' | 'MISSIONS' | 'MAP' | 'JOURNAL' | 'SCROLLS' | 'LEGEND' | 'FULLSCREEN';

/** [principal, secundária] — null = sem tecla */
export type Binding = [string | null, string | null];

export const ACTION_GROUPS: { title: string; actions: { id: Action; label: string; essential?: boolean }[] }[] = [
  {
    title: 'Movimentação',
    actions: [
      { id: 'MOVE_UP', label: 'Mover para cima', essential: true },
      { id: 'MOVE_DOWN', label: 'Mover para baixo', essential: true },
      { id: 'MOVE_LEFT', label: 'Mover para a esquerda', essential: true },
      { id: 'MOVE_RIGHT', label: 'Mover para a direita', essential: true },
      { id: 'RUN', label: 'Correr' },
      { id: 'CROUCH', label: 'Agachar' },
      { id: 'JUMP', label: 'Pular' },
    ],
  },
  {
    title: 'Interações',
    actions: [
      { id: 'INTERACT', label: 'Interagir', essential: true },
      { id: 'CONFIRM', label: 'Confirmar / avançar diálogo', essential: true },
    ],
  },
  {
    title: 'Interface',
    actions: [
      { id: 'INVENTORY', label: 'Inventário' },
      { id: 'MISSIONS', label: 'Mostrar/esconder missões' },
      { id: 'MAP', label: 'Mapa' },
      { id: 'JOURNAL', label: 'Diário de missões' },
      { id: 'SCROLLS', label: 'Pergaminhos' },
      { id: 'LEGEND', label: 'Missão lendária' },
      { id: 'FULLSCREEN', label: 'Tela cheia' },
    ],
  },
];

/** Controles originais do projeto (sem a oração na tecla R). */
export const DEFAULT_BINDINGS: Record<Action, Binding> = {
  MOVE_UP: ['KeyW', 'ArrowUp'],
  MOVE_DOWN: ['KeyS', 'ArrowDown'],
  MOVE_LEFT: ['KeyA', 'ArrowLeft'],
  MOVE_RIGHT: ['KeyD', 'ArrowRight'],
  RUN: ['ShiftLeft', 'ShiftRight'],
  CROUCH: ['KeyC', null],
  JUMP: ['Space', null],
  INTERACT: ['KeyE', null],
  CONFIRM: ['Enter', 'Space'],
  INVENTORY: ['KeyI', null],
  MISSIONS: ['KeyM', null],
  MAP: ['KeyN', null],
  JOURNAL: ['KeyJ', null],
  SCROLLS: ['KeyP', null],
  LEGEND: ['KeyL', null],
  FULLSCREEN: ['KeyF', null],
};

/** Ações que podem dividir a mesma tecla sem conflito (contextos diferentes). */
const SHARE_OK: [Action, Action][] = [['CONFIRM', 'JUMP'], ['CONFIRM', 'INTERACT']];
export const RESERVED = new Set(['Escape']);

const KEY = 'marcos-controles-v1'; // separado do save da campanha

function clone(b: Record<Action, Binding>) {
  return Object.fromEntries(Object.entries(b).map(([k, v]) => [k, [...v]])) as Record<Action, Binding>;
}

function load(): Record<Action, Binding> {
  const out = clone(DEFAULT_BINDINGS);
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && typeof raw === 'object') {
      for (const a of Object.keys(out) as Action[]) {
        const v = raw[a];
        if (Array.isArray(v) && v.length === 2) out[a] = [v[0] ?? null, v[1] ?? null];
      }
    }
  } catch { /* usa o padrão */ }
  return out;
}

let bindings = load();
const down = new Set<string>();
const pressed = new Set<string>(); // apertadas desde a última leitura
const forced = new Set<Action>(); // ações simuladas (ferramentas de teste)
let suspended = false; // enquanto captura uma tecla nova no menu de controles

const keyListeners = new Set<() => void>();

export const input = {
  get bindings() { return bindings; },

  /** A ação está sendo segurada? */
  isDown(a: Action) {
    if (suspended) return false;
    if (forced.has(a)) return true;
    const [p, s] = bindings[a];
    return (!!p && down.has(p)) || (!!s && down.has(s));
  },

  /** A ação foi apertada desde a última vez que alguém perguntou? (consome) */
  consume(a: Action) {
    if (suspended) return false;
    const [p, s] = bindings[a];
    let hit = false;
    for (const c of [p, s]) if (c && pressed.has(c)) { pressed.delete(c); hit = true; }
    return hit;
  },

  /** Este evento de teclado corresponde à ação? (menus, diálogos) */
  matches(e: KeyboardEvent, a: Action) {
    if (suspended) return false;
    const [p, s] = bindings[a];
    return e.code === p || e.code === s;
  },

  /** Solta tudo (ao retomar do pause, trocar de janela…). */
  reset() {
    down.clear();
    pressed.clear();
  },

  suspend(on: boolean) {
    suspended = on;
    if (on) input.reset();
  },

  /** Ações simuladas (ferramentas DEV de inspeção de animação). */
  force(a: Action, on: boolean) {
    if (on) forced.add(a); else forced.delete(a);
  },
  /** Simula um toque rápido numa ação. */
  tap(a: Action) {
    const c = bindings[a][0] ?? bindings[a][1];
    if (c) pressed.add(c);
  },

  /** Aplica e salva um conjunto completo de teclas. */
  apply(next: Record<Action, Binding>) {
    bindings = clone(next);
    try { localStorage.setItem(KEY, JSON.stringify(bindings)); } catch { /* sem armazenamento */ }
    input.reset();
    keyListeners.forEach((l) => l());
  },

  defaults() { return clone(DEFAULT_BINDINGS); },
  copy() { return clone(bindings); },

  /** Quem mais usa esta tecla (excluindo combinações permitidas)? */
  conflict(draft: Record<Action, Binding>, a: Action, code: string): { action: Action; slot: 0 | 1 } | null {
    for (const other of Object.keys(draft) as Action[]) {
      if (other === a) continue;
      if (SHARE_OK.some(([x, y]) => (x === a && y === other) || (y === a && x === other))) continue;
      const i = draft[other].indexOf(code);
      if (i >= 0) return { action: other, slot: i as 0 | 1 };
    }
    return null;
  },

  label(a: Action) {
    for (const g of ACTION_GROUPS) for (const x of g.actions) if (x.id === a) return x.label;
    return a;
  },

  onChange(fn: () => void) {
    keyListeners.add(fn);
    return () => keyListeners.delete(fn);
  },
};

/** Nome amigável de uma tecla (KeyboardEvent.code). */
export function keyName(code: string | null): string {
  if (!code) return '—';
  const map: Record<string, string> = {
    Space: 'Espaço', Enter: 'Enter', Escape: 'Esc', Tab: 'Tab', Backspace: 'Backspace',
    ShiftLeft: 'Shift esq.', ShiftRight: 'Shift dir.', ControlLeft: 'Ctrl esq.', ControlRight: 'Ctrl dir.',
    AltLeft: 'Alt', AltRight: 'Alt Gr', ArrowUp: 'Seta ↑', ArrowDown: 'Seta ↓', ArrowLeft: 'Seta ←', ArrowRight: 'Seta →',
    CapsLock: 'Caps Lock', Semicolon: 'Ç', Quote: '~', BracketLeft: '´', BracketRight: '[', Backslash: ']', IntlBackslash: '\\',
    Comma: ',', Period: '.', Slash: ';', IntlRo: '/', Minus: '-', Equal: '=', Backquote: "'",
  };
  if (map[code]) return map[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  return code;
}

// estado das teclas (independe do Phaser: funciona em menus e no jogo)
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) { down.add(e.code); return; }
    down.add(e.code);
    pressed.add(e.code);
  }, true);
  window.addEventListener('keyup', (e) => { down.delete(e.code); pressed.delete(e.code); }, true);
  window.addEventListener('blur', () => input.reset());
}
