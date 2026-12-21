-- Reference copy of the applied migration (live DB is the source of truth).
create table public.videos (
  id uuid primary key default gen_random_uuid(),
  yt_id text not null unique check (yt_id ~ '^[A-Za-z0-9_-]{11}$'),
  title text not null check (char_length(title) between 1 and 200),
  description text not null default '' check (char_length(description) <= 1000),
  category text check (category in ('Installation','Client story','Product')),
  product text,
  project text,
  is_short boolean not null default false,
  duration_seconds int check (duration_seconds is null or duration_seconds > 0),
  published_at date,
  featured boolean not null default false,
  published boolean not null default false,
  is_new boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index videos_order_idx on public.videos (sort_order, published_at desc);
create trigger videos_touch before update on public.videos for each row execute function public.touch_updated_at();
alter table public.videos enable row level security;
create policy "public reads published videos" on public.videos for select to anon, authenticated using (published = true);
create policy "admins manage videos" on public.videos for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.videos from anon, authenticated;
grant select on public.videos to anon;
grant select, insert, update, delete on public.videos to authenticated;
grant all on public.videos to service_role;
