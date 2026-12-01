-- MARCOS — O Último Chamado · configuração do multiplayer no Supabase
-- Rode este arquivo uma vez em: Supabase → SQL Editor → New query → Run.

-- Perfil de cada conta (nome, email e telefone informados no cadastro)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null,
  email text,
  phone text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- cada jogador só lê e altera o próprio perfil
drop policy if exists "perfil: ler o próprio" on public.profiles;
create policy "perfil: ler o próprio" on public.profiles
  for select using (auth.uid() = id);
drop policy if exists "perfil: alterar o próprio" on public.profiles;
create policy "perfil: alterar o próprio" on public.profiles
  for update using (auth.uid() = id);

-- cria o perfil automaticamente quando a conta é criada
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', 'Jogador'),
    new.email,
    new.raw_user_meta_data ->> 'phone'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
