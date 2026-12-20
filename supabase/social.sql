-- Orbitcode: Freunde, Herausforderungen und Chat
-- Einmal im SQL Editor ausführen: New query (SQL snippet, NICHT "Logs") -> alles einfügen -> Run
-- Voraussetzung: schema.sql und usernames.sql wurden schon ausgeführt.

-- =========================================================
-- 1) Freundschaften
-- =========================================================
create table if not exists public.friendships (
  id bigint generated always as identity primary key,
  a uuid not null references auth.users(id) on delete cascade,  -- hat die Anfrage geschickt
  b uuid not null references auth.users(id) on delete cascade,  -- hat die Anfrage bekommen
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  check (a <> b)
);
create unique index if not exists friendships_pair on public.friendships (least(a,b), greatest(a,b));
alter table public.friendships enable row level security;

drop policy if exists "fr lesen" on public.friendships;
create policy "fr lesen" on public.friendships for select to authenticated
  using ((select auth.uid()) in (a, b));
drop policy if exists "fr anfragen" on public.friendships;
create policy "fr anfragen" on public.friendships for insert to authenticated
  with check (a = (select auth.uid()) and status = 'pending');
drop policy if exists "fr annehmen" on public.friendships;
create policy "fr annehmen" on public.friendships for update to authenticated
  using (b = (select auth.uid())) with check (b = (select auth.uid()) and status = 'accepted');
drop policy if exists "fr entfernen" on public.friendships;
create policy "fr entfernen" on public.friendships for delete to authenticated
  using ((select auth.uid()) in (a, b));

grant select, insert, delete on public.friendships to authenticated;
revoke update on public.friendships from authenticated;
grant update (status) on public.friendships to authenticated;

create or replace function public.are_friends(x uuid, y uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.friendships f
    where f.status = 'accepted' and ((f.a = x and f.b = y) or (f.a = y and f.b = x)));
$$;
revoke all on function public.are_friends(uuid, uuid) from public, anon;
grant execute on function public.are_friends(uuid, uuid) to authenticated;

-- Jemanden per Benutzername finden (zeigt nur Name, Avatar und XP)
create or replace function public.find_user(u text)
returns table (id uuid, username text, name text, av jsonb, xp int)
language sql stable security definer set search_path = '' as $$
  select p.id, p.username, coalesce(p.state->>'name', p.username), p.state->'av',
         coalesce((p.state->>'xp')::int, 0)
  from public.profiles p
  where p.username = lower(trim(leading '@' from u)) and p.id <> auth.uid();
$$;
revoke all on function public.find_user(text) from public, anon;
grant execute on function public.find_user(text) to authenticated;

-- Meine Freunde und offenen Anfragen mit ihren öffentlichen Profildaten
create or replace function public.my_friends()
returns table (fid bigint, id uuid, username text, name text, av jsonb, xp int, status text, incoming boolean)
language sql stable security definer set search_path = '' as $$
  select f.id, p.id, p.username, coalesce(p.state->>'name', p.username), p.state->'av',
         coalesce((p.state->>'xp')::int, 0), f.status, (f.b = auth.uid())
  from public.friendships f
  join public.profiles p on p.id = case when f.a = auth.uid() then f.b else f.a end
  where auth.uid() in (f.a, f.b);
$$;
revoke all on function public.my_friends() from public, anon;
grant execute on function public.my_friends() to authenticated;

-- =========================================================
-- 2) Herausforderungen (beide spielen dieselben 5 Fragen)
-- =========================================================
create table if not exists public.challenges (
  id bigint generated always as identity primary key,
  from_id uuid not null references auth.users(id) on delete cascade,
  to_id uuid not null references auth.users(id) on delete cascade,
  qs int[] not null,
  from_score int not null,
  from_log jsonb not null default '[]'::jsonb,
  to_score int,
  to_log jsonb,
  status text not null default 'open' check (status in ('open','done')),
  created_at timestamptz not null default now(),
  done_at timestamptz
);
alter table public.challenges enable row level security;

drop policy if exists "ch lesen" on public.challenges;
create policy "ch lesen" on public.challenges for select to authenticated
  using ((select auth.uid()) in (from_id, to_id));
drop policy if exists "ch senden" on public.challenges;
create policy "ch senden" on public.challenges for insert to authenticated
  with check (from_id = (select auth.uid()) and status = 'open' and to_score is null
              and public.are_friends(from_id, to_id));
drop policy if exists "ch antworten" on public.challenges;
create policy "ch antworten" on public.challenges for update to authenticated
  using (to_id = (select auth.uid()) and status = 'open')
  with check (to_id = (select auth.uid()) and status = 'done');

grant select, insert on public.challenges to authenticated;
revoke update on public.challenges from authenticated;
grant update (to_score, to_log, status, done_at) on public.challenges to authenticated;

-- =========================================================
-- 3) Chat (nur zwischen Freunden, böse Wörter werden zensiert)
-- =========================================================
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  from_id uuid not null references auth.users(id) on delete cascade,
  to_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists messages_pair on public.messages (least(from_id,to_id), greatest(from_id,to_id), created_at desc);
alter table public.messages enable row level security;

drop policy if exists "msg lesen" on public.messages;
create policy "msg lesen" on public.messages for select to authenticated
  using ((select auth.uid()) in (from_id, to_id));
drop policy if exists "msg senden" on public.messages;
create policy "msg senden" on public.messages for insert to authenticated
  with check (from_id = (select auth.uid()) and public.are_friends(from_id, to_id));
drop policy if exists "msg gelesen" on public.messages;
create policy "msg gelesen" on public.messages for update to authenticated
  using (to_id = (select auth.uid())) with check (to_id = (select auth.uid()));

grant select, insert on public.messages to authenticated;
revoke update on public.messages from authenticated;
grant update (read) on public.messages to authenticated;

-- Wortfilter: Wortanfänge (stems) und ganze Wörter (words)
create or replace function public.censor(t text)
returns text language plpgsql immutable set search_path = '' as $$
declare
  stems text[] := array['fick','fuck','fck','scheiss','scheiß','shit','arschl','wichs','hurens','huren','fotze','schlampe','nutte','missgeburt','spast','bitch','cunt','asshole','bastard','motherf','retard','fagg','nigg','whore','slut','puta','mierd','gilipoll','putain','salop','encul','connard','connass','merde','caralh','porra','merda','vaffanc','cazzo','cazzi','stronz','troia','siktir','orospu','yarrak','amına'];
  words text[] := array['arsch','dick','pussy','wtf','stfu','kys','depp','idiot','penner','hure','cock','twat','fag','coño','pute','conne','piç','fdp','vsf'];
  w text;
begin
  foreach w in array stems loop
    t := regexp_replace(t, '\m' || w || '\w*', '****', 'gi');
  end loop;
  foreach w in array words loop
    t := regexp_replace(t, '\m' || w || '\M', '****', 'gi');
  end loop;
  return t;
end;
$$;

create or replace function public.messages_before_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.messages m
      where m.from_id = new.from_id and m.created_at > now() - interval '15 seconds') >= 8 then
    raise exception 'slow down';
  end if;
  new.body := public.censor(trim(new.body));
  new.read := false;
  new.created_at := now();
  return new;
end;
$$;
drop trigger if exists messages_filter on public.messages;
create trigger messages_filter before insert on public.messages
  for each row execute function public.messages_before_insert();

-- Live-Updates für Chat und Herausforderungen
do $$ begin
  begin alter publication supabase_realtime add table public.messages; exception when others then null; end;
  begin alter publication supabase_realtime add table public.challenges; exception when others then null; end;
  begin alter publication supabase_realtime add table public.friendships; exception when others then null; end;
end $$;
