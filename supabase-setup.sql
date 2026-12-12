-- Run this in Supabase SQL Editor (Dashboard -> SQL Editor -> New query)

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.messages enable row level security;

-- Allow anyone (anon) to INSERT messages from the contact form
create policy "Allow public insert" on public.messages
  for insert
  to anon
  with check (true);

-- Allow only authenticated users (you, in dashboard) to read messages
-- (No select policy for anon means anon cannot read messages.)
-- If you want to read via the Supabase dashboard, you can use the Table Editor
-- which uses the service role and bypasses RLS.
