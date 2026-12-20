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

grant select, insert, update on public.profiles to authenticated;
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

-- 4) Benutzernamen

-- 1) Spalte für den Benutzernamen: 3-20 Zeichen, nur a-z, 0-9 und _
alter table public.profiles add column if not exists username text;

alter table public.profiles drop constraint if exists username_format;
alter table public.profiles add constraint username_format
  check (username is null or (username ~ '^[a-z0-9_]{3,20}$'
    and username not in ('admin','administrator','orbitcode','support','moderator','mod','system','root','team','help','staff')));

-- 2) Jeder Benutzername darf nur einmal vorkommen
create unique index if not exists profiles_username_unique on public.profiles (username);

-- 3) Prüfen, ob ein Name noch frei ist (verrät sonst nichts über andere Nutzer)
create or replace function public.username_available(u text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select lower(u) ~ '^[a-z0-9_]{3,20}$'
     and lower(u) not in ('admin','administrator','orbitcode','support','moderator','mod','system','root','team','help','staff')
     and not exists (select 1 from public.profiles p where p.username = lower(u));
$$;

revoke all on function public.username_available(text) from public;
grant execute on function public.username_available(text) to anon, authenticated;
