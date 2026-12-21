-- Reference copy of the applied migration (live DB is the source of truth).
create table public.offer (
  id text primary key default 'main' check (id = 'main'),
  active boolean not null default false,
  eyebrow text not null default '',
  title text not null default '',
  badge text not null default '',
  ends_on date,
  body text not null default '',
  button_label text not null default 'Claim the offer',
  image_path text,
  image_alt text not null default '',
  updated_at timestamptz not null default now()
);
create trigger offer_touch before update on public.offer for each row execute function public.touch_updated_at();
alter table public.offer enable row level security;
create policy "public reads active offer" on public.offer for select to anon, authenticated using (active = true);
create policy "admins manage offer" on public.offer for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.offer from anon, authenticated;
grant select on public.offer to anon;
grant select, insert, update, delete on public.offer to authenticated;
grant all on public.offer to service_role;
-- Seed row: inactive, copy from the design. No discount or date until Sergio confirms a real offer.
insert into public.offer (id, active, eyebrow, title, body, image_alt)
values ('main', false, 'Featured offer', 'Custom Motorized Shades',
 'Open, close and schedule every shade from a remote, your phone or your voice. Comfort, privacy, style and control, effortlessly.',
 'Motorized roller shades lowered over sliding glass doors with a waterfront view');
