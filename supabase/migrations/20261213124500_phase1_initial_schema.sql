create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  id uuid not null unique default gen_random_uuid(),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_en text,
  slug text unique,
  category text not null default 'history',
  excerpt_ar text,
  excerpt_en text,
  body_ar text,
  body_en text,
  image_url text,
  author text,
  published_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_en text,
  author text,
  description text,
  cover_url text,
  pdf_url text,
  category text,
  published_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null,
  title_en text,
  description_ar text,
  description_en text,
  tag_ar text,
  tag_en text,
  image_url text,
  highlights jsonb not null default '[]'::jsonb,
  published_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.destinations (
  id text primary key,
  title_ar text not null,
  title_en text,
  description_ar text,
  description_en text,
  tag_ar text,
  tag_en text,
  image_url text,
  highlights jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on column public.destinations.id is
  'Must match the corresponding data-dest-id in the public site.';

create table if not exists public.ticker_items (
  id uuid primary key default gen_random_uuid(),
  text_ar text not null,
  text_en text,
  link text,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  id uuid not null unique default gen_random_uuid(),
  value jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('video', 'image')),
  media_url text not null,
  skip_after_seconds integer not null default 5 check (skip_after_seconds >= 0),
  active boolean not null default true,
  link text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists posts_published_at_idx on public.posts (published_at);
create index if not exists books_published_at_idx on public.books (published_at);
create index if not exists trips_published_at_idx on public.trips (published_at);
create index if not exists ticker_items_active_order_idx on public.ticker_items (active, sort_order);
create index if not exists ads_active_idx on public.ads (active);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
      and is_active
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop trigger if exists admin_users_set_updated_at on public.admin_users;
create trigger admin_users_set_updated_at
before update on public.admin_users
for each row execute function public.set_updated_at();

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
before update on public.posts
for each row execute function public.set_updated_at();

drop trigger if exists books_set_updated_at on public.books;
create trigger books_set_updated_at
before update on public.books
for each row execute function public.set_updated_at();

drop trigger if exists trips_set_updated_at on public.trips;
create trigger trips_set_updated_at
before update on public.trips
for each row execute function public.set_updated_at();

drop trigger if exists destinations_set_updated_at on public.destinations;
create trigger destinations_set_updated_at
before update on public.destinations
for each row execute function public.set_updated_at();

drop trigger if exists ticker_items_set_updated_at on public.ticker_items;
create trigger ticker_items_set_updated_at
before update on public.ticker_items
for each row execute function public.set_updated_at();

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

drop trigger if exists ads_set_updated_at on public.ads;
create trigger ads_set_updated_at
before update on public.ads
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.posts enable row level security;
alter table public.books enable row level security;
alter table public.trips enable row level security;
alter table public.destinations enable row level security;
alter table public.ticker_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.ads enable row level security;

drop policy if exists admin_users_select on public.admin_users;
create policy admin_users_select on public.admin_users
for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists admin_users_insert on public.admin_users;
create policy admin_users_insert on public.admin_users
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists admin_users_update on public.admin_users;
create policy admin_users_update on public.admin_users
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists admin_users_delete on public.admin_users;
create policy admin_users_delete on public.admin_users
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists posts_public_read on public.posts;
create policy posts_public_read on public.posts
for select to anon, authenticated
using (published_at <= now() or (select public.is_admin()));

drop policy if exists posts_admin_insert on public.posts;
create policy posts_admin_insert on public.posts
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists posts_admin_update on public.posts;
create policy posts_admin_update on public.posts
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists posts_admin_delete on public.posts;
create policy posts_admin_delete on public.posts
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists books_public_read on public.books;
create policy books_public_read on public.books
for select to anon, authenticated
using (published_at <= now() or (select public.is_admin()));

drop policy if exists books_admin_insert on public.books;
create policy books_admin_insert on public.books
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists books_admin_update on public.books;
create policy books_admin_update on public.books
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists books_admin_delete on public.books;
create policy books_admin_delete on public.books
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists trips_public_read on public.trips;
create policy trips_public_read on public.trips
for select to anon, authenticated
using (published_at <= now() or (select public.is_admin()));

drop policy if exists trips_admin_insert on public.trips;
create policy trips_admin_insert on public.trips
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists trips_admin_update on public.trips;
create policy trips_admin_update on public.trips
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists trips_admin_delete on public.trips;
create policy trips_admin_delete on public.trips
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists destinations_public_read on public.destinations;
create policy destinations_public_read on public.destinations
for select to anon, authenticated
using (true);

drop policy if exists destinations_admin_insert on public.destinations;
create policy destinations_admin_insert on public.destinations
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists destinations_admin_update on public.destinations;
create policy destinations_admin_update on public.destinations
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists destinations_admin_delete on public.destinations;
create policy destinations_admin_delete on public.destinations
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists ticker_items_public_read on public.ticker_items;
create policy ticker_items_public_read on public.ticker_items
for select to anon, authenticated
using (active or (select public.is_admin()));

drop policy if exists ticker_items_admin_insert on public.ticker_items;
create policy ticker_items_admin_insert on public.ticker_items
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists ticker_items_admin_update on public.ticker_items;
create policy ticker_items_admin_update on public.ticker_items
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists ticker_items_admin_delete on public.ticker_items;
create policy ticker_items_admin_delete on public.ticker_items
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read on public.site_settings
for select to anon, authenticated
using (true);

drop policy if exists site_settings_admin_insert on public.site_settings;
create policy site_settings_admin_insert on public.site_settings
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists site_settings_admin_update on public.site_settings;
create policy site_settings_admin_update on public.site_settings
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists site_settings_admin_delete on public.site_settings;
create policy site_settings_admin_delete on public.site_settings
for delete to authenticated
using ((select public.is_admin()));

drop policy if exists ads_public_read on public.ads;
create policy ads_public_read on public.ads
for select to anon, authenticated
using (active or (select public.is_admin()));

drop policy if exists ads_admin_insert on public.ads;
create policy ads_admin_insert on public.ads
for insert to authenticated
with check ((select public.is_admin()));

drop policy if exists ads_admin_update on public.ads;
create policy ads_admin_update on public.ads
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists ads_admin_delete on public.ads;
create policy ads_admin_delete on public.ads
for delete to authenticated
using ((select public.is_admin()));

grant usage on schema public to anon, authenticated;
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant select on table
  public.posts,
  public.books,
  public.trips,
  public.destinations,
  public.ticker_items,
  public.site_settings,
  public.ads
to anon, authenticated;
grant insert, update, delete on table
  public.posts,
  public.books,
  public.trips,
  public.destinations,
  public.ticker_items,
  public.site_settings,
  public.ads
to authenticated;
grant select, insert, update, delete on table public.admin_users to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('images', 'images', true, null, array['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
  ('videos', 'videos', true, 41943040, array['video/mp4']),
  ('pdfs', 'pdfs', true, null, array['application/pdf'])
on conflict (id) do update
set name = excluded.name,
    public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists rahala_public_read_media on storage.objects;
create policy rahala_public_read_media on storage.objects
for select to public
using (bucket_id in ('images', 'videos', 'pdfs'));

drop policy if exists rahala_admin_insert_media on storage.objects;
create policy rahala_admin_insert_media on storage.objects
for insert to authenticated
with check (bucket_id in ('images', 'videos', 'pdfs') and (select public.is_admin()));

drop policy if exists rahala_admin_update_media on storage.objects;
create policy rahala_admin_update_media on storage.objects
for update to authenticated
using (bucket_id in ('images', 'videos', 'pdfs') and (select public.is_admin()))
with check (bucket_id in ('images', 'videos', 'pdfs') and (select public.is_admin()));

drop policy if exists rahala_admin_delete_media on storage.objects;
create policy rahala_admin_delete_media on storage.objects
for delete to authenticated
using (bucket_id in ('images', 'videos', 'pdfs') and (select public.is_admin()));
