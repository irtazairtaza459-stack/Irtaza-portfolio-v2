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
