-- FITTRACK Supabase Schema, Grants & Row-Level Security
-- Run this entire script in your Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

grant usage on schema public to anon, authenticated;

-- 1. User Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Athlete',
  email text not null,
  age integer,
  height_cm integer,
  weight_kg numeric(5,2),
  fitness_goal text not null default 'Build Muscle & Strength',
  preferred_workout_type text not null default 'Strength Training',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant select, insert, update on public.profiles to authenticated;

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Automatically create a profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id,
    full_name,
    email,
    age,
    height_cm,
    weight_kg,
    fitness_goal,
    preferred_workout_type
  )
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    coalesce(new.email, ''),
    nullif(new.raw_user_meta_data ->> 'age', '')::integer,
    nullif(new.raw_user_meta_data ->> 'height_cm', '')::integer,
    nullif(new.raw_user_meta_data ->> 'weight_kg', '')::numeric,
    coalesce(nullif(new.raw_user_meta_data ->> 'fitness_goal', ''), 'Build Muscle & Strength'),
    coalesce(nullif(new.raw_user_meta_data ->> 'preferred_workout_type', ''), 'Strength Training')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Workout Plans
create table if not exists public.workout_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  date date not null,
  description text,
  exercises jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.workout_plans to authenticated;

create index if not exists idx_workout_plans_user_date
  on public.workout_plans (user_id, date desc);

alter table public.workout_plans enable row level security;

drop policy if exists "Users can view own plans" on public.workout_plans;
create policy "Users can view own plans"
  on public.workout_plans for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own plans" on public.workout_plans;
create policy "Users can create own plans"
  on public.workout_plans for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own plans" on public.workout_plans;
create policy "Users can update own plans"
  on public.workout_plans for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own plans" on public.workout_plans;
create policy "Users can delete own plans"
  on public.workout_plans for delete
  using (auth.uid() = user_id);

-- 3. Completed Workout Sessions (History & Analytics)
create table if not exists public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id uuid references public.workout_plans(id) on delete set null,
  name text not null,
  date date not null,
  duration_seconds integer not null default 0,
  estimated_calories integer not null default 0,
  exercises jsonb not null default '[]'::jsonb,
  notes text,
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.workout_sessions to authenticated;

create index if not exists idx_workout_sessions_user_date
  on public.workout_sessions (user_id, date desc);

alter table public.workout_sessions enable row level security;

drop policy if exists "Users can view own sessions" on public.workout_sessions;
create policy "Users can view own sessions"
  on public.workout_sessions for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own sessions" on public.workout_sessions;
create policy "Users can create own sessions"
  on public.workout_sessions for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own sessions" on public.workout_sessions;
create policy "Users can update own sessions"
  on public.workout_sessions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own sessions" on public.workout_sessions;
create policy "Users can delete own sessions"
  on public.workout_sessions for delete
  using (auth.uid() = user_id);
