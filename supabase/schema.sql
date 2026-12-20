-- Orbitcode: Datenbank-Schema
-- In Supabase: SQL Editor -> New query -> alles einfügen -> Run

-- 1) Profile: ein Eintrag pro Konto, Spielstand als JSON
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 2) Sicherheit: jeder darf nur sein eigenes Profil sehen und ändern
alter table public.profiles enable row level security;

drop policy if exists "eigenes Profil lesen" on public.profiles;
create policy "eigenes Profil lesen" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "eigenes Profil anlegen" on public.profiles;
create policy "eigenes Profil anlegen" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "eigenes Profil ändern" on public.profiles;
create policy "eigenes Profil ändern" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- 3) Konto löschen: löscht den Login und (per cascade) das Profil
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
