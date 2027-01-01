-- Run this in the Supabase SQL Editor.
create table if not exists public.client_reviews (
  id bigint generated always as identity primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(comment) between 3 and 700),
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.client_reviews enable row level security;
drop policy if exists "Public can read approved reviews" on public.client_reviews;
create policy "Public can read approved reviews" on public.client_reviews for select using (is_public = true);
drop policy if exists "Users can create own review" on public.client_reviews;
create policy "Users can create own review" on public.client_reviews for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update own review" on public.client_reviews;
create policy "Users can update own review" on public.client_reviews for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
