-- Reference copy of the applied migration (live DB is the source of truth).
create table public.fabrics (
  slug text primary key check (slug in ('f1','f3','f5','f10','flt','bo')),
  headline text not null,
  ideal text not null,
  description text not null,
  points text[] not null default '{}',
  privacy int not null check (privacy between 0 and 5),
  view_out int not null check (view_out between 0 and 5),
  light int not null check (light between 0 and 5),
  fabric_image_path text,
  room_image_path text,
  updated_at timestamptz not null default now()
);
create trigger fabrics_touch before update on public.fabrics for each row execute function public.touch_updated_at();
alter table public.fabrics enable row level security;
create policy "public reads fabrics" on public.fabrics for select to anon, authenticated using (true);
create policy "admins manage fabrics" on public.fabrics for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.fabrics from anon, authenticated;
grant select on public.fabrics to anon;
grant select, insert, update, delete on public.fabrics to authenticated;
grant all on public.fabrics to service_role;
-- Seeded with the six fabrics from src/content/sample-home.ts (same text).
