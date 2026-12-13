-- Preserve arbitrary Firebase record IDs while retaining generated IDs for new rows.
alter table public.posts
  alter column id drop default;
alter table public.posts
  alter column id type text using id::text;
alter table public.posts
  alter column id set default gen_random_uuid()::text;

alter table public.books
  alter column id drop default;
alter table public.books
  alter column id type text using id::text;
alter table public.books
  alter column id set default gen_random_uuid()::text;
