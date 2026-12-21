-- Miami Blinds admin schema. Applied to Supabase project gjaeikjhsolilhjeleur on 2026-12-21.
-- Reference copy of the live schema (policy names may differ slightly). The Supabase project is the source of truth.

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create function public.is_admin() returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.admin_users where user_id = auth.uid()) $$;
revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, service_role;
create policy "admins read admin_users" on public.admin_users for select to authenticated using (user_id = auth.uid());

create function public.touch_updated_at() returns trigger language plpgsql as
$$ begin new.updated_at = now(); return new; end $$;

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  comment text not null,
  rating smallint check (rating between 1 and 5),
  avatar_path text,
  source text not null default 'google',
  consent boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  review_month smallint check (review_month between 0 and 11),
  review_year smallint check (review_year between 2000 and 2100),
  show_on_home boolean not null default true,
  constraint published_needs_consent check (not published or consent)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  city text not null,
  room text not null,
  product text not null,
  caption text not null default '',
  image_path text,
  ratio text not null default '4 / 3',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title text not null default '',
  county text,
  description text not null default '',
  image_alt text not null default '',
  featured boolean not null default false,
  photo_checked boolean not null default false,
  constraint projects_published_needs_photo_check check (not published or photo_checked)
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  city text,
  product text,
  message text,
  created_at timestamptz not null default now(),
  status text not null default 'New' check (status in ('New','Contacted','Closed')),
  note text not null default '' check (char_length(note) <= 2000),
  seen boolean not null default false
);

create trigger testimonials_touch before update on public.testimonials for each row execute function public.touch_updated_at();
create trigger projects_touch before update on public.projects for each row execute function public.touch_updated_at();

alter table public.testimonials enable row level security;
alter table public.projects enable row level security;
alter table public.leads enable row level security;

create policy "public reads published testimonials" on public.testimonials for select to anon, authenticated using (published);
create policy "admins manage testimonials" on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public reads published projects" on public.projects for select to anon, authenticated using (published);
create policy "admins manage projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins read leads" on public.leads for select to authenticated using (public.is_admin());
create policy "admins update leads" on public.leads for update to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.testimonials, public.projects to anon;
grant select, insert, update, delete on public.testimonials, public.projects to authenticated;
grant select, update on public.leads to authenticated;
grant select on public.admin_users to authenticated;
grant all on public.testimonials, public.projects, public.leads, public.admin_users to service_role;

-- Storage: public bucket for avatars and project photos; only admins write.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 8388608, array['image/jpeg','image/png','image/webp']) on conflict (id) do nothing;
create policy "admins insert media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "admins update media" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
