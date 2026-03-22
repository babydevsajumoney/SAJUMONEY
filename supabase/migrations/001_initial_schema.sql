-- SajuMoney MVP — run in Supabase SQL editor or via CLI
-- Adjust RLS policies for production.

create extension if not exists "uuid-ossp";

-- Profiles extend auth.users (1:1)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  points_balance bigint not null default 0 check (points_balance >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.saju_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  birth_date date not null,
  birth_time time not null,
  gender text not null check (gender in ('male', 'female', 'other')),
  calendar text not null default 'solar' check (calendar in ('solar', 'lunar')),
  -- Optional: precomputed pillars JSON for deterministic UI
  pillars_json jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

create table public.fortune_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  saju_profile_id uuid references public.saju_profiles (id) on delete set null,
  kind text not null,
  content_json jsonb not null,
  model_version text,
  idempotency_key text unique,
  points_charged bigint not null default 0,
  created_at timestamptz not null default now()
);

create index fortune_results_user_created on public.fortune_results (user_id, created_at desc);

create table public.point_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null check (type in ('charge', 'debit', 'refund', 'adjustment')),
  amount bigint not null,
  balance_after bigint not null,
  reference_type text,
  reference_id text,
  idempotency_key text unique,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index point_transactions_user_created on public.point_transactions (user_id, created_at desc);

-- Atomic debit with idempotency
create or replace function public.deduct_points(
  p_user_id uuid,
  p_amount bigint,
  p_idempotency_key text,
  p_reference_type text,
  p_reference_id text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_existing uuid;
  v_balance bigint;
begin
  if p_amount <= 0 then
    raise exception 'amount must be positive';
  end if;

  select id into v_existing
  from point_transactions
  where idempotency_key = p_idempotency_key;

  if v_existing is not null then
    select balance_after into v_balance
    from point_transactions
    where id = v_existing;
    return jsonb_build_object(
      'transaction_id', v_existing,
      'balance_after', v_balance,
      'duplicate', true
    );
  end if;

  update profiles
  set points_balance = points_balance - p_amount,
      updated_at = now()
  where id = p_user_id
    and points_balance >= p_amount
  returning points_balance into v_balance;

  if v_balance is null then
    raise exception 'insufficient_points';
  end if;

  insert into point_transactions (
    user_id, type, amount, balance_after,
    reference_type, reference_id, idempotency_key
  ) values (
    p_user_id, 'debit', p_amount, v_balance,
    p_reference_type, p_reference_id, p_idempotency_key
  )
  returning id into v_existing;

  return jsonb_build_object(
    'transaction_id', v_existing,
    'balance_after', v_balance,
    'duplicate', false
  );
end;
$$;

alter table public.profiles enable row level security;
alter table public.saju_profiles enable row level security;
alter table public.fortune_results enable row level security;
alter table public.point_transactions enable row level security;

-- Example: users read/write own rows (tighten for production)
create policy "profiles_own" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "saju_own" on public.saju_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "fortune_own" on public.fortune_results
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "points_own" on public.point_transactions
  for select using (auth.uid() = user_id);
