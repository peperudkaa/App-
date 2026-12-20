-- Orbitcode: Benutzernamen (einmal im SQL Editor ausführen: New query -> einfügen -> Run)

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
