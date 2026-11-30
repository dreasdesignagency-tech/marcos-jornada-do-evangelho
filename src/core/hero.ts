// Nome e gênero do protagonista nos textos da história.
//
// Nos textos (prólogo, caverna, cartas, itens…) use:
//   {nome}            → nome escolhido pelo jogador (padrão Elias / Elisa)
//   {filho|filha}     → forma masculina | feminina, conforme o corpo escolhido
// Os capítulos bíblicos NÃO passam por aqui (lá "Elias" é o profeta).
import type { Look } from '../data/types';

export const DEFAULT_NAMES = { m: 'Elias', f: 'Elisa' } as const;
export const defaultName = (body?: Look['body']) => DEFAULT_NAMES[body === 'f' ? 'f' : 'm'];
export const isDefaultName = (n: string) => !n.trim() || n.trim() === DEFAULT_NAMES.m || n.trim() === DEFAULT_NAMES.f;

// lido de forma preguiçosa para não criar dependência circular com o store
let current: () => { name: string; look: Look } | undefined = () => undefined;
export function bindHero(get: () => { name: string; look: Look } | undefined) { current = get; }

export function heroInfo() {
  const p = current();
  const body = p?.look?.body === 'f' ? 'f' : 'm';
  return { name: p?.name?.trim() || defaultName(body), body } as const;
}

const GENDER = /\{([^{}|]*)\|([^{}|]*)\}/g;
/** Troca {nome} e {masc|fem} pelo protagonista atual. */
export function heroText(s: string): string {
  if (!s || s.indexOf('{') < 0) return s;
  const h = heroInfo();
  return s.replace(/\{nome\}/g, h.name).replace(GENDER, (_, m, f) => (h.body === 'f' ? f : m));
}

/** Cópia profunda com todos os textos personalizados (memorizada por protagonista). */
const cache = new WeakMap<object, { key: string; val: unknown }>();
export function heroDeep<T>(obj: T): T {
  if (!obj || typeof obj !== 'object') return obj;
  const h = heroInfo();
  const key = h.name + '|' + h.body;
  const hit = cache.get(obj as object);
  if (hit && hit.key === key) return hit.val as T;
  const map = (v: unknown): unknown => {
    if (typeof v === 'string') return heroText(v);
    if (Array.isArray(v)) return v.map(map);
    if (v && typeof v === 'object') {
      const o: Record<string, unknown> = {};
      for (const k of Object.keys(v)) o[k] = map((v as Record<string, unknown>)[k]);
      return o;
    }
    return v;
  };
  const val = map(obj);
  cache.set(obj as object, { key, val });
  return val as T;
}
