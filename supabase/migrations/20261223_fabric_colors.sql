-- Reference copy of the applied migration (live DB is the source of truth).
create table public.fabric_colors (
  id uuid primary key default gen_random_uuid(),
  collection text not null check (collection in ('Mist','Breeze','Haze')),
  name text not null check (char_length(name) between 1 and 60),
  hex text not null check (hex ~ '^#[0-9A-Fa-f]{6}$'),
  type text not null default 'LF' check (type in ('LF','BO')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index fabric_colors_order_idx on public.fabric_colors (collection, type, sort_order);
create trigger fabric_colors_touch before update on public.fabric_colors for each row execute function public.touch_updated_at();
alter table public.fabric_colors enable row level security;
create policy "public reads fabric colors" on public.fabric_colors for select to anon, authenticated using (true);
create policy "admins manage fabric colors" on public.fabric_colors for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.fabric_colors from anon, authenticated;
grant select on public.fabric_colors to anon;
grant select, insert, update, delete on public.fabric_colors to authenticated;
grant all on public.fabric_colors to service_role;
