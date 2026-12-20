-- Orbitcode: Tabellen-Rechte für eingeloggte Nutzer.
-- Neue Supabase-Projekte geben Tabellen nicht mehr automatisch frei. Die Zeilen-Regeln (RLS)
-- bestimmen weiterhin, dass jeder nur seine eigenen Daten sieht und ändert.
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
do $$ begin
  if to_regclass('public.friendships') is not null then
    execute 'grant select, insert, delete on public.friendships to authenticated';
    execute 'grant update (status) on public.friendships to authenticated';
  end if;
  if to_regclass('public.challenges') is not null then
    execute 'grant select, insert on public.challenges to authenticated';
    execute 'grant update (to_score, to_log, status, done_at) on public.challenges to authenticated';
  end if;
  if to_regclass('public.messages') is not null then
    execute 'grant select, insert on public.messages to authenticated';
    execute 'grant update (read) on public.messages to authenticated';
  end if;
end $$;
