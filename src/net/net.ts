// Multiplayer cooperativo: contas (Supabase Auth) e salas com código (Supabase Realtime).
//
// Sala = canal de tempo real "coop-CODIGO". Cada jogador entra com presença
// (nome, visual, se é o anfitrião, capítulo atual) e troca mensagens rápidas:
//   pos  → posição/direção do personagem (~8 por segundo, só quando muda)
//   step → um passo da missão foi concluído (vale para todos da sala)
//   go   → o anfitrião abriu um capítulo (todos vão junto)
import { useSyncExternalStore } from 'react';
import type { RealtimeChannel, Session, SupabaseClient } from '@supabase/supabase-js';
import type { Look } from '../data/types';
import { SUPABASE_ANON_KEY, SUPABASE_URL, ROOM_MAX } from './config';

export const netConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

export interface Peer {
  uid: string;
  name: string;
  look: Look;
  host: boolean;
  joinedAt: number;
  chapter: number | null;
}
export interface PosMsg { uid: string; ch: number; x: number; y: number; f: string; m: 0 | 1 }
export interface StepMsg { uid: string; ch: number; id: string }

interface RoomState {
  code: string;
  peers: Peer[];
  ready: boolean;
}

interface NetState {
  session: Session | null;
  room: RoomState | null;
  busy: boolean;
  error: string;
}

let sb: SupabaseClient | null = null;
let channel: RealtimeChannel | null = null;
let me: Peer | null = null;
let state: NetState = { session: null, room: null, busy: false, error: '' };
let version = 0;
const listeners = new Set<() => void>();
const posFns = new Set<(m: PosMsg) => void>();
const stepFns = new Set<(m: StepMsg) => void>();
const goFns = new Set<(ch: number) => void>();

function set(p: Partial<NetState>) {
  state = { ...state, ...p };
  version++;
  listeners.forEach((l) => l());
}

async function client(): Promise<SupabaseClient> {
  if (!netConfigured) throw new Error('O multiplayer ainda não foi configurado (falta o servidor Supabase).');
  if (sb) return sb;
  const { createClient } = await import('@supabase/supabase-js');
  sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    realtime: { params: { eventsPerSecond: 20 } },
  });
  const { data } = await sb.auth.getSession();
  set({ session: data.session });
  sb.auth.onAuthStateChange((_e, session) => set({ session }));
  return sb;
}

/** Restaura a sessão salva (chamado ao abrir o jogo, se houver servidor). */
export function initNet() {
  if (!netConfigured) return;
  client().catch(() => { /* sem rede: tenta de novo ao abrir a tela */ });
}

const msg = (e: unknown) => {
  const m = (e as { message?: string })?.message ?? String(e);
  if (/invalid login/i.test(m)) return 'Email ou senha incorretos.';
  if (/already registered|already been registered/i.test(m)) return 'Este email já tem conta. Use “Entrar”.';
  if (/email not confirmed/i.test(m)) return 'Confirme seu email (veja a caixa de entrada) e tente de novo.';
  if (/password/i.test(m) && /6/.test(m)) return 'A senha precisa ter pelo menos 6 caracteres.';
  if (/rate limit/i.test(m)) return 'Muitas tentativas. Espere um pouco e tente de novo.';
  if (/fetch|network/i.test(m)) return 'Sem conexão com o servidor. Verifique a internet.';
  return m;
};

async function run<T>(fn: () => Promise<T>): Promise<T | null> {
  set({ busy: true, error: '' });
  try {
    const r = await fn();
    set({ busy: false });
    return r;
  } catch (e) {
    set({ busy: false, error: msg(e) });
    return null;
  }
}

// ---------------- CONTA ----------------
export function profile() {
  const u = state.session?.user;
  if (!u) return null;
  const md = (u.user_metadata ?? {}) as { name?: string; phone?: string };
  return { id: u.id, name: md.name || 'Jogador', email: u.email ?? '', phone: md.phone ?? '' };
}

/** Cria a conta. Devolve 'ok' (já entrou) ou 'confirm' (precisa confirmar o email). */
export function signUp(name: string, email: string, phone: string, password: string) {
  return run(async () => {
    const c = await client();
    const { data, error } = await c.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { name: name.trim(), phone: phone.replace(/[^\d+]/g, '') },
        emailRedirectTo: location.origin + location.pathname,
      },
    });
    if (error) throw error;
    // email já cadastrado: o Supabase devolve um usuário sem identidades
    if (data.user && data.user.identities && data.user.identities.length === 0) throw new Error('already registered');
    return data.session ? 'ok' : 'confirm';
  });
}

export function signIn(email: string, password: string) {
  return run(async () => {
    const c = await client();
    const { error } = await c.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw error;
    return 'ok';
  });
}

export function resetPassword(email: string) {
  return run(async () => {
    const c = await client();
    const { error } = await c.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin + location.pathname });
    if (error) throw error;
    return 'ok';
  });
}

export async function signOut() {
  await leaveRoom();
  if (sb) await sb.auth.signOut();
  set({ session: null });
}

// ---------------- SALA ----------------
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from({ length: 5 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');

function readPeers(): Peer[] {
  if (!channel) return [];
  const st = channel.presenceState<Peer>();
  const list: Peer[] = [];
  for (const k of Object.keys(st)) {
    const p = st[k][0];
    if (p?.uid) list.push({ uid: p.uid, name: p.name, look: p.look, host: p.host, joinedAt: p.joinedAt, chapter: p.chapter });
  }
  return list.sort((a, b) => a.joinedAt - b.joinedAt);
}

/** Quem manda na sala: quem criou; se saiu, o mais antigo. */
export function hostUid(peers = state.room?.peers ?? []): string | null {
  return (peers.find((p) => p.host) ?? peers[0])?.uid ?? null;
}
export const isHost = () => !!me && hostUid() === me.uid;
export const myUid = () => me?.uid ?? null;
export const inRoom = () => !!state.room?.ready;
export const peer = (uid: string) => state.room?.peers.find((p) => p.uid === uid) ?? null;

export function createRoom(name: string, look: Look) {
  return joinRoom(newCode(), name, look, true);
}

export function joinRoom(code: string, name: string, look: Look, host = false) {
  return run(async () => {
    const c = await client();
    const uid = state.session?.user.id;
    if (!uid) throw new Error('Entre na sua conta primeiro.');
    await leaveRoom();
    code = code.trim().toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(code)) throw new Error('O código da sala tem 5 letras/números.');
    me = { uid, name, look, host, joinedAt: Date.now(), chapter: null };
    const ch = c.channel('coop-' + code, { config: { presence: { key: uid }, broadcast: { self: false } } });
    channel = ch;
    set({ room: { code, peers: [], ready: false } });
    ch.on('presence', { event: 'sync' }, () => {
      if (channel !== ch || !state.room) return;
      set({ room: { ...state.room, peers: readPeers() } });
    });
    ch.on('broadcast', { event: 'pos' }, ({ payload }) => posFns.forEach((f) => f(payload as PosMsg)));
    ch.on('broadcast', { event: 'step' }, ({ payload }) => stepFns.forEach((f) => f(payload as StepMsg)));
    ch.on('broadcast', { event: 'go' }, ({ payload }) => {
      const p = payload as { uid: string; ch: number };
      if (p.uid === hostUid()) goFns.forEach((f) => f(p.ch));
    });
    await new Promise<void>((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('O servidor não respondeu. Tente de novo.')), 10000);
      ch.subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          clearTimeout(t);
          await ch.track(me!);
          resolve();
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          clearTimeout(t);
          reject(new Error('Não foi possível conectar à sala.'));
        }
      });
    });
    if (!host) {
      // dá tempo de receber quem já está na sala
      await new Promise((r) => setTimeout(r, 1800));
      const others = readPeers().filter((p) => p.uid !== uid);
      if (!others.length) {
        await leaveRoom();
        throw new Error(`Sala ${code} não encontrada. Confira o código com o anfitrião.`);
      }
      if (others.length >= ROOM_MAX) {
        await leaveRoom();
        throw new Error(`A sala ${code} está cheia (máximo ${ROOM_MAX} jogadores).`);
      }
    }
    set({ room: { code, peers: readPeers(), ready: true } });
    return code;
  });
}

export async function leaveRoom() {
  const ch = channel;
  channel = null;
  me = null;
  if (ch) {
    try { await ch.untrack(); } catch { /* ignore */ }
    try { await sb?.removeChannel(ch); } catch { /* ignore */ }
  }
  if (state.room) set({ room: null });
}

/** Avisa a sala em que capítulo este jogador está (null = no menu). */
export function setMyChapter(chapter: number | null) {
  if (!channel || !me || me.chapter === chapter) return;
  me = { ...me, chapter };
  channel.track(me).catch(() => {});
}

export function sendPos(m: Omit<PosMsg, 'uid'>) {
  if (!channel || !me || !state.room?.ready) return;
  channel.send({ type: 'broadcast', event: 'pos', payload: { ...m, uid: me.uid } }).catch(() => {});
}
export function sendStep(ch: number, id: string) {
  if (!channel || !me || !state.room?.ready) return;
  channel.send({ type: 'broadcast', event: 'step', payload: { uid: me.uid, ch, id } }).catch(() => {});
}
/** Anfitrião: leva a sala para o capítulo. */
export function sendGo(ch: number) {
  if (!channel || !me || !isHost()) return;
  channel.send({ type: 'broadcast', event: 'go', payload: { uid: me.uid, ch } }).catch(() => {});
}

export function onPos(f: (m: PosMsg) => void) { posFns.add(f); return () => { posFns.delete(f); }; }
export function onStep(f: (m: StepMsg) => void) { stepFns.add(f); return () => { stepFns.delete(f); }; }
export function onGo(f: (ch: number) => void) { goFns.add(f); return () => { goFns.delete(f); }; }

// ---------------- REACT ----------------
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export function useNet() {
  useSyncExternalStore(subscribe, () => version);
  return state;
}
export const netState = () => state;
export const clearNetError = () => set({ error: '' });
