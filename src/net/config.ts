// Servidor do multiplayer (Supabase).
// Cole aqui a "Project URL" e a chave pública "anon" do seu projeto
// (Supabase → Project Settings → API). A chave anon é pública por natureza:
// a proteção dos dados fica nas regras (RLS) de supabase/setup.sql.
// Também dá para usar VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY num arquivo .env.
export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

/** Máximo de jogadores por sala cooperativa. */
export const ROOM_MAX = 4;
