-- Run this in Supabase SQL Editor (Dashboard -> SQL Editor -> New query)

-- 1) Messages table
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

-- 2) Enable Row Level Security
alter table public.messages enable row level security;

-- 3) Allow anyone (anon/public) to INSERT messages from the public contact form
drop policy if exists "Allow public insert" on public.messages;
create policy "Allow public insert" on public.messages
  for insert
  to anon, authenticated
  with check (true);

-- 4) Allow authenticated admin users to READ messages (dashboard)
drop policy if exists "Allow authenticated read" on public.messages;
create policy "Allow authenticated read" on public.messages
  for select
  to authenticated
  using (true);

-- 5) Allow authenticated admin users to DELETE messages (dashboard)
drop policy if exists "Allow authenticated delete" on public.messages;
create policy "Allow authenticated delete" on public.messages
  for delete
  to authenticated
  using (true);

-- 6) Enable Realtime for messages table (for live dashboard updates)
-- In Dashboard you can also do: Database -> Publications -> supabase_realtime -> add messages table
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;

-- 7) CMS content table (one row JSON for site content)
create table if not exists public.site_content (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_content (id, data)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

alter table public.site_content enable row level security;

drop policy if exists "Public read site content" on public.site_content;
create policy "Public read site content" on public.site_content
  for select to anon, authenticated using (true);

drop policy if exists "Admin update site content" on public.site_content;
create policy "Admin update site content" on public.site_content
  for update to authenticated using (true) with check (true);

drop policy if exists "Admin insert site content" on public.site_content;
create policy "Admin insert site content" on public.site_content
  for insert to authenticated with check (true);

grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
