// Servidor do multiplayer (Supabase).
// Cole aqui a "Project URL" e a chave pública "anon" do seu projeto
// (Supabase → Project Settings → API). A chave anon é pública por natureza:
// a proteção dos dados fica nas regras (RLS) de supabase/setup.sql.
// Também dá para usar VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY num arquivo .env.
export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL || 'https://yhhlxvczopsswsfikebv.supabase.co';
export const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InloaGx4dmN6b3Bzc3dzZmlrZWJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MjQyNDIsImV4cCI6MjExMTQwMDI0Mn0.pDxInV_kwpDneP39nQ0xIaFab-Cf9R9dxz5chrJuYZE';

/** Máximo de jogadores por sala cooperativa. */
export const ROOM_MAX = 4;
