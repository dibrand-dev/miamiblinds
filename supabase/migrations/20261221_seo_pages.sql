-- Reference copy of the applied migration (live DB is the source of truth).
-- Optional overrides of the title and description defined in src/config/routes.ts.
create table public.seo_pages (
  path text primary key check (path ~ '^/([a-z0-9-]+/)*$'),
  title text check (title is null or char_length(title) between 3 and 120),
  description text check (description is null or char_length(description) between 20 and 320),
  updated_at timestamptz not null default now(),
  check (title is not null or description is not null)
);
create trigger seo_pages_touch before update on public.seo_pages for each row execute function public.touch_updated_at();
alter table public.seo_pages enable row level security;
create policy "public reads seo" on public.seo_pages for select to anon, authenticated using (true);
create policy "admins manage seo" on public.seo_pages for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.seo_pages from anon, authenticated;
grant select on public.seo_pages to anon;
grant select, insert, update, delete on public.seo_pages to authenticated;
grant all on public.seo_pages to service_role;
