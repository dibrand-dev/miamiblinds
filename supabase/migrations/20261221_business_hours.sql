-- Reference copy of the applied migration (live DB is the source of truth).
create table public.business_hours (
  id text primary key default 'main' check (id = 'main'),
  weekday_opens time, weekday_closes time,
  saturday_opens time, saturday_closes time,
  sunday_opens time, sunday_closes time,
  updated_at timestamptz not null default now(),
  check ((weekday_opens is null) = (weekday_closes is null)),
  check ((saturday_opens is null) = (saturday_closes is null)),
  check ((sunday_opens is null) = (sunday_closes is null)),
  check (weekday_opens is null or weekday_opens < weekday_closes),
  check (saturday_opens is null or saturday_opens < saturday_closes),
  check (sunday_opens is null or sunday_opens < sunday_closes)
);
create trigger business_hours_touch before update on public.business_hours for each row execute function public.touch_updated_at();
alter table public.business_hours enable row level security;
create policy "public reads hours" on public.business_hours for select to anon, authenticated using (true);
create policy "admins manage hours" on public.business_hours for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.business_hours from anon, authenticated;
grant select on public.business_hours to anon;
grant select, insert, update, delete on public.business_hours to authenticated;
grant all on public.business_hours to service_role;
insert into public.business_hours (id, weekday_opens, weekday_closes, saturday_opens, saturday_closes)
values ('main', '09:00', '19:00', '09:00', '12:00');
