// Tela de multiplayer: conta (nome, email, telefone) e sala cooperativa com código.
import { useEffect, useState } from 'react';
import { store, useStore } from '../../core/store';
import { CHAPTERS } from '../../data/chapters';
import { sfx } from '../../audio/audio';
import { Portrait } from '../common';
import { goChapter } from './Title';
import { ROOM_MAX } from '../../net/config';
import {
  netConfigured, useNet, profile, signUp, signIn, signOut, resetPassword,
  createRoom, joinRoom, leaveRoom, hostUid, myUid, clearNetError, initNet,
} from '../../net/net';

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full w-full overflow-y-auto bg-[radial-gradient(ellipse_at_top,#3a2616,#120b06)] p-3">
      <div className="parch mx-auto max-w-2xl p-5 fade-in">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h1 className="title text-2xl font-bold text-[#5a2a10] sm:text-3xl">Multiplayer</h1>
          <button className="btn" onClick={() => store.setUi({ screen: 'title' })}>← Menu</button>
        </div>
        {children}
      </div>
    </div>
  );
}

const field = 'w-full rounded border-2 border-[#7a5230]/60 bg-[#fff8e6] px-3 py-2 text-[#3a2010] outline-none focus:border-[#b8742a]';

function Account() {
  const n = useNet();
  const [mode, setMode] = useState<'signup' | 'signin' | 'forgot'>('signup');
  const [name, setName] = useState(store.save?.player.name ?? '');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [agree, setAgree] = useState(false);
  const [info, setInfo] = useState('');
  const [local, setLocal] = useState('');

  const digits = phone.replace(/\D/g, '');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInfo('');
    setLocal('');
    clearNetError();
    if (mode === 'forgot') {
      if (await resetPassword(email)) setInfo('Enviamos um link para redefinir a senha. Veja seu email.');
      return;
    }
    if (mode === 'signin') {
      await signIn(email, pass);
      return;
    }
    if (name.trim().length < 2) return setLocal('Digite seu nome.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setLocal('Digite um email válido.');
    if (digits.length < 10 || digits.length > 13) return setLocal('Digite o telefone com DDD (ex.: 11 91234-5678).');
    if (pass.length < 6) return setLocal('A senha precisa ter pelo menos 6 caracteres.');
    if (!agree) return setLocal('Marque que concorda com o uso dos seus dados.');
    const r = await signUp(name, email, phone, pass);
    if (r === 'confirm') setInfo('Conta criada! Enviamos um email de confirmação. Clique no link e depois volte aqui para entrar.');
  };

  const tab = (m: typeof mode, label: string) => (
    <button type="button" className={`btn flex-1 ${mode === m ? 'btn-gold' : ''}`} onClick={() => { setMode(m); setInfo(''); setLocal(''); clearNetError(); }}>{label}</button>
  );
  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <p className="text-sm opacity-85">Crie uma conta para jogar em grupo: um jogador cria a sala, os amigos entram com o código e todos fazem as missões juntos.</p>
      <div className="flex gap-2">{tab('signup', 'Criar conta')}{tab('signin', 'Entrar')}</div>
      {mode === 'signup' && (
        <label className="text-sm font-bold">Nome
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={24} autoComplete="name" />
        </label>
      )}
      <label className="text-sm font-bold">Email
        <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </label>
      {mode === 'signup' && (
        <label className="text-sm font-bold">Telefone (com DDD)
          <input className={field} type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(11) 91234-5678" autoComplete="tel" />
        </label>
      )}
      {mode !== 'forgot' && (
        <label className="text-sm font-bold">Senha
          <input className={field} type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
        </label>
      )}
      {mode === 'signup' && (
        <label className="flex items-start gap-2 text-xs">
          <input type="checkbox" className="mt-0.5" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>Concordo que meu nome, email e telefone sejam guardados para criar minha conta e falar comigo sobre o jogo. Posso pedir para apagar a qualquer momento.</span>
        </label>
      )}
      {(local || n.error) && <p className="rounded bg-[#8a2a1a]/15 px-3 py-2 text-sm font-bold text-[#8a2a1a]">{local || n.error}</p>}
      {info && <p className="rounded bg-[#2a6a2a]/15 px-3 py-2 text-sm font-bold text-[#245a24]">{info}</p>}
      <button className="btn btn-gold" disabled={n.busy}>
        {n.busy ? 'Aguarde…' : mode === 'signup' ? 'Criar conta' : mode === 'signin' ? 'Entrar' : 'Enviar link'}
      </button>
      {mode === 'signin' && <button type="button" className="text-xs underline opacity-80" onClick={() => setMode('forgot')}>Esqueci a senha</button>}
    </form>
  );
}

function Lobby() {
  const n = useNet();
  const s = useStore();
  const save = s.save;
  const p = profile()!;
  const [code, setCode] = useState('');
  const [chapter, setChapter] = useState(() => Math.min(save?.unlocked ?? 1, 16));
  const room = n.room;
  const host = room ? hostUid(room.peers) === myUid() : false;

  if (!save) {
    return (
      <div className="flex flex-col gap-3">
        <Who />
        <p>Para jogar em grupo, primeiro crie seu personagem.</p>
        <button className="btn btn-gold" onClick={() => store.setUi({ screen: 'create' })}>Criar personagem</button>
      </div>
    );
  }
  const myName = save.player.name || p.name;

  if (!room?.ready) {
    return (
      <div className="flex flex-col gap-4">
        <Who />
        <div className="wood flex flex-col gap-2 p-3">
          <p className="title font-bold">Criar uma sala</p>
          <p className="text-sm opacity-85">Você será o anfitrião: escolhe o capítulo e leva o grupo.</p>
          <button className="btn btn-gold" disabled={n.busy} onClick={() => { sfx('select'); createRoom(myName, save.player.look); }}>Criar sala</button>
        </div>
        <form className="wood flex flex-col gap-2 p-3" onSubmit={(e) => { e.preventDefault(); sfx('select'); joinRoom(code, myName, save.player.look); }}>
          <p className="title font-bold">Entrar numa sala</p>
          <input className={`${field} pixel text-center text-lg tracking-[0.4em] uppercase`} value={code} maxLength={5} placeholder="CÓDIGO" onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} />
          <button className="btn" disabled={n.busy || code.length !== 5}>{n.busy ? 'Procurando…' : 'Entrar'}</button>
        </form>
        {n.busy && !room && <p className="text-sm">Conectando…</p>}
        {room && !room.ready && <p className="text-sm">Conectando à sala {room.code}…</p>}
        {n.error && <p className="rounded bg-[#8a2a1a]/15 px-3 py-2 text-sm font-bold text-[#8a2a1a]">{n.error}</p>}
      </div>
    );
  }

  const start = () => {
    sfx('select');
    goChapter(chapter); // goChapter avisa a sala (anfitrião)
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="text-center">
        <p className="text-sm opacity-80">Código da sala</p>
        <p className="pixel text-3xl tracking-[0.3em] text-[#5a2a10]">{room.code}</p>
        <p className="text-xs opacity-75">Passe este código para seus amigos entrarem ({room.peers.length}/{ROOM_MAX}).</p>
      </div>
      <ul className="flex flex-col gap-2">
        {room.peers.map((pe) => (
          <li key={pe.uid} className="wood flex items-center gap-3 px-3 py-2">
            <Portrait look={pe.look} size={36} id={'lobby' + pe.uid} />
            <span className="title flex-1 font-bold">{pe.name}{pe.uid === myUid() ? ' (você)' : ''}</span>
            {pe.uid === hostUid(room.peers) && <span className="text-xs">👑 anfitrião</span>}
            {pe.chapter && <span className="text-xs opacity-80">cap. {pe.chapter}</span>}
          </li>
        ))}
      </ul>
      {host ? (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold">Capítulo
            <select className={field} value={chapter} onChange={(e) => setChapter(+e.target.value)}>
              {CHAPTERS.filter((d) => d.n <= save.unlocked).map((d) => <option key={d.n} value={d.n}>{d.n}. {d.title}</option>)}
            </select>
          </label>
          <button className="btn btn-gold" onClick={start}>Começar com o grupo</button>
          <p className="text-xs opacity-75">Todos vão para o capítulo escolhido. Missões concluídas por um jogador valem para todos.</p>
        </div>
      ) : (
        (() => {
          const hc = room.peers.find((pe) => pe.uid === hostUid(room.peers))?.chapter;
          return hc ? (
            <button className="btn btn-gold" onClick={() => { sfx('select'); goChapter(hc); }}>Entrar no capítulo {hc} com o grupo</button>
          ) : (
            <p className="text-center text-sm">Esperando o anfitrião começar…</p>
          );
        })()
      )}
      <button className="btn" onClick={() => leaveRoom()}>Sair da sala</button>
    </div>
  );
}

function Who() {
  const p = profile();
  if (!p) return null;
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <span>Conectado como <b>{p.name}</b> <span className="opacity-70">({p.email})</span></span>
      <button className="text-xs underline" onClick={() => signOut()}>Sair da conta</button>
    </div>
  );
}

export default function Online() {
  const n = useNet();
  useEffect(() => { initNet(); }, []);
  if (!netConfigured) {
    return (
      <Frame>
        <p className="mb-2 font-bold">O multiplayer ainda não está ligado.</p>
        <p className="text-sm opacity-85">Falta conectar o servidor (Supabase). Assim que ele for configurado, esta tela permite criar conta e jogar em grupo.</p>
      </Frame>
    );
  }
  return <Frame>{n.session ? <Lobby /> : <Account />}</Frame>;
}
