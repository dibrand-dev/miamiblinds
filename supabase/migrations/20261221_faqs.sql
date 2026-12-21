-- Reference copy of the applied migration (live DB is the source of truth).
create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  page text not null default '/',
  question text not null check (char_length(question) between 3 and 300),
  answer text not null check (char_length(answer) between 3 and 3000),
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index faqs_page_idx on public.faqs (page, sort_order);
create trigger faqs_touch before update on public.faqs for each row execute function public.touch_updated_at();
alter table public.faqs enable row level security;
create policy "public reads published faqs" on public.faqs for select to anon, authenticated using (published = true);
create policy "admins manage faqs" on public.faqs for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.faqs from anon, authenticated;
grant select on public.faqs to anon;
grant select, insert, update, delete on public.faqs to authenticated;
grant all on public.faqs to service_role;
