-- Run this in your Supabase SQL Editor

-- Profiles table: stores user health data and calorie targets
create table if not exists public.profiles (
  id              uuid        references auth.users on delete cascade primary key,
  age             int,
  weight_kg       numeric(5,2),
  height_cm       numeric(5,2),
  gender          text,
  activity_level  text,
  goal            text,
  calories_target int,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Policy: users can only read/write their own profile
create policy "Users can manage their own profile"
  on public.profiles
  for all
  using  (auth.uid() = id)
  with check (auth.uid() = id);

-- Trigger to auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_profiles_updated
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();
