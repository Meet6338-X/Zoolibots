-- Zoolibots core schema: users, API keys, credits, usage, pricing

create extension if not exists pgcrypto;

create table if not exists schema_migrations (
  name text primary key,
  applied_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  type text not null default 'business' check (type in ('buyer', 'seller', 'business', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  key_hash text not null unique,
  label text,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
create index if not exists api_keys_user_idx on api_keys(user_id);

create table if not exists credit_accounts (
  user_id uuid primary key references users(id) on delete cascade,
  balance bigint not null default 0 check (balance >= 0),
  updated_at timestamptz not null default now()
);

-- Append-only ledger. Balance = SUM(delta). Never UPDATE balances directly except via ledger functions.
create table if not exists credit_ledger (
  id bigserial primary key,
  user_id uuid not null references users(id),
  delta bigint not null,
  reason text not null check (reason in ('purchase', 'usage', 'refund', 'grant', 'adjustment')),
  ref_type text,
  ref_id text,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists credit_ledger_user_idx on credit_ledger(user_id, created_at desc);

create table if not exists usage_events (
  id bigserial primary key,
  user_id uuid not null references users(id),
  kind text not null check (kind in ('skill', 'action')),
  ref_id text not null,
  credits_charged bigint not null,
  input_summary text,
  output_text text,
  status text not null default 'success' check (status in ('success', 'error')),
  created_at timestamptz not null default now()
);
create index if not exists usage_events_user_idx on usage_events(user_id, created_at desc);

-- Admin override for credit costs. Falls back to ACTION.md frontmatter / skill defaults.
create table if not exists pricing (
  kind text not null check (kind in ('skill', 'action')),
  ref_id text not null,
  credits integer not null check (credits >= 0),
  updated_at timestamptz not null default now(),
  primary key (kind, ref_id)
);
